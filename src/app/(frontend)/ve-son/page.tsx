import { SiteImage } from '../../../components/media/SiteImage';
import { siteMedia } from '../../../config/site-media';
import { sitePresentation } from '../../../config/site-presentation';
import { publicMetadata } from '../../../content/metadata';
import { RichText } from '@payloadcms/richtext-lexical/react';
import { readSiteProfile } from '../../../content/read-site';
export const dynamic = 'force-dynamic';
export const metadata = publicMetadata({ title: 'Về Quang Sơn', description: 'Thông tin và những điều Quang Sơn chọn chia sẻ.', path: '/ve-son' });
export default async function AboutPage() {
  const profile = await readSiteProfile();
  return <main id="main-content" className="page"><header className="page-heading"><p className="eyebrow">PHÍA SAU NHỮNG GHI CHÉP</p>
    <h1>Một chút về <em>{profile?.name || 'Quang Sơn'}</em><span>.</span></h1>{profile?.headline && <p>{profile.headline}</p>}</header>
    <div className="about-grid"><section className="article"><h2>Xin chào bạn.</h2>
      <p className="excerpt">{profile?.introduction || 'Phần giới thiệu đang được cập nhật. Bạn có thể bắt đầu từ những bài viết và dự án đã công khai.'}</p>
      {profile?.body && <RichText data={profile.body} />}
      {Boolean(profile?.interests?.length) && <section><h2>{sitePresentation.aboutPage.helpTitle}</h2><ul className="interest-list">{profile?.interests?.map(item => <li key={item.id || item.label}>{item.label}</li>)}</ul></section>}
    </section><aside className="about-aside"><figure className="about-photo"><SiteImage image={siteMedia.portrait} sizes="(max-width: 768px) 85vw, 300px" /></figure><p className="eyebrow">KHÁM PHÁ THÊM</p><a href="/bai-viet">Những điều mình viết ↗</a><a href="/du-an">Những điều mình làm ↗</a><a href="/lien-he">Một cách để kết nối ↗</a></aside></div>
  </main>;
}
