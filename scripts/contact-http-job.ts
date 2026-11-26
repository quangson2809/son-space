import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { createServer } from 'node:net';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { setTimeout as pause } from 'node:timers/promises';
import { mkdirSync, writeFileSync } from 'node:fs';
import { getPayload } from 'payload';
import config from '../src/payload.config';
import { contactSettings } from '../src/config/contact';
import './require-preview';

if (process.env.CONTACT_INBOX_PREVIEW_JOB !== '1') throw new Error('Explicit Preview contact HTTP job required.');
const payload = await getPayload({ config });
const probe = createServer(); probe.listen(0, '127.0.0.1'); await once(probe, 'listening');
const address = probe.address(); assert.ok(address && typeof address !== 'string');
await new Promise<void>((resolve, reject) => probe.close(error => error ? reject(error) : resolve()));
const base = 'http://127.0.0.1:' + address.port;
const server = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'start', '-H', '127.0.0.1', '-p', String(address.port)], { stdio: 'ignore', env: process.env });
const email = 'contact-http-' + randomUUID() + '@fixture.invalid';
const message = 'HTTP CONTACT FIXTURE\nNội dung qua server action thật.';
let exited = false; server.once('exit', () => { exited = true; });
let cleaned = 0;
const decode = (value: string) => value.replace(/&(amp|quot|#x27|lt|gt);/g, (_, key: string) => ({ amp: '&', quot: '"', '#x27': "'", lt: '<', gt: '>' })[key] || '');
try {
  let html = '';
  for (let attempt = 0; attempt < 60; attempt++) {
    if (exited) throw new Error('Next HTTP server exited before readiness');
    try { const response = await fetch(base + '/lien-he'); if (response.status === 200) { html = await response.text(); break; } } catch {}
    await pause(500);
  }
  assert.ok(html.includes('contact-form'));
  const formHTML = html.match(/<form\b[^>]*class="contact-form"[\s\S]*?<\/form>/)?.[0]; assert.ok(formHTML);
  const hidden: [string, string][] = [];
  for (const match of formHTML.matchAll(/<input\b[^>]*>/g)) {
    const attrs = Object.fromEntries(Array.from(match[0].matchAll(/([\w$:-]+)="([^"]*)"/g), item => [item[1], decode(item[2])]));
    if (attrs.type === 'hidden' && attrs.name) hidden.push([attrs.name, attrs.value || '']);
  }
  assert.ok(hidden.some(([name]) => name.startsWith('$ACTION_')), 'Native React server-action fields are present');
  const form = () => {
    const data = new FormData(); for (const [key, value] of hidden) data.set(key, value);
    for (const [key, value] of Object.entries({ name: 'HTTP CONTACT FIXTURE', email, organization: '', topic: 'connection', message, website: '' })) data.set(key, value);
    return data;
  };
  const post = async (data: FormData) => {
    const response = await fetch(base + '/lien-he', { method: 'POST', headers: { Origin: base }, body: data, signal: AbortSignal.timeout(30000) });
    assert.equal(response.status, 200); return response.text();
  };
  const invalid = form(); invalid.set('email', 'invalid');
  const invalidHTML = await post(invalid);
  assert.ok(invalidHTML.includes(contactSettings.form.email.required));
  assert.ok(invalidHTML.includes('value="HTTP CONTACT FIXTURE"'), 'Validation response preserves entered values');
  const success = await post(form()); assert.ok(success.includes(contactSettings.form.successTitle));
  const saved = await payload.find({ collection: 'contact-messages', overrideAccess: true, where: { email: { equals: email } }, limit: 10 });
  assert.equal(saved.totalDocs, 1); assert.equal(saved.docs[0].message, message);
  assert.ok((await post(form())).includes(contactSettings.form.successTitle));
  assert.equal((await payload.count({ collection: 'contact-messages', overrideAccess: true, where: { email: { equals: email } } })).totalDocs, 1);
  for (const path of ['/api/contact-messages', '/api/contact-messages/' + saved.docs[0].id]) {
    const response = await fetch(base + path); assert.ok([401, 403, 404].includes(response.status));
    assert.ok(!(await response.text()).includes(message));
  }
  const direct = await fetch(base + '/api/contact-messages', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: 'Blocked REST', email, topic: 'connection', message, submissionID: randomUUID(), context: { contactSubmission: true } }) });
  assert.ok([401, 403].includes(direct.status), 'Request body cannot inject the internal create context');
} finally {
  const fixtures = await payload.find({ collection: 'contact-messages', overrideAccess: true, where: { email: { equals: email } }, limit: 20 });
  for (const fixture of fixtures.docs) { await payload.delete({ collection: 'contact-messages', id: fixture.id, overrideAccess: true }); cleaned++; }
  if (!exited) { const closed = once(server, 'exit'); server.kill('SIGTERM'); await Promise.race([closed, pause(5000)]); if (!exited) server.kill('SIGKILL'); }
  await payload.destroy();
}
console.log(JSON.stringify({ result: 'PASS', scope: 'Real Next HTTP server-action form POST, DB read-back and private REST; not browser interaction', contactServerAction: true, validationPreservesValues: true, replayDoesNotDuplicate: true, guestReadAndCreateDenied: true, cleaned }));
mkdirSync('.next/contact-inbox-receipt', { recursive: true });
writeFileSync('.next/contact-inbox-receipt/index.html', '<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="robots" content="noindex,nofollow"><title>Kiểm hộp thư</title><p>Đã kiểm form HTTP và hộp thư Preview.</p></html>');
