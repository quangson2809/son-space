import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { mkdir, writeFile } from 'node:fs/promises';
import { performance } from 'node:perf_hooks';
import { CreateBucketCommand, HeadBucketCommand, HeadObjectCommand, GetObjectCommand, ListObjectsV2Command, DeleteObjectCommand, S3Client } from '@aws-sdk/client-s3';
import { createLocalReq, getPayload } from 'payload';
import config from '../src/payload.config';
import './require-preview';

assert.equal(process.env.MEDIA_PREVIEW_JOB, '1', 'Explicit Preview media verification required');
assert.ok(process.env.SUPABASE_S3_ACCESS_KEY_ID && process.env.SUPABASE_S3_SECRET_ACCESS_KEY, 'Preview storage credentials required');
const payload = await getPayload({ config });
const runID = randomUUID(), label = 'MEDIA TRANSACTION FIXTURE ' + runID;
const Bucket = 'son-space-media-preview';
const client = new S3Client({
  endpoint: 'https://uozuwvafdlpdupuzgtnb.storage.supabase.co/storage/v1/s3',
  region: 'ap-southeast-1', forcePathStyle: true,
  requestChecksumCalculation: 'WHEN_REQUIRED', responseChecksumValidation: 'WHEN_REQUIRED',
  credentials: { accessKeyId: process.env.SUPABASE_S3_ACCESS_KEY_ID!, secretAccessKey: process.env.SUPABASE_S3_SECRET_ACCESS_KEY! },
});
const png = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAABAAAAAMCAYAAABr5z2BAAAAF0lEQVR4nGM4NlvjPyWYYdSAUQOGhwEAfWjmEKqiCZAAAAAASUVORK5CYII=', 'base64');
const checks: string[] = [], timings: { operation: string; ms: number }[] = [];
const ownKeys = new Set<string>();
let transactionID: string | number | null = null, bucketReady = false, stage = 'initialization';
const imageBody = (id: number) => ({ root: { type: 'root', version: 1, format: '' as const, indent: 0, direction: null,
  children: [{ type: 'paragraph', version: 1, children: [{ type: 'text', text: label, format: 0, version: 1 }] },
    { type: 'upload', version: 3, format: '', relationTo: 'media', value: id, fields: {} }] } });
const fingerprint = async () => (await payload.db.pool.query(`select jsonb_build_object(
  'posts',(select md5(coalesce(jsonb_agg(to_jsonb(t) order by id)::text,'[]')) from posts t),
  'versions',(select md5(coalesce(jsonb_agg(to_jsonb(t) order by id)::text,'[]')) from _posts_v t),
  'projects',(select md5(coalesce(jsonb_agg(to_jsonb(t) order by id)::text,'[]')) from projects t),
  'spaces',(select md5(coalesce(jsonb_agg(to_jsonb(t) order by id)::text,'[]')) from spaces t),
  'profile',(select md5(coalesce(jsonb_agg(to_jsonb(t) order by id)::text,'[]')) from site_profile t),
  'users',(select md5(coalesce(jsonb_agg(to_jsonb(t) order by id)::text,'[]')) from users t),
  'media',(select md5(coalesce(jsonb_agg(to_jsonb(t) order by id)::text,'[]')) from media t),
  'inbox',(select md5(coalesce(jsonb_agg(to_jsonb(t) order by id)::text,'[]')) from contact_messages t)) as value`)).rows[0].value;
async function cleanup() {
  if (transactionID) { await payload.db.rollbackTransaction(transactionID); transactionID = null; }
  if (!bucketReady) return;
  // S3 is not transactional. Remove only this run's uniquely named temporary files.
  const objects = await client.send(new ListObjectsV2Command({ Bucket, Prefix: 'images/' }));
  for (const object of objects.Contents || []) if (object.Key?.includes(runID)) ownKeys.add(object.Key);
  for (const Key of ownKeys) {
    assert.ok(Key.startsWith('images/') && Key.includes(runID));
    await client.send(new DeleteObjectCommand({ Bucket, Key }));
  }
}
const before = await fingerprint();
try {
  stage = 'media RLS';
  const security = (await payload.db.pool.query("select relrowsecurity,has_table_privilege('anon',oid,'SELECT') as anon_read,has_table_privilege('authenticated',oid,'SELECT') as authenticated_read from pg_class where relnamespace='public'::regnamespace and relname='media'")).rows[0];
  assert.ok(security.relrowsecurity && !security.anon_read && !security.authenticated_read);
  stage = 'S3 HeadBucket';
  try { await client.send(new HeadBucketCommand({ Bucket })); }
  catch (error) {
    if ((error as { $metadata?: { httpStatusCode?: number } }).$metadata?.httpStatusCode !== 404) throw error;
    stage = 'S3 CreateBucket';
    await client.send(new CreateBucketCommand({ Bucket }));
  }
  bucketReady = true;
  checks.push('S3 credentials work; private bucket available; media RLS and direct-table grants unchanged');
  const owner = (await payload.find({ collection: 'users', limit: 1, depth: 0 })).docs[0]; assert.ok(owner);
  const user = { ...owner, collection: 'users' as const };
  transactionID = await payload.db.beginTransaction(); assert.ok(transactionID);
  const activeTransaction = transactionID;
  const ownerReq = () => createLocalReq({ user, req: { transactionID: activeTransaction } }, payload);
  const guestReq = () => createLocalReq({ req: { transactionID: activeTransaction } }, payload);
  const upload = async (suffix: string) => {
    const start = performance.now();
    const image = await payload.create({ collection: 'media', req: await ownerReq(), user, overrideAccess: false,
      data: { alt: label, caption: 'Temporary storage verification' },
      file: { data: png, name: 'fixture-' + runID + suffix + '.png', mimetype: 'image/png', size: png.length } });
    timings.push({ operation: 'Native Payload upload ' + suffix, ms: Math.round(performance.now() - start) });
    assert.equal(image.isPublic, false); assert.equal(image.width, 16); assert.equal(image.height, 12);
    assert.ok(image.filename && image.url?.includes('/api/media/file/'));
    const Key = [image.prefix, image._objectKey, image.filename].filter(Boolean).join('/');
    ownKeys.add(Key);
    const stored = await client.send(new GetObjectCommand({ Bucket, Key }));
    assert.deepEqual(Buffer.from(await stored.Body!.transformToByteArray()), png);
    const direct = await fetch('https://uozuwvafdlpdupuzgtnb.supabase.co/storage/v1/object/public/' + Bucket + '/' + Key,
      { signal: AbortSignal.timeout(15000) });
    await direct.arrayBuffer();
    assert.ok([400, 401, 403, 404].includes(direct.status), 'Private bucket denies direct public file access');
    return image;
  };
  stage = 'upload';
  const image = await upload('-first');
  assert.equal((await payload.find({ collection: 'media', req: await guestReq(), overrideAccess: false, where: { id: { equals: image.id } } })).totalDocs, 0);
  checks.push('Real PNG uploaded through native Payload adapter; dimensions and S3 bytes match; private guest metadata and direct public storage access denied');
  stage = 'draft';
  const draft = await payload.create({ collection: 'posts', req: await ownerReq(), user, overrideAccess: false, draft: true,
    data: { title: label, slug: 'media-fixture-' + runID, excerpt: label, body: imageBody(image.id), coverImage: image.id, _status: 'draft' } });
  const reopened = await payload.findByID({ collection: 'posts', id: draft.id, req: await ownerReq(), user, overrideAccess: false, draft: true, depth: 1 });
  assert.equal(typeof reopened.coverImage === 'object' && reopened.coverImage?.id, image.id);
  assert.ok(JSON.stringify(reopened.body).includes(image.filename!), 'Saved body upload is populated');
  assert.equal((await payload.find({ collection: 'posts', req: await guestReq(), overrideAccess: false, where: { id: { equals: draft.id } } })).totalDocs, 0);
  checks.push('Native draft saved and reopened with real inline image and cover; guest cannot read draft');
  stage = 'publication in uncommitted transaction';
  await payload.update({ collection: 'posts', id: draft.id, req: await ownerReq(), user, overrideAccess: false, data: { _status: 'published' } });
  assert.equal((await payload.findByID({ collection: 'media', id: image.id, req: await guestReq(), overrideAccess: false })).isPublic, true);
  const published = await payload.findByID({ collection: 'posts', id: draft.id, req: await guestReq(), overrideAccess: false, draft: false, depth: 1 });
  assert.equal(typeof published.coverImage === 'object' && published.coverImage?.id, image.id);
  assert.ok(JSON.stringify(published.body).includes(image.filename!));
  // An independent connection cannot see the uncommitted post or image publication.
  assert.equal(Number((await payload.db.pool.query('select count(*) from posts where id=$1', [draft.id])).rows[0].count), 0);
  assert.equal(Number((await payload.db.pool.query('select count(*) from media where id=$1', [image.id])).rows[0].count), 0);
  checks.push('Publish hook exposes referenced image to native guest in the same transaction; independent connection never sees fixture post or image');
  stage = 'later draft';
  const next = await upload('-next');
  await payload.update({ collection: 'posts', id: draft.id, req: await ownerReq(), user, overrideAccess: false, draft: true,
    data: { coverImage: next.id, body: imageBody(next.id), _status: 'draft' } });
  const unchanged = await payload.findByID({ collection: 'posts', id: draft.id, req: await guestReq(), overrideAccess: false, draft: false, depth: 1 });
  assert.equal(typeof unchanged.coverImage === 'object' && unchanged.coverImage?.id, image.id);
  assert.equal((await payload.find({ collection: 'media', req: await guestReq(), overrideAccess: false, where: { id: { equals: next.id } } })).totalDocs, 0);
  checks.push('Later draft preserves published cover while new image remains private');
  stage = 'rollback and cleanup';
  await cleanup();
  for (const Key of ownKeys) await assert.rejects(client.send(new HeadObjectCommand({ Bucket, Key })), error =>
    (error as { $metadata?: { httpStatusCode?: number } }).$metadata?.httpStatusCode === 404);
  assert.deepEqual(await fingerprint(), before, 'Original content, versions, users and media unchanged');
  checks.push('Database fixtures rolled back; only this run S3 files removed; original content fingerprint unchanged');
  const receipt = { result: 'PASS', source: process.env.VERCEL_GIT_COMMIT_SHA, bucket: Bucket, checks, timings,
    browser: 'NOT_RUN; native Local API and real S3 bytes verified; no browser/editor-click, REST file delivery or device performance claim',
    writes: 'Private bucket retained; temporary native media/post changes rolled back in one database transaction, exact temporary S3 objects deleted; no password login or public committed post' };
  await mkdir('.next/media-receipt', { recursive: true });
  await writeFile('.next/media-receipt/receipt.json', JSON.stringify(receipt, null, 2));
  await writeFile('.next/media-receipt/index.html', '<!doctype html><meta name="robots" content="noindex,nofollow"><meta charset="utf-8"><p>Transactional media verification receipt.</p>');
  for (const check of checks) console.log('MEDIA_TRANSACTION_CHECK ' + check);
  for (const timing of timings) console.log('MEDIA_TRANSACTION_TIMING ' + JSON.stringify(timing));
  console.log('MEDIA_TRANSACTION_RESULT ' + JSON.stringify({ ...receipt, checks: undefined, timings: undefined }));
} catch (error) {
  const detail = error as { name?: string; status?: number; $metadata?: { httpStatusCode?: number } };
  throw new Error('Media verification failed at ' + stage + '; ' + (detail.name || 'Error') + '; status=' + (detail.status || detail.$metadata?.httpStatusCode || 'unknown'));
} finally {
  try { await cleanup(); }
  finally { client.destroy(); await payload.destroy(); }
}
