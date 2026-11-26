import type { GlobalConfig } from 'payload';
import { approvedURL } from '../collections/content-hooks';
import { publishProfileImages } from '../content/publish-media';

export const SiteProfile: GlobalConfig = {
  slug: 'site-profile', label: 'Hồ sơ và liên hệ',
  versions: { drafts: true },
  access: { read: () => true, update: ({ req }) => Boolean(req.user), readVersions: ({ req }) => Boolean(req.user) },
  hooks: { afterChange: [publishProfileImages], afterRead: [({ doc, req }) => {
    if (req.user) return doc;
    // Global không có where-filter như collection; chặn mọi đường đọc draft ở server.
    if (doc._status !== 'published') return {};
    return Object.fromEntries(['name', 'headline', 'introduction', 'body', 'interests', 'approvedLinks', 'selectedProjects', '_status']
      .map(key => [key, doc[key]]));
  }] },
  fields: [
    { name: 'name', label: 'Tên hiển thị', type: 'text' },
    { name: 'headline', label: 'Giới thiệu ngắn / vai trò được công khai', type: 'text' },
    { name: 'introduction', label: 'Đoạn giới thiệu', type: 'textarea' },
    { name: 'body', label: 'Giới thiệu chi tiết', type: 'richText' },
    { name: 'interests', label: 'Chủ đề quan tâm', type: 'array', fields: [{ name: 'label', type: 'text', required: true }] },
    { name: 'approvedLinks', label: 'Kênh liên hệ được phép công khai', type: 'array', fields: [
      { name: 'label', type: 'text', required: true },
      { name: 'url', type: 'text', required: true, validate: approvedURL },
    ] },
    { name: 'selectedProjects', label: 'Dự án nổi bật', type: 'relationship', relationTo: 'projects', hasMany: true },
  ],
};
