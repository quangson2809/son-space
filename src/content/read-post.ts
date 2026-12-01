import { postVideos } from './post-media';
import { getPayload, type Where } from 'payload';
import config from '../payload.config';
import { cache } from 'react';
import { normalizeSearch } from './search';
import { readPrivateDoc, readPublishedBySlug } from './payload-read';

export const readPublishedPost = cache((slug: string) =>
  readPublishedBySlug('posts', slug, {
    title: true, slug: true, excerpt: true, coverImage: true, body: true, publishedAt: true, publicUpdatedAt: true, spaces: true,
  }),
);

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

export const readPrivateDraft = (id: number, requestHeaders: Headers) =>
  readPrivateDoc('posts', id, requestHeaders, { title: true, excerpt: true, body: true, coverImage: true, spaces: true });
