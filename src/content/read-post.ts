import { getPayload } from 'payload';
import config from '../payload.config';
import { cache } from 'react';
import { normalizeSearch } from './search';

export const readPublishedPost = cache(async (slug: string) => {
  const payload = await getPayload({ config });
  const result = await payload.find({
    collection: 'posts', overrideAccess: false, draft: false,
    where: { slug: { equals: slug } }, limit: 1, depth: 0,
    select: { title: true, slug: true, excerpt: true, body: true, publishedAt: true, publicUpdatedAt: true },
  });
  return result.docs[0] ?? null;
});

export async function listPublishedPosts(query = '', page = 1, limit = 12) {
  const payload = await getPayload({ config });
  const term = normalizeSearch(query);
  return payload.find({ collection: 'posts', overrideAccess: false, draft: false,
    context: { v1PublicSearch: true },
    where: term ? { searchText: { contains: term } } : undefined,
    sort: '-publishedAt', page, limit, depth: 0,
    select: { title: true, slug: true, excerpt: true, publishedAt: true, publicUpdatedAt: true },
  });
}

export async function readPrivateDraft(id: number, requestHeaders: Headers) {
  const payload = await getPayload({ config });
  const { user } = await payload.auth({ headers: requestHeaders });
  if (!user) return null;
  try {
    return await payload.findByID({
      collection: 'posts', id, user, overrideAccess: false, draft: true, depth: 0,
      select: { title: true, excerpt: true, body: true },
    });
  } catch (error) {
    if ((error as { status?: number }).status === 404) return null;
    throw error;
  }
}
