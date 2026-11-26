import { headers } from 'next/headers';
import { notFound } from 'next/navigation';
import { readPrivateSpace, listPublishedSpaces } from '../../../../../content/read-spaces';
import { listPublishedPosts } from '../../../../../content/read-post';
import { listPublishedProjects } from '../../../../../content/read-site';
import { SpaceContent } from '../../../../../components/spaces/SpaceContent';
import { spacePresentation } from '../../../../../config/spaces';
export const dynamic = 'force-dynamic';

export default async function SpacePreview({ params }: { params: Promise<{ id: string }> }) {
  const id = Number((await params).id);
  if (!Number.isSafeInteger(id) || id < 1) notFound();
  const space = await readPrivateSpace(id, new Headers(await headers()));
  if (!space) notFound();
  const [spaces, posts, projects] = await Promise.all([
    listPublishedSpaces(), listPublishedPosts('', 1, 3, space.id), listPublishedProjects(1, 3, undefined, space.id),
  ]);
  return <SpaceContent space={space} spaces={spaces} posts={posts.docs} projects={projects.docs}>
    <aside className="preview-banner">{spacePresentation.preview.banner}</aside>
    <a className="back" href={'/admin/collections/spaces/' + id}>← {spacePresentation.preview.back}</a>
  </SpaceContent>;
}
