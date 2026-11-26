import type { ReactNode } from 'react';
import type { SiteProfile } from '../../payload-types';
import { sitePresentation } from '../../config/site-presentation';
import { siteMedia } from '../../config/site-media';
import { SiteImage } from '../media/SiteImage';
import './contact-page.css';

type Props = { profile: Pick<SiteProfile, 'name' | 'approvedLinks'> | null; children: ReactNode };
const copy = sitePresentation.contactPage;

export function StudioContact({ profile, children }: Props) {
  const links = profile?.approvedLinks || [];
  return <main id="main-content" className="studio-contact-page">
    <div className="contact-layout">
      <div className="contact-main">
        <header className="contact-heading"><p className="eyebrow" data-studio-enter="1">{copy.eyebrow}</p>
          <h1 data-studio-enter="0">{copy.title}<br /><em>{copy.accent}</em></h1>
          <p className="contact-introduction" data-studio-enter="2">{copy.introduction}</p>
        </header>
        {children}
      </div>
      <aside className="contact-aside" aria-label={copy.detailsTitle} data-studio-enter="3">
        <div className="contact-avatar"><SiteImage image={siteMedia.portrait} sizes="(max-width:768px) 88px, 120px" priority /></div>
        <svg className="contact-direction" viewBox="0 0 40 40" width="36" height="36" fill="none" aria-hidden="true"><path d="M32 8 9 31M9 8v23h23" stroke="currentColor" strokeWidth="1.5" /></svg>
        <section><h2>{copy.detailsTitle}</h2><p className="contact-owner">{profile?.name || sitePresentation.identity.fallbackName}</p>
          {links.length ? <ul className="contact-channels">{links.map(link => <li key={link.id || link.url}><a href={link.url} rel="noopener noreferrer" data-studio-hover><span data-studio-content>{link.label}</span><svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14" stroke="currentColor" strokeWidth="1.5" /></svg></a></li>)}</ul> : <p className="contact-channel-empty">{copy.noChannels}</p>}
        </section>
        <section><h2>{copy.servicesTitle}</h2><ul className="contact-services">{copy.services.map(service => <li key={service}>{service}</li>)}</ul></section>
        <section className="contact-aside-note"><h2>{copy.noteTitle}</h2><p>{copy.note}</p></section>
      </aside>
    </div>
  </main>;
}
