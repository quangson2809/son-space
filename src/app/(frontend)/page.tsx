import { publicMetadata } from '../../content/metadata';
import { listPublishedPosts } from '../../content/read-post';
import { listPublishedProjects, readSiteProfile } from '../../content/read-site';
import { StudioHome } from '../../components/studio/StudioHome';
export const dynamic = 'force-dynamic';
export const metadata = publicMetadata({ title: 'Sơn', description: 'Bài viết, dự án và những chia sẻ của Sơn.', path: '/' });

export default async function HomePage() {
  const [posts, profile] = await Promise.all([listPublishedPosts('', 1, 3), readSiteProfile()]);
  const selected = profile?.selectedProjects?.map(project => typeof project === 'number' ? project : project.id);
  const projects = await listPublishedProjects(1, 3, selected);
  return <StudioHome profile={profile} posts={posts.docs} projects={projects.docs} />;
}
