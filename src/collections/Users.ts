import type { CollectionConfig } from 'payload';
import { Forbidden } from 'payload';
import { isAuthenticated, neverAllow } from './content-hooks';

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
    create: neverAllow,
    read: isAuthenticated,
    update: isAuthenticated,
    delete: neverAllow,
    admin: ({ req }) => Boolean(req.user),
  },
  fields: [],
};
