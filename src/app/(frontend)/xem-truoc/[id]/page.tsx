import { headers } from 'next/headers';
import { notFound } from 'next/navigation';
import { Article } from '../../../../components/Article';
import { readPrivateDraft } from '../../../../content/read-post';

export const dynamic = 'force-dynamic';

export default async function PreviewPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const numericID = Number(id);
  if (!Number.isSafeInteger(numericID) || numericID < 1) notFound();
  const post = await readPrivateDraft(numericID, new Headers(await headers()));
  if (!post) notFound();
  return <main id="main-content" className="page">
    <aside className="preview-banner">Xem trước riêng tư · Bản lưu gần nhất</aside>
    <a className="back" href={'/admin/collections/posts/' + numericID}>← Tiếp tục biên tập</a>
    <Article title={post.title} excerpt={post.excerpt} body={post.body} coverImage={post.coverImage} />
  </main>;
}
