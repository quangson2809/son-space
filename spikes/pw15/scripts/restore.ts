import assert from 'node:assert/strict';
import { readFile, writeFile } from 'node:fs/promises';
import { getPayload } from 'payload';
import config from '../payload.config';
import type { Post } from '../payload-types';
if (!process.env.DATABASE_URI?.endsWith('/pw15_restore')) throw new Error('Restore requires the separate pw15_restore database.');
const snapshot = JSON.parse(await readFile('.runtime/article-export.json', 'utf8')) as { published: Post; working: Post };
const cms = await getPayload({ config });
try {
  const owners = await cms.find({ collection: 'owners', overrideAccess: true, limit: 1 });
  let ownerDoc = owners.docs[0];
  if (!ownerDoc) ownerDoc = await cms.create({
    collection: 'owners', overrideAccess: true, context: { pw15Bootstrap: true },
    data: { email: process.env.PW15_OWNER_EMAIL!, password: process.env.PW15_OWNER_PASSWORD! },
  });
  const user = { ...ownerDoc, collection: 'owners' as const };
  const data = (post: Post) => ({ title: post.title, excerpt: post.excerpt, slug: post.slug, body: post.body });
  const restored = await cms.create({ collection: 'posts', user, overrideAccess: false, draft: false,
    data: { ...data(snapshot.published), _status: 'published' } });
  await cms.update({ collection: 'posts', id: restored.id, user, overrideAccess: false, draft: true,
    data: { ...data(snapshot.working), _status: 'draft' } });
  const published = await cms.findByID({ collection: 'posts', id: restored.id, user: null, overrideAccess: false, draft: false });
  const working = await cms.findByID({ collection: 'posts', id: restored.id, user, overrideAccess: false, draft: true });
  assert.deepEqual(data(published), data(snapshot.published));
  assert.deepEqual(data(working), data(snapshot.working));
  const anonymous = await cms.find({ collection: 'posts', overrideAccess: false, user: null, draft: true });
  assert.ok(anonymous.docs.every(doc => doc.title !== snapshot.working.title));
  await assert.rejects(cms.findVersions({ collection: 'posts', overrideAccess: false, user: null }));
  const result = { result: 'PASS', check: 'T-10: restored current public and working copy to separate PostgreSQL database, structure and access preserved', limitations: 'Content portability test; IDs/timestamps regenerated. Historical versions, media and auth backup are outside this export.' };
  await writeFile('.runtime/restore-results.json', JSON.stringify(result, null, 2));
  console.log(result.check);
} finally { await cms.destroy(); }
process.exit(0);
