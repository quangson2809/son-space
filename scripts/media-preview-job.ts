import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { createServer } from 'node:net';
import { setTimeout as pause } from 'node:timers/promises';
import { mkdir, writeFile } from 'node:fs/promises';
import { performance } from 'node:perf_hooks';
import { CreateBucketCommand, HeadBucketCommand, HeadObjectCommand, GetObjectCommand, ListObjectsV2Command, DeleteObjectCommand, S3Client } from '@aws-sdk/client-s3';
import { getPayload } from 'payload';
import config from '../src/payload.config';
import './require-preview';

assert.equal(process.env.MEDIA_PREVIEW_JOB, '1', 'Explicit Preview media verification required');
assert.ok(process.env.SUPABASE_S3_ACCESS_KEY_ID && process.env.SUPABASE_S3_SECRET_ACCESS_KEY, 'Preview storage credentials required');
const payload = await getPayload({ config });
const runID = randomUUID(), label = 'MEDIA LIVE FIXTURE ' + runID, slug = 'media-fixture-' + runID;
const Bucket = 'son-space-media-preview';
const client = new S3Client({
  endpoint: 'https://uozuwvafdlpdupuzgtnb.storage.supabase.co/storage/v1/s3',
  region: 'ap-southeast-1', forcePathStyle: true,
  requestChecksumCalculation: 'WHEN_REQUIRED', responseChecksumValidation: 'WHEN_REQUIRED',
  credentials: { accessKeyId: process.env.SUPABASE_S3_ACCESS_KEY_ID!, secretAccessKey: process.env.SUPABASE_S3_SECRET_ACCESS_KEY! },
});
const png = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAABAAAAAMCAYAAABr5z2BAAAAF0lEQVR4nGM4NlvjPyWYYdSAUQOGhwEAfWjmEKqiCZAAAAAASUVORK5CYII=', 'base64');
const otherPNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAABAAAAAMCAYAAABr5z2BAAAAF0lEQVR4nGNwa6/4TwlmGDVg1IDhYQAAEVazEGoamVwAAAAASUVORK5CYII=', 'base64');
const checks: string[] = [], timings: { path: string; method: string; status: number; ms: number }[] = [];
let server: ReturnType<typeof spawn> | undefined, cookie = '', base = '', bucketReady = false, cleanupComplete = false;
const imageBody = (id: number) => ({ root: { type: 'root', version: 1, format: '' as const, indent: 0, direction: null,
  children: [{ type: 'paragraph', version: 1, children: [{ type: 'text', text: label, format: 0, version: 1 }] },
    { type: 'upload', version: 3, format: '', relationTo: 'media', value: id, fields: {} }] } });
const fingerprint = async () => (await payload.db.pool.query("select jsonb_build_object(" +
  "'posts',(select md5(coalesce(jsonb_agg(to_jsonb(t) order by id)::text,'[]')) from posts t)," +
  "'postVersions',(select md5(coalesce(jsonb_agg(to_jsonb(t) order by id)::text,'[]')) from _posts_v t)," +
  "'projects',(select md5(coalesce(jsonb_agg(to_jsonb(t) order by id)::text,'[]')) from projects t)," +
  "'spaces',(select md5(coalesce(jsonb_agg(to_jsonb(t) order by id)::text,'[]')) from spaces t)," +
  "'profile',(select md5(coalesce(jsonb_agg(to_jsonb(t) order by id)::text,'[]')) from site_profile t)," +
  "'users',(select md5(coalesce(jsonb_agg(to_jsonb(t)-'updated_at'-'login_attempts'-'lock_until' order by id)::text,'[]')) from users t)," +
  "'media',(select md5(coalesce(jsonb_agg(to_jsonb(t) order by id)::text,'[]')) from media t)," +
  "'inbox',(select md5(coalesce(jsonb_agg(to_jsonb(t) order by id)::text,'[]')) from contact_messages t)) as value")).rows[0].value;
const before = await fingerprint();
function json(buffer: Buffer): Record<string, unknown> {
  const value: unknown = JSON.parse(buffer.toString());
  assert.ok(value && typeof value === 'object' && !Array.isArray(value));
  return value as Record<string, unknown>;
}
function docID(buffer: Buffer): number {
  const value = json(buffer).doc;
  assert.ok(value && typeof value === 'object' && 'id' in value && typeof value.id === 'number');
  return value.id;
}
async function request(path: string, options: RequestInit = {}, owner = false) {
  const start = performance.now(), headers = new Headers(options.headers);
  if (owner) headers.set('Cookie', cookie);
  const response = await fetch(base + path, { ...options, headers, redirect: 'manual', signal: AbortSignal.timeout(60000) });
  const buffer = Buffer.from(await response.arrayBuffer());
  timings.push({ path, method: options.method || 'GET', status: response.status, ms: Math.round(performance.now() - start) });
  return { response, buffer };
}
async function cleanupFixtures() {
  const posts = await payload.find({ collection: 'posts', where: { slug: { equals: slug } }, limit: 1, depth: 0, overrideAccess: true });
  for (const post of posts.docs) await payload.delete({ collection: 'posts', id: post.id, overrideAccess: true });
  const images = await payload.find({ collection: 'media', where: { alt: { equals: label } }, limit: 10, depth: 0, overrideAccess: true });
  for (const image of images.docs) await payload.delete({ collection: 'media', id: image.id, overrideAccess: true });
  if (bucketReady) {
    const objects = await client.send(new ListObjectsV2Command({ Bucket, Prefix: 'images/' }));
    for (const object of objects.Contents || []) if (object.Key?.includes(runID)) {
      await client.send(new DeleteObjectCommand({ Bucket, Key: object.Key }));
    }
  }
  cleanupComplete = true;
}
try {
  const security = (await payload.db.pool.query("select relrowsecurity,has_table_privilege('anon',oid,'SELECT') as anon_read,has_table_privilege('authenticated',oid,'SELECT') as authenticated_read from pg_class where relnamespace='public'::regnamespace and relname='media'")).rows[0];
  assert.ok(security.relrowsecurity && !security.anon_read && !security.authenticated_read);
  try { await client.send(new HeadBucketCommand({ Bucket })); }
  catch (error) {
    if ((error as { $metadata?: { httpStatusCode?: number } }).$metadata?.httpStatusCode !== 404) throw new Error('S3 bucket authentication failed');
    await client.send(new CreateBucketCommand({ Bucket }));
  }
  bucketReady = true;
  checks.push('S3 authenticated and private bucket available; RLS/direct table grants preserved');
  const listener = createServer().listen(0, '127.0.0.1'); await once(listener, 'listening');
  const address = listener.address(); assert.ok(address && typeof address !== 'string');
  base = 'http://127.0.0.1:' + address.port;
  await new Promise<void>(resolve => listener.close(() => resolve()));
  server = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'start', '-H', '127.0.0.1', '-p', String(address.port)],
    { stdio: 'ignore', env: { ...process.env, NEXT_TELEMETRY_DISABLED: '1' } });
  let ready = false;
  for (let attempt = 0; attempt < 60; attempt++) {
    try { if ((await fetch(base + '/__media-readiness')).status === 404) { ready = true; break; } }
    catch (error) { if (server.exitCode !== null) throw error; }
    await pause(500);
  }
  assert.ok(ready);
  assert.ok(process.env.PW15_OWNER_EMAIL && process.env.PW15_OWNER_PASSWORD, 'Existing owner credentials required; no account reset');
  const login = await request('/api/users/login', { method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: process.env.PW15_OWNER_EMAIL, password: process.env.PW15_OWNER_PASSWORD }) });
  assert.equal(login.response.status, 200, 'Existing owner login');
  cookie = login.response.headers.getSetCookie().map(value => value.split(';')[0]).join('; '); assert.ok(cookie);
  const loginUser = json(login.buffer).user;
  assert.ok(loginUser && typeof loginUser === 'object' && 'id' in loginUser && typeof loginUser.id === 'number');
  const user = { ...(await payload.findByID({ collection: 'users', id: loginUser.id, overrideAccess: true })), collection: 'users' as const };
  const upload = async (suffix: string, bytes: Buffer) => {
    const form = new FormData();
    form.set('_payload', JSON.stringify({ alt: label, caption: 'Temporary upload verification' }));
    form.set('file', new Blob([new Uint8Array(bytes)], { type: 'image/png' }), 'fixture-' + runID + suffix + '.png');
    const result = await request('/api/media', { method: 'POST', body: form }, true);
    assert.equal(result.response.status, 201, 'Native multipart media upload');
    const image = await payload.findByID({ collection: 'media', id: docID(result.buffer), user, overrideAccess: false });
    assert.equal(image.isPublic, false); assert.equal(image.width, 16); assert.equal(image.height, 12);
    assert.ok(image.filename && image.url?.includes('/api/media/file/'));
    return image;
  };
  const image = await upload('-first', png);
  assert.ok(image.url && image.filename);
  const filePath = new URL(image.url, base).pathname;
  const Key = [image.prefix, image._objectKey, image.filename].filter(Boolean).join('/');
  const stored = await client.send(new GetObjectCommand({ Bucket, Key }));
  assert.deepEqual(Buffer.from(await stored.Body!.transformToByteArray()), png);
  assert.deepEqual((await request(filePath, {}, true)).buffer, png);
  assert.ok([403, 404].includes((await request(filePath)).response.status), 'Guest cannot read unpublished file');
  assert.ok([403, 404].includes((await request('/api/media/' + image.id)).response.status), 'Guest cannot read unpublished metadata');
  const direct = await fetch('https://uozuwvafdlpdupuzgtnb.supabase.co/storage/v1/object/public/' + Bucket + '/' + Key, { signal: AbortSignal.timeout(15000) });
  assert.ok([400, 401, 403, 404].includes(direct.status), 'Bucket must not expose private objects');
  await direct.arrayBuffer();
  checks.push('Native multipart upload, dimensions, S3 and owner byte-for-byte reads; guest/private bucket denied');
  const draft = await request('/api/posts?draft=true', { method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title: label, slug, excerpt: label, body: imageBody(image.id), coverImage: image.id, _status: 'draft' }) }, true);
  assert.equal(draft.response.status, 201, 'Create draft with real cover and body image');
  const postID = docID(draft.buffer);
  const reopened = await request('/api/posts/' + postID + '?draft=true&depth=1', {}, true);
  assert.equal(reopened.response.status, 200);
  assert.ok(reopened.buffer.toString().includes(image.filename), 'Saved draft has populated real image');
  assert.equal((await request('/bai-viet/' + slug)).response.status, 404, 'Draft post remains private');
  const preview = await request('/xem-truoc/' + postID, {}, true);
  assert.equal(preview.response.status, 200);
  assert.ok((preview.buffer.toString().match(/<img\b[^>]*>/g) || []).filter(tag => tag.includes(image.filename!)).length >= 2, 'Preview renders actual cover and inline image');
  checks.push('Real image inserted into draft body and cover, saved/reopened, owner preview HTML and guest draft denial');
  const published = await request('/api/posts/' + postID, { method: 'PATCH', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ _status: 'published' }) }, true);
  assert.equal(published.response.status, 200);
  const publicMetadata = await request('/api/media/' + image.id);
  assert.equal(publicMetadata.response.status, 200); assert.equal(json(publicMetadata.buffer).isPublic, true);
  const publicFile = await request(filePath);
  assert.equal(publicFile.response.status, 200); assert.deepEqual(publicFile.buffer, png);
  const page = await request('/bai-viet/' + slug);
  assert.equal(page.response.status, 200);
  assert.ok((page.buffer.toString().match(/<img\b[^>]*>/g) || []).filter(tag => tag.includes(image.filename!)).length >= 2, 'Published webpage renders real cover and inline image');
  checks.push('Publish opens referenced image; guest file bytes match and public webpage renders both image elements');
  const next = await upload('-next', otherPNG); assert.ok(next.url);
  const nextDraft = await request('/api/posts/' + postID + '?draft=true', { method: 'PATCH', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ _status: 'draft', coverImage: next.id, body: imageBody(next.id) }) }, true);
  assert.equal(nextDraft.response.status, 200);
  const publicPost = await request('/api/posts/' + postID + '?draft=false&depth=1');
  assert.equal(publicPost.response.status, 200);
  const cover = json(publicPost.buffer).coverImage;
  assert.ok(cover && typeof cover === 'object' && 'id' in cover && cover.id === image.id, 'New draft preserves published cover');
  assert.ok([403, 404].includes((await request(new URL(next.url, base).pathname)).response.status), 'Next draft file remains private');
  assert.deepEqual((await request(filePath)).buffer, png);
  checks.push('Later draft preserves original published image; replacement image remains private');
  const overwrite = new FormData(); overwrite.set('_payload', JSON.stringify({ alt: label }));
  overwrite.set('file', new Blob([new Uint8Array(otherPNG)], { type: 'image/png' }), 'fixture-' + runID + '-overwrite.png');
  assert.equal((await request('/api/media/' + image.id, { method: 'PATCH', body: overwrite }, true)).response.status, 400, 'Published file cannot be overwritten');
  assert.deepEqual((await request(filePath)).buffer, png);
  checks.push('Published file overwrite denied without changing bytes');
  await cleanupFixtures();
  assert.equal((await request('/bai-viet/' + slug)).response.status, 404);
  await assert.rejects(client.send(new HeadObjectCommand({ Bucket, Key })), error =>
    (error as { $metadata?: { httpStatusCode?: number } }).$metadata?.httpStatusCode === 404);
  const logout = await request('/api/users/logout', { method: 'POST' }, true);
  assert.equal(logout.response.status, 200, 'Diagnostic session logout'); cookie = '';
  assert.deepEqual(await fingerprint(), before, 'Existing content, versions, account credentials and media preserved');
  checks.push('Exact fixture post/media/object cleanup; original content fingerprint preserved; diagnostic session logged out');
  const receipt = { result: 'PASS', source: process.env.VERCEL_GIT_COMMIT_SHA, bucket: Bucket, checks, timings,
    browser: 'NOT_RUN; native multipart/REST, Next SSR HTML and bytes verified; no visual/editor-click or device performance claim',
    writes: 'Only labelled disposable fixture post/images and a temporary native owner session; private bucket retained for CMS use' };
  await mkdir('.next/media-receipt', { recursive: true });
  await writeFile('.next/media-receipt/receipt.json', JSON.stringify(receipt, null, 2));
  await writeFile('.next/media-receipt/index.html', '<!doctype html><meta name="robots" content="noindex,nofollow"><meta charset="utf-8"><p>Native media verification receipt, not the website.</p>');
  for (const check of checks) console.log('MEDIA_LIVE_CHECK ' + check);
  for (const timing of timings) console.log('MEDIA_LIVE_TIMING ' + JSON.stringify(timing));
  console.log('MEDIA_LIVE_RESULT ' + JSON.stringify({ ...receipt, checks: undefined, timings: undefined }));
} finally {
  try { if (!cleanupComplete) await cleanupFixtures(); }
  finally {
    if (cookie && server) {
      try { await request('/api/users/logout', { method: 'POST' }, true); }
      catch { console.log('MEDIA_LIVE_LOGOUT not confirmed; no account-wide logout attempted'); }
    }
    if (server) { server.kill('SIGTERM'); await Promise.race([once(server, 'exit'), pause(3000)]); }
    client.destroy();
    await payload.destroy();
  }
}
