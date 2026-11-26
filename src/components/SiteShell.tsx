import { SiteNavigation } from './SiteNavigation';
import { ThemeControl } from './ThemeControl';
import { sitePresentation as site } from '../config/site-presentation';
import './site-brand.css';

export function SiteHeader() {
  return <header className="site-header"><a className="brand brand-motion" href="/" aria-label={site.identity.homeLabel} data-studio-hover>
    <span className="brand-mask" data-studio-content aria-hidden="true">
      <span className="brand-line brand-rest">{site.identity.brand}<span className="brand-dot">.</span></span>
      <span className="brand-line brand-reveal">{site.identity.fallbackName}<svg viewBox="0 0 24 24" width="20" height="20" fill="none"><path d="M5 19 19 5M5 5h14v14" stroke="currentColor" strokeWidth="1.5" /></svg></span>
    </span>
  </a>
    <SiteNavigation />
    <ThemeControl />
  </header>;
}
export function SiteFooter() {
  return <footer className="site-footer"><a className="brand" href="/">{site.identity.brand}<span>.</span></a>
    <p>{site.footer.text}</p><a href="/bai-viet" data-studio-hover><span data-studio-content>{site.footer.link}</span></a>
  </footer>;
}
