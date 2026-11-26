'use client';

import type { CSSProperties } from 'react';
import { motionSettings } from '../../config/motion';
import { useAmbientMotion } from './useAmbientMotion';
import './studio-marquee.css';

export function StudioMarquee({ name }: { name: string }) {
  const root = useAmbientMotion();
  return <div ref={root} className="studio-marquee" data-studio-hero-name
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
  </div>;
}
