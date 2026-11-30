import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { createServer } from 'node:net';
import { setTimeout as pause } from 'node:timers/promises';
import { mkdir, writeFile } from 'node:fs/promises';
import { performance } from 'node:perf_hooks';
import './require-preview.ts';

assert.equal(process.env.CMS_DIAGNOSTIC_JOB, '1');
const listener = createServer().listen(0, '127.0.0.1');
await once(listener, 'listening');
const { port } = listener.address();
await new Promise(resolve => listener.close(resolve));
const base = 'http://127.0.0.1:' + port;
const server = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'start', '-H', '127.0.0.1', '-p', String(port)], {
  stdio: 'ignore', env: { ...process.env, NEXT_TELEMETRY_DISABLED: '1' },
});
let cookie = '';
const measurements = [];
async function request(path, options = {}) {
  const started = performance.now();
  const response = await fetch(base + path, { ...options, redirect: 'manual', signal: AbortSignal.timeout(60000),
    headers: { ...options.headers, ...(cookie ? { Cookie: cookie } : {}) } });
  const text = await response.text();
  measurements.push({ path, method: options.method || 'GET', status: response.status,
    completeMs: Math.round((performance.now() - started) * 10) / 10, bytes: Buffer.byteLength(text) });
  return { response, text };
}
try {
  let ready = false;
  for (let attempt = 0; attempt < 60; attempt++) {
    try { if ((await fetch(base + '/__cms-readiness')).status === 404) { ready = true; break; } } catch (error) {
      if (server.exitCode !== null) throw error;
    }
    await pause(500);
  }
  assert.ok(ready);
  const loginPage = await request('/admin/login');
  assert.equal(loginPage.response.status, 200);
  assert.ok(process.env.PW15_OWNER_EMAIL && process.env.PW15_OWNER_PASSWORD, 'Existing owner credentials are required; do not reset owner');
  const login = await request('/api/users/login', { method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: process.env.PW15_OWNER_EMAIL, password: process.env.PW15_OWNER_PASSWORD }) });
  assert.equal(login.response.status, 200, 'Existing owner login; do not retry or reset credentials on failure');
  cookie = login.response.headers.getSetCookie().map(value => value.split(';')[0]).join('; ');
  assert.ok(cookie, 'Native owner session cookie');
  for (const path of ['/admin/collections/media', '/admin/collections/posts/create']) {
    for (let index = 0; index < 3; index++) assert.equal((await request(path)).response.status, 200, path);
  }
  const images = await request('/api/media?depth=0&limit=1');
  assert.equal(images.response.status, 200);
  let upload = 'BLOCKED: storage configuration missing; no upload verification';
  if (!process.env.SUPABASE_S3_ACCESS_KEY_ID || !process.env.SUPABASE_S3_SECRET_ACCESS_KEY) {
    const form = new FormData();
    form.set('_payload', JSON.stringify({ alt: 'CMS connection diagnostic; no image should be saved' }));
    form.set('file', new Blob([Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aTQ0AAAAASUVORK5CYII=', 'base64')], { type: 'image/png' }), 'cms-connection-check.png');
    const failedUpload = await request('/api/media', { method: 'POST', body: form });
    assert.equal(failedUpload.response.status, 503, 'Missing storage must fail promptly with a useful error');
    assert.ok(failedUpload.text.includes('Kho ảnh chưa được kết nối'), 'Human-readable missing-storage error');
    upload = 'BLOCKED: reproduced native multipart upload 503 for missing storage; no image saved';
  }
  const receipt = { result: 'PASS diagnostics; upload may remain BLOCKED', source: process.env.VERCEL_GIT_COMMIT_SHA,
    measurements, upload, scope: 'Next production loopback, native existing owner login/session and CMS routes; no password reset, content edits, migration, fixture publish, browser interaction or WAN timing' };
  await mkdir('.next/cms-diagnostic', { recursive: true });
  await writeFile('.next/cms-diagnostic/index.html', '<!doctype html><meta name="robots" content="noindex,nofollow"><meta charset="utf-8"><p>CMS diagnostic receipt; not the website.</p>');
  await writeFile('.next/cms-diagnostic/receipt.json', JSON.stringify(receipt, null, 2));
  for (const row of measurements) console.log('CMS_DIAGNOSTIC_TIMING ' + JSON.stringify(row));
  console.log('CMS_DIAGNOSTIC_RESULT ' + JSON.stringify({ ...receipt, measurements: undefined }));
} finally {
  if (cookie) await fetch(base + '/api/users/logout', { method: 'POST', headers: { Cookie: cookie }, signal: AbortSignal.timeout(10000) }).catch(() => {
    console.log('CMS_DIAGNOSTIC_LOGOUT not confirmed; no account-wide logout attempted');
  });
  server.kill('SIGTERM');
  await Promise.race([once(server, 'exit'), pause(3000)]);
}
