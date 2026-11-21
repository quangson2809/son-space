import { spawn } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { resolve } from 'node:path';
import { loadEnvFile } from 'node:process';

const children = [];
process.env.PW15_CLUSTER_DIR = resolve('.runtime', 'demo-' + randomUUID());
function launch(args) {
  const child = spawn(process.execPath, args, { stdio: ['ignore', 'pipe', 'pipe'], env: { ...process.env, NEXT_TELEMETRY_DISABLED: '1' } });
  children.push(child);
  child.stdout.on('data', data => process.stdout.write(data));
  child.stderr.on('data', data => process.stderr.write(data));
  return child;
}
function ready(child, message) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('Startup timeout.')), 60000);
    child.once('exit', code => { clearTimeout(timer); reject(new Error('Startup failed: ' + code)); });
    child.stdout.on('data', data => { if (String(data).includes(message)) { clearTimeout(timer); resolve(); } });
  });
}
try {
  await ready(launch(['scripts/database.mjs']), 'Isolated database ready');
  loadEnvFile('.env.local');
  await new Promise((resolve, reject) => {
    const boot = launch(['--import', 'tsx', 'scripts/bootstrap.ts']);
    boot.once('exit', code => code === 0 ? resolve() : reject(new Error('Bootstrap failed.')));
  });
  await ready(launch(['node_modules/next/dist/bin/next', 'dev', '--hostname', '127.0.0.1', '--port', '3100']), 'Ready in');
  console.log('Open http://127.0.0.1:3100/admin — test credentials are in the private .env.local file. Fresh fixture database for this demo run.');
  if (process.argv.includes('--smoke')) {
    const response = await fetch('http://127.0.0.1:3100/admin/login');
    if (!response.ok) throw new Error('Demo login page failed.');
    console.log('PASS demo startup smoke.');
  } else {
    await new Promise(resolve => { process.once('SIGINT', resolve); process.once('SIGTERM', resolve); });
  }
} finally {
  for (const child of children.reverse()) {
    if (child.exitCode !== null) continue;
    const closed = new Promise(resolve => child.once('exit', resolve));
    child.kill('SIGINT');
    await closed;
  }
}
