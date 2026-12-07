"""Read-only before/after visual and public API regression check.

Use the same Chromium version, OS/fonts, CMS dataset and viewport on both runs.
Install playwright and Pillow in an isolated test environment, not the application.
Never put authenticated browser state or screenshot output in Git.
"""
import argparse
import hashlib
import json
from pathlib import Path
from urllib.parse import quote, urlsplit

from PIL import Image, ImageChops
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
VIEWPORTS = ((360, 800), (768, 1024), (1440, 900))
PUBLIC_API = (
    '/health', '/api/posts?depth=0&limit=100', '/api/projects?depth=0&limit=100',
    '/api/spaces?depth=0&limit=10', '/api/globals/site-profile?depth=0',
)
FORBIDDEN = ('/api/contact-messages?depth=0', '/api/posts/versions',
             '/api/projects/versions', '/api/globals/site-profile/versions')
PUBLIC_ROUTES = ('/', '/bai-viet', '/du-an', '/khong-gian', '/ve-son', '/lien-he',
                 '/bai-viet?q=refactor-no-match-20261130', '/bai-viet?page=999')
NOT_FOUND = ('/khong-gian/khong-ton-tai', '/bai-viet?khong-gian=invalid',
             '/du-an?khong-gian=invalid', '/xem-truoc/9')


def outside_repo(value):
    path = Path(value).expanduser().resolve()
    if path.is_relative_to(ROOT):
        raise ValueError('Snapshot and auth files must be outside the repository.')
    return path


def digest(value, origin):
    text = json.dumps(value, ensure_ascii=False, sort_keys=True, separators=(',', ':'))
    return hashlib.sha256(text.replace(origin, '<origin>').encode()).hexdigest()


def screenshot(page, folder, key):
    file = hashlib.sha256(key.encode()).hexdigest()[:24] + '.png'
    page.screenshot(path=str(folder / file), full_page=True, animations='disabled', caret='hide')
    return file


def capture(url, folder, storage_state=None):
    origin = url.rstrip('/')
    parts = urlsplit(origin)
    if parts.scheme not in ('http', 'https') or not parts.netloc or parts.path or parts.query or parts.fragment or parts.username:
        raise ValueError('Use an HTTP(S) site origin without credentials, path or query.')
    folder.mkdir(parents=True, exist_ok=True)
    result = {'api': {}, 'pages': {}, 'browser': None}
    with sync_playwright() as p:
        browser = p.chromium.launch()
        result['browser'] = browser.version
        state = {'storage_state': str(storage_state)} if storage_state else {}
        context = browser.new_context(**state)
        try:
            me = context.request.get(origin + '/api/users/me')
            if me.status == 200:
                assert not me.json().get('user'), 'Use Vercel access only; do not load a Payload owner session.'
            else:
                assert me.status in (401, 403), 'Unexpected authentication response.'
            documents = {}
            for path in PUBLIC_API:
                response = context.request.get(origin + path)
                assert response.status == 200, (path, response.status)
                data = response.json()
                result['api'][path] = {'status': response.status, 'sha256': digest(data, origin)}
                if isinstance(data, dict) and 'docs' in data:
                    assert not data.get('hasNextPage'), 'Extend coverage before comparing a paginated fixture set.'
                    documents[path.split('?')[0]] = data['docs']
            for path in FORBIDDEN:
                response = context.request.get(origin + path)
                assert response.status in (401, 403, 404), (path, response.status)
                result['api'][path] = {'status': response.status}
            routes = list(PUBLIC_ROUTES)
            for api, prefix in (('/api/posts', '/bai-viet'), ('/api/projects', '/du-an'), ('/api/spaces', '/khong-gian')):
                for doc in documents.get(api, []):
                    if doc.get('slug'):
                        routes.append(prefix + '/' + quote(doc['slug'], safe=''))
                        if prefix == '/khong-gian':
                            routes.extend([kind + '?khong-gian=' + quote(doc['slug'], safe='') for kind in ('/bai-viet', '/du-an')])
            for path in NOT_FOUND:
                response = context.request.get(origin + path)
                assert response.status == 404, (path, response.status)
                result['api'][path] = {'status': response.status}
        finally:
            context.close()

        for width, height in VIEWPORTS:
            for theme in ('light', 'dark'):
                context = browser.new_context(viewport={'width': width, 'height': height},
                    device_scale_factor=1, color_scheme=theme, reduced_motion='reduce',
                    locale='vi-VN', timezone_id='Asia/Ho_Chi_Minh', **state)
                context.add_init_script("localStorage.setItem('son-space-theme', " + json.dumps(theme) + ")")
                page = context.new_page()
                try:
                    for path in dict.fromkeys(routes):
                        response = page.goto(origin + path, wait_until='domcontentloaded')
                        assert response and response.status == 200, (path, response.status if response else None)
                        page.locator('main#main-content').wait_for()
                        page.locator('.site-navigation[data-ready="true"]').wait_for()
                        page.wait_for_function("theme => document.documentElement.dataset.theme === theme", arg=theme)
                        page.evaluate("document.fonts.ready")
                        # Load lazy images without changing the layout or hiding any elements.
                        page.evaluate("""async () => {
                            for (const img of document.images) {
                                if (img.loading === 'lazy') img.scrollIntoView();
                                await img.decode().catch(() => {});
                            }
                            window.scrollTo(0, 0);
                        }""")
                        key = f'{width}x{height}/{theme}{path}'
                        structure = page.evaluate("""() => ({
                            title: document.title,
                            main: document.querySelector('main#main-content').innerText,
                            links: [...document.querySelectorAll('a[href]')].map(a => [a.getAttribute('href'), a.textContent, a.getAttribute('aria-label')]),
                            controls: [...document.querySelectorAll('input,select,textarea,button')].map(e => [e.tagName,e.name,e.type,e.required,e.getAttribute('aria-label'),e.getAttribute('placeholder')]),
                        })""")
                        result['pages'][key] = {'structure': digest(structure, origin),
                                                'image': screenshot(page, folder, key)}
                        if path == '/' and width == 360:
                            page.locator('.navigation-launcher').click()
                            page.locator('.navigation-drawer[open]').wait_for()
                            result['pages'][key + '/drawer'] = {'image': screenshot(page, folder, key + '/drawer')}
                            page.keyboard.press('Escape')
                            page.locator('.navigation-drawer[open]').wait_for(state='detached')
                finally:
                    context.close()
        browser.close()
    (folder / 'manifest.json').write_text(json.dumps(result, ensure_ascii=False, indent=2), encoding='utf-8')
    print(f'Captured {len(result["pages"])} screenshots, {len(result["api"])} read-only HTTP contracts.')


def compare(before, after):
    a = json.loads((before / 'manifest.json').read_text(encoding='utf-8'))
    b = json.loads((after / 'manifest.json').read_text(encoding='utf-8'))
    assert a['browser'] == b['browser'], 'Chromium version differs.'
    assert a['api'] == b['api'], 'API contract or public content differs; freeze the dataset before comparison.'
    assert a['pages'].keys() == b['pages'].keys(), 'Route/state coverage differs.'
    failures = []
    for key, first in a['pages'].items():
        second = b['pages'][key]
        if first.get('structure') != second.get('structure'):
            failures.append(key + ': structure')
        with Image.open(before / first['image']) as left, Image.open(after / second['image']) as right:
            if left.size != right.size or ImageChops.difference(left.convert('RGB'), right.convert('RGB')).getbbox():
                failures.append(key + ': pixels')
    if failures:
        raise AssertionError('Regression:\n' + '\n'.join(failures))
    print('PASS: exact screenshot pixels, public UI structure and read-only HTTP contracts.')


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    sub = parser.add_subparsers(dest='command', required=True)
    run = sub.add_parser('capture')
    run.add_argument('--url', required=True)
    run.add_argument('--out', required=True, type=outside_repo)
    run.add_argument('--storage-state', type=outside_repo)
    diff = sub.add_parser('compare')
    diff.add_argument('--before', required=True, type=outside_repo)
    diff.add_argument('--after', required=True, type=outside_repo)
    args = parser.parse_args()
    if args.command == 'capture':
        capture(args.url, args.out, args.storage_state)
    else:
        compare(args.before, args.after)
