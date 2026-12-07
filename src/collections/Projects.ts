import type { CollectionConfig } from 'payload';
import { approvedURL, authenticatedContentAccess, maintainPublication, publicationFields, stableSlug } from './content-hooks';
import { contentSpacesField } from './Spaces';
import { publishCollectionImages } from '../content/publish-media';

export const Projects: CollectionConfig = {
  slug: 'projects', labels: { singular: 'Dự án', plural: 'Dự án' },
  admin: { useAsTitle: 'title', defaultColumns: ['title', 'spaces', '_status', 'updatedAt'], preview: doc => doc.id ? '/xem-truoc/du-an/' + doc.id : null },
  versions: { drafts: true },
  hooks: { beforeChange: [maintainPublication], afterChange: [publishCollectionImages] },
  access: authenticatedContentAccess(),
  fields: [
    { name: 'title', label: 'Tên dự án', type: 'text', required: true },
    stableSlug,
    { name: 'summary', label: 'Tóm tắt', type: 'textarea', required: true },
    { name: 'projectState', label: 'Trạng thái dự án', type: 'text', required: true },
    { name: 'contribution', label: 'Vai trò và phần đóng góp', type: 'textarea', required: true },
    { name: 'body', label: 'Bối cảnh, cách thực hiện và giới hạn', type: 'richText', required: true },
    contentSpacesField,
    { name: 'evidence', label: 'Liên kết bằng chứng được phép công khai', type: 'array', fields: [
      { name: 'label', label: 'Tên liên kết', type: 'text', required: true },
      { name: 'url', type: 'text', required: true, validate: approvedURL },
    ] },
    ...publicationFields,
  ],
};
