import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { getPayload } from 'payload';
import config from '../src/payload.config';

const payload = await getPayload({ config, disableDBConnect: true, disableOnInit: true });
try {
  const { generateDrizzleJson, generateMigration } = payload.db.requireDrizzleKit();
  const before = JSON.parse(readFileSync('src/migrations/20261124_063301_initial_cms.json', 'utf8'));
  const after = await generateDrizzleJson(payload.db.schema);
  assert.deepEqual(await generateMigration(before, after), [], 'Committed snapshot must match the Payload schema');
  console.log('PW15_SCHEMA_SNAPSHOT PASS: no pending schema difference.');
} finally { await payload.destroy(); }
