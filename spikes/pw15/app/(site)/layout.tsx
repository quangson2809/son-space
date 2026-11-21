import './site.css';
export const metadata = { title: 'PW-15 · Nội dung thử', robots: { index: false, follow: false } };
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="vi"><body>{children}</body></html>;
}
