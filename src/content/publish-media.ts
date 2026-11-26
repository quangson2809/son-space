import { APIError, type CollectionAfterChangeHook, type GlobalAfterChangeHook, type PayloadRequest } from 'payload';

export function referencedImageIDs(value: unknown, found = new Set<number>()): Set<number> {
  if (!value || typeof value !== 'object') return found;
  const node = value as Record<string, unknown>;
  if (node.type === 'upload' && node.relationTo === 'media') {
    const id = typeof node.value === 'object' && node.value ? (node.value as Record<string, unknown>).id : node.value;
    if (typeof id === 'number' && Number.isSafeInteger(id) && id > 0) found.add(id);
  }
  for (const child of Object.values(node)) {
    if (Array.isArray(child)) child.forEach(item => referencedImageIDs(item, found));
    else if (child && typeof child === 'object') referencedImageIDs(child, found);
  }
  return found;
}

async function publishImages(doc: Record<string, unknown>, req: PayloadRequest) {
  if (doc._status !== 'published') return;
  const ids = referencedImageIDs(doc.body);
  const cover = typeof doc.coverImage === 'object' && doc.coverImage ? (doc.coverImage as Record<string, unknown>).id : doc.coverImage;
  if (typeof cover === 'number' && Number.isSafeInteger(cover) && cover > 0) ids.add(cover);
  if (!ids.size) return;
  const images = await req.payload.find({ collection: 'media', req, overrideAccess: true,
    where: { id: { in: [...ids] } }, limit: ids.size, depth: 0 });
  if (images.totalDocs !== ids.size) throw new APIError('Có ảnh không còn tồn tại. Hãy chọn lại ảnh trước khi xuất bản.', 400, undefined, true);
  const result = await req.payload.update({ collection: 'media', req, overrideAccess: true,
    where: { and: [{ id: { in: [...ids] } }, { isPublic: { not_equals: true } }] }, data: { isPublic: true } });
  if (result.errors.length) throw new APIError('Chưa thể xuất bản ảnh. Vui lòng thử lại để giữ nội dung đồng bộ.', 500, undefined, true);
}

export const publishCollectionImages: CollectionAfterChangeHook = async ({ doc, req }) => { await publishImages(doc, req); return doc; };
export const publishProfileImages: GlobalAfterChangeHook = async ({ doc, req }) => { await publishImages(doc, req); return doc; };
