'use client';

import type { CSSProperties } from 'react';
import { motionSettings } from '../../config/motion';
import { sitePresentation } from '../../config/site-presentation';
import { useAmbientMotion } from './useAmbientMotion';
import './studio-marquee.css';

export function StudioMarquee({ name }: { name: string }) {
  const { root, paused, ready, toggle } = useAmbientMotion('studio-marquee-paused');
  const copy = sitePresentation.home.marquee;
  return <div ref={root} className="studio-marquee" data-paused={paused}
    style={{ '--marquee-duration': motionSettings.hero.marqueeDuration + 'ms' } as CSSProperties}>
    <div className="studio-marquee-mask" aria-hidden="true">
      <div data-studio-enter="0" data-studio-title>
        <div className="studio-marquee-track">
          {[0, 1].map(group => <div className="studio-marquee-group" key={group}>
            {[0, 1].map(item => <span key={item}>{name}<span className="studio-marquee-separator">—</span></span>)}
          </div>)}
        </div>
      </div>
    </div>
    <button type="button" hidden={!ready} onClick={toggle} aria-pressed={paused}
      aria-label={paused ? copy.resume : copy.pause} title={paused ? copy.resume : copy.pause}>
      <span className="studio-marquee-control" aria-hidden="true" />
    </button>
  </div>;
}
