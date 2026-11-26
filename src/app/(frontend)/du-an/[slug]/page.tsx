import { ProjectImage } from '../../../../components/media/ProjectImage';
import { notFound } from 'next/navigation';
import { RichText } from '@payloadcms/richtext-lexical/react';
import { readPublishedProject } from '../../../../content/read-site';
import { publicMetadata } from '../../../../content/metadata';
import { listPublishedSpaces, readSpaceFilter, relatedSpaceIDs } from '../../../../content/read-spaces';
import { ContentSpaceLinks } from '../../../../components/spaces/SpaceNavigation';
import { contentListHref, spaceDefinition } from '../../../../config/spaces';
export const dynamic = 'force-dynamic';
type Props = { params: Promise<{ slug: string }>; searchParams: Promise<{ 'khong-gian'?: string | string[] }> };

async function projectForPage(params: Props['params']) {
  let slug: string;
  try { slug = decodeURIComponent((await params).slug); } catch (error) { if (error instanceof URIError) notFound(); throw error; }
  const project = await readPublishedProject(slug);
  if (!project) notFound();
  return project;
}

export async function generateMetadata({ params }: Props) {
  const project = await readPublishedProject((await params).slug);
  if (!project) notFound();
  return publicMetadata({ title: project.title, description: project.summary,
    path: '/du-an/' + encodeURIComponent(project.slug) });
}

export default async function ProjectPage({ params, searchParams }: Props) {
  const project = await projectForPage(params);
  const [spaces, space] = await Promise.all([listPublishedSpaces(), readSpaceFilter((await searchParams)['khong-gian'])]);
  const ids = relatedSpaceIDs(project.spaces);
  if (space === null || (space && !ids.includes(space.id))) notFound();
  return <main id="main-content" className="page" data-space-tone={spaceDefinition(space?.slug)?.tone}><a className="back" href={contentListHref('du-an', space?.slug)}>← {space ? space.title : 'Tất cả dự án'}</a>
    <ContentSpaceLinks spaces={spaces.filter(item => ids.includes(item.id))} />
    <article className="article"><p className="eyebrow">{project.projectState}</p><h1>{project.title}</h1><p className="excerpt">{project.summary}</p>
      <ProjectImage slug={project.slug} sizes="(max-width: 768px) 100vw, 760px" />
      <section className="contribution"><h2>Vai trò & phần đóng góp</h2><p>{project.contribution}</p></section><RichText data={project.body} />
      {Boolean(project.evidence?.length) && <section className="evidence"><h2>Liên kết & bằng chứng</h2><ul>{project.evidence?.map(link => <li key={link.id || link.url}><a href={link.url} rel="noopener noreferrer">{link.label} ↗</a></li>)}</ul></section>}
    </article></main>;
}
