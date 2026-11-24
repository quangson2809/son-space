const url = new URL(process.env.DATABASE_URL ?? 'postgresql://invalid');
if (process.env.VERCEL_ENV !== 'preview' ||
  url.hostname !== 'aws-1-ap-southeast-1.pooler.supabase.com' ||
  url.username !== 'son_space_payload.uozuwvafdlpdupuzgtnb' ||
  url.port !== '5432' || url.pathname !== '/postgres') {
  throw new Error('PW-15 verification only runs against the approved Preview database.');
}
export {};
