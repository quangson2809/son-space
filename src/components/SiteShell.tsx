import { ThemeControl } from './ThemeControl';

export function SiteHeader() {
  return <header className="site-header"><a className="brand" href="/" aria-label="Quang Sơn — Trang chủ">quang sơn<span>.</span></a>
    <nav aria-label="Điều hướng chính"><a href="/bai-viet">Bài viết</a><a href="/du-an">Dự án</a>
      <a href="/ve-son">Về Sơn</a><a href="/lien-he">Liên hệ</a></nav><ThemeControl />
  </header>;
}

export function SiteFooter() {
  return <footer className="site-footer"><a className="brand" href="/">quang sơn<span>.</span></a>
    <p>Một góc nhỏ để viết, chia sẻ và kết nối.</p><a href="/bai-viet">Khám phá bài viết ↗</a></footer>;
}

