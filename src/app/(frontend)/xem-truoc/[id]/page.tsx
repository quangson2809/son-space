import { Article } from '../../../../components/Article';
import { PreviewBanner } from '../../../../components/ContentList';
import { readPrivateDraft } from '../../../../content/read-post';
import { loadPrivatePreview } from '../../../../content/route-helpers';

export const dynamic = 'force-dynamic';

export default async function PreviewPage({ params }: { params: Promise<{ id: string }> }) {
  const { id, doc: post } = await loadPrivatePreview(params, readPrivateDraft);
  return <main id="main-content" className="page">
    <PreviewBanner collection="posts" id={id} />
    <Article title={post.title} excerpt={post.excerpt} body={post.body} coverImage={post.coverImage} />
  </main>;
}
