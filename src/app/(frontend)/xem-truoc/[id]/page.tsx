import { Article } from '../../../../components/Article';
import { readPrivateDraft } from '../../../../content/read-post';
import { loadPrivatePreview } from '../../../../content/route-helpers';

export const dynamic = 'force-dynamic';

export default async function PreviewPage({ params }: { params: Promise<{ id: string }> }) {
  const { id, doc: post } = await loadPrivatePreview(params, readPrivateDraft);
  return <main id="main-content" className="page">
    <aside className="preview-banner">Xem trước riêng tư · Bản lưu gần nhất</aside>
    <a className="back" href={'/admin/collections/posts/' + id}>← Tiếp tục biên tập</a>
    <Article title={post.title} excerpt={post.excerpt} body={post.body} coverImage={post.coverImage} />
  </main>;
}
