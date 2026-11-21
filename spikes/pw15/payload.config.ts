import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { buildConfig, Forbidden } from 'payload';
import { postgresAdapter } from '@payloadcms/db-postgres';
import { lexicalEditor, ParagraphFeature, HeadingFeature, BoldFeature, ItalicFeature, LinkFeature, UnorderedListFeature, OrderedListFeature, BlockquoteFeature, InlineCodeFeature, BlocksFeature, FixedToolbarFeature } from '@payloadcms/richtext-lexical';
import { Posts } from './src/Posts';

const dirname = path.dirname(fileURLToPath(import.meta.url));
if (!process.env.PAYLOAD_SECRET || !process.env.DATABASE_URI) {
  throw new Error('Set PAYLOAD_SECRET and DATABASE_URI for the isolated spike.');
}
export default buildConfig({
  secret: process.env.PAYLOAD_SECRET,
  telemetry: false,
  admin: { user: 'owners', importMap: { baseDir: dirname } },
  graphQL: { disable: true },
  db: postgresAdapter({
    pool: { connectionString: process.env.DATABASE_URI },
    push: process.env.PW15_SCHEMA_PUSH === 'true',
    migrationDir: path.resolve(dirname, 'migrations'),
  }),
  editor: lexicalEditor({ features: [
    ParagraphFeature(), HeadingFeature({ enabledHeadingSizes: ['h2', 'h3'] }),
    BoldFeature(), ItalicFeature(), LinkFeature({ enabledCollections: [] }),
    UnorderedListFeature(), OrderedListFeature(), BlockquoteFeature(), InlineCodeFeature(),
    BlocksFeature({ blocks: [{ slug: 'code', fields: [
      { name: 'language', type: 'text', required: true },
      { name: 'code', type: 'textarea', required: true },
    ] }] }),
    FixedToolbarFeature(),
  ] }),
  collections: [{
    slug: 'owners',
    auth: { removeTokenFromResponses: true },
    admin: { useAsTitle: 'email' },
    access: {
      create: () => false, delete: () => false,
      read: ({ req }) => Boolean(req.user), update: ({ req }) => Boolean(req.user),
      admin: ({ req }) => Boolean(req.user),
    },
    hooks: { beforeOperation: [({ operation, req }) => {
      if (operation === 'create' && req.context.pw15Bootstrap !== true) {
        throw new Forbidden();
      }
    }] },
    fields: [],
  }, Posts],
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
});
