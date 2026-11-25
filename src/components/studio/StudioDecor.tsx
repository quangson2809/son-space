'use client';

import type { CSSProperties } from 'react';
import { motionSettings } from '../../config/motion';
import { sitePresentation } from '../../config/site-presentation';
import { useAmbientMotion } from './useAmbientMotion';
import './studio-decor.css';

export function StudioDecor() {
  const { root, paused, ready, toggle } = useAmbientMotion('studio-decor-paused');
  return <div ref={root} className="studio-decor" data-paused={paused} style={{ '--orbit-duration': motionSettings.decor.orbitDuration + 'ms' } as CSSProperties}>
    <svg viewBox="0 0 180 180" fill="none" aria-hidden="true">
      <circle className="studio-orbit-disc" cx="90" cy="90" r="84" />
      <ellipse className="studio-orbit-line" cx="90" cy="90" rx="72" ry="31" transform="rotate(-32 90 90)" />
      <ellipse className="studio-orbit-line" cx="90" cy="90" rx="31" ry="72" transform="rotate(-32 90 90)" />
      <circle className="studio-orbit-line" cx="90" cy="90" r="57" strokeDasharray="1 10" />
      <g className="studio-orbit-rotor"><circle className="studio-orbit-dot" cx="147" cy="90" r="4" /></g>
      <path className="studio-orbit-cross" d="M82 90h16M90 82v16" />
    </svg>
    <button type="button" hidden={!ready} onClick={toggle} aria-pressed={paused} aria-label={paused ? sitePresentation.motion.resume : sitePresentation.motion.pause}
      title={paused ? sitePresentation.motion.resume : sitePresentation.motion.pause}>
      <span className="studio-decor-control" aria-hidden="true" />
    </button>
  </div>;
}
