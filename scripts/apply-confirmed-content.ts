import assert from 'node:assert/strict';
import { getPayload } from 'payload';
import config from '../src/payload.config';
import './require-preview';
import { richTextFromHTML } from './richtext-from-html';
import { confirmedContent } from './confirmed-content';

const payload = await getPayload({ config });
const seedPosts = [
  { id: 89, slug: 'mau-tu-y-tuong-den-ban-chay-dau-tien', updatedAt: '2026-11-25T04:14:05.069Z' },
  { id: 90, slug: 'mau-ghi-lai-mot-quyet-dinh-thiet-ke', updatedAt: '2026-11-25T04:14:07.161Z' },
];
const seedProjects = [
  { id: 15, slug: 'mau-khong-gian-ghi-chep', updatedAt: '2026-11-25T04:13:57.359Z' },
  { id: 16, slug: 'mau-bang-dieu-hanh-cong-viec', updatedAt: '2026-11-25T04:13:59.953Z' },
  { id: 17, slug: 'mau-danh-muc-san-pham', updatedAt: '2026-11-25T04:14:02.513Z' },
];
async function preservedData(fidoID?: number) {
  return {
    posts: (await payload.db.pool.query('SELECT id, md5(row_to_json(p)::text) fingerprint FROM posts p WHERE NOT (id = ANY($1::int[])) ORDER BY id', [seedPosts.map(item => item.id)])).rows,
    versions: (await payload.db.pool.query('SELECT v.id, md5(row_to_json(v)::text) fingerprint FROM _posts_v v WHERE NOT (parent_id = ANY($1::int[])) ORDER BY v.id', [seedPosts.map(item => item.id)])).rows,
    projects: (await payload.db.pool.query('SELECT id, md5(row_to_json(p)::text) fingerprint FROM projects p WHERE NOT (id = ANY($1::int[])) ORDER BY id', [[...seedProjects.map(item => item.id), ...(fidoID ? [fidoID] : [])]])).rows,
    users: (await payload.db.pool.query('SELECT id FROM users ORDER BY id')).rows,
  };
}
try {
  // Kiểm toàn bộ manifest trước khi ghi; không xóa bản mẫu đã được chủ nội dung sửa.
  for (const [collection, items] of [['posts', seedPosts], ['projects', seedProjects]] as const) {
    for (const item of items) {
      const result = await payload.find({ collection, overrideAccess: true, draft: true, depth: 0, where: { id: { equals: item.id } }, limit: 1 });
      if (!result.docs[0]) continue;
      assert.equal(result.docs[0].slug, item.slug);
      assert.ok(result.docs[0].title.startsWith('Mẫu —'));
      assert.equal(new Date(result.docs[0].updatedAt).toISOString(), item.updatedAt, 'Changed sample must be reviewed, not deleted automatically');
    }
  }
  const oldFido = await payload.find({ collection: 'projects', overrideAccess: true, draft: true, depth: 0, where: { slug: { equals: confirmedContent.project.slug } }, limit: 1 });
  if (oldFido.docs[0]) assert.equal(oldFido.docs[0].title, confirmedContent.project.title, 'Existing FIDO document must not be overwritten');
  const existingFidoID = oldFido.docs[0]?.id;
  const before = await preservedData(existingFidoID);
  const profileRows = (await payload.db.pool.query('SELECT id, name, headline, introduction, updated_at FROM site_profile ORDER BY id')).rows;
  assert.equal(profileRows.length, 1);
  const originalSampleProfile = profileRows[0].id === 11 && profileRows[0].name === 'Sơn' &&
    profileRows[0].headline === 'Hồ sơ mẫu · Xây dựng sản phẩm web và chia sẻ cách làm' &&
    new Date(profileRows[0].updated_at).toISOString() === '2026-11-25T04:14:09.960Z';
  const appliedProfile = profileRows[0].name === confirmedContent.profile.name &&
    profileRows[0].introduction === confirmedContent.profile.introduction;
  assert.ok(originalSampleProfile || appliedProfile, 'Profile differs from known sample/confirmed content; preserve owner edits');

  let productionStatus: number | null = null;
  let productionLinked = false;
  try {
    const response = await fetch(confirmedContent.productionCandidate, { signal: AbortSignal.timeout(10000), redirect: 'follow' });
    productionStatus = response.status;
    const title = (await response.text()).match(/<title[^>]*>([^<]*)<\/title>/i)?.[1] || '';
    productionLinked = response.ok && /fido/i.test(title) && !/login|not found|deployment/i.test(title);
  } catch { /* Không đặt liên kết bản chạy khi không xác minh được. */ }

  const { html: projectHTML, status: projectStatus, ...projectData } = confirmedContent.project;
  const fido = oldFido.docs[0] || await payload.create({ collection: 'projects', overrideAccess: true,
    data: { ...projectData, evidence: productionLinked ? [{ label: 'Website FIDO', url: confirmedContent.productionCandidate }] : [],
      body: await richTextFromHTML(projectHTML), _status: projectStatus } });

  if (originalSampleProfile) {
    const { html, ...data } = confirmedContent.profile;
    await payload.updateGlobal({ slug: 'site-profile', overrideAccess: true,
      data: { ...data, interests: data.interests.map(item => ({ ...item })), approvedLinks: data.approvedLinks.map(item => ({ ...item })),
        body: await richTextFromHTML(html), selectedProjects: [fido.id], _status: 'published' } });
  }

  const deletedPosts: number[] = [], deletedProjects: number[] = [];
  for (const item of seedPosts) {
    const exists = await payload.find({ collection: 'posts', overrideAccess: true, draft: true, where: { id: { equals: item.id } }, limit: 1 });
    if (!exists.docs.length) continue;
    const result = await payload.delete({ collection: 'posts', overrideAccess: true,
      where: { and: [{ id: { equals: item.id } }, { slug: { equals: item.slug } }, { updatedAt: { equals: item.updatedAt } }] } });
    assert.equal(result.docs.length, 1); deletedPosts.push(item.id);
  }
  for (const item of seedProjects) {
    const exists = await payload.find({ collection: 'projects', overrideAccess: true, draft: true, where: { id: { equals: item.id } }, limit: 1 });
    if (!exists.docs.length) continue;
    const result = await payload.delete({ collection: 'projects', overrideAccess: true,
      where: { and: [{ id: { equals: item.id } }, { slug: { equals: item.slug } }, { updatedAt: { equals: item.updatedAt } }] } });
    assert.equal(result.docs.length, 1); deletedProjects.push(item.id);
  }
  const after = await preservedData(fido.id);
  assert.deepEqual(after, before, 'Real posts/versions, unrelated projects and accounts must remain unchanged');
  const profile = await payload.findGlobal({ slug: 'site-profile', overrideAccess: false, draft: false, depth: 0 });
  assert.equal(profile.name, confirmedContent.profile.name);
  assert.equal(profile.introduction, confirmedContent.profile.introduction);
  assert.ok(profile.approvedLinks?.some(link => link.url === confirmedContent.profile.approvedLinks[0].url));
  assert.ok(!JSON.stringify(profile).includes('example.com'));
  assert.deepEqual(profile.selectedProjects, [fido.id]);
  const publishedFido = await payload.findByID({ collection: 'projects', id: fido.id, overrideAccess: false, draft: false });
  assert.equal(publishedFido.contribution, confirmedContent.project.contribution);
  assert.equal(publishedFido.projectState, 'Dự án cá nhân');
  assert.equal((await payload.find({ collection: 'posts', overrideAccess: true, where: { id: { in: seedPosts.map(item => item.id) } }, limit: 5 })).docs.length, 0);
  assert.equal((await payload.find({ collection: 'projects', overrideAccess: true, where: { id: { in: seedProjects.map(item => item.id) } }, limit: 5 })).docs.length, 0);
  console.log(JSON.stringify({ result: 'PASS', scope: 'User-confirmed profile/FIDO and exact known seed removal on approved Preview DB; no Production release or portrait processing',
    version: confirmedContent.version, profile: originalSampleProfile ? 'updated' : 'preserved-already-applied',
    fidoID: fido.id, deletedPosts, deletedProjects, originalContentAndAccountsPreserved: true,
    productionLink: { candidate: confirmedContent.productionCandidate, status: productionStatus, linked: Boolean(publishedFido.evidence?.length) } }));
} finally { await payload.destroy(); }
