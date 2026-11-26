import type { CollectionConfig } from 'payload';
import { Forbidden } from 'payload';

export const Users: CollectionConfig = {
  slug: 'users',
  auth: true,
  hooks: {
    beforeChange: [({ operation, req, data }) => {
      if (operation === 'create' && req.context.pw15PrivateBootstrap !== true) {
        throw new Forbidden();
      }
      return data;
    }],
  },
  admin: { useAsTitle: 'email' },
  access: {
    // Bootstrap riêng bằng Local API; không nhận đăng ký từ API công khai.
    create: () => false,
    read: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: () => false,
    admin: ({ req }) => Boolean(req.user),
  },
  fields: [],
};
