import { postVideos } from './post-media';
import { getPayload } from 'payload';
import config from '../payload.config';
import { cache } from 'react';
import { normalizeSearch } from './search';
import type { Where } from 'payload';

export const readPublishedPost = cache(async (slug: string) => {
  const payload = await getPayload({ config });
  const result = await payload.find({
    collection: 'posts', overrideAccess: false, draft: false,
    where: { slug: { equals: slug } }, limit: 1, depth: 1,
    select: { title: true, slug: true, excerpt: true, coverImage: true, body: true, publishedAt: true, publicUpdatedAt: true, spaces: true },
  });
  return result.docs[0] ?? null;
});

export async function listPublishedPosts(query = '', page = 1, limit = 12, spaceID?: number) {
  const payload = await getPayload({ config });
  const term = normalizeSearch(query);
  const conditions: Where[] = [];
  if (term) conditions.push({ searchText: { contains: term } });
  if (spaceID !== undefined) conditions.push({ spaces: { equals: spaceID } });
  const result = await payload.find({ collection: 'posts', overrideAccess: false, draft: false,
    context: { v1PublicSearch: true },
    where: conditions.length ? { and: conditions } : undefined,
    sort: '-publishedAt', page, limit, depth: 1,
    select: { title: true, slug: true, excerpt: true, coverImage: true, publishedAt: true, publicUpdatedAt: true, body: true },
  });
  return { ...result, docs: result.docs.map(({ body, ...post }) => ({ ...post, videos: postVideos(body) })) };
}

export async function readPrivateDraft(id: number, requestHeaders: Headers) {
  const payload = await getPayload({ config });
  const { user } = await payload.auth({ headers: requestHeaders });
  if (!user) return null;
  try {
    return await payload.findByID({
      collection: 'posts', id, user, overrideAccess: false, draft: true, depth: 1,
      select: { title: true, excerpt: true, body: true, coverImage: true, spaces: true },
    });
  } catch (error) {
    if ((error as { status?: number }).status === 404) return null;
    throw error;
  }
}
