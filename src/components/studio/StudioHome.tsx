import type { Post, Project, SiteProfile, Space } from '../../payload-types';
import { PublicationDate } from '../ContentList';
import { sitePresentation } from '../../config/site-presentation';
import { siteMedia } from '../../config/site-media';
import { SiteImage } from '../media/SiteImage';
import { ProjectCard } from './ProjectCard';
import { StudioDecor } from './StudioDecor';
import { StudioMarquee } from './StudioMarquee';
import { MagneticLink } from './MagneticLink';
import { SpaceGateway } from '../spaces/SpaceNavigation';
import { spacePresentation } from '../../config/spaces';
import './studio.css';

type Props = {
  profile: Pick<SiteProfile, 'name' | 'headline' | 'introduction' | 'interests'> | null;
  posts: Pick<Post, 'id' | 'slug' | 'title' | 'excerpt' | 'publishedAt'>[];
  projects: Pick<Project, 'id' | 'slug' | 'title' | 'summary' | 'projectState' | 'contribution'>[];
  spaces: Pick<Space, 'id' | 'slug' | 'title' | 'introduction'>[];
};
const copy = sitePresentation.home;

export function StudioHome({ profile, posts, projects, spaces }: Props) {
  return <main id="main-content" className="studio-home" data-visual-direction="studio">
    <section className="studio-hero" aria-labelledby="studio-name">
      <h1 id="studio-name" className="sr-only">{profile?.name || sitePresentation.identity.fallbackName}</h1>
      <div className="studio-hero-image" data-studio-enter="0" data-studio-image-reveal>
        <div className="studio-hero-drift" data-studio-hero-image>
          <SiteImage image={siteMedia.hero} sizes="100vw" priority />
        </div>
      </div>
      <div className="studio-hero-shade" aria-hidden="true" />
      {profile?.headline && <div className="studio-hero-summary" data-studio-enter="2">
        <div data-studio-hero-copy>
        <span className="studio-hero-direction" aria-hidden="true"><svg viewBox="0 0 40 40" width="36" height="36" fill="none"><path d="M8 8 31 31M8 31h23V8" stroke="currentColor" strokeWidth="1.5" /></svg></span>
        <p>{profile.headline}</p>
        </div>
      </div>}
      <StudioMarquee name={profile?.name || sitePresentation.identity.fallbackName} />
    </section>

    <div className="studio-content">
      <section className="studio-spaces" aria-labelledby="home-spaces-heading">
        <header data-studio-reveal><p className="eyebrow">{spacePresentation.gateway.eyebrow}</p><h2 id="home-spaces-heading">{spacePresentation.gateway.title}</h2>
          <p>{spacePresentation.gateway.introduction}</p></header>
        <SpaceGateway spaces={spaces} headingLevel="h3" />
      </section>
      <section className="studio-about" aria-labelledby="studio-about-heading">
        <div className="studio-about-copy" data-studio-reveal>
          <h2 id="studio-about-heading" className="studio-greeting"><span className="studio-spark" aria-hidden="true"><svg viewBox="0 0 28 28" width="28" height="28" fill="none"><path d="M14 2v24M2 14h24M5.5 5.5l17 17M5.5 22.5l17-17" stroke="currentColor" strokeWidth="1.5" /></svg></span><span>{copy.greeting} <strong>{profile?.name || sitePresentation.identity.fallbackName}.</strong></span></h2>
          <div className="studio-intro">
            <p>{profile?.introduction}</p>
            <MagneticLink href="/ve-son" label={copy.aboutLink} shape="circle" tone="solid" />
          </div>
          </div>
        <figure className="studio-portrait" data-studio-reveal>
          <StudioDecor />
          <div className="studio-portrait-window" data-studio-reveal data-studio-image-reveal><div className="studio-portrait-drift" data-studio-parallax>
            <SiteImage image={siteMedia.portrait} sizes="(max-width: 768px) 90vw, 40vw" />
          </div></div>
          <figcaption><svg className="studio-hand-line" aria-hidden="true" viewBox="0 0 48 48" width="48" height="48"><path d="M5 40Q42 42 34 7" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>{copy.portraitNote}</figcaption>
          <span className="studio-portrait-stamp" aria-hidden="true">{copy.portraitStamp[0]}<br />{copy.portraitStamp[1]}</span>
        </figure>
        <a className="studio-scroll" href="#studio-work"><span aria-hidden="true">·</span>{copy.scroll}</a>
      </section>

      <section className="studio-work" id="studio-work" aria-labelledby="studio-work-heading">
        <header className="studio-section-head" data-studio-reveal>
          <div><p className="studio-margin-note">{copy.work.eyebrow}</p><h2 id="studio-work-heading">{copy.work.title}<br /><em>{copy.work.accent}</em></h2></div>
          <div><p>{copy.work.introduction}</p><MagneticLink href="/du-an" label={copy.work.all} /></div>
        </header>
        {projects.length ? <div className="studio-projects">{projects.map(project =>
          <ProjectCard project={project} key={project.id} />)}</div> : <p className="studio-empty">{copy.work.empty}</p>}
      </section>

      <section className="studio-journal" aria-labelledby="studio-journal-heading">
        <header className="studio-section-head" data-studio-reveal>
          <div><p className="studio-margin-note">{copy.journal.eyebrow}</p><h2 id="studio-journal-heading">{copy.journal.title}<br /><em>{copy.journal.accent}</em></h2></div>
          <a className="studio-text-link" href="/bai-viet" data-studio-hover><span data-studio-content>{copy.journal.all}</span></a>
        </header>
        {posts.length ? <div className="studio-posts">{posts.map(post => <article key={post.id} className="studio-post" data-studio-reveal>
          <div className="studio-post-date"><PublicationDate value={post.publishedAt} /></div>
          <div><h3><a href={'/bai-viet/' + encodeURIComponent(post.slug)}>{post.title}</a></h3><p>{post.excerpt}</p></div>
          <a className="studio-post-arrow" href={'/bai-viet/' + encodeURIComponent(post.slug)} aria-label={'Đọc ' + post.title}>{copy.journal.read}</a>
        </article>)}</div> : <p className="studio-empty">{copy.journal.empty}</p>}
      </section>

      <section className="studio-personal" aria-labelledby="studio-personal-heading">
        <div className="studio-landscape" data-studio-reveal data-studio-image-reveal><div className="studio-landscape-drift" data-studio-parallax><SiteImage image={siteMedia.landscape} sizes="(max-width: 768px) 100vw, 60vw" /></div></div>
        <div className="studio-personal-copy" data-studio-reveal><p className="studio-margin-note">{copy.personal.eyebrow}</p>
          <h2 id="studio-personal-heading">{copy.personal.title}<br /><em>{copy.personal.accent}</em></h2>
          <a className="studio-text-link" href="/ve-son" data-studio-hover><span data-studio-content>{copy.personal.link}</span></a>
        </div>
      </section>

      <section className="studio-connect" aria-labelledby="studio-connect-heading">
        <span className="studio-connect-curve" data-studio-curve aria-hidden="true" />
        <div className="studio-connect-inner" data-studio-reveal>
          <p className="studio-margin-note">{copy.contact.eyebrow}</p>
          <h2 id="studio-connect-heading">{copy.contact.title}<br /><em>{copy.contact.accent}</em></h2>
          <div className="studio-contact-line"><span aria-hidden="true" />
            <MagneticLink href="/lien-he" label={copy.contact.link} shape="circle" tone="contact" />
          </div>
        </div>
      </section>
    </div>
  </main>;
}
