import { publicMetadata } from '../../../content/metadata';
import { listPublishedSpaces } from '../../../content/read-spaces';
import { SpaceGateway } from '../../../components/spaces/SpaceNavigation';
import { spacePresentation as copy } from '../../../config/spaces';
export const dynamic = 'force-dynamic';
export const metadata = publicMetadata({ title: copy.index.title, description: copy.index.description, path: '/khong-gian' });

export default async function SpacesPage() {
  const spaces = await listPublishedSpaces();
  return <main id="main-content" className="page"><header className="page-heading"><p className="eyebrow">{copy.gateway.eyebrow}</p>
    <h1>{copy.gateway.title}</h1><p>{copy.index.introduction}</p></header>
    <SpaceGateway spaces={spaces} />
  </main>;
}
