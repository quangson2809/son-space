import type { ReactNode } from 'react';
import './reading.css';
import { PreviewNotice, SiteFooter, SiteHeader } from '../../components/SiteShell';

export const metadata = { title: { default: 'Sơn — Son’s Space', template: '%s · Son’s Space' },
  description: 'Bài viết, dự án và những chia sẻ của Sơn.', robots: { index: false, follow: false } };

export default function Layout({ children }: { children: ReactNode }) {
  return <html lang="vi"><body><a className="skip-link" href="#main-content">Đến nội dung chính</a>
    <SiteHeader /><PreviewNotice />{children}<SiteFooter /></body></html>;
}
