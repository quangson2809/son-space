import type { Space } from '../../payload-types';
import { spaceDefinition, spacePath, contentListHref, spacePresentation } from '../../config/spaces';
import './spaces.css';

type Summary = Pick<Space, 'id' | 'slug' | 'title' | 'introduction'>;

export function SpaceGateway({ spaces, headingLevel: Heading = 'h2' }: { spaces: Summary[]; headingLevel?: 'h2' | 'h3' }) {
  return <div className="space-gateway">{spaces.map((space, index) => <a className="space-gateway-link" href={spacePath(space.slug)}
    data-space-tone={spaceDefinition(space.slug)?.tone} data-studio-reveal key={space.id}>
    <span className="space-gateway-number" aria-hidden="true">0{index + 1}</span>
    <div><Heading>{space.title}</Heading><p>{space.introduction}</p></div><span className="space-gateway-arrow" aria-hidden="true">↗</span>
  </a>)}</div>;
}

export function SpaceSwitcher({ spaces, active }: { spaces: Summary[]; active?: string }) {
  return <nav className="space-switcher" aria-label={spacePresentation.navigation.switch}>{spaces.map(space =>
    <a key={space.id} href={spacePath(space.slug)} aria-current={active === space.slug ? 'page' : undefined} data-studio-hover><span data-studio-content>{space.title}</span></a>)}</nav>;
}

export function SpaceFilter({ spaces, active, kind, query = '' }: { spaces: Summary[]; active?: string; kind: 'bai-viet' | 'du-an'; query?: string }) {
  const href = (slug?: string) => contentListHref(kind, slug) + (query ? (slug ? '&' : '?') + new URLSearchParams({ q: query }) : '');
  return <nav className="space-filter" aria-label={spacePresentation.navigation.filter}><a href={href()} aria-current={!active ? 'page' : undefined} data-studio-hover><span data-studio-content>{spacePresentation.navigation.all}</span></a>
    {spaces.map(space => <a key={space.id} href={href(space.slug)} aria-current={active === space.slug ? 'page' : undefined} data-studio-hover><span data-studio-content>{space.title}</span></a>)}
  </nav>;
}

export function ContentSpaceLinks({ spaces }: { spaces: Summary[] }) {
  if (!spaces.length) return null;
  return <nav className="content-space-links" aria-label={spacePresentation.navigation.related}>{spaces.map(space =>
    <a key={space.id} href={spacePath(space.slug)} data-studio-hover><span data-studio-content>{space.title}</span><span aria-hidden="true"> ↗</span></a>)}</nav>;
}
