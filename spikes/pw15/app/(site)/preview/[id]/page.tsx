import { headers } from 'next/headers';
import { notFound } from 'next/navigation';
import { Article } from '../../../../src/Article';
import { getCMS } from '../../../../src/queries';
export const dynamic = 'force-dynamic';
export const metadata = { title: 'Xem trước riêng tư', robots: { index: false, follow: false } };
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const cms = await getCMS();
  const { user } = await cms.auth({ headers: await headers() });
  if (!user) notFound();
  const { id } = await params;
  if (!/^\d+$/.test(id)) notFound();
  const result = await cms.find({ collection: 'posts', where: { id: { equals: Number(id) } },
    user, overrideAccess: false, draft: true, depth: 0, limit: 1 });
  if (!result.docs[0]) notFound();
  return <Article post={result.docs[0]} preview />;
}
