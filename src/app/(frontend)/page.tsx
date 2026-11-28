import { publicMetadata } from '../../content/metadata';
import { listPublishedPosts } from '../../content/read-post';
import { listPublishedProjects, readSiteProfile } from '../../content/read-site';
import { StudioHome } from '../../components/studio/StudioHome';
import { listPublishedSpaces } from '../../content/read-spaces';
export const dynamic = 'force-dynamic';
export const metadata = publicMetadata({ title: 'Quang Sơn', description: 'Phát triển phần mềm, quản trị rủi ro tài chính và những trải nghiệm của Quang Sơn.', path: '/' });

export default async function HomePage() {
  const profileRequest = readSiteProfile(0);
  const projectsRequest = profileRequest.then(profile => {
    const selected = profile?.selectedProjects?.map(project => typeof project === 'number' ? project : project.id);
    return listPublishedProjects(1, 3, selected);
  });
  const [posts, profile, spaces, projects] = await Promise.all([
    listPublishedPosts('', 1, 3), profileRequest, listPublishedSpaces(), projectsRequest,
  ]);
  return <StudioHome profile={profile} posts={posts.docs} projects={projects.docs} spaces={spaces} />;
}
