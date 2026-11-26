import type { CollectionConfig } from 'payload';
import { ValidationError } from 'payload';
import { contentSpacesField } from './Spaces';
import { publicationFields } from './content-hooks';
import { normalizeSearch } from '../content/search';
import { getYouTubeVideo, listYouTubeVideos, YouTubeError } from '../video/youtube';

export const Videos: CollectionConfig = {
  slug: 'videos', labels: { singular: 'Video', plural: 'Video' },
  admin: { useAsTitle: 'title', group: 'Nội dung', defaultColumns: ['title', 'spaces', 'featured', '_status'],
    preview: doc => doc.id ? '/xem-truoc/video/' + doc.id : null },
  versions: { drafts: true },
  access: {
    create: ({ req }) => Boolean(req.user), update: ({ req }) => Boolean(req.user), delete: () => false,
    read: ({ req }) => req.user ? true : { _status: { equals: 'published' } },
    readVersions: ({ req }) => Boolean(req.user),
  },
  endpoints: [{ path: '/youtube', method: 'get', handler: async req => {
    if (!req.user) return Response.json({ error: 'Đăng nhập để chọn video.' }, { status: 401 });
    try { return Response.json(await listYouTubeVideos(new URL(req.url || 'http://localhost').searchParams.get('cursor') || ''), { headers: { 'Cache-Control': 'no-store' } }); }
    catch (error) { if (error instanceof YouTubeError) return Response.json({ error: error.message }, { status: error.status }); throw error; }
  } }],
  hooks: { beforeValidate: [async ({ data, originalDoc }) => {
    if (!data) return data;
    const videoId = data.videoId ?? originalDoc?.videoId;
    const refresh = data.refreshFromYouTube === true;
    if (!originalDoc || videoId !== originalDoc.videoId || refresh) {
      try { Object.assign(data, await getYouTubeVideo(videoId)); }
      catch (error) { if (error instanceof YouTubeError) throw new ValidationError({ errors: [{ path: 'videoId', message: error.message }] }); throw error; }
      data.syncedAt = new Date().toISOString();
    } else {
      // Metadata luôn thuộc nguồn API; bỏ qua trường giả mạo qua REST hoặc form.
      for (const key of ['title', 'description', 'thumbnailURL', 'channelId', 'channelTitle', 'youtubePublishedAt', 'duration', 'viewCount', 'embeddable', 'syncedAt']) data[key] = originalDoc[key];
    }
    data.refreshFromYouTube = false;
    const now = new Date().toISOString();
    const published = (data._status ?? originalDoc?._status) === 'published';
    data.publishedAt = originalDoc?.publishedAt ?? (published ? now : null);
    data.publicUpdatedAt = published ? now : originalDoc?.publicUpdatedAt ?? null;
    data.searchText = normalizeSearch([data.title, data.description, data.note ?? originalDoc?.note].join(' '));
    return data;
  }] },
  fields: [
    { name: 'videoId', label: 'Chọn video từ YouTube', type: 'text', required: true, unique: true,
      admin: { components: { Field: '/components/admin/YouTubePicker#YouTubePicker' } } },
    { name: 'title', label: 'Tiêu đề từ YouTube', type: 'text', required: true, admin: { readOnly: true } },
    { name: 'description', label: 'Mô tả từ YouTube', type: 'textarea', admin: { readOnly: true } },
    { name: 'note', label: 'Góc nhìn của Sơn', type: 'textarea' },
    contentSpacesField,
    { name: 'relatedPost', label: 'Bài viết liên quan', type: 'relationship', relationTo: 'posts' },
    { name: 'featured', label: 'Video nổi bật', type: 'checkbox', defaultValue: false, admin: { position: 'sidebar' } },
    ...['thumbnailURL', 'channelId', 'channelTitle', 'duration', 'viewCount'].map(name => ({ name, type: 'text' as const, admin: { readOnly: true, hidden: true } })),
    { name: 'youtubePublishedAt', label: 'Đăng trên YouTube', type: 'date', admin: { readOnly: true } },
    { name: 'embeddable', label: 'YouTube cho phép nhúng', type: 'checkbox', admin: { readOnly: true } },
    { name: 'syncedAt', label: 'Lần lấy thông tin gần nhất', type: 'date', admin: { readOnly: true } },
    { name: 'refreshFromYouTube', label: 'Lấy lại thông tin YouTube khi lưu', type: 'checkbox', virtual: true },
    ...publicationFields,
  ],
};
