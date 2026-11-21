import { notFound } from 'next/navigation';
import { Article } from '../../../../src/Article';
import { publicPosts } from '../../../../src/queries';
export const dynamic = 'force-dynamic';
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { docs } = await publicPosts(slug);
  return { title: docs[0]?.title ?? 'Không tìm thấy', description: docs[0]?.excerpt ?? undefined };
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { docs } = await publicPosts(slug);
  if (!docs[0]) notFound();
  return <Article post={docs[0]} />;
}
