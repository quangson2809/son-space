import { FallingLeaves } from '../../components/ambient/FallingLeaves';
import type { ReactNode } from 'react';
import '../../styles/typography.css';
import '../../styles/tokens.css';
import './reading.css';
import { MotionChrome, MotionHead } from '../../components/studio/MotionChrome';
import { StudioMotion } from '../../components/studio/StudioMotion';
import { SiteFooter, SiteHeader } from '../../components/SiteShell';

export const metadata = { title: { default: 'Quang Sơn — Son’s Space', template: '%s · Son’s Space' },
  description: 'Bài viết, dự án và những chia sẻ của Quang Sơn.', robots: { index: false, follow: false } };

export default function Layout({ children }: { children: ReactNode }) {
  return <html lang="vi" suppressHydrationWarning><head><MotionHead /></head><body className="site-frontend"><FallingLeaves /><MotionChrome /><a className="skip-link" href="#main-content">Đến nội dung chính</a>
    <StudioMotion><SiteHeader />{children}<SiteFooter /></StudioMotion></body></html>;
}
