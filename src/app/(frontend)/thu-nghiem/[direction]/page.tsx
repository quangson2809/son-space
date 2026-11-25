import { notFound } from 'next/navigation';
import { publicMetadata } from '../../../../content/metadata';
import { listPublishedPosts } from '../../../../content/read-post';
import { listPublishedProjects, readSiteProfile } from '../../../../content/read-site';
import { StudioHome } from '../../../../components/studio/StudioHome';
import { VisualComposition } from '../../../../components/visual/VisualComposition';
import './visual-preview.css';

export const dynamic = 'force-dynamic';
type Props = { params: Promise<{ direction: string }> };

function previewDirection(direction: string): 'studio' | 'notebook' {
  if (process.env.VERCEL_ENV !== 'preview' || !['studio', 'notebook'].includes(direction)) notFound();
  return direction === 'studio' ? 'studio' : 'notebook';
}

export async function generateMetadata({ params }: Props) {
  const direction = previewDirection((await params).direction);
  return publicMetadata({
    title: direction === 'studio' ? 'Phương án A — Editorial studio' : 'Phương án B — Notebook',
    description: direction === 'studio' ? 'Studio đang được hoàn thiện theo hướng đã chọn; nội dung mẫu chưa phải hồ sơ đã duyệt.' : 'Notebook là phương án tham khảo, chưa được chọn.',
    path: '/thu-nghiem/' + direction,
  });
}

export default async function VisualPreviewPage({ params }: Props) {
  const direction = previewDirection((await params).direction);
  const [profile, posts] = await Promise.all([readSiteProfile(), listPublishedPosts('', 1, 3)]);
  const selected = profile?.selectedProjects?.map(project => typeof project === 'number' ? project : project.id);
  const projects = await listPublishedProjects(1, 3, selected);
  return direction === 'studio' ? <StudioHome profile={profile} posts={posts.docs} projects={projects.docs} reviewMode /> :
    <VisualComposition direction={direction} profile={profile} posts={posts.docs} projects={projects.docs} />;
}
