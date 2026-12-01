import { RichText } from '@payloadcms/richtext-lexical/react';
import { readPrivateProject } from '../../../../../content/read-site';
import { loadPrivatePreview } from '../../../../../content/route-helpers';
export const dynamic = 'force-dynamic';
export default async function ProjectPreview({ params }: { params: Promise<{ id: string }> }) {
  const { id, doc: project } = await loadPrivatePreview(params, readPrivateProject);
  return <main id="main-content" className="page"><aside className="preview-banner">Xem trước riêng tư · Bản lưu gần nhất</aside>
    <a className="back" href={'/admin/collections/projects/' + id}>← Tiếp tục biên tập</a><article className="article"><h1>{project.title || 'Dự án chưa có tên'}</h1>
      <p className="excerpt">{project.summary}</p><h2>Vai trò & phần đóng góp</h2><p>{project.contribution}</p>
      {project.body ? <RichText data={project.body} /> : <p>Chưa có nội dung được lưu.</p>}</article></main>;
}
