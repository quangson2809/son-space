import { buildConfig } from 'payload';
import { postgresAdapter } from '@payloadcms/db-postgres';
import { lexicalEditor } from '@payloadcms/richtext-lexical';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { Users } from './collections/Users';
import { Posts } from './collections/Posts';
import { Projects } from './collections/Projects';
import { ContactMessages } from './collections/ContactMessages';
import { Spaces } from './collections/Spaces';
import { Videos } from './collections/Videos';
import { SiteProfile } from './globals/SiteProfile';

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
  collections: [Users, Posts, Projects, Spaces, Videos, ContactMessages],
  globals: [SiteProfile],
  editor: lexicalEditor(),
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
