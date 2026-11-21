import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { getPayload } from 'payload';
import config from '../payload.config';
import { sampleBody } from './fixture';

const cms = await getPayload({ config });
const checks: { check: string; result: 'PASS' }[] = [];
const pass = (check: string) => { checks.push({ check, result: 'PASS' }); console.log('PASS ' + check); };
try {
  const owners = await cms.find({ collection: 'owners', overrideAccess: true, limit: 1 });
  assert.ok(owners.docs[0], 'Run private bootstrap first.');
  const owner = { ...owners.docs[0], collection: 'owners' as const };
  const own = { overrideAccess: false, user: owner };
  const anon = { overrideAccess: false, user: null };
  const slug = 'pw15-mau-' + Date.now();
  const body = sampleBody();
  const draft = await cms.create({ collection: 'posts', ...own, draft: true,
    data: { title: 'BÀI THỬ PW-15 V1', excerpt: 'Fixture kỹ thuật, không phải nội dung đã duyệt.', slug, body, _status: 'draft' } });
  assert.equal(draft._status, 'draft');
  const reopened = await cms.findByID({ collection: 'posts', id: draft.id, ...own, draft: true });
  assert.deepEqual(reopened.body, draft.body);
  pass('T-01: draft stored and reopened with complete rich text');
  const blank = await cms.create({ collection: 'posts', ...own, draft: true, data: { title: '', _status: 'draft' } });
  await assert.rejects(cms.update({ collection: 'posts', id: blank.id, ...own, draft: false, data: { _status: 'published' } }));
  pass('T-07: incomplete draft allowed, incomplete publication rejected');
  assert.equal((await cms.find({ collection: 'posts', ...anon, where: { id: { equals: draft.id } } })).totalDocs, 0);
  assert.equal((await cms.find({ collection: 'posts', ...anon, draft: true, where: { id: { equals: draft.id } } })).totalDocs, 0);
  await assert.rejects(cms.findVersions({ collection: 'posts', ...anon }));
  await assert.rejects(cms.create({ collection: 'posts', ...anon, data: { title: 'denied' } }));
  await assert.rejects(cms.update({ collection: 'posts', id: draft.id, ...anon, data: { _status: 'published' } }));
  pass('T-03: anonymous draft/version read and writes denied through Local API');
  await assert.rejects(cms.create({ collection: 'owners', ...anon, data: { email: 'intruder@pw15.invalid', password: 'unused-test-input' } }));
  pass('T-03: public owner creation denied');
  await assert.rejects(cms.create({ collection: 'posts', ...own, draft: true, data: { slug, _status: 'draft' } }));
  pass('T-07: duplicate slug rejected by database contract');
  const unsafe = sampleBody();
  const link = unsafe.root.children[4].children as { fields: { url: string } }[];
  link[0].fields.url = 'javascript:alert(1)';
  await assert.rejects(cms.update({ collection: 'posts', id: draft.id, ...own, draft: true, data: { body: unsafe } }));
  pass('T-05: unsafe link rejected at server boundary');
  const published = await cms.update({ collection: 'posts', id: draft.id, ...own, draft: false,
    data: { ...draft, _status: 'published' } });
  assert.ok(published.publishedAt);
  assert.ok(published.publicUpdatedAt);
  const publicV1 = await cms.findByID({ collection: 'posts', id: draft.id, ...anon, draft: false });
  assert.equal(publicV1.title, 'BÀI THỬ PW-15 V1');
  const newer = await cms.update({ collection: 'posts', id: draft.id, ...own, draft: true,
    data: { title: 'BÀI THỬ PW-15 V2', body: sampleBody('Nội dung V2'), _status: 'draft', publishedAt: '2000-01-01T00:00:00.000Z' } });
  const stillV1 = await cms.findByID({ collection: 'posts', id: draft.id, ...anon, draft: false });
  assert.equal(stillV1.title, publicV1.title);
  assert.equal(stillV1.publicUpdatedAt, publicV1.publicUpdatedAt);
  assert.equal(newer.publishedAt, published.publishedAt);
  assert.equal((await cms.findByID({ collection: 'posts', id: draft.id, ...own, draft: true })).title, newer.title);
  const attemptedDraft = await cms.find({ collection: 'posts', ...anon, draft: true, where: { id: { equals: draft.id } } });
  assert.ok(attemptedDraft.docs.every(doc => doc.title !== newer.title), 'Anonymous draft=true leaked working copy.');
  pass('T-07: V2 draft isolated; public V1 and public date unchanged');
  await assert.rejects(cms.update({ collection: 'posts', id: draft.id, ...own, draft: false,
    data: { ...newer, slug: slug + '-changed', _status: 'published' } }));
  const v2 = await cms.update({ collection: 'posts', id: draft.id, ...own, draft: false,
    data: { ...newer, _status: 'published' } });
  assert.equal((await cms.findByID({ collection: 'posts', id: draft.id, ...anon, draft: false })).title, v2.title);
  pass('T-07: explicit republish updates public; published slug immutable');
  await cms.update({ collection: 'posts', id: draft.id, ...own, draft: true,
    data: { title: 'BÀI THỬ PW-15 V3 CHƯA PUBLIC', body: sampleBody('Nội dung V3 riêng tư'), _status: 'draft' } });
  const snapshot = {
    schema: 'pw15-current-and-working-copy-v1',
    published: await cms.findByID({ collection: 'posts', id: draft.id, ...own, draft: false }),
    working: await cms.findByID({ collection: 'posts', id: draft.id, ...own, draft: true }),
  };
  await mkdir('.runtime', { recursive: true });
  await writeFile('.runtime/article-export.json', JSON.stringify(snapshot, null, 2), { mode: 0o600 });
  await writeFile('.runtime/article-id.json', JSON.stringify({ id: draft.id, slug }), { mode: 0o600 });
  pass('T-10: exported current published and working copy for isolated restore');
  await writeFile('.runtime/integration-results.json', JSON.stringify({ environment: 'PostgreSQL native, local isolated fixture', checks }, null, 2));
} finally { await cms.destroy(); }
process.exit(0);
