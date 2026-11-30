import type { CollectionConfig } from 'payload';
import { maintainPublication, publicationFields, stableSlug } from './content-hooks';
import { contentSpacesField } from './Spaces';
import { publishCollectionImages } from '../content/publish-media';

export const Posts: CollectionConfig = {
  slug: 'posts',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'spaces', '_status', 'updatedAt'],
    preview: doc => doc.id ? '/xem-truoc/' + encodeURIComponent(String(doc.id)) : null,
  },
  versions: { drafts: true },
  hooks: { beforeChange: [maintainPublication], afterChange: [publishCollectionImages] },
  access: {
    create: ({ req }) => Boolean(req.user),
    read: ({ req }) => req.user ? true : { _status: { equals: 'published' } },
    update: ({ req }) => Boolean(req.user),
    delete: () => false,
    readVersions: ({ req }) => Boolean(req.user),
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    stableSlug,
    { name: 'excerpt', type: 'textarea', required: true },
    { name: 'coverImage', label: 'Ảnh bìa', type: 'upload', relationTo: 'media' },
    { name: 'body', type: 'richText', required: true },
    contentSpacesField,
    ...publicationFields,
  ],
};
