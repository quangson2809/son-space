import { publicMetadata } from '../../../content/metadata';
import { listPublishedProjects } from '../../../content/read-site';
import { pageNumber } from '../../../content/search';
import { EmptyState, Pagination, ProjectList } from '../../../components/ContentList';
import { notFound } from 'next/navigation';
import { listPublishedSpaces, readSpaceFilter } from '../../../content/read-spaces';
import { SpaceFilter } from '../../../components/spaces/SpaceNavigation';
import { spaceDefinition } from '../../../config/spaces';
export const dynamic = 'force-dynamic';
export const metadata = publicMetadata({ title: 'Dự án', description: 'Các dự án công khai, bối cảnh và phần đóng góp của Sơn.', path: '/du-an' });
export default async function ProjectsPage({ searchParams }: { searchParams: Promise<{ page?: string | string[]; 'khong-gian'?: string | string[] }> }) {
  const params = await searchParams;
  const page = pageNumber(params.page);
  const [spaces, space] = await Promise.all([listPublishedSpaces(), readSpaceFilter(params['khong-gian'])]);
  if (space === null) notFound();
  return <main id="main-content" className="page" data-space-tone={spaceDefinition(space?.slug)?.tone}><header className="page-heading"><p className="eyebrow">TỪ Ý TƯỞNG ĐẾN THỰC HIỆN</p><h1>Dự án<span>.</span></h1>
    <p>{space?.title || 'Những việc đã làm, đang làm và câu chuyện phía sau.'}</p></header>
    <SpaceFilter spaces={spaces} active={space?.slug} kind="du-an" />
    <Suspense key={page + ':' + space?.slug} fallback={<ContentLoading />}><Results page={page} space={space} /></Suspense>
  </main>;
}

async function Results({ page, space }: { page: number; space?: { id: number; slug: string } }) {
  const result = await listPublishedProjects(page, 12, undefined, space?.id);
  return <>{result.docs.length ? <ProjectList projects={result.docs} spaceSlug={space?.slug} /> : <EmptyState title="Chưa có dự án công khai trên trang này">Thông tin dự án sẽ có bối cảnh, phần đóng góp và liên kết bằng chứng được phép chia sẻ.</EmptyState>}
    <Pagination path="/du-an" page={page} totalPages={result.totalPages} spaceSlug={space?.slug} />
  </>;
}
import { Suspense } from 'react';
import { ContentLoading } from '../../../components/ContentLoading';
