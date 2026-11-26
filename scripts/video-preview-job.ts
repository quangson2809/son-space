import assert from 'node:assert/strict';
import { mkdirSync, writeFileSync } from 'node:fs';
import { createLocalReq, getPayload } from 'payload';
import config from '../src/payload.config';
import './require-preview';

if (process.env.VIDEO_PREVIEW_JOB !== '1') throw new Error('Explicit Preview video job required.');
const payload = await getPayload({ config });
const checks: string[] = [];
const fingerprint = async () => (await payload.db.pool.query(`select jsonb_build_object(
  'posts',(select md5(coalesce(jsonb_agg(to_jsonb(t) order by id)::text,'[]')) from posts t),
  'postVersions',(select md5(coalesce(jsonb_agg(to_jsonb(t) order by id)::text,'[]')) from _posts_v t),
  'projects',(select md5(coalesce(jsonb_agg(to_jsonb(t) order by id)::text,'[]')) from projects t),
  'profile',(select md5(coalesce(jsonb_agg(to_jsonb(t) order by id)::text,'[]')) from site_profile t),
  'users',(select md5(coalesce(jsonb_agg(to_jsonb(t) order by id)::text,'[]')) from users t),
  'inbox',(select md5(coalesce(jsonb_agg(to_jsonb(t) order by id)::text,'[]')) from contact_messages t)) as fingerprint`)).rows[0].fingerprint;
const originalFetch = globalThis.fetch, originalKey = process.env.YOUTUBE_API_KEY;
let transactionID: number | string | null = null;
try {
  const before = await fingerprint();
  await payload.db.migrate();
  assert.deepEqual(await fingerprint(), before);
  checks.push('native additive migration preserves existing posts, versions, projects, profile, owner and inbox');
  const tables = (await payload.db.pool.query(`select relname,relrowsecurity,
    has_table_privilege('anon',oid,'SELECT') as anon_read,has_table_privilege('authenticated',oid,'SELECT') as authenticated_read
    from pg_class where relnamespace='public'::regnamespace and relname=any($1::text[])`, [['videos','videos_rels','_videos_v','_videos_v_rels']])).rows;
  assert.equal(tables.length, 4); assert.ok(tables.every(row => row.relrowsecurity && !row.anon_read && !row.authenticated_read));
  checks.push('all new video tables have RLS and deny direct client access');
  const owner = (await payload.find({ collection: 'users', limit: 1 })).docs[0]; assert.ok(owner);
  const user = { ...owner, collection: 'users' as const };
  transactionID = await payload.db.beginTransaction(); assert.ok(transactionID);
  const req = await createLocalReq({ user, req: { transactionID } }, payload);
  const guest = await createLocalReq({ req: { transactionID } }, payload);
  process.env.YOUTUBE_API_KEY = 'transaction-fixture-only';
  globalThis.fetch = async (input, init) => {
    const url = new URL(typeof input === 'string' || input instanceof URL ? input : input.url);
    if (url.hostname !== 'www.googleapis.com') return originalFetch(input, init);
    return Response.json({ items: [{ id: url.searchParams.get('id'), snippet: { title: 'VIDEO FIXTURE PUBLIC', description: 'Mô tả kiểm tra', channelId: 'FIXTURE', channelTitle: 'FIXTURE', publishedAt: '2026-11-26T00:00:00Z', thumbnails: {} },
      contentDetails: { duration: 'PT3M4S' }, statistics: { viewCount: '123' }, status: { privacyStatus: 'public', embeddable: true } }] });
  };
  const video = await payload.create({ collection: 'videos', req, user, overrideAccess: false, draft: true,
    data: { videoId: 'TESTvideo01', title: 'TAMPERED', _status: 'draft' } });
  assert.equal(video.title, 'VIDEO FIXTURE PUBLIC');
  assert.equal((await payload.find({ collection: 'videos', req: guest, overrideAccess: false, draft: false, where: { id: { equals: video.id } } })).totalDocs, 0);
  await assert.rejects(payload.create({ collection: 'videos', req: guest, overrideAccess: false, data: { title: 'Guest', videoId: 'TESTvideo02' } }));
  await assert.rejects(payload.findVersions({ collection: 'videos', req: guest, overrideAccess: false }));
  const endpoints = payload.config.collections.find(collection => collection.slug === 'videos')?.endpoints;
  const endpoint = Array.isArray(endpoints) ? endpoints.find(endpoint => endpoint.path === '/youtube') : undefined;
  assert.ok(endpoint); assert.equal((await endpoint.handler(guest)).status, 401);
  checks.push('owner selects API video; metadata cannot be injected; guest cannot create/read draft/versions or use YouTube API endpoint');
  const published = await payload.update({ collection: 'videos', id: video.id, req, user, overrideAccess: false, data: { _status: 'published' } });
  const firstPublishedAt = published.publishedAt;
  await payload.update({ collection: 'videos', id: video.id, req, user, overrideAccess: false, draft: true,
    data: { note: 'PRIVATE FIXTURE', title: 'TAMPERED AGAIN', _status: 'draft' } });
  const publicVersion = await payload.findByID({ collection: 'videos', id: video.id, req: guest, overrideAccess: false, draft: false });
  assert.notEqual(publicVersion.note, 'PRIVATE FIXTURE'); assert.equal(publicVersion.title, 'VIDEO FIXTURE PUBLIC');
  assert.equal(publicVersion.publishedAt, firstPublishedAt);
  assert.equal(publicVersion.searchText, undefined);
  await payload.update({ collection: 'videos', id: video.id, req, user, overrideAccess: false, data: { _status: 'published' } });
  assert.equal((await payload.findByID({ collection: 'videos', id: video.id, req: guest, overrideAccess: false, draft: false })).note, 'PRIVATE FIXTURE');
  checks.push('draft edit preserves public revision, metadata, first publication time and hidden search field; republish updates public');
  await payload.db.rollbackTransaction(transactionID); transactionID = null;
  assert.equal((await payload.find({ collection: 'videos', where: { videoId: { equals: 'TESTvideo01' } } })).totalDocs, 0);
  assert.deepEqual(await fingerprint(), before);
  checks.push('fixture transaction rolled back; original content fingerprint unchanged');
  const receipt = { result: 'PASS', checks, api: 'stubbed in isolated transaction; live YouTube NOT_RUN until API key configured', media: 'BLOCKED pending storage decision', browser: 'NOT_RUN in this job' };
  mkdirSync('.next/video-receipt', { recursive: true });
  writeFileSync('.next/video-receipt/index.html', '<!doctype html><meta charset="utf-8"><pre>' + JSON.stringify(receipt, null, 2).replaceAll('<', '&lt;') + '</pre>');
  console.log('VIDEO_PREVIEW_RECEIPT ' + JSON.stringify(receipt));
} finally {
  if (transactionID) await payload.db.rollbackTransaction(transactionID);
  globalThis.fetch = originalFetch;
  if (originalKey === undefined) delete process.env.YOUTUBE_API_KEY; else process.env.YOUTUBE_API_KEY = originalKey;
  await payload.destroy();
}
