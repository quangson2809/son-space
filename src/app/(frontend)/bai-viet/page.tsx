import { publicMetadata } from '../../../content/metadata';
import { listPublishedPosts } from '../../../content/read-post';
import { pageNumber, searchQuery } from '../../../content/search';
import { EmptyState, Pagination, PostList } from '../../../components/ContentList';
import { notFound } from 'next/navigation';
import { listPublishedSpaces, readSpaceFilter } from '../../../content/read-spaces';
import { SpaceFilter } from '../../../components/spaces/SpaceNavigation';
import { contentListHref, spaceDefinition } from '../../../config/spaces';
export const dynamic = 'force-dynamic';
export const metadata = publicMetadata({ title: 'Bài viết', description: 'Những ghi chép và chia sẻ đã xuất bản của Sơn.', path: '/bai-viet' });

export default async function PostsPage({ searchParams }: { searchParams: Promise<{ q?: string | string[]; page?: string | string[]; 'khong-gian'?: string | string[] }> }) {
  const params = await searchParams;
  const query = searchQuery(params.q), page = pageNumber(params.page);
  const [spaces, space] = await Promise.all([listPublishedSpaces(), readSpaceFilter(params['khong-gian'])]);
  if (space === null) notFound();
  return <main id="main-content" className="page" data-space-tone={spaceDefinition(space?.slug)?.tone}><header className="page-heading"><p className="eyebrow">ĐỌC & SUY NGẪM</p><h1>Những ghi chép<span>.</span></h1>
    <p>{space?.title || 'Công nghệ, trải nghiệm và những điều đáng để nghĩ thêm.'}</p></header>
    <SpaceFilter spaces={spaces} active={space?.slug} kind="bai-viet" query={query} />
    <form className="search-form" action="/bai-viet" method="get" role="search"><label htmlFor="post-query">Tìm bài viết</label>
      {space && <input type="hidden" name="khong-gian" value={space.slug} />}
      <div><input id="post-query" name="q" type="search" defaultValue={query} maxLength={200} placeholder="Nhập từ khóa, có hoặc không dấu…" />
        <button type="submit" data-studio-hover><span data-studio-content>Tìm kiếm ↗</span></button></div></form>
    <Suspense key={query + ':' + page + ':' + space?.slug} fallback={<ContentLoading />}><Results query={query} page={page} space={space} /></Suspense>
  </main>;
}

async function Results({ query, page, space }: { query: string; page: number; space?: { id: number; slug: string } }) {
  const result = await listPublishedPosts(query, page, 12, space?.id);
  return <><p className="result-summary" role="status">{result.totalDocs} bài viết{query && <> cho “{query}” · <a href={contentListHref('bai-viet', space?.slug)}>Xóa tìm kiếm</a></>}</p>
    {result.docs.length ? <PostList posts={result.docs} spaceSlug={space?.slug} /> : <EmptyState title={query ? 'Chưa tìm thấy bài phù hợp' : 'Chưa có bài viết trên trang này'}>
      {query ? 'Thử một từ khóa khác hoặc xóa tìm kiếm để xem tất cả bài viết.' : 'Bài viết đã xuất bản sẽ được hiển thị tại đây.'}</EmptyState>}
    <Pagination path="/bai-viet" query={query} page={page} totalPages={result.totalPages} spaceSlug={space?.slug} />
  </>;
}
import { Suspense } from 'react';
import { ContentLoading } from '../../../components/ContentLoading';
