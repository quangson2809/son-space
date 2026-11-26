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
const socialLogoPaths = {
  facebook: 'M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.45H7.08v-3.48h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.69.23 2.69.23v2.96h-1.52c-1.49 0-1.95.93-1.95 1.89v2.27h3.33l-.53 3.48h-2.8V24C19.61 23.1 24 18.1 24 12.07Z',
  youtube: 'M23.5 6.19a3 3 0 0 0-2.12-2.12C19.51 3.56 12 3.56 12 3.56s-7.51 0-9.38.51A3 3 0 0 0 .5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3 3 0 0 0 2.12 2.12c1.87.51 9.38.51 9.38.51s7.51 0 9.38-.51a3 3 0 0 0 2.12-2.12C24 15.93 24 12 24 12s0-3.93-.5-5.81ZM9.6 15.6V8.4l6.24 3.6-6.24 3.6Z',
  github: 'M12 .3a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.23c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.08 1.83 1.23 1.83 1.23 1.07 1.83 2.8 1.3 3.48.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.93 0-1.31.47-2.38 1.23-3.22-.12-.3-.53-1.53.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.65 1.65.24 2.88.12 3.18.76.84 1.23 1.91 1.23 3.22 0 4.6-2.81 5.62-5.49 5.92.43.37.82 1.1.82 2.22v3.31c0 .32.22.69.83.57A12 12 0 0 0 12 .3Z',
};

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <a className="brand" href="/">{site.identity.brand}<span>.</span></a>
      <p>{site.footer.text}</p>
      <div className="site-footer-links">
        <a href="/bai-viet" data-studio-hover><span data-studio-content>{site.footer.link}</span></a>
        <nav className="site-footer-socials" aria-label={site.footer.socialLabel}>
          {site.footer.socials.map(({ id, label, href }) => (
            <a key={id} href={href} aria-label={label}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d={socialLogoPaths[id]} fillRule="evenodd" />
              </svg>
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
