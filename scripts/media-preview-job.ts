import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { mkdirSync, writeFileSync } from 'node:fs';
import { CreateBucketCommand, HeadBucketCommand, HeadObjectCommand, GetObjectCommand, S3Client } from '@aws-sdk/client-s3';
import { createLocalReq, getPayload } from 'payload';
import config from '../src/payload.config';
import './require-preview';

if (process.env.MEDIA_PREVIEW_JOB !== '1') throw new Error('Explicit Preview media verification required.');
const payload = await getPayload({ config });
const checks: string[] = [];
const marker = 'MEDIA FIXTURE ' + randomUUID();
let transactionID: string | number | null = null;
let uploadedID: number | undefined;
const fingerprint = async () => (await payload.db.pool.query(`select jsonb_build_object(
  'posts',(select md5(coalesce(jsonb_agg(to_jsonb(t)-'cover_image_id' order by id)::text,'[]')) from posts t),
  'versions',(select md5(coalesce(jsonb_agg(to_jsonb(t)-'version_cover_image_id' order by id)::text,'[]')) from _posts_v t),
  'projects',(select md5(coalesce(jsonb_agg(to_jsonb(t) order by id)::text,'[]')) from projects t),
  'profile',(select md5(coalesce(jsonb_agg(to_jsonb(t) order by id)::text,'[]')) from site_profile t),
  'users',(select md5(coalesce(jsonb_agg(to_jsonb(t) order by id)::text,'[]')) from users t),
  'inbox',(select md5(coalesce(jsonb_agg(to_jsonb(t) order by id)::text,'[]')) from contact_messages t)) as fingerprint`)).rows[0].fingerprint;
try {
  const before = await fingerprint();
  await payload.db.migrate();
  assert.deepEqual(await fingerprint(), before);
  const security = (await payload.db.pool.query(`select relrowsecurity,
    has_table_privilege('anon',oid,'SELECT') as anon_read,has_table_privilege('authenticated',oid,'SELECT') as authenticated_read
    from pg_class where relnamespace='public'::regnamespace and relname='media'`)).rows[0];
  assert.ok(security.relrowsecurity && !security.anon_read && !security.authenticated_read);
  checks.push('native additive media migration and RLS/revoke; original content and versions preserved');
  const owner = (await payload.find({ collection: 'users', limit: 1 })).docs[0]; assert.ok(owner);
  const user = { ...owner, collection: 'users' as const };
  const outsider = await createLocalReq({}, payload);
  await assert.rejects(payload.create({ collection: 'media', req: outsider, overrideAccess: false, data: { alt: marker } }));
  transactionID = await payload.db.beginTransaction(); assert.ok(transactionID);
  const req = await createLocalReq({ user, req: { transactionID } }, payload);
  const guest = await createLocalReq({ req: { transactionID } }, payload);
  // Metadata fixture chỉ tồn tại trong transaction; không giả lập file S3 đã tải thành công.
  const image = await payload.db.create({ collection: 'media', req, data: {
    alt: marker, filename: marker.replaceAll(' ', '-') + '.png', mimeType: 'image/png', isPublic: false,
    createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
  } });
  const imageID = Number(image.id);
  assert.equal((await payload.find({ collection: 'media', req: guest, overrideAccess: false, where: { id: { equals: imageID } } })).totalDocs, 0);
  assert.equal((await payload.findByID({ collection: 'media', id: imageID, req, user, overrideAccess: false })).alt, marker);
  const body = { root: { type: 'root', version: 1, format: '' as const, indent: 0, direction: null,
    children: [{ type: 'paragraph', version: 1, children: [{ type: 'text', text: marker, format: 0, version: 1 }] },
      { type: 'upload', version: 3, format: '', relationTo: 'media', value: imageID, fields: {} }] } };
  const post = await payload.create({ collection: 'posts', req, user, overrideAccess: false, draft: true,
    data: { title: marker, slug: 'media-' + randomUUID(), excerpt: marker, body, coverImage: imageID, _status: 'draft' } });
  assert.equal((await payload.findByID({ collection: 'media', id: imageID, req, user, overrideAccess: false })).isPublic, false);
  await payload.update({ collection: 'posts', id: post.id, req, user, overrideAccess: false, data: { _status: 'published' } });
  const publicImage = await payload.findByID({ collection: 'media', id: imageID, req: guest, overrideAccess: false });
  assert.equal(publicImage.isPublic, true);
  const publicPost = await payload.findByID({ collection: 'posts', id: post.id, req: guest, overrideAccess: false, draft: false, depth: 1 });
  assert.ok(publicPost.coverImage && typeof publicPost.coverImage === 'object');
  assert.equal(publicPost.coverImage.alt, marker);
  const second = await payload.db.create({ collection: 'media', req, data: { alt: marker + ' PRIVATE', filename: randomUUID() + '.png', mimeType: 'image/png', isPublic: false, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() } });
  await payload.update({ collection: 'posts', id: post.id, req, user, overrideAccess: false, draft: true,
    data: { coverImage: Number(second.id), _status: 'draft' } });
  const unchanged = await payload.findByID({ collection: 'posts', id: post.id, req: guest, overrideAccess: false, draft: false, depth: 1 });
  assert.equal(typeof unchanged.coverImage === 'object' && unchanged.coverImage?.id, imageID);
  assert.equal((await payload.find({ collection: 'media', req: guest, overrideAccess: false, where: { id: { equals: Number(second.id) } } })).totalDocs, 0);
  await payload.db.rollbackTransaction(transactionID); transactionID = null;
  checks.push('native owner/guest access; draft images private; publish exposes referenced cover/body image; later draft preserves public image; fixtures rolled back');
  let liveUpload = 'BLOCKED: add Preview S3 access key and secret to verify actual upload';
  if (process.env.SUPABASE_S3_ACCESS_KEY_ID && process.env.SUPABASE_S3_SECRET_ACCESS_KEY) {
    const client = new S3Client({ endpoint: 'https://uozuwvafdlpdupuzgtnb.storage.supabase.co/storage/v1/s3', region: 'ap-southeast-1', forcePathStyle: true,
      requestChecksumCalculation: 'WHEN_REQUIRED', responseChecksumValidation: 'WHEN_REQUIRED',
      credentials: { accessKeyId: process.env.SUPABASE_S3_ACCESS_KEY_ID, secretAccessKey: process.env.SUPABASE_S3_SECRET_ACCESS_KEY } });
    const Bucket = 'son-space-media-preview';
    try { await client.send(new HeadBucketCommand({ Bucket })); }
    catch (error) {
      if ((error as { $metadata?: { httpStatusCode?: number } }).$metadata?.httpStatusCode !== 404) throw new Error('Không thể xác minh kết nối kho ảnh Supabase.');
      await client.send(new CreateBucketCommand({ Bucket }));
    }
    const data = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aG4cAAAAASUVORK5CYII=', 'base64');
    const uploaded = await payload.create({ collection: 'media', user, overrideAccess: false,
      data: { alt: marker }, file: { data, name: 'media-verification.png', mimetype: 'image/png', size: data.length } });
    uploadedID = uploaded.id;
    const Key = [uploaded.prefix, uploaded._objectKey, uploaded.filename].filter(Boolean).join('/');
    const received = await client.send(new GetObjectCommand({ Bucket, Key }));
    assert.deepEqual(Buffer.from(await received.Body!.transformToByteArray()), data);
    assert.equal(uploaded.isPublic, false);
    await payload.delete({ collection: 'media', id: uploadedID, overrideAccess: true }); uploadedID = undefined;
    await assert.rejects(client.send(new HeadObjectCommand({ Bucket, Key })), error =>
      (error as { $metadata?: { httpStatusCode?: number } }).$metadata?.httpStatusCode === 404);
    liveUpload = 'PASS: native Payload upload to private Supabase bucket, byte-for-byte read-back, exact fixture cleanup';
    client.destroy();
  }
  assert.deepEqual(await fingerprint(), before);
  const receipt = { result: 'PASS', checks, liveUpload, browser: 'NOT_RUN in native job', video: 'deferred by user; no video schema or API changes' };
  mkdirSync('.next/media-receipt', { recursive: true });
  writeFileSync('.next/media-receipt/index.html', '<!doctype html><meta charset="utf-8"><pre>' + JSON.stringify(receipt, null, 2).replaceAll('<', '&lt;') + '</pre>');
  console.log('MEDIA_PREVIEW_RECEIPT ' + JSON.stringify(receipt));
} finally {
  if (transactionID) await payload.db.rollbackTransaction(transactionID);
  if (uploadedID) await payload.delete({ collection: 'media', id: uploadedID, overrideAccess: true });
  await payload.destroy();
}
