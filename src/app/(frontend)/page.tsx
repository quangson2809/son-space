import { publicMetadata } from '../../content/metadata';
import { listPublishedPosts } from '../../content/read-post';
import { listPublishedProjects, readSiteProfile } from '../../content/read-site';
import { EmptyState, PostList, ProjectList } from '../../components/ContentList';
export const dynamic = 'force-dynamic';
export const metadata = publicMetadata({ title: 'Sơn', description: 'Bài viết, dự án và những chia sẻ của Sơn.', path: '/' });

export default async function HomePage() {
  const [posts, profile] = await Promise.all([listPublishedPosts('', 1, 3), readSiteProfile()]);
  const selected = profile?.selectedProjects?.map(project => typeof project === 'number' ? project : project.id);
  const projects = await listPublishedProjects(1, 3, selected);
  return <main id="main-content" className="page home-page">
    <section className="hero"><p className="eyebrow">SON’S SPACE / MỘT GÓC NHỎ TRÊN INTERNET</p>
      <h1>Xin chào,<br />mình là <em>{profile?.name || 'Sơn'}.</em></h1>
      <div className="hero-bottom"><p>{profile?.introduction || 'Ghi chép, dự án và những điều mình muốn chia sẻ.'}</p>
        <a className="text-link" href="/ve-son">Một chút về mình ↗</a></div>
    </section>
    <section className="home-section" aria-labelledby="recent-posts"><header className="section-heading"><div><p className="eyebrow">ĐỌC & SUY NGẪM</p>
      <h2 id="recent-posts">Những ghi chép gần đây<span>.</span></h2></div><a className="text-link" href="/bai-viet">Tất cả bài viết ↗</a></header>
      {posts.docs.length ? <PostList posts={posts.docs} /> : <EmptyState title="Chưa có bài viết công khai">Những ghi chép mới sẽ xuất hiện tại đây khi được xuất bản.</EmptyState>}
    </section>
    <section className="home-section" aria-labelledby="recent-projects"><header className="section-heading"><div><p className="eyebrow">TỪ Ý TƯỞNG ĐẾN THỰC HIỆN</p>
      <h2 id="recent-projects">Những điều đang làm<span>.</span></h2></div><a className="text-link" href="/du-an">Xem dự án ↗</a></header>
      {projects.docs.length ? <ProjectList projects={projects.docs} /> : <EmptyState title="Dự án đang được cập nhật">Các dự án sẽ được chia sẻ cùng bối cảnh, phần đóng góp và bằng chứng thực tế.</EmptyState>}
    </section>
    <section className="connect-strip"><p>Có một điều muốn trao đổi?</p><a href="/lien-he">Cùng kết nối <span>↗</span></a></section>
  </main>;
}
