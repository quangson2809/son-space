import { getPayload } from 'payload';
import { cache } from 'react';
import config from '../payload.config';
import { spaceDefinition, spaceDefinitions } from '../config/spaces';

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
  const payload = await getPayload({ config });
  const result = await payload.find({ collection: 'spaces', overrideAccess: false, draft: false, depth: 0, limit: 1,
    where: { slug: { equals: slug } }, select: { title: true, slug: true, introduction: true, body: true },
  });
  return result.docs[0] ?? null;
});

// undefined: không lọc; null: tham số sai hoặc không gian chưa công khai.
export async function readSpaceFilter(value: string | string[] | undefined) {
  if (value === undefined) return undefined;
  return typeof value === 'string' ? readPublishedSpace(value) : null;
}

export async function readPrivateSpace(id: number, requestHeaders: Headers) {
  const payload = await getPayload({ config });
  const { user } = await payload.auth({ headers: requestHeaders });
  if (!user) return null;
  try { return await payload.findByID({ collection: 'spaces', id, user, overrideAccess: false, draft: true, depth: 0 }); }
  catch (error) { if ((error as { status?: number }).status === 404) return null; throw error; }
}

export function relatedSpaceIDs(values?: (number | { id: number })[] | null) {
  return values?.map(value => typeof value === 'number' ? value : value.id) ?? [];
}
