import assert from 'node:assert/strict';
import { siteMedia, projectMedia } from '../src/config/site-media.ts';
import { spaceDefinitions, spacePath, contentHref } from '../src/config/spaces.ts';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { createServer } from 'node:net';
import { setTimeout as pause } from 'node:timers/promises';

if (process.env.VERCEL_ENV !== 'preview') throw new Error('Verification is restricted to the approved Preview build.');
const listener = createServer();
listener.listen(0, '127.0.0.1');
await once(listener, 'listening');
const address = listener.address();
assert.ok(address && typeof address !== 'string');
await new Promise((resolve, reject) => listener.close(error => error ? reject(error) : resolve()));
const base = 'http://127.0.0.1:' + address.port;
const server = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'start', '-H', '127.0.0.1', '-p', String(address.port)], {
  stdio: 'ignore', env: { ...process.env, NEXT_TELEMETRY_DISABLED: '1' },
});
let exited = false;
server.once('exit', () => { exited = true; });
const checks = [];
async function get(path) {
  const response = await fetch(base + path, { signal: AbortSignal.timeout(30000), redirect: 'manual' });
  return { response, text: await response.text() };
}
function clean(text) {
  assert.ok(!/Mẫu —|Hồ sơ mẫu|Mẫu giới thiệu|Bản xem thử có nội dung mẫu|\/thu-nghiem\//.test(text), 'No sample content or experimental links on public surfaces');
}
try {
  let ready = false;
  for (let attempt = 0; attempt < 60; attempt++) {
    if (exited) throw new Error('Next server exited before readiness');
    try { const result = await get('/__content-readiness-missing'); if (result.response.status === 404) { ready = true; break; } } catch {}
    await pause(500);
  }
  assert.ok(ready);
  for (const path of ['/', '/ve-son', '/lien-he', '/du-an', '/du-an/fido', '/bai-viet', '/bai-viet/Sinh%20vi%C3%AAn%20']) {
    const { response, text } = await get(path);
    assert.equal(response.status, 200, path); clean(text);
    assert.match(response.headers.get('x-robots-tag') || '', /noindex/);
    assert.ok(text.includes('Quang Sơn') || path === '/du-an/fido');
    assert.match(text, /<canvas[^>]*class="falling-leaves"[^>]*aria-hidden="true"/, 'Public page renders background leaves: ' + path);
    checks.push({ path, status: response.status });
  }
  const home = await get('/');
  const about = await get('/ve-son');
  assert.ok(!home.text.includes('studio-hello') && !home.text.includes('Vẫy tay chào'), 'Home no longer renders the wave greeting');
  assert.ok(about.text.includes('<h2>Mình có thể giúp những gì</h2>'), 'About uses the requested help heading');
  assert.ok(!about.text.includes('<h2>Những điều mình quan tâm</h2>'), 'About no longer renders the old heading');
  const resources = await get('/bai-viet');
  assert.ok(resources.text.includes('resource-page') && resources.text.includes('resource-grid'), 'Published articles use the resource layout');
  assert.ok(resources.text.includes('resource-jump') && resources.text.includes('id="video"'), 'Resource navigation and video section render');
  assert.ok(!/<iframe\b/.test(resources.text), 'Third-party video iframe is absent until a viewer opens it');
  const contact = await get('/lien-he');
  assert.ok(contact.text.includes('studio-contact-page') && contact.text.includes('contact-form'), 'Contact renders the real inbox form');
  for (const field of ['name', 'email', 'organization', 'topic', 'message', 'submissionID']) assert.ok(contact.text.includes('name="' + field + '"'), 'Contact field: ' + field);
  assert.ok(contact.text.includes('Facebook') && !contact.text.includes('disabled@son-space.invalid'), 'Contact only renders approved contact details');
  for (const path of ['/api/contact-messages?depth=0', '/api/contact-messages/1']) {
    const response = await fetch(base + path);
    assert.ok([401,403,404].includes(response.status), 'Guest cannot read inbox: ' + path);
  }
  const hero = home.text.match(/<section class="studio-hero"[\s\S]*?<\/section>/)?.[0];
  assert.ok(hero, 'Home starts with a dedicated hero section');
  const heroImageSources = Array.from(hero.matchAll(/<img\b[^>]*\bsrc="([^"]+)"/g), match => {
    const url = new URL(match[1].replaceAll('&amp;', '&'), base);
    return url.pathname === '/_next/image' ? url.searchParams.get('url') : url.pathname;
  });
  assert.ok(heroImageSources.includes(siteMedia.hero.src), 'Hero uses the approved full-bleed photo, with or without Next image optimization');
  assert.ok(hero.includes('studio-hero-summary') && hero.includes('studio-marquee'), 'Name and summary overlay the hero');
  assert.ok(hero.includes('Phát triển phần mềm · Quản trị rủi ro tài chính · Phát triển con người'), 'Hero keeps the approved summary from CMS');
  for (const layer of ['data-studio-hero-image', 'data-studio-hero-copy', 'data-studio-hero-name']) assert.ok(hero.includes(layer), 'Hero exposes independent scroll layers');
  assert.match(home.text, /<button[^>]*class="theme-control"[^>]*aria-label="[^"]+"[^>]*>[\s\S]*?<svg/, 'Theme uses a labelled icon button');
  assert.ok(!home.text.includes('<select aria-label="Giao diện"'), 'Old theme select is removed');
  assert.ok(!hero.includes('studio-intro') && !hero.includes('<button') && !hero.includes('studio-portrait'), 'Detailed introduction and calls to action stay below the hero');
  assert.ok(home.text.indexOf('class="studio-about"') > home.text.indexOf(hero), 'Introduction follows the hero');
  for (const removed of ['studio-marquee-control', 'studio-decor-control', 'studio-intro-seen']) {
    assert.ok(!home.text.includes(removed), 'Public home no longer renders old motion controls or cached intro gate: ' + removed);
  }
  assert.ok(home.text.includes("studioIntro='pending'"), 'Intro waits for document readiness');
  assert.ok(home.text.includes("studioIntro='playing'"), 'Intro has an explicit playback phase');
  for (const asset of Object.values(siteMedia)) {
    assert.ok(home.text.includes(asset.src), 'Home renders configured personal media');
    const response = await fetch(base + asset.src);
    assert.equal(response.status, 200, asset.src);
    assert.match(response.headers.get('content-type') || '', /image\/webp/);
    const bytes = new Uint8Array(await response.arrayBuffer());
    assert.equal(new TextDecoder().decode(bytes.slice(0,4)), 'RIFF');
    assert.equal(new TextDecoder().decode(bytes.slice(8,12)), 'WEBP');
  }
  for (const path of ['/fonts/Manrope.ttf','/fonts/NewsreaderItalic.ttf']) {
    const response = await fetch(base + path);
    assert.equal(response.status, 200, path);
    assert.ok((await response.arrayBuffer()).byteLength > 10000);
  }
  const profileResponse = await fetch(base + '/api/globals/site-profile?depth=0');
  assert.equal(profileResponse.status, 200);
  const profile = await profileResponse.json(); clean(JSON.stringify(profile));
  assert.equal(profile.name, 'Quang Sơn');
  assert.ok(profile.introduction.includes('lặn lội') && profile.introduction.includes('lắng nghe'));
  assert.ok(profile.approvedLinks.some(link => link.label === 'Facebook' && link.url === 'https://web.facebook.com/profile.php?id=61576088054147&sk=directory_category'));
  assert.ok(profile.approvedLinks.every(link => !/example\.(com|invalid)/.test(link.url)), 'No placeholder contact URLs');
  assert.ok(!profile.approvedLinks.some(link => /linkedin/i.test(link.label)), 'LinkedIn remains omitted until a real URL is supplied');
  const projectsResponse = await fetch(base + '/api/projects?depth=0&limit=100');
  assert.equal(projectsResponse.status, 200);
  const projects = await projectsResponse.json(); clean(JSON.stringify(projects));
  const fido = projects.docs.find(project => project.slug === 'fido');
  assert.ok(fido); assert.equal(fido.contribution, 'Thiết kế và gia công dự án.');
  assert.equal(fido.projectState, 'Dự án cá nhân');
  assert.deepEqual(profile.selectedProjects, [fido.id]);

  const postsResponse = await fetch(base + '/api/posts?depth=0&limit=100');
  assert.equal(postsResponse.status, 200);
  const posts = await postsResponse.json(); clean(JSON.stringify(posts));
  assert.ok(posts.docs.some(post => post.id === 9));
  assert.ok(!posts.docs.some(post => [89,90].includes(post.id)));
  const spacesResponse = await fetch(base + '/api/spaces?depth=0&limit=10');
  assert.equal(spacesResponse.status, 200);
  const spaces = (await spacesResponse.json()).docs;
  assert.equal(spaces.length, 3, 'Three published CMS spaces');
  assert.ok(home.text.includes('class="studio-spaces"'), 'Home exposes the three space entrances');
  const index = await get('/khong-gian'); assert.equal(index.response.status, 200); clean(index.text);
  assert.match(index.text, /<canvas[^>]*class="falling-leaves"[^>]*aria-hidden="true"/, 'Spaces index renders background leaves');
  checks.push({ path: '/khong-gian', status: 200 });
  for (const definition of spaceDefinitions) {
    const space = spaces.find(item => item.slug === definition.slug); assert.ok(space);
    const path = spacePath(space.slug);
    assert.ok(home.text.includes('href="' + path + '"') && index.text.includes('href="' + path + '"'));
    const landing = await get(path); assert.equal(landing.response.status, 200); clean(landing.text);
    assert.match(landing.text, /<canvas[^>]*class="falling-leaves"[^>]*aria-hidden="true"/, 'Space landing renders background leaves: ' + path);
    assert.ok(landing.text.includes('class="page space-page"'), 'Dedicated space template');
    checks.push({ path, status: 200 });
    for (const [kind, records, attribute] of [['bai-viet', posts.docs, 'data-post-id'], ['du-an', projects.docs, 'data-project-id']]) {
      const listing = await get('/' + kind + '?' + new URLSearchParams({ 'khong-gian': space.slug }));
      assert.equal(listing.response.status, 200);
      const renderedIDs = Array.from(listing.text.matchAll(new RegExp(attribute + '="(\\d+)"', 'g')), match => Number(match[1]));
      const eligible = records.filter(record => record.spaces?.includes(space.id));
      assert.ok(renderedIDs.every(id => eligible.some(record => record.id === id)), 'No records from another space: ' + kind);
      if (eligible.length) assert.ok(renderedIDs.length > 0, 'Assigned content appears in its space');
      if (kind === 'bai-viet') assert.ok(listing.text.includes('name="khong-gian" value="' + space.slug + '"'), 'Search retains the space');
      for (const record of eligible.slice(0, 1)) {
        const contextual = await fetch(base + contentHref(kind, record.slug, space.slug), { headers: { 'User-Agent': 'facebookexternalhit/1.1' } });
        assert.equal(contextual.status, 200);
        const html = await contextual.text();
        assert.ok(html.includes('href="/' + kind + '?khong-gian=' + space.slug + '"'), 'Back link retains context');
        const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
        assert.ok(canonical); assert.equal(new URL(canonical).search, '');
        assert.equal(new URL(canonical).pathname, '/' + kind + '/' + encodeURIComponent(record.slug), 'One canonical URL per content');
      }
    }
    const guestPreview = await get('/xem-truoc/khong-gian/' + space.id);
    assert.equal(guestPreview.response.status, 404, 'Space preview remains private');
    assert.ok(!/<canvas[^>]*class="falling-leaves"/.test(guestPreview.text), 'Private preview has no ambient canvas');
    const guestVersions = await fetch(base + '/api/spaces/versions?where[parent][equals]=' + space.id);
    assert.ok([401,403,404].includes(guestVersions.status));
  }
  for (const path of ['/khong-gian/khong-ton-tai', '/bai-viet?khong-gian=invalid', '/du-an?khong-gian=invalid', '/bai-viet?khong-gian=phat-trien-phan-mem&khong-gian=phat-trien-con-nguoi']) {
    assert.equal((await get(path)).response.status, 404, 'Invalid space is rejected: ' + path);
  }
  for (const path of [
    '/thu-nghiem/studio','/thu-nghiem/notebook',
    '/bai-viet/mau-tu-y-tuong-den-ban-chay-dau-tien','/bai-viet/mau-ghi-lai-mot-quyet-dinh-thiet-ke',
    '/du-an/mau-khong-gian-ghi-chep','/du-an/mau-bang-dieu-hanh-cong-viec','/du-an/mau-danh-muc-san-pham',
    '/xem-truoc/9',
  ]) {
    const result = await get(path);
    assert.equal(result.response.status, 404, path);
    checks.push({ path, status: result.response.status });
  }
  const versions = await fetch(base + '/api/globals/site-profile/versions');
  assert.ok([403,404].includes(versions.status), 'Guest cannot read profile versions');
  const image = await fetch(base + projectMedia.fido.src);
  assert.equal(image.status, 200);
  assert.match(image.headers.get('content-type') || '', /image\/png/);
  const imageBytes = new Uint8Array(await image.arrayBuffer());
  assert.deepEqual(Array.from(imageBytes.slice(0,8)), [137,80,78,71,13,10,26,10]);
  console.log(JSON.stringify({ result: 'PASS', scope: 'Read-only Next production HTTP/SSR after real content update; no fixture writes, browser/UAT or Production release',
    checks, profile: 'Quang Sơn', selectedProjectID: fido.id, facebook: true, linkedInOmitted: true, fidoImage: true, personalMedia: true, localFonts: true, motionControlsRemoved: true, introReadinessGate: true,
    homeWaveRemoved: true, aboutHelpHeading: true, fullBleedHeroStructure: true, heroScrollLayers: true, themeIcon: true, approvedHeroSummary: true, contentSpaces: { published: 3, serverFilters: true, contextAndCanonical: true, privatePreview: true }, contactFormSSR: true, inboxGuestReadDenied: true, removedSeedPostIDs: [89,90], removedSeedProjectIDs: [15,16,17] }));
} finally {
  if (!exited) {
    const closed = once(server, 'exit'); server.kill('SIGTERM');
    await Promise.race([closed, pause(5000)]);
    if (!exited) server.kill('SIGKILL');
  }
}
