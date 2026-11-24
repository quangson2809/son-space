import assert from 'node:assert/strict';
import { randomBytes, randomUUID } from 'node:crypto';
import { getPayload } from 'payload';
import config from '../src/payload.config';
import './require-preview';
import { createRichTextFixture } from './richtext-fixture';
import { listPublishedPosts, readPublishedPost } from '../src/content/read-post';
import { listPublishedProjects, readPublishedProject, readSiteProfile } from '../src/content/read-site';

const payload = await getPayload({ config });
const suffix = randomUUID();
const prefix = 'Fixture V1 ' + suffix;
const posts: number[] = [], projects: number[] = [];
let userID: number | undefined;
const checks: string[] = [];
const baseline = (await payload.db.pool.query('SELECT id, md5(row_to_json(p)::text) fingerprint FROM posts p ORDER BY id')).rows;
const profileWasEmpty = Number((await payload.db.pool.query('SELECT count(*) n FROM site_profile')).rows[0].n) === 0;
const body = await createRichTextFixture();
const denied = (e: unknown) => [400, 403, 404].includes((e as { status: number }).status);

try {
  const owner = await payload.create({ collection: 'users', overrideAccess: true, context: { pw15PrivateBootstrap: true },
    data: { email: 'v1-' + suffix + '@fixture.invalid', password: randomBytes(36).toString('base64url') } });
  userID = owner.id;
  const draft = await payload.create({ collection: 'posts', draft: true, user: owner, overrideAccess: false,
    data: { title: '', slug: 'v1-incomplete-' + suffix, excerpt: '', body } });
  posts.push(draft.id);
  assert.ok(!(await listPublishedPosts(suffix)).docs.some(p => p.id === draft.id));
  await assert.rejects(payload.update({ collection: 'posts', id: draft.id, user: owner, overrideAccess: false,
    data: { _status: 'published' } }), denied);
  checks.push('incomplete-draft-saves-but-cannot-publish');

  const post = await payload.create({ collection: 'posts', user: owner, overrideAccess: false,
    data: { title: 'Sinh viên đầu tư alpha ' + suffix, slug: 'v1-search-' + suffix,
      excerpt: prefix, body, _status: 'published' } });
  posts.push(post.id);
  assert.ok(post.publishedAt && post.publicUpdatedAt);
  const firstDate = post.publishedAt, firstUpdate = post.publicUpdatedAt;
  assert.ok((await listPublishedPosts('sinh vien dau tu alpha ' + suffix)).docs.some(p => p.id === post.id));
  assert.ok((await listPublishedPosts('sinh vien dau tu alpha ' + suffix)).docs.every(p => !Object.hasOwn(p, 'searchText')));
  await payload.update({ collection: 'posts', id: post.id, draft: true, user: owner, overrideAccess: false,
    data: { title: 'Bí mật beta ' + suffix, _status: 'draft' } });
  assert.ok(!(await listPublishedPosts('bi mat beta ' + suffix)).docs.some(p => p.id === post.id));
  assert.ok((await listPublishedPosts('sinh vien dau tu alpha ' + suffix)).docs.some(p => p.id === post.id));
  const old = await readPublishedPost(post.slug);
  assert.equal(old?.publishedAt, firstDate); assert.equal(old?.publicUpdatedAt, firstUpdate);
  checks.push('accent-insensitive-search-published-revision-only');
  await assert.rejects(payload.update({ collection: 'posts', id: post.id, user: owner, overrideAccess: false,
    data: { slug: 'v1-rejected-' + suffix, _status: 'published' } }), denied);
  await payload.update({ collection: 'posts', id: post.id, user: owner, overrideAccess: false,
    data: { _status: 'published', publishedAt: '2000-01-01T00:00:00.000Z', publicUpdatedAt: '2000-01-01T00:00:00.000Z' } });
  const updated = await readPublishedPost(post.slug);
  assert.equal(updated?.publishedAt, firstDate);
  assert.ok(updated?.publicUpdatedAt && updated.publicUpdatedAt !== '2000-01-01T00:00:00.000Z');
  assert.notEqual(updated?.publicUpdatedAt, firstUpdate, 'Republish must advance the public revision date');
  assert.ok((await listPublishedPosts('bi mat beta ' + suffix)).docs.some(p => p.id === post.id));
  assert.ok(!(await listPublishedPosts('sinh vien dau tu alpha ' + suffix)).docs.some(p => p.id === post.id));
  const pageOne = await listPublishedPosts('', 1, 1), pageTwo = await listPublishedPosts('', 2, 1);
  assert.equal(pageOne.docs.length, 1); assert.equal(pageTwo.docs.length, 1);
  assert.notEqual(pageOne.docs[0].id, pageTwo.docs[0].id);
  checks.push('stable-slug-server-dates-republish-and-pagination');

  const project = await payload.create({ collection: 'projects', user: owner, overrideAccess: false, draft: true,
    data: { title: prefix, slug: 'v1-project-' + suffix, summary: prefix, projectState: 'Fixture đang thử',
      contribution: 'Đóng góp mẫu có nhãn fixture.', body, evidence: [{ label: 'Nguồn fixture', url: 'https://example.com/v1-fixture' }] } });
  projects.push(project.id);
  assert.equal(await readPublishedProject(project.slug), null);
  await assert.rejects(payload.findByID({ collection: 'projects', id: project.id, overrideAccess: false }), denied);
  await payload.update({ collection: 'projects', id: project.id, user: owner, overrideAccess: false, data: { _status: 'published' } });
  assert.ok((await listPublishedProjects()).docs.some(p => p.id === project.id));
  await payload.update({ collection: 'projects', id: project.id, user: owner, overrideAccess: false, draft: true,
    data: { title: prefix + ' PRIVATE', _status: 'draft' } });
  assert.equal((await readPublishedProject(project.slug))?.title, prefix);
  await assert.rejects(payload.update({ collection: 'projects', id: project.id, user: owner, overrideAccess: false,
    data: { evidence: [{ label: 'Rejected', url: 'javascript:alert(1)' }], _status: 'published' } }), denied);
  checks.push('project-draft-publish-public-snapshot-and-url-validation');

  if (profileWasEmpty) {
    await payload.updateGlobal({ slug: 'site-profile', user: owner, overrideAccess: false, draft: true,
      data: { name: prefix + ' PRIVATE', introduction: prefix + ' PRIVATE', _status: 'draft' } });
    const anonymousDraft = await payload.findGlobal({ slug: 'site-profile', overrideAccess: false, draft: true });
    assert.ok(!JSON.stringify(anonymousDraft).includes(prefix));
    assert.equal(await readSiteProfile(), null);
    await payload.updateGlobal({ slug: 'site-profile', user: owner, overrideAccess: false,
      data: { name: prefix, introduction: prefix, approvedLinks: [{ label: 'Fixture contact', url: 'mailto:fixture@example.invalid' }],
        selectedProjects: [project.id], _status: 'published' } });
    assert.equal((await readSiteProfile())?.name, prefix);
    await assert.rejects(payload.updateGlobal({ slug: 'site-profile', user: owner, overrideAccess: false,
      data: { approvedLinks: [{ label: 'Rejected empty contact', url: '' }], _status: 'published' } }), denied);
    assert.equal((await readSiteProfile())?.name, prefix);
    await payload.updateGlobal({ slug: 'site-profile', user: owner, overrideAccess: false, draft: true,
      data: { name: prefix + ' PRIVATE', approvedLinks: [{ label: 'Private fixture', url: 'https://example.com/private-' + suffix }], _status: 'draft' } });
    assert.equal((await readSiteProfile())?.name, prefix);
    const latestGuest = await payload.findGlobal({ slug: 'site-profile', overrideAccess: false, draft: true });
    assert.ok(!JSON.stringify(latestGuest).includes('PRIVATE') && !JSON.stringify(latestGuest).includes('private-' + suffix));
    await assert.rejects(payload.findGlobalVersions({ slug: 'site-profile', overrideAccess: false }), denied);
    checks.push('global-profile-draft-private-published-links-and-versions');
  } else {
    checks.push('global-fixture-write-skipped-existing-owner-profile-preserved');
  }
} finally {
  try {
    // Global không trả ID như collection; chỉ dọn nhãn UUID riêng khi bảng ban đầu rỗng.
    if (profileWasEmpty) {
      await payload.db.pool.query('DELETE FROM _site_profile_v WHERE version_name = ANY($1::text[])', [[prefix, prefix + ' PRIVATE']]);
      const removed = await payload.db.pool.query('DELETE FROM site_profile WHERE name = ANY($1::text[])', [[prefix, prefix + ' PRIVATE']]);
      assert.ok((removed.rowCount ?? 0) <= 1, 'Only the newly created fixture global may be removed');
      assert.equal(Number((await payload.db.pool.query('SELECT count(*) n FROM site_profile')).rows[0].n), 0, 'Fixture global must be removed');
      assert.equal(Number((await payload.db.pool.query('SELECT count(*) n FROM _site_profile_v')).rows[0].n), 0, 'Fixture global versions must be removed');
    }
    for (const id of projects.reverse()) await payload.delete({ collection: 'projects', id, overrideAccess: true });
    for (const id of posts.reverse()) await payload.delete({ collection: 'posts', id, overrideAccess: true });
    if (userID !== undefined) await payload.delete({ collection: 'users', id: userID, overrideAccess: true });
    assert.deepEqual((await payload.db.pool.query('SELECT id, md5(row_to_json(p)::text) fingerprint FROM posts p ORDER BY id')).rows, baseline);
    checks.push('existing-owner-posts-unchanged-and-fixtures-removed');
  } finally { await payload.destroy(); }
}
console.log(JSON.stringify({ result: 'PASS', scope: 'V1 server integration; browser/editor UAT remains deferred', checks }));
