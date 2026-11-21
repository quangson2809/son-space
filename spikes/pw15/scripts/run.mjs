import { spawn } from 'node:child_process';
import { loadEnvFile } from 'node:process';
import { writeFile, mkdir } from 'node:fs/promises';
import { randomUUID } from 'node:crypto';
import { resolve } from 'node:path';

// Keep local database, app and checks in one process tree for isolated executors.
const children = [];
const results = [];
process.env.PW15_CLUSTER_DIR ||= resolve('.runtime', 'postgres-' + randomUUID());
function launch(args, extraEnv = {}) {
  const child = spawn(process.execPath, args, { stdio: ['ignore', 'pipe', 'pipe'], env: { ...process.env, NEXT_TELEMETRY_DISABLED: '1', ...extraEnv } });
  children.push(child);
  child.stdout.on('data', chunk => process.stdout.write(chunk));
  child.stderr.on('data', chunk => process.stderr.write(chunk));
  return child;
}
function ended(child) {
  return new Promise((resolve, reject) => {
    child.once('error', reject);
    child.once('exit', code => code === 0 ? resolve() : reject(new Error('Child command failed with code ' + code)));
  });
}
async function run(label, args, env) {
  console.log('\nCHECK ' + label);
  await ended(launch(args, env));
  results.push({ check: label, result: 'PASS' });
}
function ready(child, text) {
  return new Promise((resolve, reject) => {
    const timeout = setTimeout(() => reject(new Error('Startup timeout: ' + text)), 60000);
    child.once('exit', code => { clearTimeout(timeout); reject(new Error('Startup failed: ' + code)); });
    child.stdout.on('data', chunk => { if (String(chunk).includes(text)) { clearTimeout(timeout); resolve(); } });
  });
}
async function stop(child) {
  if (child.exitCode !== null) return;
  const closed = new Promise(resolve => child.once('exit', resolve));
  child.kill('SIGINT');
  await closed;
}
try {
  let database = launch(['scripts/database.mjs']);
  await ready(database, 'Isolated database ready');
  loadEnvFile('.env.local');
  if (process.argv.includes('--bootstrap')) await run('Private owner bootstrap', ['--import', 'tsx', 'scripts/bootstrap.ts']);
  await run('CMS/PostgreSQL integration', ['--import', 'tsx', 'scripts/verify.ts']);
  const restoreURI = process.env.DATABASE_URI.replace(/\/pw15$/, '/pw15_restore');
  await run('Separate database content restore', ['--import', 'tsx', 'scripts/restore.ts'], { DATABASE_URI: restoreURI });
  await stop(database);
  database = launch(['scripts/database.mjs']);
  await ready(database, 'Isolated database ready');
  await run('Persistence after database restart', ['--import', 'tsx', 'scripts/reopen.ts']);
  await run('TypeScript', ['node_modules/typescript/bin/tsc', '--noEmit']);
  if (!process.argv.includes('--reuse-build')) await run('Production build', ['node_modules/next/dist/bin/next', 'build']);
  const server = launch(['node_modules/next/dist/bin/next', 'start', '--hostname', '127.0.0.1', '--port', '3100']);
  await ready(server, 'Ready in');
  await run('Browser and REST checks', ['node_modules/@playwright/test/cli.js', 'test']);
} finally {
  await mkdir('.runtime', { recursive: true });
  await writeFile('.runtime/run-results.json', JSON.stringify(results, null, 2));
  for (const child of children.reverse()) await stop(child);
}
