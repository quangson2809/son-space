export type VideoSource = { id: string; url: string; embed: string };

// Chỉ nhận URL video cụ thể; không nhận channel, playlist hay hostname giả.
export function youtubeSource(value: unknown): VideoSource | null {
  if (typeof value !== 'string') return null;
  try {
    const url = new URL(value);
    if (url.protocol !== 'https:' || url.username || url.password || url.port) return null;
    let id: string | null = null;
    if (url.hostname === 'youtu.be') id = url.pathname.slice(1);
    else if (['youtube.com', 'www.youtube.com', 'm.youtube.com', 'www.youtube-nocookie.com'].includes(url.hostname)) {
      id = url.pathname === '/watch' ? url.searchParams.get('v') : url.pathname.match(/^\/(?:embed|shorts)\/([^/]+)\/?$/)?.[1] ?? null;
    }
    return id && /^[\w-]{11}$/.test(id) ? { id, url: 'https://www.youtube.com/watch?v=' + id,
      embed: 'https://www.youtube-nocookie.com/embed/' + id } : null;
  } catch { return null; }
}

export function postVideos(body: unknown): VideoSource[] {
  const found = new Map<string, VideoSource>();
  const walk = (value: unknown) => {
    if (!value || typeof value !== 'object') return;
    const node = value as Record<string, unknown>;
    if (node.type === 'link' || node.type === 'autolink') {
      const fields = node.fields as Record<string, unknown> | undefined;
      const source = youtubeSource(fields?.url);
      if (source) found.set(source.id, source);
    }
    if (Array.isArray(node.children)) node.children.forEach(walk);
    if (node.root) walk(node.root);
  };
  walk(body);
  return [...found.values()];
}
