import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { mkdirSync, writeFileSync } from 'node:fs';
import { getPayload } from 'payload';
import config from '../src/payload.config';
import { submitContact } from '../src/contact/submit-contact';
import { contactSettings } from '../src/config/contact';
import './require-preview';

// Job riêng được gọi có chủ đích; build web thường lệ không migrate hoặc ghi fixture.
if (process.env.CONTACT_INBOX_PREVIEW_JOB !== '1') throw new Error('Explicit Preview contact job required.');
const payload = await getPayload({ config });
const migrationName = '20261126_044140_contact_inbox';
const email = 'contact-fixture-' + randomUUID() + '@fixture.invalid';
const message = 'Lời nhắn kiểm thử.\nGiữ nguyên dòng thứ hai.';
const fingerprintSQL = `select jsonb_build_object(
  'posts',(select md5(coalesce(jsonb_agg(to_jsonb(t) order by id)::text,'[]')) from posts t),
  'postVersions',(select md5(coalesce(jsonb_agg(to_jsonb(t) order by id)::text,'[]')) from _posts_v t),
  'projects',(select md5(coalesce(jsonb_agg(to_jsonb(t) order by id)::text,'[]')) from projects t),
  'profile',(select md5(coalesce(jsonb_agg(to_jsonb(t) order by id)::text,'[]')) from site_profile t),
  'users',(select md5(coalesce(jsonb_agg(to_jsonb(t) order by id)::text,'[]')) from users t)) as fingerprint`;
const before = (await payload.db.pool.query(fingerprintSQL)).rows[0].fingerprint;
const forbidden = (error: unknown) => [403, 404].includes((error as { status?: number }).status || 0);
const form = (id: string = randomUUID()) => {
  const data = new FormData();
  for (const [key, value] of Object.entries({ name: 'CONTACT INBOX FIXTURE', email, organization: '', topic: 'software', message, submissionID: id })) data.set(key, value);
  return data;
};
const checks: string[] = [];
let cleaned = 0;
try {
  const history = (await payload.db.pool.query('select name from payload_migrations order by id')).rows.map(row => row.name);
  assert.ok(history.every(name => ['20261124_063301_initial_cms', '20261124_173558_v1_content', migrationName].includes(name)));
  await payload.db.migrate();
  assert.ok((await payload.db.pool.query('select name from payload_migrations where name=$1', [migrationName])).rowCount);
  checks.push('native additive migration');
  const security = (await payload.db.pool.query(`select relrowsecurity,
    has_table_privilege('anon','public.contact_messages','SELECT') as anon_read,
    has_table_privilege('authenticated','public.contact_messages','SELECT') as authenticated_read
    from pg_class where oid='public.contact_messages'::regclass`)).rows[0];
  assert.equal(security.relrowsecurity, true); assert.equal(security.anon_read, false); assert.equal(security.authenticated_read, false);
  checks.push('RLS and direct-client privileges');
  const invalid = form(); invalid.set('email', 'invalid'); assert.equal((await submitContact(invalid)).status, 'error');
  const trap = form(); trap.set('website', 'spam.invalid'); assert.equal((await submitContact(trap)).status, 'error');
  checks.push('invalid and honeypot rejected');
  const first = form(); assert.equal((await submitContact(first)).status, 'success');
  const saved = (await payload.find({ collection: 'contact-messages', overrideAccess: true, where: { email: { equals: email } } })).docs[0];
  assert.ok(saved); assert.equal(saved.message, message); assert.equal(saved.handled, false);
  assert.equal((await submitContact(first)).status, 'success');
  assert.equal((await payload.count({ collection: 'contact-messages', overrideAccess: true, where: { email: { equals: email } } })).totalDocs, 1);
  const changed = form(saved.submissionID); changed.set('message', 'Changed'); assert.equal((await submitContact(changed)).status, 'error');
  checks.push('save/read-back and replay without duplication');
  await assert.rejects(payload.find({ collection: 'contact-messages', overrideAccess: false }), forbidden);
  await assert.rejects(payload.findByID({ collection: 'contact-messages', id: saved.id, overrideAccess: false }), forbidden);
  await assert.rejects(payload.update({ collection: 'contact-messages', id: saved.id, overrideAccess: false, data: { handled: true } }), forbidden);
  await assert.rejects(payload.delete({ collection: 'contact-messages', id: saved.id, overrideAccess: false }), forbidden);
  await assert.rejects(payload.create({ collection: 'contact-messages', overrideAccess: false, data: { name: 'Blocked', email, topic: 'software', message, submissionID: randomUUID() } }), forbidden);
  checks.push('guest read/write/delete denied');
  const owner = (await payload.find({ collection: 'users', overrideAccess: true, limit: 1 })).docs[0]; assert.ok(owner);
  const user = { ...owner, collection: 'users' as const };
  assert.equal((await payload.findByID({ collection: 'contact-messages', id: saved.id, overrideAccess: false, user })).message, message);
  assert.equal((await payload.update({ collection: 'contact-messages', id: saved.id, overrideAccess: false, user, data: { handled: true } })).handled, true);
  checks.push('owner reads inbox and marks handled');
  for (let index = 1; index < contactSettings.rate.maximum; index++) assert.equal((await submitContact(form())).status, 'success');
  assert.equal((await submitContact(form())).message, contactSettings.form.rateLimited);
  checks.push('email submission window');
} finally {
  if ((await payload.db.pool.query("select to_regclass('public.contact_messages') as table_name")).rows[0].table_name) {
    const fixtures = await payload.find({ collection: 'contact-messages', overrideAccess: true, where: { email: { equals: email } }, limit: 20 });
    for (const fixture of fixtures.docs) { await payload.delete({ collection: 'contact-messages', id: fixture.id, overrideAccess: true }); cleaned++; }
  }
  const after = (await payload.db.pool.query(fingerprintSQL)).rows[0].fingerprint;
  assert.deepEqual(after, before, 'Existing content/users remain unchanged');
  await payload.destroy();
}
console.log(JSON.stringify({ result: 'PASS', scope: 'Approved Preview contact migration and dedicated fixture integration; not browser or Production', migration: migrationName, checks, cleaned, existingContentUnchanged: true }));
const directory = '.next/contact-inbox-receipt';
mkdirSync(directory, { recursive: true });
writeFileSync(directory + '/index.html', '<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="robots" content="noindex,nofollow"><title>Kiểm hộp thư</title><p>Đã hoàn tất job hộp thư Preview.</p></html>');
