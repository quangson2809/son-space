import { headers } from 'next/headers';
import { notFound } from 'next/navigation';
import { getPayload } from 'payload';
import config from '../../../../../payload.config';
import { VideoShelf } from '../../../../../components/resources/ResourceCards';
export const dynamic = 'force-dynamic';
export default async function VideoPreview({ params }: { params: Promise<{ id: string }> }) {
  const id = Number((await params).id);
  if (!Number.isSafeInteger(id) || id < 1) notFound();
  const payload = await getPayload({ config });
  const { user } = await payload.auth({ headers: new Headers(await headers()) });
  if (!user) notFound();
  const video = await payload.find({ collection: 'videos', user, overrideAccess: false, draft: true, where: { id: { equals: id } }, limit: 1, depth: 1 });
  if (!video.docs[0]) notFound();
  return <main id="main-content" className="page"><aside className="preview-banner">Xem trước riêng tư · Bản lưu gần nhất</aside><a href={'/admin/collections/videos/' + id}>Tiếp tục biên tập</a><VideoShelf videos={video.docs} /></main>;
}
