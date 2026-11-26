import type { CollectionConfig, Field } from 'payload';
import { spaceDefinition, spaceDefinitions } from '../config/spaces';
import { publishCollectionImages } from '../content/publish-media';

export const contentSpacesField: Field = {
  name: 'spaces', label: 'Không gian', type: 'relationship', relationTo: 'spaces', hasMany: true,
  filterOptions: { slug: { in: spaceDefinitions.map(space => space.slug) } },
  admin: { position: 'sidebar', description: 'Chọn một hoặc nhiều không gian phù hợp. Để trống để chỉ xuất hiện trong danh sách chung.' },
};

export const Spaces: CollectionConfig = {
  slug: 'spaces', labels: { singular: 'Không gian', plural: 'Không gian' },
  admin: { useAsTitle: 'title', group: 'Nội dung', defaultColumns: ['title', '_status', 'updatedAt'],
    preview: doc => doc.id ? '/xem-truoc/khong-gian/' + doc.id : null },
  versions: { drafts: true },
  hooks: { afterChange: [publishCollectionImages] },
  access: {
    create: () => false, delete: () => false,
    read: ({ req }) => req.user ? true : { _status: { equals: 'published' } },
    update: ({ req }) => Boolean(req.user), readVersions: ({ req }) => Boolean(req.user),
  },
  fields: [
    { name: 'title', label: 'Tên không gian', type: 'text', required: true },
    { name: 'slug', label: 'Đường dẫn', type: 'text', required: true, unique: true,
      admin: { readOnly: true, description: 'Ba đường dẫn ổn định của website.' }, access: { update: () => false },
      validate: (value: unknown) => spaceDefinition(value) ? true : 'Chọn một không gian đã được thiết lập.' },
    { name: 'introduction', label: 'Giới thiệu ngắn', type: 'textarea', required: true },
    { name: 'body', label: 'Giới thiệu chi tiết', type: 'richText' },
  ],
};
