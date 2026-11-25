import { notFound } from 'next/navigation';
import { Article } from '../../../../components/Article';
import { readPublishedPost } from '../../../../content/read-post';
import { publicMetadata } from '../../../../content/metadata';

export const dynamic = 'force-dynamic';
type Props = { params: Promise<{ slug: string }> };

async function postForPage(params: Props['params']) {
  let slug: string;
  try { slug = decodeURIComponent((await params).slug); }
  catch (error) { if (error instanceof URIError) notFound(); throw error; }
  const post = await readPublishedPost(slug);
  if (!post) notFound();
  return post;
}

export async function generateMetadata({ params }: Props) {
  const post = await readPublishedPost((await params).slug);
  if (!post) notFound();
  return publicMetadata({ title: post.title, description: post.excerpt,
    path: '/bai-viet/' + encodeURIComponent(post.slug),
    article: { publishedAt: post.publishedAt, modifiedAt: post.publicUpdatedAt } });
}

export default async function PostPage({ params }: Props) {
  const post = await postForPage(params);
  return <main id="main-content" className="page"><a className="back" href="/bai-viet">← Tất cả bài viết</a>
    <Article title={post.title} excerpt={post.excerpt} body={post.body} publishedAt={post.publishedAt} publicUpdatedAt={post.publicUpdatedAt} />
  </main>;
}
