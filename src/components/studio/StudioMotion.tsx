'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

export function StudioMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    let dispose = () => {};
    function setup() {
      dispose();
      if (!element || reduced.matches || typeof element.animate !== 'function') return;
      const animations: Animation[] = [];
      const cleanups: (() => void)[] = [];
      element.querySelectorAll<HTMLElement>('[data-studio-enter]').forEach((item, index) => {
        animations.push(item.animate(
          [{ opacity: .25, transform: 'translateY(22px)' }, { opacity: 1, transform: 'translateY(0)' }],
          { duration: 620, delay: index * 65, easing: 'cubic-bezier(.2,.75,.25,1)', fill: 'backwards' },
        ));
      });
      if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(entries => {
          for (const entry of entries) if (entry.isIntersecting) {
            animations.push(entry.target.animate(
              [{ opacity: .45, transform: 'translateY(18px)' }, { opacity: 1, transform: 'translateY(0)' }],
              { duration: 520, easing: 'cubic-bezier(.2,.75,.25,1)' },
            ));
            observer.unobserve(entry.target);
          }
        }, { threshold: .12 });
        element.querySelectorAll('[data-studio-reveal]').forEach(item => observer.observe(item));
        cleanups.push(() => observer.disconnect());
      }
      if (finePointer.matches) element.querySelectorAll<HTMLElement>('[data-studio-card]').forEach(card => {
        let frame = 0;
        let x = 0, y = 0;
        const move = (event: PointerEvent) => {
          const rect = card.getBoundingClientRect();
          x = Math.max(-1, Math.min(1, (event.clientX - rect.left) / rect.width * 2 - 1));
          y = Math.max(-1, Math.min(1, (event.clientY - rect.top) / rect.height * 2 - 1));
          if (frame) return;
          frame = requestAnimationFrame(() => {
            card.style.setProperty('--art-x', (x * 7).toFixed(1) + 'px');
            card.style.setProperty('--art-y', (y * 5).toFixed(1) + 'px');
            card.style.setProperty('--art-turn', (x * 1.3).toFixed(2) + 'deg');
            frame = 0;
          });
        };
        const reset = () => {
          cancelAnimationFrame(frame); frame = 0;
          card.style.removeProperty('--art-x'); card.style.removeProperty('--art-y'); card.style.removeProperty('--art-turn');
        };
        card.addEventListener('pointermove', move);
        card.addEventListener('pointerleave', reset);
        cleanups.push(() => { card.removeEventListener('pointermove', move); card.removeEventListener('pointerleave', reset); reset(); });
      });
      dispose = () => { animations.forEach(animation => animation.cancel()); cleanups.forEach(cleanup => cleanup()); };
    }
    setup();
    reduced.addEventListener('change', setup);
    finePointer.addEventListener('change', setup);
    return () => { dispose(); reduced.removeEventListener('change', setup); finePointer.removeEventListener('change', setup); };
  }, []);
  return <div ref={root} className="studio-motion">{children}</div>;
}

export function StudioHello() {
  const [greeted, setGreeted] = useState(false);
  const hand = useRef<HTMLSpanElement>(null);
  function greet() {
    setGreeted(true);
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      hand.current?.animate(
        [{ transform: 'rotate(0deg)' }, { transform: 'rotate(24deg)' }, { transform: 'rotate(-14deg)' },
          { transform: 'rotate(18deg)' }, { transform: 'rotate(0deg)' }],
        { duration: 620, easing: 'ease-out' },
      );
    }
  }
  return <div className="studio-hello">
    <button type="button" onClick={greet}><span ref={hand} aria-hidden="true">👋</span> Vẫy tay chào</button>
    <p role="status">{greeted ? 'Chào bạn! Cứ thong thả xem nhé.' : 'Rất vui vì bạn ghé qua.'}</p>
  </div>;
}
