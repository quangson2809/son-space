export function normalizeSearch(value: string): string {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[đĐ]/g, 'd').toLocaleLowerCase('vi').replace(/\s+/g, ' ').trim();
}

export function richTextPlainText(value: unknown): string {
  if (!value || typeof value !== 'object') return '';
  const node = value as Record<string, unknown>;
  const own = typeof node.text === 'string' ? node.text : '';
  const children = Array.isArray(node.children) ? node.children.map(richTextPlainText).join(' ') : '';
  return [own, children, richTextPlainText(node.root)].filter(Boolean).join(' ');
}

export function pageNumber(value: string | string[] | undefined): number {
  const n = Number(typeof value === 'string' ? value : 1);
  return Number.isSafeInteger(n) && n >= 1 && n <= 1000 ? n : 1;
}

export function searchQuery(value: string | string[] | undefined): string {
  // Giới hạn tài nguyên đầu vào của tìm kiếm, không phải giới hạn nội dung bài.
  return typeof value === 'string' ? value.trim().slice(0, 200) : '';
}
