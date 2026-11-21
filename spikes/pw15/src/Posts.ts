import { ValidationError, type CollectionConfig } from 'payload';

function hasText(value: unknown): boolean {
  if (typeof value === 'string') return value.trim().length > 0;
  if (!value || typeof value !== 'object') return false;
  return Object.entries(value).some(([key, child]) =>
    (key === 'text' || key === 'code') ? typeof child === 'string' && child.trim().length > 0
      : typeof child === 'object' && hasText(child));
}

function checkBody(value: unknown): void {
  if (!value || typeof value !== 'object') return;
  const node = value as Record<string, unknown>;
  const allowed = new Set(['root', 'paragraph', 'text', 'linebreak', 'heading', 'link', 'autolink', 'list', 'listitem', 'quote', 'block']);
  if (typeof node.type === 'string' && !allowed.has(node.type)) {
    throw new ValidationError({ errors: [{ path: 'body', message: 'Unsupported rich text node.' }] });
  }
  if (node.type === 'heading' && !['h2', 'h3'].includes(String(node.tag))) {
    throw new ValidationError({ errors: [{ path: 'body', message: 'Only H2/H3 are supported.' }] });
  }
  if (node.type === 'link' || node.type === 'autolink') {
    const fields = node.fields as Record<string, unknown> | undefined;
    const url = String(fields?.url ?? '');
    if (!/^(https?:\/\/|mailto:)/i.test(url)) {
      throw new ValidationError({ errors: [{ path: 'body', message: 'Use an HTTP(S) or email link.' }] });
    }
  }
  if (node.type === 'block') {
    const fields = node.fields as Record<string, unknown> | undefined;
    if (fields?.blockType !== 'code' || typeof fields.code !== 'string' || typeof fields.language !== 'string') {
      throw new ValidationError({ errors: [{ path: 'body', message: 'Unsupported block.' }] });
    }
  }
  for (const child of Object.values(node)) {
    if (Array.isArray(child)) child.forEach(checkBody);
    else if (child && typeof child === 'object') checkBody(child);
  }
}

export const Posts: CollectionConfig = {
  slug: 'posts',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', '_status', 'updatedAt'],
    preview: data => data.id ? '/preview/' + data.id : null,
  },
  access: {
    create: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: () => false,
    read: ({ req }) => req.user ? true : { _status: { equals: 'published' } },
    readVersions: ({ req }) => Boolean(req.user),
  },
  versions: { drafts: { validate: true }, maxPerDoc: 0 },
  hooks: {
    beforeValidate: [async ({ data, originalDoc, req }) => {
      if (!data) return data;
      checkBody(data.body);
      if (originalDoc?.publishedAt && data.slug && data.slug !== originalDoc.slug) {
        throw new ValidationError({ errors: [{ path: 'slug', message: 'Keep the published URL in this spike.' }] });
      }
      if (data._status === 'published' && req.query.draft !== 'true' && req.query.draft !== true) {
        const errors = ['title', 'excerpt', 'slug'].flatMap(key =>
          String(data[key] ?? originalDoc?.[key] ?? '').trim() ? [] : [{ path: key, message: 'Required for publication.' }]);
        if (!hasText(data.body ?? originalDoc?.body)) errors.push({ path: 'body', message: 'Add content before publication.' });
        if (errors.length) throw new ValidationError({ errors });
      }
      return data;
    }],
    beforeChange: [({ data, originalDoc, req }) => {
      const publishing = data._status === 'published' && req.query.draft !== 'true' && req.query.draft !== true;
      data.publishedAt = originalDoc?.publishedAt ?? null;
      data.publicUpdatedAt = originalDoc?.publicUpdatedAt ?? null;
      if (publishing) {
        data.publishedAt ??= new Date().toISOString();
        data.publicUpdatedAt = new Date().toISOString();
      }
      return data;
    }],
  },
  fields: [
    { name: 'title', type: 'text' },
    { name: 'excerpt', type: 'textarea' },
    { name: 'slug', type: 'text', unique: true, index: true, validate: (value: unknown) =>
      !value || (typeof value === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value))
        ? true : 'Use lowercase letters, digits and single hyphens.' },
    { name: 'body', type: 'richText' },
    { name: 'publishedAt', type: 'date', admin: { readOnly: true } },
    { name: 'publicUpdatedAt', type: 'date', admin: { readOnly: true } },
  ],
};
