import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { getPayload } from 'payload';
import config from '../payload.config';
const { id } = JSON.parse(await readFile('.runtime/article-id.json', 'utf8'));
const snapshot = JSON.parse(await readFile('.runtime/article-export.json', 'utf8'));
const cms = await getPayload({ config });
try {
  const owners = await cms.find({ collection: 'owners', overrideAccess: true, limit: 1 });
  const user = { ...owners.docs[0], collection: 'owners' as const };
  const working = await cms.findByID({ collection: 'posts', id, user, overrideAccess: false, draft: true });
  const published = await cms.findByID({ collection: 'posts', id, user: null, overrideAccess: false, draft: false });
  assert.deepEqual(working.body, snapshot.working.body);
  assert.equal(working.title, snapshot.working.title);
  assert.deepEqual(published.body, snapshot.published.body);
  assert.equal(published.title, snapshot.published.title);
  console.log('PASS T-01: published and working copy survived database and CMS process restart.');
} finally { await cms.destroy(); }
process.exit(0);
