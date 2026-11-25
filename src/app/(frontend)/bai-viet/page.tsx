import { publicMetadata } from '../../../content/metadata';
import { listPublishedPosts } from '../../../content/read-post';
import { pageNumber, searchQuery } from '../../../content/search';
import { EmptyState, Pagination, PostList } from '../../../components/ContentList';
export const dynamic = 'force-dynamic';
export const metadata = publicMetadata({ title: 'Bài viết', description: 'Những ghi chép và chia sẻ đã xuất bản của Sơn.', path: '/bai-viet' });

export default async function PostsPage({ searchParams }: { searchParams: Promise<{ q?: string | string[]; page?: string | string[] }> }) {
  const params = await searchParams;
  const query = searchQuery(params.q), page = pageNumber(params.page);
  return <main id="main-content" className="page"><header className="page-heading"><p className="eyebrow">ĐỌC & SUY NGẪM</p><h1>Những ghi chép<span>.</span></h1>
    <p>Công nghệ, trải nghiệm và những điều đáng để nghĩ thêm.</p></header>
    <form className="search-form" action="/bai-viet" method="get" role="search"><label htmlFor="post-query">Tìm bài viết</label>
      <div><input id="post-query" name="q" type="search" defaultValue={query} maxLength={200} placeholder="Nhập từ khóa, có hoặc không dấu…" />
        <button type="submit">Tìm kiếm ↗</button></div></form>
    <Suspense key={query + ':' + page} fallback={<ContentLoading />}><Results query={query} page={page} /></Suspense>
  </main>;
}

async function Results({ query, page }: { query: string; page: number }) {
  const result = await listPublishedPosts(query, page);
  return <><p className="result-summary" role="status">{result.totalDocs} bài viết{query && <> cho “{query}” · <a href="/bai-viet">Xóa tìm kiếm</a></>}</p>
    {result.docs.length ? <PostList posts={result.docs} /> : <EmptyState title={query ? 'Chưa tìm thấy bài phù hợp' : 'Chưa có bài viết trên trang này'}>
      {query ? 'Thử một từ khóa khác hoặc xóa tìm kiếm để xem tất cả bài viết.' : 'Bài viết đã xuất bản sẽ được hiển thị tại đây.'}</EmptyState>}
    <Pagination path="/bai-viet" query={query} page={page} totalPages={result.totalPages} />
  </>;
}
import { Suspense } from 'react';
import { ContentLoading } from '../../../components/ContentLoading';
