import { getPayload } from 'payload';
import { cache } from 'react';
import config from '../payload.config';
import type { Where } from 'payload';

export const readSiteProfile = cache(async (depth: 0 | 1 = 1) => {
  const payload = await getPayload({ config });
  const doc = await payload.findGlobal({ slug: 'site-profile', overrideAccess: false, draft: false, depth });
  return doc._status === 'published' ? doc : null;
});

export async function listPublishedProjects(page = 1, limit = 12, ids?: number[], spaceID?: number) {
  const payload = await getPayload({ config });
  const selected = ids?.slice(0, limit);
  const conditions: Where[] = [];
  if (selected?.length) conditions.push({ id: { in: selected } });
  if (spaceID !== undefined) conditions.push({ spaces: { equals: spaceID } });
  const result = await payload.find({ collection: 'projects', overrideAccess: false, draft: false, page, limit, depth: 0,
    where: conditions.length ? { and: conditions } : undefined,
    sort: '-publishedAt', select: { title: true, slug: true, summary: true, projectState: true, contribution: true },
  });
  if (selected?.length) result.docs.sort((a, b) => selected.indexOf(a.id) - selected.indexOf(b.id));
  return result;
}

export const readPublishedProject = cache(async (slug: string) => {
  const payload = await getPayload({ config });
  const result = await payload.find({ collection: 'projects', overrideAccess: false, draft: false,
    where: { slug: { equals: slug } }, limit: 1, depth: 1,
    select: { title: true, slug: true, summary: true, projectState: true, contribution: true, body: true, evidence: true, spaces: true },
  });
  return result.docs[0] ?? null;
});

export async function readPrivateProject(id: number, requestHeaders: Headers) {
  const payload = await getPayload({ config });
  const { user } = await payload.auth({ headers: requestHeaders });
  if (!user) return null;
  try { return await payload.findByID({ collection: 'projects', id, user, overrideAccess: false, draft: true, depth: 1 }); }
  catch (error) { if ((error as { status?: number }).status === 404) return null; throw error; }
}
