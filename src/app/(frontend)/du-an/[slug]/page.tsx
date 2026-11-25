import { ProjectImage } from '../../../../components/media/ProjectImage';
import { notFound } from 'next/navigation';
import { RichText } from '@payloadcms/richtext-lexical/react';
import { readPublishedProject } from '../../../../content/read-site';
import { publicMetadata } from '../../../../content/metadata';
export const dynamic = 'force-dynamic';
type Props = { params: Promise<{ slug: string }> };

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

export default async function ProjectPage({ params }: Props) {
  const project = await projectForPage(params);
  return <main id="main-content" className="page"><a className="back" href="/du-an">← Tất cả dự án</a>
    <article className="article"><p className="eyebrow">{project.projectState}</p><h1>{project.title}</h1><p className="excerpt">{project.summary}</p>
      <ProjectImage slug={project.slug} sizes="(max-width: 768px) 100vw, 760px" />
      <section className="contribution"><h2>Vai trò & phần đóng góp</h2><p>{project.contribution}</p></section><RichText data={project.body} />
      {Boolean(project.evidence?.length) && <section className="evidence"><h2>Liên kết & bằng chứng</h2><ul>{project.evidence?.map(link => <li key={link.id || link.url}><a href={link.url} rel="noopener noreferrer">{link.label} ↗</a></li>)}</ul></section>}
    </article></main>;
}
