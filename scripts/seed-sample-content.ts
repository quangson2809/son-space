import assert from 'node:assert/strict';
import { getPayload } from 'payload';
import config from '../src/payload.config';
import './require-preview';
import { richTextFromHTML } from './richtext-from-html';
import { SAMPLE_CONTENT_VERSION, samplePosts, sampleProfile, sampleProjects } from './sample-content';

const payload = await getPayload({ config });
const postSlugs = samplePosts.map(item => item.slug);
const projectSlugs = sampleProjects.map(item => item.slug);
async function existingContent() {
  return {
    posts: (await payload.db.pool.query('SELECT id, md5(row_to_json(p)::text) fingerprint FROM posts p WHERE NOT (slug = ANY($1::text[])) ORDER BY id', [postSlugs])).rows,
    postVersions: (await payload.db.pool.query('SELECT v.id, md5(row_to_json(v)::text) fingerprint FROM _posts_v v JOIN posts p ON p.id=v.parent_id WHERE NOT (p.slug = ANY($1::text[])) ORDER BY v.id', [postSlugs])).rows,
    projects: (await payload.db.pool.query('SELECT id, md5(row_to_json(p)::text) fingerprint FROM projects p WHERE NOT (slug = ANY($1::text[])) ORDER BY id', [projectSlugs])).rows,
    users: (await payload.db.pool.query('SELECT id FROM users ORDER BY id')).rows,
  };
}
try {
  const before = await existingContent();
const profileBefore = (await payload.db.pool.query('SELECT id, md5(row_to_json(p)::text) fingerprint FROM site_profile p ORDER BY id')).rows;
const profileVersionsBefore = (await payload.db.pool.query('SELECT id, md5(row_to_json(v)::text) fingerprint FROM _site_profile_v v ORDER BY id')).rows;
const result = { version: SAMPLE_CONTENT_VERSION, createdPosts: [] as number[], createdProjects: [] as number[],
  reusedPosts: [] as number[], reusedProjects: [] as number[], profile: 'preserved' };

  const projectIDs: number[] = [];
  for (const sample of sampleProjects) {
    const existing = await payload.find({ collection: 'projects', overrideAccess: true, draft: true,
      where: { slug: { equals: sample.slug } }, limit: 1, depth: 0 });
    if (existing.docs[0]) {
      assert.ok(existing.docs[0].title.startsWith('Mẫu —'), 'Reserved sample slug contains non-sample content; nothing overwritten');
      projectIDs.push(existing.docs[0].id); result.reusedProjects.push(existing.docs[0].id); continue;
    }
    const { html, ...data } = sample;
    const doc = await payload.create({ collection: 'projects', overrideAccess: true,
      data: { ...data, body: await richTextFromHTML(html),
        evidence: [{ label: 'Liên kết mẫu — chưa phải demo thật', url: 'https://example.com/case-study' }], _status: 'published' } });
    projectIDs.push(doc.id); result.createdProjects.push(doc.id);
  }
  for (const sample of samplePosts) {
    const existing = await payload.find({ collection: 'posts', overrideAccess: true, draft: true,
      where: { slug: { equals: sample.slug } }, limit: 1, depth: 0 });
    if (existing.docs[0]) {
      assert.ok(existing.docs[0].title.startsWith('Mẫu —'), 'Reserved sample slug contains non-sample content; nothing overwritten');
      result.reusedPosts.push(existing.docs[0].id); continue;
    }
    const { html, ...data } = sample;
    const doc = await payload.create({ collection: 'posts', overrideAccess: true,
      data: { ...data, body: await richTextFromHTML(html), _status: 'published' } });
    result.createdPosts.push(doc.id);
  }

  // Không ghi đè global đã có, kể cả khi chủ nội dung đã chỉnh phần mẫu.
  const currentProfile = (await payload.db.pool.query('SELECT id, md5(row_to_json(p)::text) fingerprint FROM site_profile p ORDER BY id')).rows;
  const currentProfileVersions = (await payload.db.pool.query('SELECT id, md5(row_to_json(v)::text) fingerprint FROM _site_profile_v v ORDER BY id')).rows;
  if (profileBefore.length === 0 && profileVersionsBefore.length === 0 && currentProfile.length === 0 && currentProfileVersions.length === 0) {
    const { html, ...data } = sampleProfile;
    await payload.updateGlobal({ slug: 'site-profile', overrideAccess: true,
      data: { ...data, body: await richTextFromHTML(html), selectedProjects: projectIDs, _status: 'published' } });
    result.profile = 'created';
  } else {
    assert.deepEqual((await payload.db.pool.query('SELECT id, md5(row_to_json(p)::text) fingerprint FROM site_profile p ORDER BY id')).rows, currentProfile);
    assert.deepEqual((await payload.db.pool.query('SELECT id, md5(row_to_json(v)::text) fingerprint FROM _site_profile_v v ORDER BY id')).rows, currentProfileVersions);
  }

  assert.deepEqual(await existingContent(), before, 'Non-sample posts/versions/projects and account IDs must stay unchanged');
  for (const slug of postSlugs) {
    const doc = await payload.find({ collection: 'posts', overrideAccess: false, draft: false,
      where: { slug: { equals: slug } }, depth: 0, limit: 1 });
    assert.equal(doc.docs.length, 1); assert.ok(doc.docs[0].title.startsWith('Mẫu —'));
  }
  for (const slug of projectSlugs) {
    const doc = await payload.find({ collection: 'projects', overrideAccess: false, draft: false,
      where: { slug: { equals: slug } }, depth: 0, limit: 1 });
    assert.equal(doc.docs.length, 1); assert.ok(doc.docs[0].title.startsWith('Mẫu —'));
  }
  const profile = await payload.findGlobal({ slug: 'site-profile', overrideAccess: false, draft: false, depth: 0 });
  if (result.profile === 'created') {
    assert.equal(profile._status, 'published');
    assert.equal(profile.headline, sampleProfile.headline);
    assert.equal(profile.approvedLinks?.length, 3);
    assert.deepEqual(profile.selectedProjects, projectIDs);
  }
  console.log(JSON.stringify({ result: 'PASS', scope: 'Authorized persistent Preview sample seed; excludes Production and factual biography approval',
    ...result, nonSampleContentUnchanged: true, publishedPosts: postSlugs.length, publishedProjects: projectSlugs.length }));
} finally { await payload.destroy(); }
