import assert from 'node:assert/strict';
import { getPayload, Forbidden } from 'payload';
import config from '../payload.config';
const email = process.env.PW15_OWNER_EMAIL;
const password = process.env.PW15_OWNER_PASSWORD;
if (!email || !password) throw new Error('Set private bootstrap credentials in the environment.');
const cms = await getPayload({ config });
try {
  const existing = await cms.count({ collection: 'owners', overrideAccess: true });
  if (existing.totalDocs !== 0) throw new Error('Owner already exists; bootstrap refused.');
  await assert.rejects(cms.create({ collection: 'owners', overrideAccess: true,
    data: { email: 'intruder@pw15.invalid', password: 'unused-test-input' } }), Forbidden);
  await cms.create({ collection: 'owners', overrideAccess: true, context: { pw15Bootstrap: true }, data: { email, password } });
  console.log('Created isolated test owner; no public registration.');
} finally { await cms.destroy(); }
process.exit(0);
