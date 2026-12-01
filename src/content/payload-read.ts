import { getPayload, type DataFromCollectionSlug, type SelectType } from 'payload';
import config from '../payload.config';

export type ContentCollection = 'posts' | 'projects' | 'spaces';

/** Fetches a single published document by exact slug with public access enforced. */
export async function readPublishedBySlug<K extends ContentCollection, S extends SelectType>(
  collection: K,
  slug: string,
  select: S,
): Promise<DataFromCollectionSlug<K> | null> {
  const payload = await getPayload({ config });
  const result = await payload.find({
    collection,
    overrideAccess: false,
    draft: false,
    where: { slug: { equals: slug } },
    limit: 1,
    depth: 1,
    select,
  });
  return (result.docs[0] as DataFromCollectionSlug<K> | undefined) ?? null;
}

/** Authenticates the request and returns a private draft document by ID, or null if unauthorized/missing. */
export async function readPrivateDoc<K extends ContentCollection>(
  collection: K,
  id: number,
  requestHeaders: Headers,
  select?: SelectType,
): Promise<DataFromCollectionSlug<K> | null> {
  const payload = await getPayload({ config });
  const { user } = await payload.auth({ headers: requestHeaders });
  if (!user) return null;
  try {
    return (await payload.findByID({
      collection,
      id,
      user,
      overrideAccess: false,
      draft: true,
      depth: 1,
      ...(select ? { select } : {}),
    })) as DataFromCollectionSlug<K>;
  } catch (error) {
    if ((error as { status?: number }).status === 404) return null;
    throw error;
  }
}
