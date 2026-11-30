import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { createServer } from 'node:net';
import { setTimeout as pause } from 'node:timers/promises';
import { mkdir, writeFile } from 'node:fs/promises';
import { gzipSync } from 'node:zlib';
import { performance } from 'node:perf_hooks';
import './require-preview.ts';

assert.equal(process.env.HOME_PERFORMANCE_JOB, '1', 'Run only as an explicit read-only Preview job');
const listener = createServer().listen(0, '127.0.0.1');
await once(listener, 'listening');
const { port } = listener.address();
await new Promise((resolve, reject) => listener.close(error => error ? reject(error) : resolve()));
const base = 'http://127.0.0.1:' + port;
const server = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'start', '-H', '127.0.0.1', '-p', String(port)], {
  stdio: 'ignore', env: { ...process.env, NEXT_TELEMETRY_DISABLED: '1' },
});
let exited = false;
server.once('exit', () => { exited = true; });
const round = value => Math.round(value * 10) / 10;
async function get(path, headers = {}) {
  const start = performance.now();
  const response = await fetch(base + path, { headers: { 'accept-encoding': 'identity', ...headers }, redirect: 'manual', signal: AbortSignal.timeout(60000) });
  const headersMs = performance.now() - start;
  const buffer = Buffer.from(await response.arrayBuffer());
  return { response, buffer, headersMs: round(headersMs), completeMs: round(performance.now() - start) };
}
const summary = rows => {
  const values = rows.map(row => row.completeMs).sort((a, b) => a - b);
  return { samples: rows, medianCompleteMs: values[Math.floor(values.length / 2)], minCompleteMs: values[0], maxCompleteMs: values.at(-1) };
};
try {
  let ready = false;
  for (let attempt = 0; attempt < 60; attempt++) {
    if (exited) throw new Error('Next exited before readiness');
    try { if ((await get('/__performance-readiness-missing')).response.status === 404) { ready = true; break; } } catch (error) { if (exited) throw error; }
    await pause(500);
  }
  assert.ok(ready, 'Next readiness');
  const routes = {};
  let homeHTML = '';
  for (const path of ['/', '/bai-viet', '/ve-son']) {
    const rows = [];
    for (let index = 0; index < 6; index++) {
      const result = await get(path);
      assert.equal(result.response.status, 200, path);
      const html = result.buffer.toString('utf8');
      assert.ok(html.includes('Quang Sơn'), 'Expected published page');
      if (path === '/') { assert.ok(html.includes('class="studio-hero"'), 'Home hero SSR'); homeHTML = html; }
      rows.push({ headersMs: result.headersMs, completeMs: result.completeMs, htmlBytes: result.buffer.length, gzipHTMLBytes: gzipSync(result.buffer).length });
    }
    routes[path] = { first: rows[0], warm: summary(rows.slice(1)) };
  }
  const urls = [...new Set([...homeHTML.matchAll(/(?:src|href)="([^"<>]+)"/g)].map(match => match[1].replaceAll('&amp;', '&')).filter(path => path.startsWith('/_next/static/') && /\.(?:js|css)(?:\?|$)/.test(path)))];
  const assets = [];
  for (const path of [...urls, '/fonts/Manrope.ttf', '/fonts/NewsreaderItalic.ttf']) {
    const result = await get(path); assert.equal(result.response.status, 200, path);
    assets.push({ path, bytes: result.buffer.length, gzipBytes: gzipSync(result.buffer).length });
  }
  const images = [];
  for (const width of [640, 1920]) {
    const path = '/_next/image?' + new URLSearchParams({ url: '/images/quang-son-hero.webp', w: String(width), q: '75' });
    const result = await get(path, { Accept: 'image/webp' }); assert.equal(result.response.status, 200, 'Optimized hero');
    images.push({ width, bytes: result.buffer.length, completeMs: result.completeMs, contentType: result.response.headers.get('content-type') });
  }
  const receipt = {
    result: 'PASS', source: process.env.VERCEL_GIT_COMMIT_SHA,
    environment: { node: process.version, region: process.env.VERCEL_REGION, runtime: 'Next production server on Vercel build machine, loopback HTTP, approved Supabase Preview DB, no application fixture writes' },
    limitations: 'Not browser LCP/INP/CLS/Lighthouse, WAN/CDN timings, field data or a Production release. First response is cold application initialization in this process; five subsequent requests are warm. HTML timing includes streamed body completion. Gzip sizes are computed, not observed browser transfer sizes.',
    routes, assets, images,
    totals: { jsGzipBytes: assets.filter(a => /\.js(?:\?|$)/.test(a.path)).reduce((sum, a) => sum + a.gzipBytes, 0), cssGzipBytes: assets.filter(a => /\.css(?:\?|$)/.test(a.path)).reduce((sum, a) => sum + a.gzipBytes, 0) },
  };
  await mkdir('.next/home-performance-receipt', { recursive: true });
  await writeFile('.next/home-performance-receipt/receipt.json', JSON.stringify(receipt, null, 2) + '\n');
  await writeFile('.next/home-performance-receipt/index.html', '<!doctype html><html lang="vi"><meta name="robots" content="noindex,nofollow"><meta charset="utf-8"><title>Read-only performance job</title><p>Server benchmark receipt, not the website or browser performance.</p></html>');
  // Vercel giới hạn độ dài từng dòng log; ghi từng phần để giữ đủ mẫu đo.
  console.log('HOME_PERFORMANCE_META ' + JSON.stringify({ result: receipt.result, source: receipt.source, environment: receipt.environment, limitations: receipt.limitations }));
  for (const [path, measurement] of Object.entries(routes)) console.log('HOME_PERFORMANCE_ROUTE ' + JSON.stringify({ path, ...measurement }));
  for (const asset of assets) console.log('HOME_PERFORMANCE_ASSET ' + JSON.stringify(asset));
  console.log('HOME_PERFORMANCE_TOTALS ' + JSON.stringify({ ...receipt.totals, images }));
} finally {
  server.kill('SIGTERM');
  if (!exited) await Promise.race([once(server, 'exit'), pause(3000)]);
}
