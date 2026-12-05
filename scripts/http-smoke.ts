import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { randomBytes, randomUUID } from 'node:crypto';
import { once } from 'node:events';
import { createServer } from 'node:net';
import { setTimeout as pause } from 'node:timers/promises';
import { getPayload } from 'payload';
import config from '../src/payload.config';
import { createRichTextFixture } from './richtext-fixture';
import './require-preview';

const payload = await getPayload({ config });
const listener = createServer();
listener.listen(0, '127.0.0.1');
await once(listener, 'listening');
const address = listener.address();
assert.ok(address && typeof address !== 'string');
const port = address.port;
await new Promise<void>((resolve, reject) => listener.close(error => error ? reject(error) : resolve()));
const base = 'http://127.0.0.1:' + port;
const server = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'start', '-p', String(port), '-H', '127.0.0.1'], {
  stdio: 'ignore', env: { ...process.env, NEXT_TELEMETRY_DISABLED: '1' },
});
const email = 'pw15-http-' + randomUUID() + '@fixture.invalid';
const password = randomBytes(36).toString('base64url');
const slug = 'pw15-http-' + randomUUID() + '-Sinh viên %2F 100% ';
const originalTitle = 'Fixture HTTP — Tổng quan thị trường IT';
const changedTitle = 'Fixture HTTP — Bản sửa chưa công khai';
const checks: string[] = [];
const publicSSRObservations: { path: string; bodyReadyMs: number; htmlBytes: number }[] = [];
let ownerID: string | number | undefined;
let postID: string | number | undefined;
let cookie = '';
const extraProjectIDs: number[] = [];
const profileMarker = 'Fixture HTTP profile ' + randomUUID();
const profileEmpty = Number((await payload.db.pool.query('SELECT count(*) n FROM site_profile')).rows[0].n) === 0;
const extraPostIDs: (string | number)[] = [];

async function request(path: string, options: { method?: string; data?: unknown; owner?: boolean; userAgent?: string } = {}) {
  const headers: Record<string, string> = {};
  if (options.data !== undefined) headers['Content-Type'] = 'application/json';
  if (options.owner) headers.Cookie = cookie;
  if (options.userAgent) headers['User-Agent'] = options.userAgent;
  return fetch(base + path, {
    method: options.method ?? 'GET', headers, redirect: 'manual',
    body: options.data === undefined ? undefined : JSON.stringify(options.data),
    signal: AbortSignal.timeout(20000),
  });
}

try {
  let ready = false;
  for (let i = 0; i < 100; i++) {
    if (server.exitCode !== null) throw new Error('HTTP verification server exited before ready.');
    try { ready = (await fetch(base, { signal: AbortSignal.timeout(1000) })).status === 200; } catch {}
    if (ready) break;
    await pause(250);
  }
  assert.ok(ready, 'Next production server must start');
  const firstRegister = await request('/api/users/first-register', { method: 'POST', data: { email, password } });
  assert.equal(firstRegister.status, 403, 'Public first-user registration must be blocked');
  checks.push('http-first-register-denied');

  const owner = await payload.create({ collection: 'users', data: { email, password }, overrideAccess: true,
    context: { pw15PrivateBootstrap: true } });
  ownerID = owner.id;
  const login = await request('/api/users/login', { method: 'POST', data: { email, password } });
  assert.equal(login.status, 200, 'Native login');
  cookie = login.headers.getSetCookie().map(value => value.split(';')[0]).join('; ');
  assert.ok(cookie.includes('payload-token='), 'Native login cookie must be issued');
  checks.push('http-native-login-cookie');

  const created = await request('/api/posts?draft=true', { method: 'POST', owner: true,
    data: { title: originalTitle, slug, excerpt: 'Fixture HTTP, không phải nội dung thật.', body: await createRichTextFixture() } });
  assert.equal(created.status, 201, 'Create draft through REST');
  const result = await created.json();
  postID = result.doc.id;
  assert.ok(postID, 'Saved draft ID');
  checks.push('http-richtext-draft-created');

  const publicDraft = await request('/bai-viet/' + encodeURIComponent(slug));
  assert.equal(publicDraft.status, 404, 'Draft must not have a public article');
  const privateGuest = await request('/xem-truoc/' + postID);
  assert.equal(privateGuest.status, 404, 'Guest cannot read private preview');
  const ownerPreview = await request('/xem-truoc/' + postID, { owner: true });
  assert.equal(ownerPreview.status, 200, 'Owner preview');
  const previewHTML = await ownerPreview.text();
  assert.ok(previewHTML.includes('Xem trước riêng tư') && previewHTML.includes(originalTitle));
  assert.ok(!previewHTML.includes(email), 'Preview must not serialize owner email');
  assert.match(ownerPreview.headers.get('cache-control') ?? '', /no-store/);
  checks.push('http-private-preview-owner-only-no-store');

  const published = await request('/api/posts/' + postID, { method: 'PATCH', owner: true, data: { _status: 'published' } });
  assert.equal(published.status, 200, 'Publish through REST');
  const publicPage = await request('/bai-viet/' + encodeURIComponent(slug));
  assert.equal(publicPage.status, 200, 'Published article');
  const publicHTML = await publicPage.text();
  assert.ok(publicHTML.includes(originalTitle));
  assert.match(publicHTML, /&lt;script&gt;fixture&lt;\/script&gt;/);
  assert.match(publicPage.headers.get('x-robots-tag') ?? '', /noindex/);
  const shareResponse = await request('/bai-viet/' + encodeURIComponent(slug), { userAgent: 'facebookexternalhit/1.1' });
  assert.equal(shareResponse.status, 200);
  const shareHead = (await shareResponse.text()).split('</head>')[0];
  assert.ok(shareHead.includes('<title>' + originalTitle + ' · Son’s Space</title>'), 'HTML-limited share bot receives the published title in head; observed=' + JSON.stringify([...shareHead.matchAll(new RegExp('<title[^>]*>(.*?)</title>', 'gs'))].map(match => match[1])));
  assert.ok(shareHead.includes('property="og:title" content="' + originalTitle + '"'), 'Published share title');
  assert.ok(shareHead.includes('name="description" content="Fixture HTTP, không phải nội dung thật."'), 'Published description');
  const canonicalTag = [...shareHead.matchAll(new RegExp('<link[^>]+>', 'g'))].map(match => match[0]).find(tag => tag.includes('rel="canonical"'));
  const canonicalHref = canonicalTag?.match(new RegExp('href="([^"]+)"'))?.[1];
  assert.ok(canonicalHref, 'Preview article exposes a canonical URL');
  assert.equal(new URL(canonicalHref).pathname, '/bai-viet/' + encodeURIComponent(slug), 'Canonical preserves encoded Unicode, percent and whitespace slug');
  checks.push('http-published-renderer-escapes-code');
  checks.push('http-unicode-whitespace-and-literal-percent-slug');

  const edited = await request('/api/posts/' + postID + '?draft=true', { method: 'PATCH', owner: true,
    data: { title: changedTitle, _status: 'draft' } });
  assert.equal(edited.status, 200, 'Save updated draft through REST');
  const oldPublicHTML = await (await request('/bai-viet/' + encodeURIComponent(slug))).text();
  assert.ok(oldPublicHTML.includes(originalTitle) && !oldPublicHTML.includes(changedTitle));
  const oldShare = await (await request('/bai-viet/' + encodeURIComponent(slug), { userAgent: 'facebookexternalhit/1.1' })).text();
  assert.ok(oldShare.includes('property="og:title" content="' + originalTitle + '"') && !oldShare.includes(changedTitle), 'Share metadata keeps the published revision while editing a draft');
  const newPreviewHTML = await (await request('/xem-truoc/' + postID, { owner: true })).text();
  assert.ok(newPreviewHTML.includes(changedTitle));
  const versions = await request('/api/posts/versions');
  assert.equal(versions.status, 403, 'Guest cannot read versions');
  const deniedWrite = await request('/api/posts/' + postID, { method: 'PATCH', data: { title: 'Denied' } });
  assert.equal(deniedWrite.status, 403, 'Guest cannot update');
  const draftSearch = await request('/bai-viet?q=' + encodeURIComponent(changedTitle));
  const draftSearchHTML = await draftSearch.text();
  assert.equal(draftSearch.status, 200);
  assert.ok(!draftSearchHTML.includes('href="/bai-viet/' + encodeURIComponent(slug) + '"'), 'Search must not match the unpublished working title');
  checks.push('http-draft-keeps-public-revision-and-denies-guest');

  const republished = await request('/api/posts/' + postID, { method: 'PATCH', owner: true,
    data: { title: changedTitle, _status: 'published' } });
  assert.equal(republished.status, 200, 'Republish through REST');
  assert.ok((await (await request('/bai-viet/' + encodeURIComponent(slug))).text()).includes(changedTitle));
  checks.push('http-republish-updates-public-page');

  const duplicate = await request('/api/posts', { method: 'POST', owner: true,
    data: { title: originalTitle, slug, excerpt: 'Fixture trùng slug.',
      body: await createRichTextFixture(), _status: 'published' } });
  if (duplicate.status === 201) extraPostIDs.push((await duplicate.json()).doc.id);
  assert.equal(duplicate.status, 400, 'Duplicate published slug must be rejected');
  checks.push('http-duplicate-slug-rejected');

  const incomplete = await request('/api/posts', { method: 'POST', owner: true,
    data: { title: '', slug: slug + '-invalid', excerpt: 'Fixture thiếu title.',
      body: await createRichTextFixture(), _status: 'published' } });
  if (incomplete.status === 201) extraPostIDs.push((await incomplete.json()).doc.id);
  assert.equal(incomplete.status, 400, 'Publish requires a title');
  checks.push('http-incomplete-publish-rejected');

  const validCookie = cookie;
  cookie = 'payload-token=invalid-fixture-token';
  try {
    const invalidSession = await request('/api/posts/' + postID, { method: 'PATCH', owner: true,
      data: { title: 'Fixture — Không được lưu khi phiên không hợp lệ' } });
    assert.ok([401, 403].includes(invalidSession.status), 'Invalid session cannot save');
  } finally { cookie = validCookie; }
  assert.ok((await (await request('/bai-viet/' + encodeURIComponent(slug))).text()).includes(changedTitle));
  checks.push('http-invalid-session-save-denied-public-unchanged');
  const asciiSlug = 'pw15-ascii-' + randomUUID();
  const ascii = await request('/api/posts', { method: 'POST', owner: true,
    data: { title: 'Fixture ASCII', slug: asciiSlug, excerpt: 'Fixture URL ASCII.',
      body: await createRichTextFixture(), _status: 'published' } });
  assert.equal(ascii.status, 201, 'Create ASCII published fixture');
  extraPostIDs.push((await ascii.json()).doc.id);
  assert.equal((await request('/bai-viet/' + asciiSlug)).status, 200, 'ASCII article remains readable');
  const invalidPath = await request('/bai-viet/%E0%A4%A');
  assert.ok([400, 404].includes(invalidPath.status), 'Malformed encoding must not produce a server error; status=' + invalidPath.status);
  assert.equal((await request('/bai-viet/pw15-missing-' + randomUUID())).status, 404);
  checks.push('http-ascii-missing-and-malformed-url');

  for (const path of ['/', '/bai-viet', '/du-an', '/ve-son', '/lien-he']) {
    const started = performance.now();
    const response = await request(path);
    assert.equal(response.status, 200, 'Public route ' + path);
    const html = await response.text();
    publicSSRObservations.push({ path, bodyReadyMs: Math.round(performance.now() - started), htmlBytes: Buffer.byteLength(html) });
    assert.ok(html.includes('main-content') && html.includes('Điều hướng chính'));
    assert.ok(!html.includes('Bản xem thử có nội dung mẫu.'), 'Public pages have no obsolete sample banner');
    assert.ok(!html.includes(email), 'Public pages must not serialize an account');
  }
  const accentedSearch = await request('/bai-viet?q=' + encodeURIComponent('ban sua chua cong khai'));
  assert.equal(accentedSearch.status, 200);
  assert.ok((await accentedSearch.text()).includes(changedTitle));
  const noResult = await request('/bai-viet?q=v1-no-result-' + randomUUID());
  assert.ok((await noResult.text()).includes('Chưa tìm thấy bài phù hợp'));
  assert.equal((await request('/this-page-is-not-present')).status, 404);
  assert.equal((await request('/SOURCE.json')).status, 404);
  checks.push('http-site-pages-search-empty-and-404');
  const publicRecord = await (await request('/api/posts/' + postID)).json();
  assert.ok(!Object.hasOwn(publicRecord, 'searchText'), 'Public REST must not expose the search index');
  const forgedSearchContext = await request('/api/posts?where[searchText][contains]=fixture&context[v1PublicSearch]=true');
  assert.equal(forgedSearchContext.status, 400, 'REST query cannot forge a private Local API context');
  checks.push('http-search-index-projection-and-context-forgery-denied');

  const projectSlug = 'v1-project-' + randomUUID() + '-Dự án %2F ';
  const projectTitle = 'Fixture HTTP project ' + randomUUID();
  const projectResponse = await request('/api/projects?draft=true', { method: 'POST', owner: true,
    data: { title: projectTitle, slug: projectSlug, summary: 'Fixture dự án.', projectState: 'Fixture đang thử',
      contribution: 'Đóng góp mẫu, không phải thông tin thật.', body: await createRichTextFixture() } });
  assert.equal(projectResponse.status, 201);
  const projectID = (await projectResponse.json()).doc.id;
  extraProjectIDs.push(projectID);
  assert.equal((await request('/du-an/' + encodeURIComponent(projectSlug))).status, 404);
  assert.equal((await request('/xem-truoc/du-an/' + projectID)).status, 404);
  assert.equal((await request('/xem-truoc/du-an/' + projectID, { owner: true })).status, 200);
  const publishProject = await request('/api/projects/' + projectID, { method: 'PATCH', owner: true, data: { _status: 'published' } });
  assert.equal(publishProject.status, 200);
  const publicProject = await request('/du-an/' + encodeURIComponent(projectSlug));
  assert.equal(publicProject.status, 200);
  const projectHTML = await publicProject.text();
  assert.ok(projectHTML.includes(projectTitle));
  const projectShare = await request('/du-an/' + encodeURIComponent(projectSlug), { userAgent: 'facebookexternalhit/1.1' });
  assert.equal(projectShare.status, 200);
  const projectHead = (await projectShare.text()).split('</head>')[0];
  assert.ok(projectHead.includes('<title>' + projectTitle + ' · Son’s Space</title>'), 'Project title comes from published content');
  assert.ok(projectHead.includes('property="og:description" content="Fixture dự án."'));
  assert.ok((await (await request('/du-an')).text()).includes(projectTitle));
  await request('/api/projects/' + projectID + '?draft=true', { method: 'PATCH', owner: true, data: { title: projectTitle + ' PRIVATE', _status: 'draft' } });
  assert.ok(!(await (await request('/du-an')).text()).includes(projectTitle + ' PRIVATE'));
  assert.equal((await request('/api/projects/versions')).status, 403);
  checks.push('http-project-admin-preview-publish-and-private-working-copy');

  const existingSpace = (await payload.find({ collection: 'spaces', where: { _status: { equals: 'published' } },
    limit: 1, overrideAccess: true })).docs[0];
  assert.ok(existingSpace, 'A published space is available for preview access verification');
  assert.equal((await request('/xem-truoc/khong-gian/' + existingSpace.id)).status, 404);
  const ownerSpacePreview = await request('/xem-truoc/khong-gian/' + existingSpace.id, { owner: true });
  assert.equal(ownerSpacePreview.status, 200);
  checks.push('http-space-preview-owner-only');

  if (profileEmpty) {
    const draftGlobal = await request('/api/globals/site-profile?draft=true', { method: 'POST', owner: true,
      data: { name: profileMarker + ' PRIVATE', introduction: profileMarker + ' PRIVATE', _status: 'draft' } });
    assert.equal(draftGlobal.status, 200);
    const guestDraft = await request('/api/globals/site-profile?draft=true');
    assert.ok(!(await guestDraft.text()).includes(profileMarker), 'Global REST must hide drafts');
    assert.ok(!(await (await request('/ve-son')).text()).includes(profileMarker));
    const publishGlobal = await request('/api/globals/site-profile', { method: 'POST', owner: true,
      data: { name: profileMarker, introduction: profileMarker, approvedLinks: [{ label: 'Fixture channel', url: 'mailto:fixture@example.invalid' }],
        selectedProjects: [projectID], _status: 'published' } });
    assert.equal(publishGlobal.status, 200);
    assert.ok((await (await request('/ve-son')).text()).includes(profileMarker));
    assert.ok((await (await request('/lien-he')).text()).includes('mailto:fixture@example.invalid'));
    await request('/api/globals/site-profile?draft=true', { method: 'POST', owner: true,
      data: { name: profileMarker + ' PRIVATE', approvedLinks: [{ label: 'Private fixture', url: 'https://example.com/private-fixture' }], _status: 'draft' } });
    assert.ok(!(await (await request('/ve-son')).text()).includes(profileMarker + ' PRIVATE'));
    assert.ok(!(await (await request('/lien-he')).text()).includes('https://example.com/private-fixture'));
    assert.ok(!(await (await request('/api/globals/site-profile?draft=true')).text()).includes('PRIVATE'));
    assert.ok([403,404].includes((await request('/api/globals/site-profile/versions')).status));
    checks.push('http-global-profile-contact-published-only-rest-and-ssr');
  }

  for (const path of ['/xem-truoc/not-a-number', '/xem-truoc/du-an/0', '/xem-truoc/khong-gian/1.5']) {
    assert.equal((await request(path)).status, 404, 'Invalid preview ID is rejected: ' + path);
  }
  checks.push('http-preview-invalid-id-rejected');
} finally {
  if (server.exitCode === null) {
    const stopped = once(server, 'exit');
    server.kill('SIGTERM');
    await Promise.race([stopped, pause(5000)]);
    if (server.exitCode === null) server.kill('SIGKILL');
  }
  try {
    if (postID === undefined) {
      const leftover = await payload.find({ collection: 'posts', where: { slug: { equals: slug } }, limit: 1, overrideAccess: true });
      postID = leftover.docs[0]?.id;
    }
    if (ownerID === undefined) {
      const leftover = await payload.find({ collection: 'users', where: { email: { equals: email } }, limit: 1, overrideAccess: true });
      ownerID = leftover.docs[0]?.id;
    }
    if (profileEmpty) {
      await payload.db.pool.query('DELETE FROM _site_profile_v WHERE version_name = ANY($1::text[])', [[profileMarker, profileMarker + ' PRIVATE']]);
      const removed = await payload.db.pool.query('DELETE FROM site_profile WHERE name = ANY($1::text[])', [[profileMarker, profileMarker + ' PRIVATE']]);
      assert.ok((removed.rowCount ?? 0) <= 1, 'Delete only the newly created fixture global');
      assert.equal(Number((await payload.db.pool.query('SELECT count(*) n FROM site_profile')).rows[0].n), 0, 'Fixture global must be removed');
      assert.equal(Number((await payload.db.pool.query('SELECT count(*) n FROM _site_profile_v')).rows[0].n), 0, 'Fixture global versions must be removed');
    }
    for (const id of extraProjectIDs) await payload.delete({ collection: 'projects', id, overrideAccess: true });
    for (const id of extraPostIDs) await payload.delete({ collection: 'posts', id, overrideAccess: true });
    if (postID !== undefined) await payload.delete({ collection: 'posts', id: postID, overrideAccess: true });
    if (ownerID !== undefined) await payload.delete({ collection: 'users', id: ownerID, overrideAccess: true });
  } finally { await payload.destroy(); }
}
console.log(JSON.stringify({ result: 'PASS', scope: 'Next production HTTP/SSR with native Payload auth and DB; excludes browser and UAT', checks, fixturesRemoved: true, publicSSRObservations, measurementScope: 'One warm loopback GET per public route on the Vercel build machine with fixtures; not field or browser Web Vitals' }));
