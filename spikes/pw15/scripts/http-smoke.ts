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
let ownerID: string | number | undefined;
let postID: string | number | undefined;
let cookie = '';
const extraPostIDs: (string | number)[] = [];

async function request(path: string, options: { method?: string; data?: unknown; owner?: boolean } = {}) {
  const headers: Record<string, string> = {};
  if (options.data !== undefined) headers['Content-Type'] = 'application/json';
  if (options.owner) headers.Cookie = cookie;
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
  checks.push('http-published-renderer-escapes-code');
  checks.push('http-unicode-whitespace-and-literal-percent-slug');

  const edited = await request('/api/posts/' + postID + '?draft=true', { method: 'PATCH', owner: true,
    data: { title: changedTitle, _status: 'draft' } });
  assert.equal(edited.status, 200, 'Save updated draft through REST');
  const oldPublicHTML = await (await request('/bai-viet/' + encodeURIComponent(slug))).text();
  assert.ok(oldPublicHTML.includes(originalTitle) && !oldPublicHTML.includes(changedTitle));
  const newPreviewHTML = await (await request('/xem-truoc/' + postID, { owner: true })).text();
  assert.ok(newPreviewHTML.includes(changedTitle));
  const versions = await request('/api/posts/versions');
  assert.equal(versions.status, 403, 'Guest cannot read versions');
  const deniedWrite = await request('/api/posts/' + postID, { method: 'PATCH', data: { title: 'Denied' } });
  assert.equal(deniedWrite.status, 403, 'Guest cannot update');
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
    for (const id of extraPostIDs) await payload.delete({ collection: 'posts', id, overrideAccess: true });
    if (postID !== undefined) await payload.delete({ collection: 'posts', id: postID, overrideAccess: true });
    if (ownerID !== undefined) await payload.delete({ collection: 'users', id: ownerID, overrideAccess: true });
  } finally { await payload.destroy(); }
}
console.log(JSON.stringify({ result: 'PASS', scope: 'Next production HTTP/SSR with native Payload auth and DB; excludes browser and UAT', checks, fixturesRemoved: true }));
