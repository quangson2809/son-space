import { ThemeControl } from './ThemeControl';

export function SiteHeader() {
  return <header className="site-header"><a className="brand" href="/" aria-label="Son’s Space — Trang chủ">sơn<span>.</span></a>
    <nav aria-label="Điều hướng chính"><a href="/bai-viet">Bài viết</a><a href="/du-an">Dự án</a>
      <a href="/ve-son">Về Sơn</a><a href="/lien-he">Liên hệ</a></nav><ThemeControl />
  </header>;
}

export function SiteFooter() {
  return <footer className="site-footer"><a className="brand" href="/">sơn<span>.</span></a>
    <p>Một góc nhỏ để viết, chia sẻ và kết nối.</p><a href="/bai-viet">Khám phá bài viết ↗</a></footer>;
}

export function PreviewNotice() {
  if (process.env.VERCEL_ENV !== 'preview') return null;
  return <aside className="preview-notice" aria-label="Thông tin bản xem thử">
    <details><summary>Bản xem thử có nội dung mẫu.</summary>
      <p>Nội dung gắn nhãn Mẫu dùng để xem bố cục, chưa phải hồ sơ hay dự án thật của Sơn.{' '}
        <a href="/ve-son">Xem khung giới thiệu</a>{' · '}
        <a href="/thu-nghiem/studio">Xem bản Studio</a>
      </p>
    </details>
  </aside>;
}
