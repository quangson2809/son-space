import { getPayload } from 'payload';
import { cache } from 'react';
import config from '../payload.config';
import { spaceDefinition, spaceDefinitions } from '../config/spaces';
import { readPrivateDoc, readPublishedBySlug } from './payload-read';

export const listPublishedSpaces = cache(async () => {
  const payload = await getPayload({ config });
  const result = await payload.find({ collection: 'spaces', overrideAccess: false, draft: false, depth: 0,
    limit: spaceDefinitions.length, where: { slug: { in: spaceDefinitions.map(space => space.slug) } },
    select: { title: true, slug: true, introduction: true },
  });
  return result.docs.sort((a, b) => spaceDefinitions.findIndex(space => space.slug === a.slug) - spaceDefinitions.findIndex(space => space.slug === b.slug));
});

export const readPublishedSpace = cache(async (slug: string) => {
  if (!spaceDefinition(slug)) return null;
  return readPublishedBySlug('spaces', slug, { title: true, slug: true, introduction: true, body: true });
});

// undefined: không lọc; null: tham số sai hoặc không gian chưa công khai.
export async function readSpaceFilter(value: string | string[] | undefined) {
  if (value === undefined) return undefined;
  return typeof value === 'string' ? readPublishedSpace(value) : null;
}

export const readPrivateSpace = (id: number, requestHeaders: Headers) =>
  readPrivateDoc('spaces', id, requestHeaders);

export function relatedSpaceIDs(values?: (number | { id: number })[] | null) {
  return values?.map(value => typeof value === 'number' ? value : value.id) ?? [];
}
