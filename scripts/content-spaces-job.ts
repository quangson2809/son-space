import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { mkdirSync, writeFileSync } from 'node:fs';
import { createLocalReq, getPayload } from 'payload';
import config from '../src/payload.config';
import type { Post } from '../src/payload-types';
import { spaceDefinitions } from '../src/config/spaces';
import { listPublishedPosts, readPublishedPost } from '../src/content/read-post';
import { listPublishedProjects, readPublishedProject } from '../src/content/read-site';
import { relatedSpaceIDs } from '../src/content/read-spaces';
import './require-preview';

if (process.env.CONTENT_SPACES_PREVIEW_JOB !== '1') throw new Error('Explicit Preview content spaces job required.');
const payload = await getPayload({ config });
const migration = '20261126_061532_content_spaces';
const suffix = randomUUID();
const marker = 'CONTENT SPACE FIXTURE ' + suffix;
const posts: number[] = [], projects: number[] = [];
const checks: string[] = [];
const fingerprintSQL = `select jsonb_build_object(
  'posts',(select md5(coalesce(jsonb_agg(to_jsonb(t) order by id)::text,'[]')) from posts t),
  'postVersions',(select md5(coalesce(jsonb_agg(to_jsonb(t) order by id)::text,'[]')) from _posts_v t),
  'projects',(select md5(coalesce(jsonb_agg(to_jsonb(t) order by id)::text,'[]')) from projects t),
  'projectVersions',(select md5(coalesce(jsonb_agg(to_jsonb(t) order by id)::text,'[]')) from _projects_v t),
  'profile',(select md5(coalesce(jsonb_agg(to_jsonb(t) order by id)::text,'[]')) from site_profile t),
  'profileVersions',(select md5(coalesce(jsonb_agg(to_jsonb(t) order by id)::text,'[]')) from _site_profile_v t),
  'users',(select md5(coalesce(jsonb_agg(to_jsonb(t) order by id)::text,'[]')) from users t),
  'inbox',(select md5(coalesce(jsonb_agg(to_jsonb(t) order by id)::text,'[]')) from contact_messages t)) as fingerprint`;
const before = (await payload.db.pool.query(fingerprintSQL)).rows[0].fingerprint;
const denied = (error: unknown) => [400,403,404].includes((error as { status?: number }).status || 0);
const body: Post['body'] = { root: { type: 'root', format: '', indent: 0, version: 1, direction: null,
  children: [{ type: 'paragraph', format: '', indent: 0, version: 1, children: [{ type: 'text', text: marker, format: 0, version: 1 }] }] } };
let cleaned = 0;
try {
  await payload.db.migrate();
  assert.ok((await payload.db.pool.query('select name from payload_migrations where name=$1', [migration])).rowCount);
  checks.push('native additive migration, initial spaces and relation backfill');
  assert.deepEqual((await payload.db.pool.query(fingerprintSQL)).rows[0].fingerprint, before, 'Migration preserves all original content, versions, owner and inbox');
  const spaces = (await payload.find({ collection: 'spaces', overrideAccess: false, draft: false, depth: 0, limit: 10 })).docs;
  assert.equal(spaces.length, 3);
  const ids = spaceDefinitions.map(definition => { const space = spaces.find(item => item.slug === definition.slug); assert.ok(space); return space.id; });
  const [software, finance, people] = ids;
  const security = (await payload.db.pool.query(`select relname,relrowsecurity,
    has_table_privilege('anon',oid,'SELECT') as anon_read,
    has_table_privilege('authenticated',oid,'SELECT') as authenticated_read
    from pg_class where relnamespace='public'::regnamespace and relname=any($1::text[])`,
    [['spaces','_spaces_v','posts_rels','_posts_v_rels','projects_rels','_projects_v_rels']])).rows;
  assert.equal(security.length, 6);
  assert.ok(security.every(row => row.relrowsecurity && !row.anon_read && !row.authenticated_read));
  checks.push('six new tables have RLS and no direct client grants');
  const owner = (await payload.find({ collection: 'users', overrideAccess: true, limit: 1 })).docs[0]; assert.ok(owner);
  const user = { ...owner, collection: 'users' as const };
  const postData = (slug: string, assigned: number[]) => ({ title: marker, slug, excerpt: marker, body, spaces: assigned, _status: 'published' as const });
  const first = await payload.create({ collection: 'posts', user, overrideAccess: false, data: postData('space-first-' + suffix, [software, people]) }); posts.push(first.id);
  const second = await payload.create({ collection: 'posts', user, overrideAccess: false, data: postData('space-second-' + suffix, [software]) }); posts.push(second.id);
  const draft = await payload.create({ collection: 'posts', user, overrideAccess: false, draft: true,
    data: { ...postData('space-draft-' + suffix, [finance]), _status: 'draft' } }); posts.push(draft.id);
  assert.deepEqual(relatedSpaceIDs((await payload.findByID({ collection: 'posts', id: first.id, user, overrideAccess: false, depth: 0 })).spaces), [software, people]);
  assert.equal((await listPublishedPosts(marker, 1, 12, software)).totalDocs, 2);
  assert.equal((await listPublishedPosts(marker, 1, 12, people)).totalDocs, 1);
  assert.equal((await listPublishedPosts(marker, 1, 12, finance)).totalDocs, 0);
  const one = await listPublishedPosts(marker, 1, 1, software), two = await listPublishedPosts(marker, 2, 1, software);
  assert.equal(one.totalDocs, 2); assert.equal(one.docs.length, 1); assert.equal(two.docs.length, 1); assert.notEqual(one.docs[0].id, two.docs[0].id);
  assert.equal(await readPublishedPost(draft.slug), null);
  await assert.rejects(payload.findByID({ collection: 'posts', id: draft.id, overrideAccess: false, draft: true }), denied);
  checks.push('multi-space persistence, intersection search, isolated counts and pagination, draft denied');
  await payload.update({ collection: 'posts', id: first.id, user, overrideAccess: false, draft: true,
    data: { title: marker + ' PRIVATE', spaces: [finance], _status: 'draft' } });
  assert.deepEqual(relatedSpaceIDs((await payload.findByID({ collection: 'posts', id: first.id, user, overrideAccess: false, draft: true, depth: 0 })).spaces), [finance]);
  assert.deepEqual(relatedSpaceIDs((await readPublishedPost(first.slug))?.spaces), [software, people]);
  assert.equal((await listPublishedPosts(marker, 1, 12, finance)).totalDocs, 0);
  assert.equal((await listPublishedPosts(marker, 1, 12, software)).totalDocs, 2);
  await payload.update({ collection: 'posts', id: first.id, user, overrideAccess: false, data: { _status: 'published' } });
  assert.deepEqual(relatedSpaceIDs((await readPublishedPost(first.slug))?.spaces), [finance]);
  assert.equal((await listPublishedPosts(marker, 1, 12, finance)).totalDocs, 1);
  assert.equal((await listPublishedPosts(marker, 1, 12, software)).totalDocs, 1);
  assert.equal((await readPublishedPost(first.slug))?.publishedAt, first.publishedAt);
  await payload.update({ collection: 'posts', id: first.id, user, overrideAccess: false, data: { spaces: [], _status: 'published' } });
  assert.ok(await readPublishedPost(first.slug));
  assert.equal((await listPublishedPosts(marker, 1, 12, finance)).totalDocs, 0);
  assert.equal((await listPublishedPosts(marker)).totalDocs, 2);
  await assert.rejects(payload.update({ collection: 'posts', id: second.id, user, overrideAccess: false, data: { spaces: [2147483647], _status: 'published' } }), denied);
  await assert.rejects(payload.findVersions({ collection: 'posts', overrideAccess: false }), denied);
  checks.push('draft reassignment keeps public revision until publish; removal keeps global content and slug');
  const project = await payload.create({ collection: 'projects', user, overrideAccess: false,
    data: { title: marker, slug: 'space-project-' + suffix, summary: marker, projectState: 'Fixture', contribution: marker, body, spaces: [finance, people], _status: 'published' } }); projects.push(project.id);
  assert.deepEqual(relatedSpaceIDs((await readPublishedProject(project.slug))?.spaces), [finance, people]);
  assert.ok((await listPublishedProjects(1, 12, undefined, finance)).docs.some(item => item.id === project.id));
  assert.ok(!(await listPublishedProjects(1, 12, undefined, software)).docs.some(item => item.id === project.id));
  await payload.update({ collection: 'projects', id: project.id, user, overrideAccess: false, draft: true, data: { spaces: [software], _status: 'draft' } });
  assert.deepEqual(relatedSpaceIDs((await readPublishedProject(project.slug))?.spaces), [finance, people]);
  checks.push('projects use the same native relation and published snapshot rules');
  const transactionID = await payload.db.beginTransaction(); assert.ok(transactionID);
  try {
    const req = await createLocalReq({ user, req: { transactionID } }, payload);
    const space = spaces.find(item => item.id === software); assert.ok(space);
    await payload.update({ collection: 'spaces', id: software, req, user, overrideAccess: false, draft: true,
      data: { introduction: marker + ' PRIVATE', _status: 'draft' } });
    assert.equal((await payload.findByID({ collection: 'spaces', id: software, req, user, overrideAccess: false, draft: true })).introduction, marker + ' PRIVATE');
    assert.equal((await payload.findByID({ collection: 'spaces', id: software, req, overrideAccess: false, draft: false })).introduction, space.introduction);
    const guestReq = await createLocalReq({ req: { transactionID } }, payload);
    await assert.rejects(payload.findByID({ collection: 'spaces', id: software, req: guestReq, overrideAccess: false, draft: true }), denied);
    assert.equal((await payload.findByID({ collection: 'spaces', id: software, req: guestReq, overrideAccess: false, draft: false })).introduction, space.introduction);
    await assert.rejects(payload.update({ collection: 'spaces', id: software, req: guestReq, overrideAccess: false, data: { introduction: marker } }), denied);
  } finally { await payload.db.rollbackTransaction(transactionID); }
  assert.deepEqual((await payload.find({ collection: 'spaces', overrideAccess: false, draft: false, depth: 0, limit: 10 })).docs, spaces, 'Space trial leaves all published content unchanged');
  await assert.rejects(payload.findVersions({ collection: 'spaces', overrideAccess: false }), denied);
  await assert.rejects(payload.create({ collection: 'spaces', user, overrideAccess: false, data: { title: marker, slug: spaceDefinitions[0].slug, introduction: marker } }), denied);
  checks.push('space intro save/read/public snapshot and guest permissions; trial transaction rolled back');
} finally {
  try {
    for (const id of projects.reverse()) { await payload.delete({ collection: 'projects', id, overrideAccess: true }); cleaned++; }
    for (const id of posts.reverse()) { await payload.delete({ collection: 'posts', id, overrideAccess: true }); cleaned++; }
    assert.deepEqual((await payload.db.pool.query(fingerprintSQL)).rows[0].fingerprint, before, 'Original content, versions, owner and inbox unchanged after fixtures');
  } finally { await payload.destroy(); }
}
console.log(JSON.stringify({ result: 'PASS', scope: 'Approved Preview migration and native CMS integration; not browser/UAT or Production', migration, checks, cleaned, originalContentUnchanged: true }));
const output = '.next/content-spaces-receipt';
mkdirSync(output, { recursive: true });
writeFileSync(output + '/index.html', '<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="robots" content="noindex,nofollow"><title>Không gian nội dung</title><p>Đã hoàn tất job không gian nội dung Preview.</p></html>');
