import { buildConfig } from 'payload';
import { postgresAdapter } from '@payloadcms/db-postgres';
import { lexicalEditor } from '@payloadcms/richtext-lexical';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { Users } from './collections/Users';
import { Posts } from './collections/Posts';

const directory = path.dirname(fileURLToPath(import.meta.url));
const secret = process.env.PAYLOAD_SECRET;
const databaseURL = process.env.DATABASE_URL;
if (!secret || !databaseURL) {
  throw new Error('PW-15 requires server-side PAYLOAD_SECRET and DATABASE_URL.');
}

export default buildConfig({
  secret,
  admin: { user: Users.slug, importMap: { baseDir: directory } },
  collections: [Users, Posts],
  editor: lexicalEditor(),
  db: postgresAdapter({
    disableCreateDatabase: true,
    pool: { connectionString: databaseURL, max: 2, connectionTimeoutMillis: 10000 },
    // Chỉ sinh/review migration; không tự đẩy schema lên DB khi chạy dev.
    push: false,
  }),
});
