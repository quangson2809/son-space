import assert from 'node:assert/strict';
import { randomBytes, randomUUID } from 'node:crypto';
import { checkServerIdentity } from 'node:tls';
import { getPayload } from 'payload';
import config from '../src/payload.config';
import './require-preview';

const payload = await getPayload({ config });
const pg = payload.db.pg;
assert.ok(pg, 'PostgreSQL adapter is required');
const suffix = randomUUID();
const email = 'pw15-' + suffix + '@fixture.invalid';
const password = randomBytes(36).toString('base64url');
const createdPosts: (string | number)[] = [];
let ownerID: string | number | undefined;
const checks: string[] = [];
const forbidden = (error: unknown) => (error as { status?: number }).status === 403;
const hidden = (error: unknown) => [403, 404].includes((error as { status: number }).status);
const body = { root: { type: 'root', version: 1, direction: null, format: '', indent: 0, children: [
  { type: 'paragraph', version: 1, direction: null, format: '', indent: 0, children: [
    { type: 'text', version: 1, text: 'Fixture PW-15: tổng quan thị trường IT.', format: 0, detail: 0, mode: 'normal', style: '' },
  ] },
] } };

try {
  const connection = await payload.db.pool.query('select current_user, current_database()');
  assert.equal(connection.rows[0].current_user, 'son_space_payload');
  assert.equal(connection.rows[0].current_database, 'postgres');
  checks.push('application-role-connection');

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
  await assert.rejects(payload.create({ collection: 'posts', data: { title: 'Denied' }, overrideAccess: false }), forbidden);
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

  const exportBody = JSON.parse(JSON.stringify(reopened.body));
  const restored = await payload.create({ collection: 'posts', user: owner, overrideAccess: false, draft: true,
    data: { title: 'Fixture — Bản nhập lại', slug: 'pw15-restored-' + suffix, excerpt: post.excerpt, body: exportBody } });
  createdPosts.push(restored.id);
  const restoredRead = await payload.findByID({ collection: 'posts', id: restored.id, user: owner, overrideAccess: false, draft: true });
  assert.deepEqual(restoredRead.body, body);
  checks.push('body-json-export-and-reimport-same-db');
} finally {
  for (const id of createdPosts.reverse()) await payload.delete({ collection: 'posts', id, overrideAccess: true });
  if (ownerID !== undefined) await payload.delete({ collection: 'users', id: ownerID, overrideAccess: true });
  await payload.destroy();
}
console.log(JSON.stringify({ result: 'PASS', scope: 'PW-15 server integration; excludes browser, editor UAT, full backup/restore', checks, fixturesRemoved: true }));
