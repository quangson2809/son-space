import EmbeddedPostgres from 'embedded-postgres';
import { mkdir, access, readFile, writeFile } from 'node:fs/promises';
import { randomBytes } from 'node:crypto';
import { resolve } from 'node:path';

const runtime = resolve('.runtime');
const cluster = process.env.PW15_CLUSTER_DIR || resolve(runtime, 'postgres');
await mkdir(runtime, { recursive: true });
let env;
try { env = await readFile('.env.local', 'utf8'); }
catch {
  const password = randomBytes(24).toString('hex');
  env = [
    'DATABASE_URI=postgresql://pw15:' + password + '@127.0.0.1:55432/pw15',
    'PAYLOAD_SECRET=' + randomBytes(32).toString('hex'),
    'PW15_OWNER_EMAIL=owner@pw15.invalid',
    'PW15_OWNER_PASSWORD=' + randomBytes(24).toString('hex'),
    'PW15_SCHEMA_PUSH=true',
  ].join('\n') + '\n';
  await writeFile('.env.local', env, { mode: 0o600 });
}
const connection = new URL(env.match(/^DATABASE_URI=(.*)$/m)[1]);
const database = new EmbeddedPostgres({
  databaseDir: cluster, port: Number(connection.port),
  user: connection.username, password: connection.password,
  authMethod: 'scram-sha-256', persistent: true,
  postgresFlags: ['-h', '127.0.0.1', '-k', ''],
  onLog: message => console.error(String(message)), onError: message => console.error(String(message)),
});
try { await access(resolve(cluster, 'PG_VERSION')); }
catch { await database.initialise(); }
await database.start();
const client = database.getPgClient();
await client.connect();
for (const name of ['pw15', 'pw15_restore']) {
  const result = await client.query('SELECT 1 FROM pg_database WHERE datname=$1', [name]);
  if (!result.rowCount) await database.createDatabase(name);
}
const version = await client.query('SELECT version()');
await client.end();
console.log('Isolated database ready: ' + version.rows[0].version.split(' on ')[0]);
let stopping = false;
async function stop() {
  if (stopping) return;
  stopping = true;
  await database.stop();
  process.exit(0);
}
process.on('SIGTERM', stop);
process.on('SIGINT', stop);
setInterval(() => {}, 30000);
