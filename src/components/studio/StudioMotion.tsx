'use client';

import { useEffect, useRef, useState, type ReactNode, type CSSProperties, type MouseEvent } from 'react';
import { usePathname } from 'next/navigation';
import { motionSettings as motion, getIntroTimeline } from '../../config/motion';
import { sitePresentation } from '../../config/site-presentation';
import { clamp, connectPointerMotion, connectScrollMotion } from './motion-effects';
import { connectSmoothScroll } from './scroll-smoothing';

export function StudioMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    let dispose = () => {};
    function setup() {
      dispose();
      dispose = !reduced.matches && pointer.matches && !pathname.startsWith('/xem-truoc') ? connectSmoothScroll() : () => {};
    }
    setup();
    for (const media of [reduced, pointer]) media.addEventListener('change', setup);
    return () => { dispose(); for (const media of [reduced, pointer]) media.removeEventListener('change', setup); };
  }, [pathname]);
  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const wide = window.matchMedia('(min-width: ' + motion.parallax.minimumWidth + 'px)');
    const entered = new WeakSet<Element>();
    const animations = new Set<Animation>();
    const cancelAnimations = () => { animations.forEach(animation => animation.cancel()); animations.clear(); };
    let dispose = () => {};
    function setup() {
      dispose();
      dispose = () => {};
      if (!element || reduced.matches || typeof element.animate !== 'function') { cancelAnimations(); return; }
      const cleanups: (() => void)[] = [];
      function animate(item: Element, frames: Keyframe[], options: KeyframeAnimationOptions) {
        const animation = item.animate(frames, options);
        animations.add(animation);
        animation.addEventListener('finish', () => animations.delete(animation), { once: true });
      }
      const nativeTransition = 'activeViewTransition' in document && document.activeViewTransition;
      const introState = document.documentElement.dataset.studioIntro;
      const introElapsed = performance.now() - Number(document.documentElement.dataset.studioIntroStarted || 0);
      const introDelay = introState === 'playing' ? Math.max(0, getIntroTimeline(sitePresentation.motion.introWords.length).contentDelay - introElapsed) : 0;
      const imageFrames: Keyframe[] = [{ clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0 0)' }];
      element.querySelectorAll<HTMLElement>('[data-studio-enter], #main-content h1:not([data-studio-enter]):not(.sr-only)').forEach(item => {
        if (entered.has(item) || introState === 'pending') return;
        entered.add(item);
        if (nativeTransition) return;
        const beat = clamp(Number(item.dataset.studioEnter) || 0, 0, motion.enter.delays.length - 1);
        const distance = item.hasAttribute('data-studio-title') ? '110%' : motion.enter.distances[beat] + 'px';
        animate(item, item.hasAttribute('data-studio-image-reveal') ? imageFrames :
          [{ opacity: .15, transform: 'translateY(' + distance + ')' }, { opacity: 1, transform: 'translateY(0)' }],
          { duration: motion.enter.duration, delay: introDelay + motion.enter.delays[beat], easing: motion.ease, fill: 'backwards' });
      });
      if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(entries => {
          for (const entry of entries) if (entry.isIntersecting) {
            if (!entered.has(entry.target)) {
              entered.add(entry.target);
              animate(entry.target, entry.target.hasAttribute('data-studio-image-reveal') ? imageFrames :
                [{ opacity: .2, transform: 'translateY(' + motion.reveal.distance + 'px)' }, { opacity: 1, transform: 'translateY(0)' }],
                { duration: motion.reveal.duration, easing: motion.ease });
            }
            observer.unobserve(entry.target);
          }
        }, { threshold: motion.reveal.threshold });
        element.querySelectorAll('[data-studio-reveal]').forEach(item => { if (!entered.has(item)) observer.observe(item); });
        cleanups.push(() => observer.disconnect());
      }

      if (pointer.matches) cleanups.push(connectPointerMotion(element));
      cleanups.push(connectScrollMotion(element, wide.matches && pointer.matches));
      dispose = () => { cleanups.forEach(cleanup => cleanup()); };
    }
    setup();
    // Các danh sách trong Suspense có thể đến sau effect đầu tiên.
    let refreshFrame = 0;
    const observer = new MutationObserver(records => {
      const selector = '[data-studio-reveal], [data-studio-card], [data-studio-enter], [data-studio-magnetic]';
      const added = records.some(record => Array.from(record.addedNodes).some(node =>
        node instanceof Element && (node.matches(selector) || node.querySelector(selector))));
      if (added && !refreshFrame) refreshFrame = requestAnimationFrame(() => { refreshFrame = 0; setup(); });
    });
    observer.observe(element, { childList: true, subtree: true });
    for (const media of [reduced,pointer,wide]) media.addEventListener('change', setup);
    document.addEventListener('studio:intro-ready', setup);
    return () => {
      cancelAnimationFrame(refreshFrame);
      observer.disconnect();
      dispose();
      cancelAnimations();
      for (const media of [reduced,pointer,wide]) media.removeEventListener('change', setup);
      document.removeEventListener('studio:intro-ready', setup);
    };
  }, [pathname]);
  return <div ref={root} className="studio-motion" style={{ '--motion-ease': motion.ease,
    '--motion-fast': motion.feedback.fast + 'ms', '--pointer-label-size': motion.pointer.labelSize + 'px', '--motion-slow': motion.feedback.slow + 'ms' } as CSSProperties}>{children}</div>;
}

export function StudioHello() {
  const [greeted, setGreeted] = useState(false);
  const hand = useRef<HTMLSpanElement>(null);
  const animation = useRef<Animation | null>(null);
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const stop = () => { animation.current?.cancel(); animation.current = null; };
    media.addEventListener('change', stop);
    return () => { stop(); media.removeEventListener('change', stop); };
  }, []);
  function greet(event: MouseEvent<HTMLButtonElement>) {
    setGreeted(true); animation.current?.cancel();
    if (event.detail > 0 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      animation.current = hand.current?.animate(
        [{ transform: 'rotate(0deg)' }, { transform: 'rotate(24deg)' }, { transform: 'rotate(-14deg)' },
          { transform: 'rotate(18deg)' }, { transform: 'rotate(0deg)' }],
        { duration: motion.greeting.duration, easing: motion.ease },
      ) || null;
    }
  }
  const copy = sitePresentation.home.hello;
  return <div className="studio-hello"><button type="button" onClick={greet}><span ref={hand} aria-hidden="true">👋</span>{copy.action}</button>
    <p role="status">{greeted ? copy.greeted : copy.idle}</p></div>;
}
