import { notFound } from 'next/navigation';
import { Article } from '../../../../components/Article';
import { readPublishedPost } from '../../../../content/read-post';

export const dynamic = 'force-dynamic';

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug: encodedSlug } = await params;
  let slug: string;
  try { slug = decodeURIComponent(encodedSlug); }
  catch { notFound(); }
  const post = await readPublishedPost(slug);
  if (!post) notFound();
  return <main><a className="back" href="/">← Trang chủ</a>
    <Article title={post.title} excerpt={post.excerpt} body={post.body} />
  </main>;
}
