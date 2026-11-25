import type { Post, Project, SiteProfile } from '../../payload-types';
import { PublicationDate } from '../ContentList';
import { sitePresentation } from '../../config/site-presentation';
import { siteMedia, projectMedia } from '../../config/site-media';
import { SiteImage } from '../media/SiteImage';
import { ProjectImage } from '../media/ProjectImage';
import { StudioHello } from './StudioMotion';
import './studio.css';

type Props = {
  profile: Pick<SiteProfile, 'name' | 'headline' | 'introduction' | 'interests'> | null;
  posts: Pick<Post, 'id' | 'slug' | 'title' | 'excerpt' | 'publishedAt'>[];
  projects: Pick<Project, 'id' | 'slug' | 'title' | 'summary' | 'projectState' | 'contribution'>[];
};
const copy = sitePresentation.home;

export function StudioHome({ profile, posts, projects }: Props) {
  return <main id="main-content" className="studio-home" data-visual-direction="studio">
    <section className="studio-hero" aria-labelledby="studio-name">
      <div className="studio-hero-copy">
        <p className="studio-greeting" data-studio-enter="1"><span className="studio-spark" aria-hidden="true">✳</span>{copy.greeting}</p>
        <h1 id="studio-name" data-studio-enter="0">{profile?.name || sitePresentation.identity.fallbackName}<span className="studio-dot">.</span></h1>
        {profile?.headline && <p className="studio-role" data-studio-enter="2">{profile.headline}</p>}
        <div className="studio-intro" data-studio-enter="3">
          <p>{profile?.introduction}</p>
          <a className="studio-text-link" href="/ve-son">{copy.aboutLink}<span aria-hidden="true">↗</span></a>
        </div>
        <StudioHello />
      </div>
      <figure className="studio-portrait" data-studio-enter="2">
        <div className="studio-portrait-window"><div className="studio-portrait-drift" data-studio-parallax>
          <SiteImage image={siteMedia.portrait} sizes="(max-width: 768px) 90vw, 46vw" priority />
        </div></div>
        <figcaption><span className="studio-hand-line" aria-hidden="true">↗</span>{copy.portraitNote}</figcaption>
        <span className="studio-portrait-stamp" aria-hidden="true">chào bạn<br />rất vui được gặp.</span>
      </figure>
      <a className="studio-scroll" href="#studio-work"><span aria-hidden="true">↓</span>{copy.scroll}</a>
    </section>

    <section className="studio-work" id="studio-work" aria-labelledby="studio-work-heading">
      <header className="studio-section-head" data-studio-reveal>
        <div><p className="studio-margin-note">{copy.work.eyebrow}</p><h2 id="studio-work-heading">{copy.work.title}<br /><em>{copy.work.accent}</em></h2></div>
        <div><p>{copy.work.introduction}</p><a className="studio-text-link" href="/du-an">{copy.work.all}<span aria-hidden="true">↗</span></a></div>
      </header>
      {projects.length ? <div className="studio-projects">{projects.map(project =>
        <article className="studio-project" key={project.id} data-studio-reveal data-project-id={project.id}>
          <a href={'/du-an/' + encodeURIComponent(project.slug)} className="studio-project-link" aria-labelledby={'studio-project-' + project.id}>
            {projectMedia[project.slug] && <div className="studio-project-media" data-studio-card>
              <div className="studio-project-visual"><ProjectImage slug={project.slug} /></div>
              <span className="studio-open-note" aria-hidden="true">{copy.work.open}<span>↗</span></span>
            </div>}
            <div className="studio-project-copy"><p className="studio-project-state">{project.projectState}</p>
              <h3 id={'studio-project-' + project.id}>{project.title}<span aria-hidden="true">↗</span></h3>
              <p>{project.summary}</p><p className="studio-contribution">{project.contribution}</p>
              <span className="studio-case-link">{copy.work.detail}</span>
            </div>
          </a>
        </article>)}</div> : <p className="studio-empty">{copy.work.empty}</p>}
    </section>

    <section className="studio-journal" aria-labelledby="studio-journal-heading">
      <header className="studio-section-head" data-studio-reveal>
        <div><p className="studio-margin-note">{copy.journal.eyebrow}</p><h2 id="studio-journal-heading">{copy.journal.title}<br /><em>{copy.journal.accent}</em></h2></div>
        <a className="studio-text-link" href="/bai-viet">{copy.journal.all}<span aria-hidden="true">↗</span></a>
      </header>
      {posts.length ? <div className="studio-posts">{posts.map(post => <article key={post.id} className="studio-post" data-studio-reveal>
        <div className="studio-post-date"><PublicationDate value={post.publishedAt} /></div>
        <div><h3><a href={'/bai-viet/' + encodeURIComponent(post.slug)}>{post.title}</a></h3><p>{post.excerpt}</p></div>
        <a className="studio-post-arrow" href={'/bai-viet/' + encodeURIComponent(post.slug)} aria-label={'Đọc ' + post.title}>↗</a>
      </article>)}</div> : <p className="studio-empty">{copy.journal.empty}</p>}
    </section>

    <section className="studio-personal" aria-labelledby="studio-personal-heading">
      <div className="studio-landscape" data-studio-reveal><SiteImage image={siteMedia.landscape} sizes="(max-width: 768px) 100vw, 60vw" /></div>
      <div className="studio-personal-copy" data-studio-reveal><p className="studio-margin-note">{copy.personal.eyebrow}</p>
        <h2 id="studio-personal-heading">{copy.personal.title}<br /><em>{copy.personal.accent}</em></h2>
        <a className="studio-text-link" href="/ve-son">{copy.personal.link}<span aria-hidden="true">↗</span></a>
      </div>
    </section>

    <section className="studio-connect" aria-labelledby="studio-connect-heading" data-studio-reveal>
      <p className="studio-margin-note">{copy.contact.eyebrow}</p>
      <h2 id="studio-connect-heading">{copy.contact.title}<br /><em>{copy.contact.accent}</em></h2>
      <div className="studio-contact-line"><span aria-hidden="true" /><a className="studio-contact-link" href="/lien-he" data-studio-magnetic>
        <span className="studio-magnetic-content">{copy.contact.link}<span aria-hidden="true">↗</span></span>
      </a></div>
    </section>
  </main>;
}
