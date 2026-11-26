import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { publicMetadata } from '../../../content/metadata';
import { listPublishedPosts } from '../../../content/read-post';
import { pageNumber, searchQuery } from '../../../content/search';
import { EmptyState, Pagination, PostList } from '../../../components/ContentList';
import { ContentLoading } from '../../../components/ContentLoading';
import { listPublishedSpaces, readSpaceFilter } from '../../../content/read-spaces';
import { SpaceFilter } from '../../../components/spaces/SpaceNavigation';
import { contentListHref, spaceDefinition } from '../../../config/spaces';
import { resourcePresentation as copy } from '../../../config/resources';
import { VideoShelf } from '../../../components/resources/ResourceCards';
import { listPublishedVideos } from '../../../content/read-videos';
export const dynamic = 'force-dynamic';
export const metadata = publicMetadata({ title: 'Bài viết & video', description: 'Những ghi chép, video và chia sẻ đã xuất bản của Sơn.', path: '/bai-viet' });

type Params = { q?: string | string[]; page?: string | string[]; videoPage?: string | string[]; 'khong-gian'?: string | string[] };
export default async function PostsPage({ searchParams }: { searchParams: Promise<Params> }) {
  const params = await searchParams;
  const query = searchQuery(params.q), page = pageNumber(params.page), videoPage = pageNumber(params.videoPage);
  const [spaces, space] = await Promise.all([listPublishedSpaces(), readSpaceFilter(params['khong-gian'])]);
  if (space === null) notFound();
  return <main id="main-content" className="page resource-page" data-space-tone={spaceDefinition(space?.slug)?.tone}>
    <header className="resource-heading"><p className="eyebrow">{copy.eyebrow}</p><h1>{copy.title}<br /><em>{copy.accent}</em></h1>
      <p>{space?.title || copy.introduction}</p></header>
    <nav className="resource-jump" aria-label="Khám phá nội dung"><a href="#ghi-chep">Bài viết</a><a href="#video">Video</a></nav>
    <div className="resource-toolbar" id="ghi-chep"><SpaceFilter spaces={spaces} active={space?.slug} kind="bai-viet" query={query} />
      <form className="search-form" action="/bai-viet" method="get" role="search"><label htmlFor="post-query">Tìm bài viết & video</label>
        {space && <input type="hidden" name="khong-gian" value={space.slug} />}
        <div><input id="post-query" name="q" type="search" defaultValue={query} maxLength={200} placeholder="Nhập từ khóa…" /><button type="submit">Tìm kiếm</button></div>
      </form></div>
    <Suspense key={query + ':' + page + ':' + videoPage + ':' + space?.slug} fallback={<ContentLoading />}><Results query={query} page={page} videoPage={videoPage} space={space} /></Suspense>
  </main>;
}

async function Results({ query, page, videoPage, space }: { query: string; page: number; videoPage: number; space?: { id: number; slug: string } }) {
  const [result, videos] = await Promise.all([listPublishedPosts(query, page, 12, space?.id), listPublishedVideos(query, videoPage, 6, space?.id)]);
  return <><header className="resource-section-head"><div><p className="eyebrow">ĐỌC & SUY NGẪM</p><h2>{copy.articles}</h2></div></header>
    <p className="result-summary" role="status">{result.totalDocs} bài viết{query && <> cho “{query}” · <a href={contentListHref('bai-viet', space?.slug)}>Xóa tìm kiếm</a></>}</p>
    {result.docs.length ? <PostList posts={result.docs} spaceSlug={space?.slug} /> : <EmptyState title={query ? 'Chưa tìm thấy bài phù hợp' : 'Chưa có bài viết trên trang này'}>
      {query ? 'Thử một từ khóa khác hoặc xóa tìm kiếm để xem tất cả bài viết.' : 'Bài viết đã xuất bản sẽ được hiển thị tại đây.'}</EmptyState>}
    <Pagination path="/bai-viet" query={query} page={page} totalPages={result.totalPages} spaceSlug={space?.slug} preserve={{ videoPage: String(videoPage) }} />
    <VideoShelf videos={videos.docs} spaceSlug={space?.slug} />
    <p className="result-summary" role="status">{videos.totalDocs} video{query && <> cho “{query}”</>}</p>
    <Pagination path="/bai-viet" query={query} page={videoPage} totalPages={videos.totalPages} spaceSlug={space?.slug} pageKey="videoPage" preserve={{ page: String(page) }} anchor="#video" label="Phân trang video" />
  </>;
}
