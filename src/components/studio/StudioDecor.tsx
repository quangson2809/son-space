'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { motionSettings } from '../../config/motion';
import { sitePresentation } from '../../config/site-presentation';
import './studio-decor.css';

export function StudioDecor() {
  const root = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const element = root.current;
    if (!element || !('IntersectionObserver' in window)) return;
    try { setPaused(sessionStorage.getItem('studio-decor-paused') === '1'); } catch {}
    const observer = new IntersectionObserver(([entry]) => {
      element.dataset.visible = String(entry.isIntersecting);
    });
    const visibility = () => { element.dataset.hidden = String(document.hidden); };
    observer.observe(element);
    visibility();
    document.addEventListener('visibilitychange', visibility);
    return () => { observer.disconnect(); document.removeEventListener('visibilitychange', visibility); };
  }, []);
  return <div ref={root} className="studio-decor" data-paused={paused} style={{ '--orbit-duration': motionSettings.decor.orbitDuration + 'ms' } as CSSProperties}>
    <svg viewBox="0 0 180 180" fill="none" aria-hidden="true">
      <circle className="studio-orbit-disc" cx="90" cy="90" r="84" />
      <ellipse className="studio-orbit-line" cx="90" cy="90" rx="72" ry="31" transform="rotate(-32 90 90)" />
      <ellipse className="studio-orbit-line" cx="90" cy="90" rx="31" ry="72" transform="rotate(-32 90 90)" />
      <circle className="studio-orbit-line" cx="90" cy="90" r="57" strokeDasharray="1 10" />
      <g className="studio-orbit-rotor"><circle className="studio-orbit-dot" cx="147" cy="90" r="4" /></g>
      <path className="studio-orbit-cross" d="M82 90h16M90 82v16" />
    </svg>
    <button type="button" onClick={() => {
      const next = !paused;
      setPaused(next);
      try { sessionStorage.setItem('studio-decor-paused', next ? '1' : '0'); } catch {}
    }} aria-pressed={paused} aria-label={paused ? sitePresentation.motion.resume : sitePresentation.motion.pause}
      title={paused ? sitePresentation.motion.resume : sitePresentation.motion.pause}>
      <span className="studio-decor-control" aria-hidden="true" />
    </button>
  </div>;
}
