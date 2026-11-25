import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { createServer } from 'node:net';
import { setTimeout as pause } from 'node:timers/promises';
import './require-preview';
import { SAMPLE_CONTENT_VERSION, samplePosts, sampleProjects } from './sample-content';

const listener = createServer();
listener.listen(0, '127.0.0.1');
await once(listener, 'listening');
const address = listener.address(); assert.ok(address && typeof address !== 'string');
await new Promise<void>((resolve, reject) => listener.close(error => error ? reject(error) : resolve()));
const base = 'http://127.0.0.1:' + address.port;
const server = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'start', '-H', '127.0.0.1', '-p', String(address.port)],
  { stdio: 'ignore', env: { ...process.env, NEXT_TELEMETRY_DISABLED: '1' } });
const checks: { path: string; status: number }[] = [];

async function page(path: string) {
  const response = await fetch(base + path, { signal: AbortSignal.timeout(30000) });
  assert.equal(response.status, 200, path);
  const html = await response.text();
  assert.ok(html.includes('Bản xem thử có nội dung mẫu.'), 'Preview sample notice on ' + path);
  assert.ok(!html.includes('Fixture V1 ') && !html.includes('Fixture HTTP profile '), 'No transient test content');
  checks.push({ path, status: response.status });
  return html;
}
try {
  let ready = false;
  for (let i = 0; i < 40; i++) {
    if (server.exitCode !== null) throw new Error('Next sample verification server exited');
    try { ready = (await fetch(base + '/health', { signal: AbortSignal.timeout(3000) })).status === 200; } catch {}
    if (ready) break;
    await pause(250);
  }
  assert.ok(ready, 'Sample verification server ready');
  const home = await page('/');
  assert.ok(home.includes('Mẫu giới thiệu') && home.includes(sampleProjects[0].title));
  const about = await page('/ve-son');
  assert.ok(about.includes('Một chút về mình') && about.includes('Cách mình tiếp cận một vấn đề'));
  const contact = await page('/lien-he');
  assert.ok(contact.includes('mailto:son@example.invalid') && contact.includes('chưa phải kênh liên hệ thật'));
  const projects = await page('/du-an');
  for (const item of sampleProjects) {
    assert.ok(projects.includes(item.title));
    assert.ok((await page('/du-an/' + encodeURIComponent(item.slug))).includes('Bối cảnh'));
  }
  const posts = await page('/bai-viet');
  for (const item of samplePosts) {
    assert.ok(posts.includes(item.title));
    const detail = await page('/bai-viet/' + encodeURIComponent(item.slug));
    const heading = item.html.match(/<h2>([^<]+)<\/h2>/)?.[1];
    assert.ok(heading && detail.includes(heading) && detail.includes('class="article"'));
  }
  const real = await page('/bai-viet/Sinh%20vi%C3%AAn%20');
  assert.ok(real.includes('Sinh viên cần đầu tư vào gì trong thời loạn AI'));
  const search = await page('/bai-viet?q=mau');
  assert.ok(search.includes(samplePosts[0].title) && search.includes(samplePosts[1].title));
  console.log(JSON.stringify({ result: 'PASS', version: SAMPLE_CONTENT_VERSION,
    scope: 'Persistent sample content via production Next HTTP/SSR with guest access; not browser, visual approval or real contact delivery',
    checks, reservedContactDomains: true }));
} finally {
  if (server.exitCode === null) {
    const exited = once(server, 'exit'); server.kill('SIGTERM');
    await Promise.race([exited, pause(5000)]);
    if (server.exitCode === null) server.kill('SIGKILL');
  }
}
