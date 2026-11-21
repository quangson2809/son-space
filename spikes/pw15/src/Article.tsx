import { RichText, type JSXConvertersFunction } from '@payloadcms/richtext-lexical/react';
import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical';
import type { DefaultNodeTypes, SerializedBlockNode } from '@payloadcms/richtext-lexical';
import type { Post } from '../payload-types';

type CodeNode = SerializedBlockNode<{ blockType: 'code'; language: string; code: string }>;
const converters: JSXConvertersFunction<DefaultNodeTypes | CodeNode> = ({ defaultConverters }) => ({
  ...defaultConverters,
  blocks: { code: ({ node }) => {
    const fields = node.fields;
    return <pre><code data-language={fields.language}>{fields.code}</code></pre>;
  } },
});
export function Article({ post, preview = false }: { post: Pick<Post, 'id' | 'title' | 'excerpt' | 'body' | 'publicUpdatedAt'>; preview?: boolean }) {
  return <main>
    <p className="eyebrow">Son’s Space · PW-15 · Nội dung thử</p>
    {preview && <aside role="status">Xem trước riêng tư — bản lưu gần nhất; thay đổi chưa lưu chưa xuất hiện.</aside>}
    <article><h1>{post.title || 'Bài chưa có tiêu đề'}</h1>
      {post.excerpt && <p className="excerpt">{post.excerpt}</p>}
      {post.publicUpdatedAt && <p>Cập nhật bản công khai: <time>{post.publicUpdatedAt}</time></p>}
      {post.body && <RichText data={post.body as SerializedEditorState} converters={converters} />}
    </article>
    <p><a href="/">Danh sách bài thử</a></p>
  </main>;
}
