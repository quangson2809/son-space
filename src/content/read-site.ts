import { getPayload, type Where } from 'payload';
import { cache } from 'react';
import config from '../payload.config';
import { readPrivateDoc, readPublishedBySlug } from './payload-read';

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

export const readPublishedProject = cache((slug: string) =>
  readPublishedBySlug('projects', slug, {
    title: true, slug: true, summary: true, projectState: true, contribution: true, body: true, evidence: true, spaces: true,
  }),
);

export const readPrivateProject = (id: number, requestHeaders: Headers) =>
  readPrivateDoc('projects', id, requestHeaders);
