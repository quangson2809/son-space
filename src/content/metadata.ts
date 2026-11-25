import type { Metadata } from 'next';

type PublicMetadata = {
  title: string;
  description: string;
  path: string;
  article?: { publishedAt?: string | null; modifiedAt?: string | null };
};

function siteOrigin(): URL | undefined {
  const value = process.env.SITE_URL ||
    (process.env.VERCEL_ENV === 'preview' && process.env.VERCEL_URL ? 'https://' + process.env.VERCEL_URL : undefined);
  if (!value) return undefined;
  let url: URL;
  try { url = new URL(value); }
  catch { throw new Error('SITE_URL must be a valid site origin.'); }
  if (!['https:', 'http:'].includes(url.protocol) || url.username || url.password || url.search || url.hash || url.pathname !== '/' ||
    (process.env.VERCEL_ENV === 'production' && url.protocol !== 'https:')) {
    throw new Error('SITE_URL must be a site origin without credentials, query or path; Production requires HTTPS.');
  }
  return url;
}

// Chỉ truyền trường public từ truy vấn đã áp dụng quyền; không đọc nháp cho metadata.
export function publicMetadata({ title, description, path, article }: PublicMetadata): Metadata {
  const origin = siteOrigin();
  const canonical = origin ? new URL(path, origin).href : undefined;
  return {
    title, description,
    ...(canonical ? { alternates: { canonical } } : {}),
    openGraph: {
      title, description, siteName: 'Quang Sơn — Son’s Space', locale: 'vi_VN',
      ...(canonical ? { url: canonical } : {}),
      ...(article ? { type: 'article',
        ...(article.publishedAt ? { publishedTime: article.publishedAt } : {}),
        ...(article.modifiedAt ? { modifiedTime: article.modifiedAt } : {}) } : { type: 'website' }),
    },
    twitter: { card: 'summary', title, description },
  };
}
