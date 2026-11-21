import { getPayload } from 'payload';
import config from '@payload-config';
export const getCMS = () => getPayload({ config });
export const publicSelect = { title: true, slug: true, excerpt: true, body: true, publishedAt: true, publicUpdatedAt: true } as const;
export async function publicPosts(slug?: string) {
  const cms = await getCMS();
  return cms.find({
    collection: 'posts', overrideAccess: false, user: null, draft: false,
    where: { and: [{ _status: { equals: 'published' } }, ...(slug ? [{ slug: { equals: slug } }] : [])] },
    select: publicSelect, depth: 0, limit: 20,
  });
}
