import { publicMetadata } from '../../../content/metadata';
import { readSiteProfile } from '../../../content/read-site';
import { EmptyState } from '../../../components/ContentList';
export const dynamic = 'force-dynamic';
export const metadata = publicMetadata({ title: 'Liên hệ', description: 'Các kênh kết nối được Sơn công khai.', path: '/lien-he' });
export default async function ContactPage() {
  const profile = await readSiteProfile();
  const links = profile?.approvedLinks ?? [];
  return <main id="main-content" className="page contact-page"><header className="page-heading"><p className="eyebrow">MỘT CUỘC TRÒ CHUYỆN MỚI</p><h1>Cùng kết nối<span>.</span></h1>
    <p>Một câu hỏi, một góc nhìn hay một ý tưởng muốn trao đổi.</p></header>
    {links.length ? <div className="contact-links">{links.map(link => <a key={link.id || link.url} href={link.url} rel="noopener noreferrer"><span>{link.label}</span><span aria-hidden="true">↗</span></a>)}</div>
      : <EmptyState title="Chưa có kênh liên hệ công khai">Bạn có thể đọc các bài viết và khám phá dự án trong lúc thông tin liên hệ được cập nhật.</EmptyState>}
    <a className="text-link" href="/bai-viet">Đọc những ghi chép mới ↗</a>
  </main>;
}
