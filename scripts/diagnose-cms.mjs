import assert from 'node:assert/strict';
import { performance } from 'node:perf_hooks';
import { startNextServer, writeReceipt } from './lib/next-server.mjs';
import './require-preview.ts';

assert.equal(process.env.CMS_DIAGNOSTIC_JOB, '1');
const { base, stop } = await startNextServer({ readinessPath: '/__cms-readiness' });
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
  await writeReceipt('.next/cms-diagnostic', 'CMS diagnostic receipt', 'CMS diagnostic receipt; not the website.', receipt);
  for (const row of measurements) console.log('CMS_DIAGNOSTIC_TIMING ' + JSON.stringify(row));
  console.log('CMS_DIAGNOSTIC_RESULT ' + JSON.stringify({ ...receipt, measurements: undefined }));
} finally {
  if (cookie) await fetch(base + '/api/users/logout', { method: 'POST', headers: { Cookie: cookie }, signal: AbortSignal.timeout(10000) }).catch(() => {
    console.log('CMS_DIAGNOSTIC_LOGOUT not confirmed; no account-wide logout attempted');
  });
  await stop();
}
