import { ThemeControl } from './ThemeControl';
import { sitePresentation as site } from '../config/site-presentation';

export function SiteHeader() {
  return <header className="site-header"><a className="brand" href="/" aria-label={site.identity.homeLabel}>{site.identity.brand}<span>.</span></a>
    <nav aria-label="Điều hướng chính">{site.navigation.map(link => <a key={link.href} href={link.href}>{link.label}<span aria-hidden="true">↗</span></a>)}</nav>
    <ThemeControl />
  </header>;
}
export function SiteFooter() {
  return <footer className="site-footer"><a className="brand" href="/">{site.identity.brand}<span>.</span></a>
    <p>{site.footer.text}</p><a href="/bai-viet">{site.footer.link} ↗</a>
  </footer>;
}
