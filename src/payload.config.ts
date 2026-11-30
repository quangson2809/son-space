import { buildConfig } from 'payload';
import { postgresAdapter } from '@payloadcms/db-postgres';
import { FixedToolbarFeature, lexicalEditor } from '@payloadcms/richtext-lexical';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { Users } from './collections/Users';
import { Posts } from './collections/Posts';
import { Projects } from './collections/Projects';
import { ContactMessages } from './collections/ContactMessages';
import { Spaces } from './collections/Spaces';
import { SiteProfile } from './globals/SiteProfile';
import { Media } from './collections/Media';
import { s3Storage } from '@payloadcms/storage-s3';

const directory = path.dirname(fileURLToPath(import.meta.url));
const secret = process.env.PAYLOAD_SECRET;
const databaseURL = process.env.DATABASE_URL;
const databaseCA = process.env.DATABASE_CA_CERT?.replace(/\\n/g, '\n');
if (!secret || !databaseURL || !databaseCA) {
  throw new Error('PW-15 requires server-side PAYLOAD_SECRET, DATABASE_URL and DATABASE_CA_CERT.');
}
const connectionURL = new URL(databaseURL);
if (connectionURL.searchParams.get('sslmode') !== 'verify-full' ||
  [...connectionURL.searchParams.keys()].some(key => key !== 'sslmode')) {
  throw new Error('PW-15 expects sslmode=verify-full; TLS trust is configured explicitly.');
}
// pg ưu tiên TLS trong URI hơn pool.ssl; bỏ tham số URI để giữ CA và xác minh hostname.
connectionURL.searchParams.delete('sslmode');

export default buildConfig({
  secret,
  email: () => ({
    name: 'pw15-email-disabled',
    defaultFromAddress: 'disabled@son-space.invalid',
    defaultFromName: 'Son Space Preview',
    sendEmail: async () => { throw new Error('Email delivery is disabled during PW-15.'); },
  }),
  admin: { user: Users.slug, importMap: {
    baseDir: directory,
    importMapFile: path.resolve(directory, 'app/(payload)/admin/importMap.ts'),
  } },
  collections: [Users, Posts, Projects, Spaces, ContactMessages, Media],
  plugins: [s3Storage({
    bucket: 'son-space-media-preview',
    collections: { media: { prefix: 'images' } },
    config: {
      endpoint: 'https://uozuwvafdlpdupuzgtnb.storage.supabase.co/storage/v1/s3',
      region: 'ap-southeast-1', forcePathStyle: true,
      requestChecksumCalculation: 'WHEN_REQUIRED', responseChecksumValidation: 'WHEN_REQUIRED',
      credentials: { accessKeyId: process.env.SUPABASE_S3_ACCESS_KEY_ID || '', secretAccessKey: process.env.SUPABASE_S3_SECRET_ACCESS_KEY || '' },
    },
  })],
  upload: { limits: { fileSize: 4 * 1024 * 1024 }, abortOnLimit: true },
  globals: [SiteProfile],
  editor: lexicalEditor({ features: ({ defaultFeatures }) => [...defaultFeatures, FixedToolbarFeature()] }),
  typescript: { outputFile: path.resolve(directory, 'payload-types.ts') },
  db: postgresAdapter({
    disableCreateDatabase: true,
    pool: {
      connectionString: connectionURL.href,
      ssl: { ca: databaseCA, rejectUnauthorized: true },
      max: 2,
      connectionTimeoutMillis: 10000,
    },
    // Schema chỉ đổi bằng migration đã review; không auto-push khi chạy dev.
    push: false,
  }),
});
