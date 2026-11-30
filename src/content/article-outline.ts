import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical';
import { richTextPlainText } from './search';

export function articleOutline(body?: SerializedEditorState | null) {
  const headings: { id: string; title: string; level: string }[] = [];
  const data = body ? structuredClone(body) : null;
  const visit = (node: Record<string, unknown>) => {
    if (node.type === 'heading') {
      const id = 'noi-dung-' + (headings.length + 1);
      node.anchorID = id;
      headings.push({ id, title: richTextPlainText(node), level: String(node.tag) });
    }
    if (Array.isArray(node.children)) node.children.forEach(child => { if (child && typeof child === 'object') visit(child as Record<string, unknown>); });
  };
  if (data) visit(data.root);
  return { data, headings };
}
