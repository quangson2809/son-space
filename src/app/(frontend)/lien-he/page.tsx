import { sitePresentation } from '../../../config/site-presentation';
import { SiteImage } from '../../../components/media/SiteImage';
import { siteMedia } from '../../../config/site-media';
import { publicMetadata } from '../../../content/metadata';
import { readSiteProfile } from '../../../content/read-site';
import { EmptyState } from '../../../components/ContentList';
export const dynamic = 'force-dynamic';
export const metadata = publicMetadata({ title: 'Liên hệ', description: 'Các kênh kết nối được Sơn công khai.', path: '/lien-he' });
export default async function ContactPage() {
  const profile = await readSiteProfile();
  const links = profile?.approvedLinks ?? [];
  return <main id="main-content" className="page contact-page"><header className="page-heading contact-intro"><div><p className="eyebrow">{sitePresentation.contactPage.eyebrow}</p><h1>{sitePresentation.contactPage.title}<span>.</span></h1>
    <p>{sitePresentation.contactPage.introduction}</p></div><div className="contact-portrait"><SiteImage image={siteMedia.portrait} sizes="190px" /></div></header>
    {links.length ? <div className="contact-links">{links.map(link => <a key={link.id || link.url} href={link.url} rel="noopener noreferrer"><span>{link.label}</span><span aria-hidden="true">↗</span></a>)}</div>
      : <EmptyState title="Chưa có kênh liên hệ công khai">Bạn có thể đọc các bài viết và khám phá dự án trong lúc thông tin liên hệ được cập nhật.</EmptyState>}
    <a className="text-link" href="/bai-viet">Đọc những ghi chép mới ↗</a>
  </main>;
}
