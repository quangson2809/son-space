import { listPublishedProjects } from '../../../content/read-site';
import { pageNumber } from '../../../content/search';
import { EmptyState, Pagination, ProjectList } from '../../../components/ContentList';
export const dynamic = 'force-dynamic';
export const metadata = { title: 'Dự án' };
export default async function ProjectsPage({ searchParams }: { searchParams: Promise<{ page?: string | string[] }> }) {
  const page = pageNumber((await searchParams).page);
  return <main id="main-content" className="page"><header className="page-heading"><p className="eyebrow">TỪ Ý TƯỞNG ĐẾN THỰC HIỆN</p><h1>Dự án<span>.</span></h1>
    <p>Những việc đã làm, đang làm và câu chuyện phía sau.</p></header>
    <Suspense key={page} fallback={<ContentLoading />}><Results page={page} /></Suspense>
  </main>;
}

async function Results({ page }: { page: number }) {
  const result = await listPublishedProjects(page);
  return <>{result.docs.length ? <ProjectList projects={result.docs} /> : <EmptyState title="Chưa có dự án công khai trên trang này">Thông tin dự án sẽ có bối cảnh, phần đóng góp và liên kết bằng chứng được phép chia sẻ.</EmptyState>}
    <Pagination path="/du-an" page={page} totalPages={result.totalPages} />
  </>;
}
import { Suspense } from 'react';
import { ContentLoading } from '../../../components/ContentLoading';
