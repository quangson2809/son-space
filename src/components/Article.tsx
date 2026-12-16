import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical';
import { RichText, type JSXConvertersFunction } from '@payloadcms/richtext-lexical/react';
import { PublicationDate } from './PublicationDate';
import { articleOutline } from '../content/article-outline';
import type { Media } from '../payload-types';
import './article.css';

type ArticleProps = {
  title?: string | null;
  excerpt?: string | null;
  body?: SerializedEditorState | null;
  publishedAt?: string | null;
  publicUpdatedAt?: string | null;
  coverImage?: number | Media | null;
};

export function Article({ title, excerpt, body, publishedAt, publicUpdatedAt, coverImage }: ArticleProps) {
  const { data, headings } = articleOutline(body);
  const converters: JSXConvertersFunction = ({ defaultConverters }) => ({ ...defaultConverters,
    heading: ({ node, nodesToJSX }) => {
      const Tag = node.tag === 'h3' ? 'h3' : node.tag === 'h4' ? 'h4' : node.tag === 'h5' ? 'h5' : node.tag === 'h6' ? 'h6' : 'h2';
      return <Tag id={'anchorID' in node && typeof node.anchorID === 'string' ? node.anchorID : undefined}>{nodesToJSX({ nodes: node.children })}</Tag>;
    },
    upload: ({ node }) => {
      if (node.relationTo !== 'media' || !node.value || typeof node.value !== 'object') return null;
      const image = node.value;
      if (typeof image.url !== 'string' || typeof image.mimeType !== 'string' || !image.mimeType.startsWith('image/')) return null;
      return <figure><img src={image.url} alt={typeof node.fields?.alt === 'string' ? node.fields.alt : image.alt || ''}
        width={image.width || undefined} height={image.height || undefined} loading="lazy" />
        {image.caption && <figcaption>{image.caption}</figcaption>}</figure>;
    },
  });
  return <article className="article">
    <header className="article-header"><p className="eyebrow">SON’S SPACE</p>
    <h1>{title || 'Bản nháp chưa có tiêu đề'}</h1>
    {excerpt && <p className="excerpt">{excerpt}</p>}
    {publishedAt && <p className="article-date">Xuất bản <PublicationDate value={publishedAt} />
      {publicUpdatedAt && publicUpdatedAt !== publishedAt && <> · Cập nhật <PublicationDate value={publicUpdatedAt} /></>}</p>}
    </header>
    {coverImage && typeof coverImage === 'object' && coverImage.url && <figure className="article-cover"><img src={coverImage.url} alt={coverImage.alt} width={coverImage.width || undefined} height={coverImage.height || undefined} />{coverImage.caption && <figcaption>{coverImage.caption}</figcaption>}</figure>}
    <div className="article-layout">
      {headings.length > 1 && <aside className="article-outline"><details open><summary>Trong bài viết này</summary><nav aria-label="Mục lục bài viết"><ol>{headings.map(heading => <li key={heading.id} data-level={heading.level}><a href={'#' + heading.id}>{heading.title}</a></li>)}</ol></nav></details></aside>}
      <div className="article-content">
        {data ? <RichText data={data} converters={converters} /> : <p>Chưa có nội dung được lưu.</p>}</div>
    </div>
  </article>;
}
