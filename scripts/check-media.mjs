import assert from 'node:assert/strict';
import { referencedImageIDs } from '../src/content/publish-media.ts';
import { Media, maximumImageBytes } from '../src/collections/Media.ts';
const upload = value => ({ type: 'upload', relationTo: 'media', value });
const body = { root: { children: [upload(1), upload({ id: 2 }), { children: [upload(1)] }, upload(-2), upload('not-an-id'), { type: 'upload', relationTo: 'posts', value: 3 }] } };
assert.deepEqual([...referencedImageIDs(body)], [1, 2]);
assert.equal(referencedImageIDs(null).size, 0);
const hook = Media.hooks.beforeOperation[0];
const originalID = process.env.SUPABASE_S3_ACCESS_KEY_ID, originalSecret = process.env.SUPABASE_S3_SECRET_ACCESS_KEY;
const image = { name: 'ảnh thử.png', mimetype: 'image/png', size: 30 };
try {
  await assert.rejects(hook({ operation: 'create', req: { file: { ...image } }, args: {} }), error => error.status === 403);
  delete process.env.SUPABASE_S3_ACCESS_KEY_ID; delete process.env.SUPABASE_S3_SECRET_ACCESS_KEY;
  await assert.rejects(hook({ operation: 'create', req: { user: { id: 1 }, file: { ...image } }, args: {} }), error => error.status === 503);
  process.env.SUPABASE_S3_ACCESS_KEY_ID = 'fixture'; process.env.SUPABASE_S3_SECRET_ACCESS_KEY = 'fixture';
  await assert.rejects(hook({ operation: 'create', req: { user: { id: 1 }, file: { ...image, size: maximumImageBytes + 1 } }, args: {} }), error => error.status === 400);
  await assert.rejects(hook({ operation: 'create', req: { user: { id: 1 }, file: { ...image, mimetype: 'image/svg+xml' } }, args: {} }), error => error.status === 400);
  const req = { user: { id: 1 }, file: { ...image } };
  await hook({ operation: 'create', req, args: {} });
  assert.match(req.file.name, /^[a-f\d-]+-[a-zA-Z\d._-]+$/);
  await assert.rejects(hook({ operation: 'update', req: { user: { id: 1 }, file: { ...image }, payload: { findByID: async () => ({ isPublic: true }) } }, args: { id: 1 } }), error => error.status === 400);
  assert.deepEqual(await Media.access.read({ req: {} }), { isPublic: { equals: true } });
  assert.equal(await Media.access.read({ req: { user: { id: 1 } } }), true);
  assert.equal(await Media.access.create({ req: {} }), false);
  console.log('PASS: media references, private access predicates, guest/missing storage/type/size guards, unique filenames and published-file immutability. No live storage or DB writes.');
} finally {
  if (originalID === undefined) delete process.env.SUPABASE_S3_ACCESS_KEY_ID; else process.env.SUPABASE_S3_ACCESS_KEY_ID = originalID;
  if (originalSecret === undefined) delete process.env.SUPABASE_S3_SECRET_ACCESS_KEY; else process.env.SUPABASE_S3_SECRET_ACCESS_KEY = originalSecret;
}
