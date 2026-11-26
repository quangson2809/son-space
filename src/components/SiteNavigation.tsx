'use client';

import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { usePathname } from 'next/navigation';
import { sitePresentation as site } from '../config/site-presentation';
import { motionSettings as motion } from '../config/motion';
import { spaceDefinitions, spacePath, spacePresentation } from '../config/spaces';
import './site-navigation.css';

export function SiteNavigation() {
  const pathname = usePathname();
  const root = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const movement = useRef<Animation | null>(null);
  const closing = useRef(false);
  const linkAnimations = useRef(new Set<Animation>());
  const [floating, setFloating] = useState(false);
  const [ready, setReady] = useState(false);
  const links = [{ href: '/', label: site.menu.home }, ...site.navigation];
  const current = (href: string) => pathname === href ? 'page' : href !== '/' && pathname.startsWith(href + '/') ? 'location' : undefined;
  useEffect(() => {
    setReady(true);
    const observer = 'IntersectionObserver' in window ? new IntersectionObserver(([entry]) => setFloating(!entry.isIntersecting)) : null;
    if (root.current) observer?.observe(root.current);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const preference = () => { if (reduced.matches) { if (closing.current) dialog.current?.close(); resetMotion(); } };
    reduced.addEventListener('change', preference);
    return () => { observer?.disconnect(); reduced.removeEventListener('change', preference); resetMotion(); };
  }, []);
  function resetMotion() {
    movement.current?.cancel(); movement.current = null; closing.current = false;
    linkAnimations.current.forEach(animation => animation.cancel()); linkAnimations.current.clear();
  }
  function open() {
    const panel = dialog.current;
    if (!panel || panel.open) return;
    resetMotion();
    panel.showModal();
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const animation = panel.animate([{ transform: 'translateX(105%)' }, { transform: 'translateX(0)' }], { duration: motion.menu.duration, easing: motion.sceneEase });
      movement.current = animation;
      animation.onfinish = () => { if (movement.current === animation) movement.current = null; };
      panel.querySelectorAll('.navigation-drawer-links a').forEach((link, index) => {
        const reveal = link.animate([{ opacity: .15, transform: 'translateX(24px)' }, { opacity: 1, transform: 'translateX(0)' }],
          { duration: motion.menu.duration, delay: index * motion.menu.stagger, easing: motion.ease, fill: 'backwards' });
        linkAnimations.current.add(reveal);
        reveal.onfinish = () => linkAnimations.current.delete(reveal);
      });
    }
  }
  function close() {
    const panel = dialog.current;
    if (!panel?.open || closing.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { panel.close(); return; }
    const from = getComputedStyle(panel).transform;
    movement.current?.cancel();
    const animation = panel.animate([{ transform: from }, { transform: 'translateX(105%)' }],
      { duration: motion.menu.closeDuration, easing: motion.sceneEase });
    closing.current = true; movement.current = animation;
    animation.onfinish = () => { panel.close(); resetMotion(); };
  }
  function backdrop(event: PointerEvent<HTMLDialogElement>) {
    if (event.target !== event.currentTarget) return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) close();
  }
  return <nav ref={root} className="site-navigation" aria-label="Điều hướng chính" data-floating={floating} data-ready={ready}>
    <div className="navigation-inline">{site.navigation.map(link => <a key={link.href} href={link.href} aria-current={current(link.href)} data-studio-hover><span data-studio-content>{link.label}</span><span className="navigation-marker" aria-hidden="true" /></a>)}</div>
    <button className="navigation-launcher" type="button" onClick={open} aria-label={site.menu.open} aria-haspopup="dialog" data-studio-hover><span data-studio-content><i aria-hidden="true" /></span></button>
    <dialog ref={dialog} className="navigation-drawer" aria-labelledby="navigation-title" onClose={resetMotion} onCancel={event => { event.preventDefault(); close(); }} onPointerDown={backdrop}>
      <header><p id="navigation-title">{site.menu.heading}</p><button type="button" autoFocus onClick={close} aria-label={site.menu.close} data-studio-hover><span data-studio-content><i aria-hidden="true" /></span></button></header>
      <div className="navigation-drawer-links">{links.map(link => <a key={link.href} href={link.href} aria-current={current(link.href)} data-studio-hover onClick={event => { if (!event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) dialog.current?.close(); }}><span data-studio-content>{link.label}</span><span className="navigation-marker" aria-hidden="true" /></a>)}</div>
      <div className="navigation-drawer-spaces"><p>{spacePresentation.navigation.drawer}</p>{spaceDefinitions.map(space => <a key={space.slug} href={spacePath(space.slug)} aria-current={current(spacePath(space.slug))} data-studio-hover><span data-studio-content>{space.label}</span><span aria-hidden="true"> ↗</span></a>)}</div>
      <p className="navigation-drawer-signature">{site.identity.brand}<span>.</span></p>
    </dialog>
  </nav>;
}
