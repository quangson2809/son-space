import type { Post, Project, SiteProfile } from '../../payload-types';
import { PublicationDate } from '../ContentList';
import { DeskSketch, StudioCover } from './StudioArtwork';
import { StudioHello, StudioMotion } from './StudioMotion';
import './studio.css';

type Props = {
  profile: Pick<SiteProfile, 'name' | 'headline' | 'introduction' | 'interests'> | null;
  posts: Pick<Post, 'id' | 'slug' | 'title' | 'excerpt' | 'publishedAt'>[];
  projects: Pick<Project, 'id' | 'slug' | 'title' | 'summary' | 'projectState' | 'contribution'>[];
  reviewMode?: boolean;
};

export function StudioHome({ profile, posts, projects, reviewMode = false }: Props) {
  return <StudioMotion><main id="main-content" className="studio-home" data-visual-direction="studio">
    {reviewMode && <nav className="studio-review" aria-label="So sánh phương án giao diện">
      <strong>Studio — hướng đã chọn</strong><a href="/thu-nghiem/studio" aria-current="page">Studio</a>
      <a href="/thu-nghiem/notebook">Xem lại Notebook</a><a href="/">Trang chủ</a>
    </nav>}
    <section className="studio-hero" aria-labelledby="studio-name">
      <div className="studio-greeting" data-studio-enter><span>Chào bạn, mình là</span><span className="studio-spark" aria-hidden="true">✳</span></div>
      <h1 id="studio-name" data-studio-enter>{profile?.name || 'Sơn'}<span className="studio-dot">.</span>
        <svg className="studio-underline" viewBox="0 0 410 38" aria-hidden="true"><path d="M7 27Q192 4 401 18M44 34Q199 14 361 28" /></svg>
      </h1>
      <div className="studio-hero-note" data-studio-enter><DeskSketch /><p>Một góc nhỏ,<br /><em>nhiều ý tưởng mở.</em></p></div>
      <div className="studio-intro" data-studio-enter>
        <p>{profile?.introduction || 'Ghi chép, dự án và những điều mình muốn chia sẻ.'}</p>
        <a className="studio-text-link" href="/ve-son">Một chút về mình</a>
      </div>
      <StudioHello />
      <a className="studio-scroll" href="#studio-work"><span aria-hidden="true">↓</span> Ghé xem mình đang làm gì</a>
    </section>

    <section className="studio-work" id="studio-work" aria-labelledby="studio-work-heading">
      <header className="studio-section-head" data-studio-reveal><div><p className="studio-margin-note">Từ những ý tưởng nhỏ</p>
        <h2 id="studio-work-heading">Thử. Làm.<br /><em>Rồi làm tốt hơn.</em></h2></div>
        <div><p>Những dự án, câu hỏi và cách tiếp cận được ghi lại thành từng câu chuyện.</p>
          <a className="studio-text-link" href="/du-an">Xem tất cả dự án</a></div>
      </header>
      <p className="studio-sample-note">Hình minh họa nguyên gốc, chưa phải ảnh sản phẩm hay bằng chứng dự án. Nội dung có nhãn Mẫu dùng để xem bố cục.</p>
      {projects.length ? <div className="studio-projects">{projects.map((project, index) =>
        <article className="studio-project" key={project.id} data-studio-reveal data-project-id={project.id}>
          <a href={'/du-an/' + encodeURIComponent(project.slug)} className="studio-project-link" data-studio-card aria-labelledby={'studio-project-' + project.id}>
            <div className="studio-art-frame"><StudioCover index={index} /><span className="studio-open-note" aria-hidden="true">Mở câu chuyện</span></div>
            <div className="studio-project-copy"><p className="studio-project-state">{project.projectState}</p>
              <h3 id={'studio-project-' + project.id}>{project.title}</h3><p>{project.summary}</p>
              <p className="studio-contribution">{project.contribution}</p><span className="studio-case-link">Đọc câu chuyện</span>
            </div>
          </a>
        </article>)}</div> : <p className="studio-empty">Chưa có dự án công khai. Những câu chuyện mới sẽ xuất hiện khi được xuất bản.</p>}
    </section>

    <section className="studio-journal" aria-labelledby="studio-journal-heading" data-studio-reveal>
      <header className="studio-section-head"><div><p className="studio-margin-note">Có những điều cần viết ra</p><h2 id="studio-journal-heading">Ghi lại để<br /><em>hiểu thêm một chút.</em></h2></div>
        <a className="studio-text-link" href="/bai-viet">Mở những trang ghi chép</a></header>
      {posts.length ? <div className="studio-posts">{posts.map(post => <article key={post.id} className="studio-post">
        <div className="studio-post-date"><PublicationDate value={post.publishedAt} /></div>
        <div><h3><a href={'/bai-viet/' + encodeURIComponent(post.slug)}>{post.title}</a></h3><p>{post.excerpt}</p></div>
      </article>)}</div> : <p className="studio-empty">Trang giấy này còn mở. Những ghi chép mới sẽ xuất hiện khi được xuất bản.</p>}
    </section>

    <section className="studio-connect" aria-labelledby="studio-connect-heading" data-studio-reveal>
      <span className="studio-connect-mark" aria-hidden="true">✳</span><p className="studio-margin-note">Và nếu bạn có một ý tưởng…</p>
      <h2 id="studio-connect-heading">Mình bắt đầu<br /><em>bằng một cuộc trò chuyện.</em></h2>
      <a className="studio-contact-link" href="/lien-he"><span>Cùng trao đổi</span><span className="studio-contact-dot" aria-hidden="true">✳</span></a>
      <p className="studio-sample-note">Các kênh gắn nhãn mẫu chưa nhận liên hệ thật. Bạn có thể xem khung liên hệ và giới thiệu hiện có.</p>
    </section>
  </main></StudioMotion>;
}
