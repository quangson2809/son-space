import { notFound } from 'next/navigation';
import { publicMetadata } from '../../../../content/metadata';
import { readPublishedSpace, listPublishedSpaces } from '../../../../content/read-spaces';
import { listPublishedPosts } from '../../../../content/read-post';
import { listPublishedProjects } from '../../../../content/read-site';
import { spacePath } from '../../../../config/spaces';
import { SpaceContent } from '../../../../components/spaces/SpaceContent';
export const dynamic = 'force-dynamic';
type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const space = await readPublishedSpace((await params).slug);
  if (!space) notFound();
  return publicMetadata({ title: space.title, description: space.introduction, path: spacePath(space.slug) });
}

export default async function SpacePage({ params }: Props) {
  const space = await readPublishedSpace((await params).slug);
  if (!space) notFound();
  const [spaces, posts, projects] = await Promise.all([
    listPublishedSpaces(), listPublishedPosts('', 1, 3, space.id), listPublishedProjects(1, 3, undefined, space.id),
  ]);
  return <SpaceContent space={space} spaces={spaces} posts={posts.docs} projects={projects.docs} />;
}
