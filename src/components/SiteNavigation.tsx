'use client';

import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { usePathname } from 'next/navigation';
import { sitePresentation as site } from '../config/site-presentation';
import { motionSettings as motion } from '../config/motion';
import './site-navigation.css';

export function SiteNavigation() {
  const pathname = usePathname();
  const root = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const closing = useRef<Animation | null>(null);
  const [floating, setFloating] = useState(false);
  const [ready, setReady] = useState(false);
  const links = [{ href: '/', label: site.menu.home }, ...site.navigation];
  const current = (href: string) => pathname === href ? 'page' : href !== '/' && pathname.startsWith(href + '/') ? 'location' : undefined;
  useEffect(() => {
    setReady(true);
    if (!root.current || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(([entry]) => setFloating(!entry.isIntersecting));
    observer.observe(root.current);
    return () => { observer.disconnect(); closing.current?.cancel(); };
  }, []);
  function open() {
    const panel = dialog.current;
    if (!panel || panel.open) return;
    panel.showModal();
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      panel.animate([{ transform: 'translateX(105%)' }, { transform: 'translateX(0)' }], { duration: motion.menu.duration, easing: motion.ease });
      panel.querySelectorAll('.navigation-drawer-links a').forEach((link, index) => {
        link.animate([{ opacity: .15, transform: 'translateX(24px)' }, { opacity: 1, transform: 'translateX(0)' }],
          { duration: motion.menu.duration, delay: index * motion.menu.stagger, easing: motion.ease, fill: 'backwards' });
      });
    }
  }
  function close() {
    const panel = dialog.current;
    if (!panel || closing.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { panel.close(); return; }
    const animation = panel.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(105%)' }],
      { duration: motion.menu.closeDuration, easing: motion.ease });
    closing.current = animation;
    animation.onfinish = () => { panel.close(); closing.current = null; };
  }
  function backdrop(event: PointerEvent<HTMLDialogElement>) {
    if (event.target !== event.currentTarget) return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) close();
  }
  return <nav ref={root} className="site-navigation" aria-label="Điều hướng chính" data-floating={floating} data-ready={ready}>
    <div className="navigation-inline">{site.navigation.map(link => <a key={link.href} href={link.href} aria-current={current(link.href)}>{link.label}<span aria-hidden="true" /></a>)}</div>
    <button className="navigation-launcher" type="button" onClick={open} aria-label={site.menu.open} aria-haspopup="dialog"><span aria-hidden="true" /></button>
    <dialog ref={dialog} className="navigation-drawer" aria-labelledby="navigation-title" onCancel={event => { event.preventDefault(); close(); }} onPointerDown={backdrop}>
      <header><p id="navigation-title">{site.menu.heading}</p><button type="button" autoFocus onClick={close} aria-label={site.menu.close}><span aria-hidden="true" /></button></header>
      <div className="navigation-drawer-links">{links.map(link => <a key={link.href} href={link.href} aria-current={current(link.href)} onClick={event => { if (!event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) dialog.current?.close(); }}>{link.label}<span aria-hidden="true" /></a>)}</div>
      <p className="navigation-drawer-signature">{site.identity.brand}<span>.</span></p>
    </dialog>
  </nav>;
}
