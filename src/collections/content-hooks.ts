import type { Access, CollectionBeforeChangeHook, Field } from 'payload';
import { ValidationError } from 'payload';
import { normalizeSearch, richTextPlainText } from '../content/search';

export const isAuthenticated: Access = ({ req }) => Boolean(req.user);
export const neverAllow: Access = () => false;
export const publishedOrAuthenticated: Access = ({ req }) => req.user ? true : { _status: { equals: 'published' } };

export const versionedContentAccess = {
  create: isAuthenticated,
  read: publishedOrAuthenticated,
  update: isAuthenticated,
  delete: neverAllow,
  readVersions: isAuthenticated,
};

export const maintainPublication: CollectionBeforeChangeHook = ({ data, originalDoc, collection }) => {
  if (originalDoc?.publishedAt && data.slug !== undefined && data.slug !== originalDoc.slug) {
    throw new ValidationError({ collection: collection.slug, errors: [{ path: 'slug', message: 'Không đổi đường dẫn đã xuất bản.' }] });
  }
  if ((data._status ?? originalDoc?._status ?? 'draft') === 'published') {
    const now = new Date().toISOString();
    data.publishedAt = originalDoc?.publishedAt ?? now;
    data.publicUpdatedAt = now;
  } else {
    data.publishedAt = originalDoc?.publishedAt ?? null;
    data.publicUpdatedAt = originalDoc?.publicUpdatedAt ?? null;
  }
  data.searchText = normalizeSearch([data.title ?? originalDoc?.title ?? '',
    data.excerpt ?? data.summary ?? originalDoc?.excerpt ?? originalDoc?.summary ?? '',
    richTextPlainText(data.body ?? originalDoc?.body)].join(' '));
  return data;
};

export const stableSlug: Field = {
  name: 'slug', type: 'text', required: true, unique: true,
  admin: { description: 'Giữ nguyên đường dẫn sau khi xuất bản.' },
};

export const publicationFields: Field[] = [
  { name: 'publishedAt', label: 'Xuất bản lần đầu', type: 'date', admin: { readOnly: true }, access: { update: () => false } },
  { name: 'publicUpdatedAt', label: 'Cập nhật bản công khai', type: 'date', admin: { readOnly: true }, access: { update: () => false } },
  { name: 'searchText', type: 'textarea', admin: { hidden: true },
    access: { read: ({ req }) => req.context.v1PublicSearch === true, update: () => false } },
];

export function approvedURL(value: unknown): true | string {
  if (!value) return 'Nhập liên kết hợp lệ.';
  try {
    const url = new URL(String(value));
    if (['https:', 'http:', 'mailto:'].includes(url.protocol) && !url.username && !url.password) return true;
  } catch { /* Trả lỗi nhập liệu bên dưới. */ }
  return 'Dùng liên kết https, http hoặc mailto hợp lệ.';
}
