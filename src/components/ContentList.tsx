import { ResourceCards, type ResourcePost } from './resources/ResourceCards';
import { ProjectCard } from './studio/ProjectCard';
import { contentHref } from '../config/spaces';
type ProjectSummary = { id: number; slug: string; title: string; summary: string; projectState: string; contribution: string };

export function PublicationDate({ value }: { value?: string | null }) {
  if (!value || Number.isNaN(Date.parse(value))) return null;
  return <time dateTime={value}>{new Intl.DateTimeFormat('vi-VN', { dateStyle: 'medium', timeZone: 'Asia/Ho_Chi_Minh' }).format(new Date(value))}</time>;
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

export function Pagination({ page, totalPages, path, query = '', spaceSlug, pageKey = 'page', preserve = {}, anchor = '', label = 'Phân trang' }: { page: number; totalPages: number; path: string; query?: string; spaceSlug?: string; pageKey?: string; preserve?: Record<string, string>; anchor?: string; label?: string }) {
  if (totalPages <= 1 && page === 1) return null;
  const href = (n: number) => path + '?' + new URLSearchParams({ ...preserve, ...(query ? { q: query } : {}), ...(spaceSlug ? { 'khong-gian': spaceSlug } : {}), [pageKey]: String(n) }) + anchor;
  return <nav className="pagination" aria-label={label}>
    {page > 1 && <a href={href(page > totalPages ? 1 : page - 1)}>{page > totalPages ? 'Về trang đầu' : '← Trang trước'}</a>}
    <span>Trang {page} / {Math.max(1, totalPages)}</span>{page < totalPages && <a href={href(page + 1)}>Trang sau →</a>}
  </nav>;
}
