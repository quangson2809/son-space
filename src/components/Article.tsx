import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical';
import { RichText } from '@payloadcms/richtext-lexical/react';
import { PublicationDate } from './ContentList';

type ArticleProps = {
  title?: string | null;
  excerpt?: string | null;
  body?: SerializedEditorState | null;
  publishedAt?: string | null;
  publicUpdatedAt?: string | null;
};

export function Article({ title, excerpt, body, publishedAt, publicUpdatedAt }: ArticleProps) {
  return <article className="article">
    <h1>{title || 'Bản nháp chưa có tiêu đề'}</h1>
    {excerpt && <p className="excerpt">{excerpt}</p>}
    {publishedAt && <p className="article-date">Xuất bản <PublicationDate value={publishedAt} />
      {publicUpdatedAt && publicUpdatedAt !== publishedAt && <> · Cập nhật <PublicationDate value={publicUpdatedAt} /></>}</p>}
    {body ? <RichText data={body} /> : <p>Chưa có nội dung được lưu.</p>}
  </article>;
}
