import { notFound } from 'next/navigation';
import { Article } from '../../../../components/Article';
import { readPublishedPost } from '../../../../content/read-post';
import { publicMetadata } from '../../../../content/metadata';
import { listPublishedSpaces, readSpaceFilter, relatedSpaceIDs } from '../../../../content/read-spaces';
import { ContentSpaceLinks } from '../../../../components/spaces/SpaceNavigation';
import { contentListHref, spaceDefinition } from '../../../../config/spaces';
import { videosForPost } from '../../../../content/read-videos';

export const dynamic = 'force-dynamic';
type Props = { params: Promise<{ slug: string }>; searchParams: Promise<{ 'khong-gian'?: string | string[] }> };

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

export default async function PostPage({ params, searchParams }: Props) {
  const post = await postForPage(params);
  const [spaces, space, videos] = await Promise.all([listPublishedSpaces(), readSpaceFilter((await searchParams)['khong-gian']), videosForPost(post.id)]);
  const ids = relatedSpaceIDs(post.spaces);
  if (space === null || (space && !ids.includes(space.id))) notFound();
  return <main id="main-content" className="page" data-space-tone={spaceDefinition(space?.slug)?.tone}><a className="back" href={contentListHref('bai-viet', space?.slug)}>← {space ? space.title : 'Tất cả bài viết'}</a>
    <ContentSpaceLinks spaces={spaces.filter(item => ids.includes(item.id))} />
    <Article title={post.title} excerpt={post.excerpt} body={post.body} videos={videos} publishedAt={post.publishedAt} publicUpdatedAt={post.publicUpdatedAt} />
  </main>;
}
