'use client';

import { useEffect, useRef, useState, type ReactNode, type CSSProperties } from 'react';
import { usePathname } from 'next/navigation';
import { motionSettings as motion } from '../../config/motion';
import { sitePresentation } from '../../config/site-presentation';

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));

export function StudioMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const wide = window.matchMedia('(min-width: ' + motion.parallax.minimumWidth + 'px)');
    const entered = new WeakSet<Element>();
    let dispose = () => {};
    function setup() {
      dispose();
      if (!element || reduced.matches || typeof element.animate !== 'function') return;
      const animations = new Set<Animation>();
      const cleanups: (() => void)[] = [];
      function animate(item: Element, frames: Keyframe[], options: KeyframeAnimationOptions) {
        const animation = item.animate(frames, options);
        animations.add(animation);
        animation.addEventListener('finish', () => animations.delete(animation), { once: true });
      }
      element.querySelectorAll<HTMLElement>('[data-studio-enter]').forEach(item => {
        if (entered.has(item)) return;
        entered.add(item);
        const beat = clamp(Number(item.dataset.studioEnter) || 0, 0, motion.enter.delays.length - 1);
        const distance = motion.enter.distances[beat];
        animate(item, [{ opacity: .15, transform: 'translateY(' + distance + 'px)' }, { opacity: 1, transform: 'translateY(0)' }],
          { duration: motion.enter.duration, delay: motion.enter.delays[beat], easing: motion.ease, fill: 'backwards' });
      });
      if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(entries => {
          for (const entry of entries) if (entry.isIntersecting) {
            if (!entered.has(entry.target)) {
              entered.add(entry.target);
              animate(entry.target, [{ opacity: .2, transform: 'translateY(' + motion.reveal.distance + 'px)' }, { opacity: 1, transform: 'translateY(0)' }],
                { duration: motion.reveal.duration, easing: motion.ease });
            }
            observer.unobserve(entry.target);
          }
        }, { threshold: motion.reveal.threshold });
        element.querySelectorAll('[data-studio-reveal]').forEach(item => { if (!entered.has(item)) observer.observe(item); });
        cleanups.push(() => observer.disconnect());
      }

      if (pointer.matches) {
        element.querySelectorAll<HTMLElement>('[data-studio-card], [data-studio-magnetic]').forEach(target => {
          let frame = 0;
          let latest: PointerEvent | null = null;
          const magnetic = target.hasAttribute('data-studio-magnetic');
          const reset = () => {
            cancelAnimationFrame(frame); frame = 0; latest = null;
            for (const name of ['--art-x','--art-y','--pointer-x','--pointer-y','--magnetic-x','--magnetic-y']) target.style.removeProperty(name);
            delete target.dataset.pointerActive;
          };
          const move = (event: PointerEvent) => {
            if (event.pointerType !== 'mouse') return;
            latest = event;
            if (frame) return;
            frame = requestAnimationFrame(() => {
              frame = 0;
              if (!latest) return;
              const rect = target.getBoundingClientRect();
              const px = clamp(latest.clientX - rect.left, 0, rect.width);
              const py = clamp(latest.clientY - rect.top, 0, rect.height);
              const x = rect.width ? px / rect.width * 2 - 1 : 0;
              const y = rect.height ? py / rect.height * 2 - 1 : 0;
              if (magnetic) {
                target.style.setProperty('--magnetic-x', (x * motion.pointer.magneticX).toFixed(1) + 'px');
                target.style.setProperty('--magnetic-y', (y * motion.pointer.magneticY).toFixed(1) + 'px');
              } else {
                const inset = Math.min(motion.pointer.labelInset, rect.width / 2, rect.height / 2);
                target.style.setProperty('--art-x', (x * motion.pointer.imageX).toFixed(1) + 'px');
                target.style.setProperty('--art-y', (y * motion.pointer.imageY).toFixed(1) + 'px');
                target.style.setProperty('--pointer-x', clamp(px, inset, rect.width - inset).toFixed(1) + 'px');
                target.style.setProperty('--pointer-y', clamp(py, inset, rect.height - inset).toFixed(1) + 'px');
              }
              target.dataset.pointerActive = 'true';
            });
          };
          target.addEventListener('pointermove', move);
          target.addEventListener('pointerleave', reset);
          target.addEventListener('pointercancel', reset);
          cleanups.push(() => {
            target.removeEventListener('pointermove', move); target.removeEventListener('pointerleave', reset);
            target.removeEventListener('pointercancel', reset); reset();
          });
        });
      }
      if (wide.matches && pointer.matches) {
        const items = Array.from(element.querySelectorAll<HTMLElement>('[data-studio-parallax]'));
        let frame = 0;
        const update = () => {
          frame = 0;
          for (const item of items) {
            const rect = item.parentElement?.getBoundingClientRect();
            if (!rect || rect.bottom < 0 || rect.top > window.innerHeight) continue;
            const progress = clamp((window.innerHeight / 2 - rect.top - rect.height / 2) / window.innerHeight, -1, 1);
            item.style.setProperty('--portrait-shift', (progress * motion.parallax.distance).toFixed(1) + 'px');
          }
        };
        const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
        if (items.length) {
          schedule(); window.addEventListener('scroll', schedule, { passive: true }); window.addEventListener('resize', schedule);
          cleanups.push(() => {
            cancelAnimationFrame(frame); window.removeEventListener('scroll', schedule); window.removeEventListener('resize', schedule);
            items.forEach(item => item.style.removeProperty('--portrait-shift'));
          });
        }
      }
      dispose = () => { animations.forEach(animation => animation.cancel()); cleanups.forEach(cleanup => cleanup()); };
    }
    setup();
    for (const media of [reduced,pointer,wide]) media.addEventListener('change', setup);
    return () => { dispose(); for (const media of [reduced,pointer,wide]) media.removeEventListener('change', setup); };
  }, [pathname]);
  return <div ref={root} className="studio-motion" style={{ '--motion-ease': motion.ease,
    '--motion-fast': motion.feedback.fast + 'ms', '--motion-slow': motion.feedback.slow + 'ms' } as CSSProperties}>{children}</div>;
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
  function greet() {
    setGreeted(true); animation.current?.cancel();
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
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
