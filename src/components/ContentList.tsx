type PostSummary = { id: number; slug: string; title: string; excerpt: string; publishedAt?: string | null };
type ProjectSummary = { id: number; slug: string; title: string; summary: string; projectState: string; contribution: string };

export function PublicationDate({ value }: { value?: string | null }) {
  if (!value || Number.isNaN(Date.parse(value))) return null;
  return <time dateTime={value}>{new Intl.DateTimeFormat('vi-VN', { dateStyle: 'medium', timeZone: 'Asia/Ho_Chi_Minh' }).format(new Date(value))}</time>;
}

export function PostList({ posts }: { posts: PostSummary[] }) {
  return <div className="content-list">{posts.map(post => <article className="content-row" key={post.id}>
    <div className="row-meta"><span>Ghi chép</span><PublicationDate value={post.publishedAt} /></div>
    <div><h2><a href={'/bai-viet/' + encodeURIComponent(post.slug)}>{post.title}</a></h2><p>{post.excerpt}</p></div>
    <a className="row-arrow" href={'/bai-viet/' + encodeURIComponent(post.slug)} aria-label={'Đọc ' + post.title}>↗</a>
  </article>)}</div>;
}

export function ProjectList({ projects }: { projects: ProjectSummary[] }) {
  return <div className="project-list">{projects.map((project, index) => <article className="project-row" key={project.id}>
    <span className="project-number">{String(index + 1).padStart(2, '0')}</span><div><p className="eyebrow">{project.projectState}</p>
      <h2><a href={'/du-an/' + encodeURIComponent(project.slug)}>{project.title}</a></h2><p>{project.summary}</p>
      <p className="project-contribution">{project.contribution}</p></div>
    <a className="row-arrow" href={'/du-an/' + encodeURIComponent(project.slug)} aria-label={'Xem dự án ' + project.title}>↗</a>
  </article>)}</div>;
}

export function EmptyState({ title, children }: { title: string; children: React.ReactNode }) {
  return <section className="empty-state"><h2>{title}</h2><p>{children}</p></section>;
}

export function Pagination({ page, totalPages, path, query = '' }: { page: number; totalPages: number; path: string; query?: string }) {
  if (totalPages <= 1 && page === 1) return null;
  const href = (n: number) => path + '?' + new URLSearchParams({ ...(query ? { q: query } : {}), page: String(n) });
  return <nav className="pagination" aria-label="Phân trang">
    {page > 1 && <a href={href(page > totalPages ? 1 : page - 1)}>{page > totalPages ? 'Về trang đầu' : '← Trang trước'}</a>}
    <span>Trang {page} / {Math.max(1, totalPages)}</span>{page < totalPages && <a href={href(page + 1)}>Trang sau →</a>}
  </nav>;
}
