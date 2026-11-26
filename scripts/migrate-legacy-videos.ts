import { getPayload } from 'payload';
import config from '../src/payload.config';
import { postVideos } from '../src/content/post-media';
import './require-preview';

if (process.env.MIGRATE_LEGACY_VIDEOS !== '1') throw new Error('Explicit Preview video migration required.');
const payload = await getPayload({ config });
try {
  const owner = (await payload.find({ collection: 'users', limit: 1 })).docs[0];
  if (!owner) throw new Error('Existing CMS owner required.');
  const user = { ...owner, collection: 'users' as const };
  let page = 1, created = 0, existing = 0;
  const failures: { postID: number; videoId: string }[] = [];
  do {
    const posts = await payload.find({ collection: 'posts', overrideAccess: false, draft: false, page, limit: 25, depth: 0,
      select: { body: true, spaces: true } });
    for (const post of posts.docs) for (const video of postVideos(post.body)) {
      const found = await payload.find({ collection: 'videos', where: { videoId: { equals: video.id } }, limit: 1, depth: 0 });
      if (found.docs.length) { existing++; continue; }
      try {
        // Chỉ tạo nháp từ nguồn API; không sửa/publish lại bài hoặc thay phiên bản đã có.
        await payload.create({ collection: 'videos', user, overrideAccess: false, draft: true,
          data: { videoId: video.id, title: '', relatedPost: post.id, spaces: post.spaces, _status: 'draft' } });
        created++;
      } catch { failures.push({ postID: post.id, videoId: video.id }); }
    }
    if (!posts.hasNextPage) break;
    page++;
  } while (true);
  console.log(JSON.stringify({ created, existing, failures, postsUnchanged: true, publishedAutomatically: false }));
  if (failures.length) process.exitCode = 1;
} finally { await payload.destroy(); }
