import { readPrivateSpace, listPublishedSpaces } from '../../../../../content/read-spaces';
import { loadPrivatePreview } from '../../../../../content/route-helpers';
import { listPublishedPosts } from '../../../../../content/read-post';
import { listPublishedProjects } from '../../../../../content/read-site';
import { PreviewBanner } from '../../../../../components/ContentList';
import { SpaceContent } from '../../../../../components/spaces/SpaceContent';
import { spacePresentation } from '../../../../../config/spaces';
export const dynamic = 'force-dynamic';

export default async function SpacePreview({ params }: { params: Promise<{ id: string }> }) {
  const { id, doc: space } = await loadPrivatePreview(params, readPrivateSpace);
  const [spaces, posts, projects] = await Promise.all([
    listPublishedSpaces(), listPublishedPosts('', 1, 3, space.id), listPublishedProjects(1, 3, undefined, space.id),
  ]);
  return <SpaceContent space={space} spaces={spaces} posts={posts.docs} projects={projects.docs}>
    <PreviewBanner collection="spaces" id={id} banner={spacePresentation.preview.banner} backLabel={spacePresentation.preview.back} />
  </SpaceContent>;
}
