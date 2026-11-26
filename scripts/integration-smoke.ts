import assert from 'node:assert/strict';
import { createHash, randomBytes, randomUUID } from 'node:crypto';
import { mkdtemp, readFile, writeFile, unlink, rmdir } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import type { Post } from '../src/payload-types';
import { checkServerIdentity } from 'node:tls';
import { getPayload } from 'payload';
import config from '../src/payload.config';
import './require-preview';
import { createRichTextFixture } from './richtext-fixture';

const payload = await getPayload({ config });
const pg = payload.db.pg;
assert.ok(pg, 'PostgreSQL adapter is required');
const suffix = randomUUID();
const email = 'pw15-' + suffix + '@fixture.invalid';
const password = randomBytes(36).toString('base64url');
const createdPosts: (string | number)[] = [];
let ownerID: string | number | undefined;
const checks: string[] = [];
let exportDirectory: string | undefined;
const fingerprintSQL = `select
  (select coalesce(jsonb_agg(jsonb_build_array(id, md5(row_to_json(p)::text)) order by id), '[]') from public.posts p) as posts,
  (select coalesce(jsonb_agg(jsonb_build_array(id, md5(row_to_json(v)::text)) order by id), '[]') from public._posts_v v) as versions`;
const baseline = (await payload.db.pool.query(fingerprintSQL)).rows[0];
const contentOf = (post: Post) => ({ title: post.title, slug: post.slug,
  excerpt: post.excerpt, body: post.body, _status: post._status });
const forbidden = (error: unknown) => (error as { status?: number }).status === 403;
const hidden = (error: unknown) => [403, 404].includes((error as { status: number }).status);
const body = await createRichTextFixture();

try {
  const connection = await payload.db.pool.query('select current_user, current_database(), (select ssl from pg_stat_ssl where pid = pg_backend_pid()) as upstream_ssl');
  assert.equal(connection.rows[0].current_user, 'son_space_payload');
  assert.equal(connection.rows[0].current_database, 'postgres');
  assert.equal(connection.rows[0].upstream_ssl, true);
  checks.push('application-role-connection');
  checks.push('upstream-tls-required');

  const untrusted = new pg.Client({
    ...payload.db.poolOptions, ssl: { rejectUnauthorized: true },
  });
  try {
    await assert.rejects(untrusted.connect(), (error: unknown) =>
      (error as { code?: string }).code === 'SELF_SIGNED_CERT_IN_CHAIN');
  } finally { await untrusted.end(); }
  checks.push('tls-rejects-missing-ca');

  const wrongHost = new pg.Client({
    ...payload.db.poolOptions,
    ssl: { ca: process.env.DATABASE_CA_CERT?.replace(/\\n/g, '\n'), rejectUnauthorized: true,
      checkServerIdentity: (_hostname, certificate) => checkServerIdentity('invalid.fixture.invalid', certificate) },
  });
  try {
    await assert.rejects(wrongHost.connect(), (error: unknown) =>
      (error as { code?: string }).code === 'ERR_TLS_CERT_ALTNAME_INVALID');
  } finally { await wrongHost.end(); }
  checks.push('tls-rejects-wrong-hostname');

  await assert.rejects(payload.create({
    collection: 'users', data: { email, password }, overrideAccess: true,
  }), forbidden);
  checks.push('first-user-create-bypass-blocked');

  const owner = await payload.create({
    collection: 'users', data: { email, password }, overrideAccess: true,
    context: { pw15PrivateBootstrap: true },
  });
  ownerID = owner.id;
  const login = await payload.login({ collection: 'users', data: { email, password } });
  assert.ok(login.user);
  assert.equal(login.user.id, owner.id);
  checks.push('private-bootstrap-and-native-login');

  const post = await payload.create({
    collection: 'posts', user: owner, overrideAccess: false, draft: true,
    data: { title: 'Fixture — Tổng quan thị trường IT', slug: 'pw15-' + suffix, excerpt: 'Dữ liệu kiểm chứng, không phải bài đã duyệt.', body },
  });
  createdPosts.push(post.id);
  const reopened = await payload.findByID({ collection: 'posts', id: post.id, user: owner, overrideAccess: false, draft: true });
  assert.deepEqual(reopened.body, body);
  assert.equal(reopened._status, 'draft');
  checks.push('draft-save-and-reopen');
  await assert.rejects(payload.findByID({ collection: 'posts', id: post.id, overrideAccess: false }), hidden);
  await assert.rejects(payload.findVersions({ collection: 'posts', overrideAccess: false }), forbidden);
  await assert.rejects(payload.create({ collection: 'posts', draft: true, data: { title: 'Denied' }, overrideAccess: false }), forbidden);
  checks.push('anonymous-draft-versions-and-write-denied');

  await payload.update({ collection: 'posts', id: post.id, user: owner, overrideAccess: false, data: { _status: 'published' } });
  const published = await payload.findByID({ collection: 'posts', id: post.id, overrideAccess: false });
  assert.equal(published.title, post.title);
  const changedTitle = 'Fixture — Bản chỉnh sửa chưa xuất bản';
  await payload.update({ collection: 'posts', id: post.id, user: owner, overrideAccess: false, draft: true,
    data: { title: changedTitle, _status: 'draft' } });
  const publicOld = await payload.findByID({ collection: 'posts', id: post.id, overrideAccess: false });
  assert.equal(publicOld.title, post.title);
  try {
    const guestDraft = await payload.findByID({ collection: 'posts', id: post.id, overrideAccess: false, draft: true });
    assert.notEqual(guestDraft.title, changedTitle);
  } catch (error) { if (!hidden(error)) throw error; }
  checks.push('public-keeps-published-revision');

  await payload.update({ collection: 'posts', id: post.id, user: owner, overrideAccess: false,
    data: { title: changedTitle, _status: 'published' } });
  const updated = await payload.findByID({ collection: 'posts', id: post.id, overrideAccess: false });
  assert.equal(updated.title, changedTitle);
  checks.push('republish-updates-public-revision');

  const draftTitle = 'Fixture — Bản nháp cần phục hồi';
  await payload.update({ collection: 'posts', id: post.id, user: owner, overrideAccess: false,
    draft: true, data: { title: draftTitle, _status: 'draft' } });
  const publishedState = contentOf(await payload.findByID({
    collection: 'posts', id: post.id, overrideAccess: false }));
  const draftState = contentOf(await payload.findByID({
    collection: 'posts', id: post.id, user: owner, overrideAccess: false, draft: true }));
  exportDirectory = await mkdtemp(path.join(tmpdir(), 'son-space-pw15-article-'));
  const exportPath = path.join(exportDirectory, 'article.json');
  const serialized = JSON.stringify({ format: 'pw15-article-fixture-v1',
    published: publishedState, draft: draftState });
  await writeFile(exportPath, serialized, { encoding: 'utf8', mode: 0o600 });
  const diskCopy = await readFile(exportPath, 'utf8');
  assert.equal(createHash('sha256').update(diskCopy).digest('hex'),
    createHash('sha256').update(serialized).digest('hex'));
  const exported = JSON.parse(diskCopy) as { format: string;
    published: ReturnType<typeof contentOf>; draft: ReturnType<typeof contentOf> };
  assert.equal(exported.format, 'pw15-article-fixture-v1');
  checks.push('article-json-file-export-and-checksum');

  // Chỉ xóa ID fixture vừa tạo; không thao tác bài thật.
  await payload.delete({ collection: 'posts', id: post.id, overrideAccess: true });
  createdPosts.splice(createdPosts.indexOf(post.id), 1);
  await assert.rejects(payload.findByID({ collection: 'posts', id: post.id,
    user: owner, overrideAccess: false, draft: true }), hidden);
  const restored = await payload.create({ collection: 'posts', user: owner, overrideAccess: false,
    data: exported.published });
  createdPosts.push(restored.id);
  assert.notEqual(restored.id, post.id, 'Restore must create a new record');
  await payload.update({ collection: 'posts', id: restored.id, user: owner,
    overrideAccess: false, draft: true, data: exported.draft });
  const restoredPublished = await payload.findByID({
    collection: 'posts', id: restored.id, overrideAccess: false });
  const restoredDraft = await payload.findByID({
    collection: 'posts', id: restored.id, user: owner, overrideAccess: false, draft: true });
  assert.deepEqual(contentOf(restoredPublished), exported.published);
  assert.deepEqual(contentOf(restoredDraft), exported.draft);
  assert.equal(restoredPublished.title, changedTitle);
  assert.equal(restoredDraft.title, draftTitle);
  checks.push('article-restore-after-delete-preserves-public-and-draft');
  try {
    const guest = await payload.findByID({ collection: 'posts', id: restored.id,
      overrideAccess: false, draft: true });
    assert.notEqual(guest.title, draftTitle);
  } catch (error) { if (!hidden(error)) throw error; }
  checks.push('restored-draft-remains-private');

} finally {
  try {
    for (const id of createdPosts.reverse()) await payload.delete({ collection: 'posts', id, overrideAccess: true });
  } finally {
    try {
      if (ownerID !== undefined) await payload.delete({ collection: 'users', id: ownerID, overrideAccess: true });
      assert.deepEqual((await payload.db.pool.query(fingerprintSQL)).rows[0], baseline,
        'Existing articles and versions must remain unchanged');
      checks.push('existing-articles-and-versions-unchanged');
    } finally {
      await payload.destroy();
      if (exportDirectory) {
        try { await unlink(path.join(exportDirectory, 'article.json')); }
        catch (error) { if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw error; }
        await rmdir(exportDirectory);
      }
    }
  }
}
console.log(JSON.stringify({ result: 'PASS', scope: 'PW-15 server integration; includes one-article disk export/restore in the same approved DB; excludes browser, editor UAT, historical IDs/timestamps, full DB/media backup/restore', checks, fixturesRemoved: true }));
