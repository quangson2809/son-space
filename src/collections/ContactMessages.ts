import type { CollectionConfig } from 'payload';
import { contactSettings as settings } from '../config/contact';

export const ContactMessages: CollectionConfig = {
  slug: 'contact-messages', labels: { singular: 'Lời nhắn', plural: 'Hộp thư liên hệ' },
  admin: { useAsTitle: 'name', group: 'Kết nối', defaultColumns: ['name', 'email', 'topic', 'handled', 'createdAt'] },
  access: {
    create: ({ req }) => req.context.contactSubmission === true,
    read: ({ req }) => Boolean(req.user), update: ({ req }) => Boolean(req.user), delete: ({ req }) => Boolean(req.user),
  },
  fields: [
    { name: 'name', label: 'Người gửi', type: 'text', required: true, maxLength: settings.limits.name },
    { name: 'email', label: 'Email liên hệ', type: 'email', required: true, index: true },
    { name: 'organization', label: 'Công ty / nhóm', type: 'text', maxLength: settings.limits.organization },
    { name: 'topic', label: 'Chủ đề', type: 'select', required: true, options: [...settings.topics] },
    { name: 'message', label: 'Lời nhắn', type: 'textarea', required: true, maxLength: settings.limits.message },
    { name: 'handled', label: 'Đã xử lý', type: 'checkbox', defaultValue: false, admin: { position: 'sidebar' } },
    { name: 'submissionID', label: 'Mã lượt gửi', type: 'text', required: true, unique: true, admin: { hidden: true } },
  ],
};
