import type { ReactNode } from 'react';
import type { Post, Project, Space } from '../../payload-types';
import { RichText } from '@payloadcms/richtext-lexical/react';
import { PostList, ProjectList, EmptyState } from '../ContentList';
import { MagneticLink } from '../studio/MagneticLink';
import { contentListHref, spaceDefinition, spacePresentation } from '../../config/spaces';
import { SpaceSwitcher } from './SpaceNavigation';
import './spaces.css';

type Props = {
  space: Pick<Space, 'id' | 'slug' | 'title' | 'introduction' | 'body'>;
  spaces: Pick<Space, 'id' | 'slug' | 'title' | 'introduction'>[];
  posts: Pick<Post, 'id' | 'slug' | 'title' | 'excerpt' | 'publishedAt'>[];
  projects: Pick<Project, 'id' | 'slug' | 'title' | 'summary' | 'projectState' | 'contribution'>[];
  children?: ReactNode;
};

export function SpaceContent({ space, spaces, posts, projects, children }: Props) {
  const copy = spacePresentation.detail;
  return <main id="main-content" className="page space-page" data-space-tone={spaceDefinition(space.slug)?.tone}>
    {children}<SpaceSwitcher spaces={spaces} active={space.slug} />
    <header className="space-heading"><p className="eyebrow" data-studio-enter="1">{copy.eyebrow}</p>
      <h1 data-studio-enter="0">{space.title}<span>.</span></h1><p className="space-introduction" data-studio-enter="2">{space.introduction}</p>
    </header>
    {space.body && <section className="article space-body" aria-label={copy.body}><RichText data={space.body} /></section>}
    <section className="space-section" aria-labelledby="space-projects"><header className="space-section-head" data-studio-reveal>
      <div><p className="eyebrow">{copy.projectsEyebrow}</p><h2 id="space-projects">{copy.projectsTitle}</h2></div>
      <a href={contentListHref('du-an', space.slug)} data-studio-hover><span data-studio-content>{copy.projectsLink} ↗</span></a></header>
      {projects.length ? <ProjectList projects={projects} spaceSlug={space.slug} /> : <EmptyState title={copy.projectsEmpty}>{copy.projectsEmptyNote}</EmptyState>}
    </section>
    <section className="space-section" aria-labelledby="space-posts"><header className="space-section-head" data-studio-reveal>
      <div><p className="eyebrow">{copy.postsEyebrow}</p><h2 id="space-posts">{copy.postsTitle}</h2></div>
      <a href={contentListHref('bai-viet', space.slug)} data-studio-hover><span data-studio-content>{copy.postsLink} ↗</span></a></header>
      {posts.length ? <PostList posts={posts} spaceSlug={space.slug} /> : <EmptyState title={copy.postsEmpty}>{copy.postsEmptyNote}</EmptyState>}
    </section>
    <section className="space-connect" data-studio-reveal><div><p className="eyebrow">{copy.contactEyebrow}</p><h2>{copy.contactTitle}</h2></div>
      <MagneticLink href="/lien-he" label={copy.contactLink} shape="circle" tone="solid" /></section>
  </main>;
}
