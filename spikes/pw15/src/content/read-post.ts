import { getPayload } from 'payload';
import config from '../payload.config';

export async function readPublishedPost(slug: string) {
  const payload = await getPayload({ config });
  const result = await payload.find({
    collection: 'posts', overrideAccess: false, draft: false,
    where: { slug: { equals: slug } }, limit: 1, depth: 0,
    select: { title: true, excerpt: true, body: true },
  });
  return result.docs[0] ?? null;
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
