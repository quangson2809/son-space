import { randomUUID } from 'node:crypto';
import { APIError, Forbidden, ValidationError, type CollectionConfig } from 'payload';

export const imageTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/avif'];
export const maximumImageBytes = 4 * 1024 * 1024;

export const Media: CollectionConfig = {
  slug: 'media', labels: { singular: 'Ảnh', plural: 'Thư viện ảnh' },
  admin: { group: 'Nội dung', useAsTitle: 'alt', defaultColumns: ['filename', 'alt', 'isPublic', 'updatedAt'],
    description: process.env.SUPABASE_S3_ACCESS_KEY_ID && process.env.SUPABASE_S3_SECRET_ACCESS_KEY
      ? 'Tải ảnh không quá 4 MB, nhập mô tả rồi lưu. Trong bài viết, dùng nút + trên thanh công cụ để chèn ảnh đã lưu.'
      : 'Kho ảnh chưa sẵn sàng. Cần hoàn tất kết nối kho ảnh trước khi tải và lưu ảnh mới.' },
  upload: { mimeTypes: imageTypes, disableLocalStorage: true, bulkUpload: true },
  access: {
    create: ({ req }) => Boolean(req.user), update: ({ req }) => Boolean(req.user), delete: () => false,
    read: ({ req }) => req.user ? true : { isPublic: { equals: true } },
  },
  hooks: { beforeOperation: [async ({ operation, req, args }) => {
    if ((operation !== 'create' && operation !== 'update') || !req.file) return args;
    if (!req.user) throw new Forbidden();
    if (!process.env.SUPABASE_S3_ACCESS_KEY_ID || !process.env.SUPABASE_S3_SECRET_ACCESS_KEY) {
      throw new APIError('Kho ảnh chưa được kết nối. Vui lòng thử lại sau khi hoàn tất cấu hình.', 503, undefined, true);
    }
    if (!imageTypes.includes(req.file.mimetype) || req.file.size > maximumImageBytes) {
      throw new ValidationError({ errors: [{ path: 'file', message: 'Chọn ảnh JPG, PNG, WebP, GIF hoặc AVIF không quá 4 MB.' }] });
    }
    if (operation === 'update' && 'id' in args && (typeof args.id === 'number' || typeof args.id === 'string')) {
      const image = await req.payload.findByID({ collection: 'media', id: args.id, req, overrideAccess: false });
      if (image.isPublic) throw new ValidationError({ errors: [{ path: 'file', message: 'Ảnh đã xuất bản đang được sử dụng. Hãy tải ảnh mới để thay trong bản nháp.' }] });
    }
    // Tên riêng cho từng lần tải; không ghi đè file đã được bài khác tham chiếu.
    req.file.name = randomUUID() + '-' + req.file.name.replace(/[^a-zA-Z0-9._-]/g, '-').slice(-100);
    return args;
  }] },
  fields: [
    { name: 'alt', label: 'Mô tả ảnh', type: 'text', required: true },
    { name: 'caption', label: 'Chú thích / nguồn ảnh', type: 'text' },
    { name: 'isPublic', label: 'Đã được dùng trong nội dung xuất bản', type: 'checkbox', defaultValue: false,
      admin: { readOnly: true, description: 'Ảnh mới được giữ riêng tư. Khi xuất bản nội dung có ảnh, website tự cho phép người đọc xem ảnh đó.' },
      access: { create: () => false, update: () => false } },
  ],
};
