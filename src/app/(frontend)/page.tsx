import { publicMetadata } from '../../content/metadata';
import { listPublishedPosts } from '../../content/read-post';
import { listPublishedProjects, readSiteProfile } from '../../content/read-site';
import { StudioHome } from '../../components/studio/StudioHome';
import { listPublishedSpaces } from '../../content/read-spaces';
import { listPublishedVideos } from '../../content/read-videos';
export const dynamic = 'force-dynamic';
export const metadata = publicMetadata({ title: 'Quang Sơn', description: 'Phát triển phần mềm, quản trị rủi ro tài chính và những trải nghiệm của Quang Sơn.', path: '/' });

export default async function HomePage() {
  const [posts, profile, spaces, videos] = await Promise.all([listPublishedPosts('', 1, 3), readSiteProfile(), listPublishedSpaces(), listPublishedVideos('', 1, 4)]);
  const selected = profile?.selectedProjects?.map(project => typeof project === 'number' ? project : project.id);
  const projects = await listPublishedProjects(1, 3, selected);
  return <StudioHome profile={profile} posts={posts.docs} videos={videos.docs} projects={projects.docs} spaces={spaces} />;
}
