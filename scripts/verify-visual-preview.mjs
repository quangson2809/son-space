import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { createServer } from 'node:net';
import { setTimeout as pause } from 'node:timers/promises';

if (process.env.VERCEL_ENV !== 'preview') throw new Error('Visual verification must run inside the approved Preview build.');
const results = [];
async function withServer(environment, run) {
  const listener = createServer();
  listener.listen(0, '127.0.0.1');
  await once(listener, 'listening');
  const address = listener.address();
  assert.ok(address && typeof address !== 'string');
  const port = address.port;
  await new Promise((resolve, reject) => listener.close(error => error ? reject(error) : resolve()));
  const base = 'http://127.0.0.1:' + port;
  const child = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'start', '-H', '127.0.0.1', '-p', String(port)], {
    stdio: 'ignore', env: { ...process.env, VERCEL_ENV: environment, NEXT_TELEMETRY_DISABLED: '1' },
  });
  let exited = false;
  let startError;
  child.once('exit', () => { exited = true; });
  child.once('error', error => { startError = error; });
  try {
    let ready = false;
    for (let attempt = 0; attempt < 60; attempt++) {
      if (startError) throw startError;
      if (exited) throw new Error('Next verification child exited before readiness.');
      try {
        const response = await fetch(base + '/__visual-readiness-not-a-page', { signal: AbortSignal.timeout(5000) });
        await response.text();
        if (response.status === 404) { ready = true; break; }
      } catch { /* Đợi HTTP server thực sự sẵn sàng. */ }
      await pause(500);
    }
    assert.ok(ready, 'Next verification server must return a route response.');
    await run(base);
  } finally {
    if (!exited && !startError) {
      const closed = once(child, 'exit');
      child.kill('SIGTERM');
      await Promise.race([closed, pause(5000)]);
      if (!exited) child.kill('SIGKILL');
    }
  }
}
async function request(base, path) {
  const response = await fetch(base + path, { signal: AbortSignal.timeout(30000), redirect: 'manual' });
  return { response, html: await response.text() };
}
await withServer('preview', async base => {
  for (const direction of ['studio', 'notebook']) {
    const path = '/thu-nghiem/' + direction;
    const { response, html } = await request(base, path);
    assert.equal(response.status, 200, path);
    assert.match(response.headers.get('x-robots-tag') || '', /noindex/);
    assert.match(response.headers.get('cache-control') || '', /no-store|private/);
    assert.ok(html.includes('data-visual-direction="' + direction + '"'), path + ' direction');
    assert.ok(html.includes('id="main-content"'), 'Skip link target');
    assert.ok(html.includes('aria-label="So sánh phương án giao diện"'), 'Named comparison navigation');
    assert.ok(html.includes('href="/thu-nghiem/' + direction + '" aria-current="page"'), 'Current direction announced');
    assert.ok(html.includes(direction === 'studio' ? 'Studio — hướng đã chọn' : 'chưa được chọn'), 'User-selected Studio; Notebook remains a proposal');
    assert.ok(html.includes('Bản xem thử có nội dung mẫu'), 'Sample notice');
    assert.ok(html.includes('chưa phải ảnh sản phẩm'), 'Original cover disclosure');
    assert.ok(html.includes('href="/du-an"') && html.includes('href="/bai-viet"') && html.includes('href="/lien-he"'));
    results.push({ environment: 'preview', path, status: response.status });
  }
  const invalid = await request(base, '/thu-nghiem/unknown');
  assert.equal(invalid.response.status, 404);
  assert.ok(!invalid.html.includes('data-visual-direction='));
  results.push({ environment: 'preview', path: '/thu-nghiem/unknown', status: 404 });

  // Kiểm dữ liệu persistent; không ghi fixture hoặc thay hồ sơ để thử bố cục.
  const profileResponse = await fetch(base + '/api/globals/site-profile?depth=0');
  assert.equal(profileResponse.status, 200);
  const profile = await profileResponse.json();
  const publicProjectsResponse = await fetch(base + '/api/projects?depth=0&limit=100');
  assert.equal(publicProjectsResponse.status, 200);
  const publicProjects = await publicProjectsResponse.json();
  const publishedIDs = new Set(publicProjects.docs.map(project => project.id));
  const selectedIDs = (profile.selectedProjects || []).map(project => typeof project === 'number' ? project : project.id).slice(0, 3).filter(id => publishedIDs.has(id));
  for (const direction of ['studio', 'notebook']) {
    const { html } = await request(base, '/thu-nghiem/' + direction);
    const actualIDs = [...html.matchAll(/<article[^>]*data-project-id="(\d+)"/g)].map(match => Number(match[1]));
    for (const id of actualIDs) assert.ok(publishedIDs.has(id), 'Only a guest-readable project may be displayed');
    if (selectedIDs.length) assert.deepEqual(actualIDs, selectedIDs, 'Published CMS selection/order preserved');
  }
});
await withServer('production', async base => {
  for (const direction of ['studio', 'notebook']) {
    const path = '/thu-nghiem/' + direction;
    const { response, html } = await request(base, path);
    assert.equal(response.status, 404);
    assert.ok(!html.includes('data-visual-direction='));
    assert.ok(!html.includes('Xem bản Studio'));
    results.push({ environment: 'production-child-only', path, status: response.status });
  }
});
console.log(JSON.stringify({ result: 'PASS', scope: 'Read-only Next production-build loopback: Preview-only design routes, published guest projection, selection/order, labels and Production-environment 404; not browser, screenshot, UAT or Production deployment', checks: results }));
