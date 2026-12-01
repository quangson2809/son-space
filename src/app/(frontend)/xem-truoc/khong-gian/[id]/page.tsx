import { readPrivateSpace, listPublishedSpaces } from '../../../../../content/read-spaces';
import { loadPrivatePreview } from '../../../../../content/route-helpers';
import { listPublishedPosts } from '../../../../../content/read-post';
import { listPublishedProjects } from '../../../../../content/read-site';
import { SpaceContent } from '../../../../../components/spaces/SpaceContent';
import { spacePresentation } from '../../../../../config/spaces';
export const dynamic = 'force-dynamic';

export default async function SpacePreview({ params }: { params: Promise<{ id: string }> }) {
  const { id, doc: space } = await loadPrivatePreview(params, readPrivateSpace);
  const [spaces, posts, projects] = await Promise.all([
    listPublishedSpaces(), listPublishedPosts('', 1, 3, space.id), listPublishedProjects(1, 3, undefined, space.id),
  ]);
  return <SpaceContent space={space} spaces={spaces} posts={posts.docs} projects={projects.docs}>
    <aside className="preview-banner">{spacePresentation.preview.banner}</aside>
    <a className="back" href={'/admin/collections/spaces/' + id}>← {spacePresentation.preview.back}</a>
  </SpaceContent>;
}
