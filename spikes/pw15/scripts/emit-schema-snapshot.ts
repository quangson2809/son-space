import { existsSync } from 'node:fs';
import { getPayload } from 'payload';
import config from '../src/payload.config';

if (!existsSync('src/migrations/20261124_063301_initial_cms.json')) {
  const payload = await getPayload({ config, disableDBConnect: true, disableOnInit: true });
  try {
    const { generateDrizzleJson } = payload.db.requireDrizzleKit();
    const snapshot = await generateDrizzleJson(payload.db.schema);
    const encoded = Buffer.from(JSON.stringify(snapshot)).toString('base64');
    const count = Math.ceil(encoded.length / 2000);
    for (let i = 0; i < count; i++) console.log('PW15_SCHEMA_SNAPSHOT ' + i + '/' + count + ' ' + encoded.slice(i * 2000, (i + 1) * 2000));
  } finally { await payload.destroy(); }
}
