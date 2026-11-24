import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical';
import { RichText } from '@payloadcms/richtext-lexical/react';

type ArticleProps = {
  title?: string | null;
  excerpt?: string | null;
  body?: SerializedEditorState | null;
};

export function Article({ title, excerpt, body }: ArticleProps) {
  return <article className="article">
    <h1>{title || 'Bản nháp chưa có tiêu đề'}</h1>
    {excerpt && <p className="excerpt">{excerpt}</p>}
    {body ? <RichText data={body} /> : <p>Chưa có nội dung được lưu.</p>}
  </article>;
}
