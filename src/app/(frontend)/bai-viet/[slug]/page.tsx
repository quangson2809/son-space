import { notFound } from 'next/navigation';
import { Article } from '../../../../components/Article';
import { readPublishedPost } from '../../../../content/read-post';

export const dynamic = 'force-dynamic';

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  let slug: string;
  try {
    const { slug: encodedSlug } = await params;
    slug = decodeURIComponent(encodedSlug);
  } catch (error) {
    if (error instanceof URIError) notFound();
    throw error;
  }
  const post = await readPublishedPost(slug);
  if (!post) notFound();
  return <main id="main-content" className="page"><a className="back" href="/bai-viet">← Tất cả bài viết</a>
    <Article title={post.title} excerpt={post.excerpt} body={post.body} publishedAt={post.publishedAt} publicUpdatedAt={post.publicUpdatedAt} />
  </main>;
}
