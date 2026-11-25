import type { Post, Project, SiteProfile } from '../../payload-types';
import { PublicationDate } from '../ContentList';

type Props = {
  direction: 'studio' | 'notebook';
  profile: Pick<SiteProfile, 'name' | 'headline' | 'introduction' | 'interests'> | null;
  posts: Pick<Post, 'id' | 'slug' | 'title' | 'excerpt' | 'publishedAt'>[];
  projects: Pick<Project, 'id' | 'slug' | 'title' | 'summary' | 'projectState' | 'contribution'>[];
};

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

// Hình minh họa nguyên gốc; không phải ảnh sản phẩm hoặc bằng chứng dự án.
function ProjectCover({ index }: { index: number }) {
  return <div className={'visual-cover visual-cover-' + index % 3} aria-hidden="true">
    <svg viewBox="0 0 640 440" focusable="false">
      <circle className="cover-orbit" cx="320" cy="220" r="175" />
      {index % 3 === 0 ? <g className="cover-drawing">
        <rect className="cover-sheet" x="133" y="57" width="290" height="342" rx="3" transform="rotate(-9 278 228)" />
        <rect className="cover-sheet" x="200" y="48" width="290" height="342" rx="3" transform="rotate(5 345 219)" />
        <path className="cover-rule" d="M240 126H430 M240 151H393 M240 219H432 M240 245H420 M240 271H433 M240 297H382" />
        <circle className="cover-solid" cx="424" cy="331" r="31" />
        <path className="cover-paper-line" d="M410 332l9 8 17-18" />
      </g> : index % 3 === 1 ? <g className="cover-drawing">
        <rect className="cover-sheet" x="70" y="73" width="500" height="294" rx="10" />
        <path className="cover-rule" d="M70 115H570 M110 147H189 M267 147H346 M424 147H503" />
        <circle className="cover-solid" cx="92" cy="94" r="4" />
        <circle className="cover-solid" cx="109" cy="94" r="4" />
        <rect className="cover-block" x="110" y="170" width="112" height="110" rx="4" />
        <rect className="cover-block" x="267" y="170" width="112" height="57" rx="4" />
        <rect className="cover-block" x="267" y="241" width="112" height="72" rx="4" />
        <rect className="cover-block" x="424" y="170" width="112" height="143" rx="4" />
        <path className="cover-rule" d="M127 193H198 M127 213H183 M284 193H353 M441 193H510 M441 213H486" />
      </g> : <g className="cover-drawing">
        <rect className="cover-sheet" x="98" y="61" width="444" height="318" rx="8" />
        <path className="cover-rule" d="M98 108H542 M125 84H196" />
        <rect className="cover-block" x="125" y="136" width="174" height="169" rx="4" />
        <circle className="cover-solid" cx="211" cy="220" r="49" />
        <path className="cover-paper-line" d="M185 222l17 16 35-36" />
        <path className="cover-rule" d="M335 147H505 M335 172H472 M335 217H482 M335 241H454 M125 335H228" />
        <rect className="cover-solid" x="335" y="278" width="141" height="34" rx="17" />
      </g>}
    </svg>
    <span className="visual-cover-label">Minh họa bố cục</span>
  </div>;
}

function NotebookMark() {
  return <svg className="notebook-mark" viewBox="0 0 480 390" aria-hidden="true" focusable="false">
    <path className="mark-shadow" d="M104 73L377 104 352 353 78 322Z" />
    <path className="mark-page" d="M117 44L377 83 341 328 81 289Z" />
    <path className="mark-page" d="M122 36L382 75 346 320 86 281Z" />
    <path className="mark-line" d="M162 64L128 281 M182 120L325 141 M176 159L319 180 M170 198L313 219 M164 237L269 253" />
    <path className="mark-tab" d="M307 63l34 5-12 81-15-15-19 10Z" />
    <path className="mark-line" d="M395 241l16-9 M394 267l24 6 M381 289l14 16" />
    <circle className="mark-seal" cx="105" cy="286" r="49" />
    <path className="mark-inverse" d="M82 286h46 M105 263v46 M89 270l32 32 M89 302l32-32" />
  </svg>;
}

export function VisualComposition({ direction, profile, posts, projects }: Props) {
  const notebook = direction === 'notebook';
  const name = profile?.name || 'Sơn';
  return <main id="main-content" className={'visual-lab visual-' + direction} data-visual-direction={direction}>
    <nav className="visual-switcher" aria-label="So sánh phương án giao diện">
      <span>BẢN THỬ THIẾT KẾ</span>
      <a href="/thu-nghiem/studio" aria-current={!notebook ? 'page' : undefined}>A · Editorial studio</a>
      <a href="/thu-nghiem/notebook" aria-current={notebook ? 'page' : undefined}>B · Notebook</a>
      <a className="visual-current" href="/">Giao diện hiện tại ↗</a>
    </nav>
    <div className="visual-canvas">
      <section className="visual-hero" aria-labelledby="visual-greeting">
        <div className="visual-hero-heading">
          <p className="visual-kicker">{notebook ? 'SỔ TAY / CHƯƠNG MỞ ĐẦU' : 'SON’S SPACE / GHI CHÉP & DỰ ÁN'}</p>
          <h1 id="visual-greeting">{notebook ? <>Vài dòng<br />về <em>{name}.</em></> : <>Mình là<br /><em>{name}.</em></>}</h1>
        </div>
        {notebook && <NotebookMark />}
        <div className="visual-hero-copy">
          {profile?.headline && <p className="visual-profile-label">{profile.headline}</p>}
          <p className="visual-introduction">{profile?.introduction || 'Ghi chép, dự án và những điều mình muốn chia sẻ.'}</p>
          <a className="visual-round-link" href="#visual-work">Khám phá dự án <Arrow /></a>
        </div>
        {!notebook && <div className="visual-hero-foot" aria-hidden="true"><span>Ý tưởng. Thử nghiệm. Ghi chép.</span><span>↓</span></div>}
      </section>

      <section className="visual-work" id="visual-work" aria-labelledby="visual-work-heading">
        <div className="visual-section-heading">
          <div><p className="visual-kicker">{notebook ? '01 / NHỮNG ĐIỀU ĐANG LÀM' : 'TUYỂN CHỌN / 01'}</p>
            <h2 id="visual-work-heading">{notebook ? 'Một vài dự án.' : <>Từ ý tưởng<br />đến thực hiện.</>}</h2></div>
          <div><p className="visual-note">Các hình bên dưới là minh họa nguyên gốc, chưa phải ảnh sản phẩm hay bằng chứng dự án.</p>
            <a href="/du-an">Tất cả dự án <Arrow /></a></div>
        </div>
        {projects.length ? <div className="visual-projects">{projects.map((project, index) => <article className="visual-project" key={project.id} data-project-id={project.id}>
          <a className="visual-project-link" href={'/du-an/' + encodeURIComponent(project.slug)} aria-labelledby={'visual-project-' + project.id}>
            <ProjectCover index={index} />
            <div className="visual-project-caption"><span className="visual-index">{String(index + 1).padStart(2, '0')}</span><div>
              <p className="visual-state">{project.projectState}</p><h3 id={'visual-project-' + project.id}>{project.title}</h3>
              <p className="visual-summary">{project.summary}</p>
              <p className="visual-contribution">{project.contribution}</p>
            </div><span className="visual-project-arrow"><Arrow /></span></div>
          </a>
        </article>)}</div> : <p className="visual-empty">Chưa có dự án công khai. Dự án đã publish sẽ xuất hiện tại đây.</p>}
      </section>

      <section className="visual-reading" aria-labelledby="visual-reading-heading">
        <div className="visual-section-heading"><div><p className="visual-kicker">{notebook ? '02 / TRANG GHI CHÉP' : 'ĐỌC & SUY NGẪM / 02'}</p>
          <h2 id="visual-reading-heading">Viết để hiểu hơn.</h2></div><a href="/bai-viet">Tất cả bài viết <Arrow /></a></div>
        {posts.length ? <div className="visual-posts">{posts.map(post => <article className="visual-post" key={post.id}>
          <div className="visual-post-date"><PublicationDate value={post.publishedAt} /></div>
          <div><h3><a href={'/bai-viet/' + encodeURIComponent(post.slug)}>{post.title}</a></h3><p>{post.excerpt}</p></div>
          <span aria-hidden="true">↗</span>
        </article>)}</div> : <p className="visual-empty">Chưa có bài viết công khai. Ghi chép mới sẽ xuất hiện khi được xuất bản.</p>}
      </section>

      <section className="visual-about" aria-labelledby="visual-about-heading">
        <p className="visual-kicker">{notebook ? '03 / MỘT CHÚT VỀ MÌNH' : 'CON NGƯỜI & KẾT NỐI / 03'}</p>
        <div><h2 id="visual-about-heading">Câu chuyện<br />vẫn đang được viết.</h2>
          {profile?.interests?.length ? <ul className="visual-interests">{profile.interests.map((item, index) => <li key={index}>{item.label}</li>)}</ul> : null}
          <a href="/ve-son">Đọc phần giới thiệu <Arrow /></a></div>
        <a className="visual-connect" href="/lien-he">Cùng trao đổi <Arrow /></a>
      </section>
      <p className="visual-disclaimer">Phương án {notebook ? 'B' : 'A'} · Bố cục thử, chưa được chọn. Nội dung có nhãn Mẫu và kênh minh họa chưa phải hồ sơ, thành tích hay liên hệ thật.</p>
    </div>
  </main>;
}
