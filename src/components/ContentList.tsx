import { ResourceCards, type ResourcePost } from './resources/ResourceCards';
import { ProjectCard } from './studio/ProjectCard';
type ProjectSummary = { id: number; slug: string; title: string; summary: string; projectState: string; contribution: string };

export function PreviewBanner({
  collection,
  id,
  banner = 'Xem trước riêng tư · Bản lưu gần nhất',
  backLabel = 'Tiếp tục biên tập',
}: {
  collection: 'posts' | 'projects' | 'spaces';
  id: number;
  banner?: string;
  backLabel?: string;
}) {
  return <>
    <aside className="preview-banner">{banner}</aside>
    <a className="back" href={`/admin/collections/${collection}/${id}`}>← {backLabel}</a>
  </>;
}

export function PostList({ posts, spaceSlug }: { posts: ResourcePost[]; spaceSlug?: string }) {
  return <ResourceCards posts={posts} spaceSlug={spaceSlug} />;
}

export function ProjectList({ projects, spaceSlug }: { projects: ProjectSummary[]; spaceSlug?: string }) {
  return <div className="studio-projects">{projects.map(project => <ProjectCard headingLevel="h2" key={project.id} project={project} spaceSlug={spaceSlug} />)}</div>;
}

export function EmptyState({ title, children }: { title: string; children: React.ReactNode }) {
  return <section className="empty-state"><h2>{title}</h2><p>{children}</p></section>;
}

export function Pagination({ page, totalPages, path, query = '', spaceSlug }: { page: number; totalPages: number; path: string; query?: string; spaceSlug?: string }) {
  if (totalPages <= 1 && page === 1) return null;
  const href = (n: number) => path + '?' + new URLSearchParams({ ...(query ? { q: query } : {}), ...(spaceSlug ? { 'khong-gian': spaceSlug } : {}), page: String(n) });
  return <nav className="pagination" aria-label="Phân trang">
    {page > 1 && <a href={href(page > totalPages ? 1 : page - 1)}>{page > totalPages ? 'Về trang đầu' : '← Trang trước'}</a>}
    <span>Trang {page} / {Math.max(1, totalPages)}</span>{page < totalPages && <a href={href(page + 1)}>Trang sau →</a>}
  </nav>;
}
