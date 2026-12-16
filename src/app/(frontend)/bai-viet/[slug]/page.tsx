import { Article } from '../../../../components/Article';
import { readPublishedPost } from '../../../../content/read-post';
import { publicMetadata } from '../../../../content/metadata';
import { decodeRouteSlug, loadDetailSpaceContext, requireFound } from '../../../../content/route-helpers';
import { ContentSpaceLinks } from '../../../../components/spaces/SpaceNavigation';
import { contentListHref, spaceDefinition } from '../../../../config/spaces';

export const dynamic = 'force-dynamic';
type Props = { params: Promise<{ slug: string }>; searchParams: Promise<{ 'khong-gian'?: string | string[] }> };

export async function generateMetadata({ params }: Props) {
  const post = requireFound(await readPublishedPost((await params).slug));
  return publicMetadata({ title: post.title, description: post.excerpt,
    path: '/bai-viet/' + encodeURIComponent(post.slug),
    article: { publishedAt: post.publishedAt, modifiedAt: post.publicUpdatedAt } });
}

export default async function PostPage({ params, searchParams }: Props) {
  const post = requireFound(await readPublishedPost(await decodeRouteSlug(params)));
  const { space, itemSpaces } = await loadDetailSpaceContext(searchParams, post.spaces);
  return <main id="main-content" className="page" data-space-tone={spaceDefinition(space?.slug)?.tone}><a className="back" href={contentListHref('bai-viet', space?.slug)}>← {space ? space.title : 'Tất cả bài viết'}</a>
    <ContentSpaceLinks spaces={itemSpaces} />
    <Article title={post.title} excerpt={post.excerpt} body={post.body} coverImage={post.coverImage} publishedAt={post.publishedAt} publicUpdatedAt={post.publicUpdatedAt} />
  </main>;
}
