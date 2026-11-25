'use client';

import { usePathname } from 'next/navigation';
import { sitePresentation } from '../config/site-presentation';

export function SiteNavigation() {
  const pathname = usePathname();
  return <nav aria-label="Điều hướng chính">{sitePresentation.navigation.map(link => {
    const current = pathname === link.href ? 'page' : pathname.startsWith(link.href + '/') ? 'location' : undefined;
    return <a key={link.href} href={link.href} aria-current={current}>{link.label}<span aria-hidden="true" /></a>;
  })}</nav>;
}
