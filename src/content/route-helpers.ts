import { headers } from 'next/headers';
import { notFound } from 'next/navigation';
import { listPublishedSpaces, readSpaceFilter, relatedSpaceIDs } from './read-spaces';

/** Returns a value or triggers Next.js 404 when missing. */
export function requireFound<T>(value: T | null | undefined): T {
  if (value === null || value === undefined) notFound();
  return value;
}

/** Decodes a route slug param once, mapping malformed percent-encoding to 404. */
export async function decodeRouteSlug(params: Promise<{ slug: string }>): Promise<string> {
  try {
    return decodeURIComponent((await params).slug);
  } catch (error) {
    if (error instanceof URIError) notFound();
    throw error;
  }
}

/** Resolves all published spaces and optional active space filter for listing routes. */
export async function loadSpaceFilterContext(rawSpace: string | string[] | undefined) {
  const [spaces, space] = await Promise.all([listPublishedSpaces(), readSpaceFilter(rawSpace)]);
  if (space === null) notFound();
  return { spaces, space };
}

/** Resolves spaces and enforces membership when a detail page is opened with a space filter. */
export async function loadDetailSpaceContext(
  searchParams: Promise<{ 'khong-gian'?: string | string[] }>,
  itemSpaces?: (number | { id: number })[] | null,
) {
  const { spaces, space } = await loadSpaceFilterContext((await searchParams)['khong-gian']);
  const ids = relatedSpaceIDs(itemSpaces);
  if (space && !ids.includes(space.id)) notFound();
  return { space, itemSpaces: spaces.filter(item => ids.includes(item.id)) };
}

/** Parses a positive numeric preview ID, checks request auth, and returns the draft or 404. */
export async function loadPrivatePreview<T>(
  params: Promise<{ id: string }>,
  reader: (id: number, requestHeaders: Headers) => Promise<T | null>,
): Promise<{ id: number; doc: T }> {
  const id = Number((await params).id);
  if (!Number.isSafeInteger(id) || id < 1) notFound();
  const doc = requireFound(await reader(id, new Headers(await headers())));
  return { id, doc };
}
