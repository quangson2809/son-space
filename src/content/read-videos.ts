import { getPayload, type Where } from 'payload';
import config from '../payload.config';
import { normalizeSearch } from './search';

export async function listPublishedVideos(query = '', page = 1, limit = 6, spaceID?: number) {
  const payload = await getPayload({ config });
  const conditions: Where[] = [];
  if (query) conditions.push({ searchText: { contains: normalizeSearch(query) } });
  if (spaceID !== undefined) conditions.push({ spaces: { equals: spaceID } });
  return payload.find({ collection: 'videos', overrideAccess: false, draft: false, context: { v1PublicSearch: true },
    where: conditions.length ? { and: conditions } : undefined,
    page, limit, depth: 1, sort: ['-featured', '-youtubePublishedAt'],
    select: { videoId: true, title: true, description: true, note: true, thumbnailURL: true, duration: true,
      viewCount: true, channelTitle: true, youtubePublishedAt: true, embeddable: true, relatedPost: true, featured: true },
    populate: { posts: { title: true, slug: true, _status: true } },
  });
}

export async function videosForPost(postID: number) {
  const payload = await getPayload({ config });
  const result = await payload.find({ collection: 'videos', overrideAccess: false, draft: false,
    where: { relatedPost: { equals: postID } }, limit: 6, depth: 0, sort: '-featured',
    select: { videoId: true, title: true, thumbnailURL: true, embeddable: true, duration: true } });
  return result.docs;
}
