import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { stripTypeScriptTypes } from 'node:module';
import { randomUUID } from 'node:crypto';
import vm from 'node:vm';
import { contactSettings as settings } from '../src/config/contact.ts';

const source = stripTypeScriptTypes(readFileSync(new URL('../src/contact/contact-input.ts', import.meta.url), 'utf8')).replace(/^import .*;\s*$/gm, '').replace(/^export /gm, '');
const context = vm.createContext({ settings, FormData });
vm.runInContext(source + '\nglobalThis.parse = parseContactInput;', context);
function form(values = {}) {
  const data = new FormData();
  for (const [key, value] of Object.entries({ name: '  Người kiểm thử  ', email: ' CONTACT@FIXTURE.INVALID ', organization: '', topic: 'software', message: 'Nội dung\nkiểm thử.', submissionID: randomUUID(), ...values })) data.set(key, value);
  return data;
}
const valid = form(); const parsed = context.parse(valid);
assert.deepEqual(Object.keys(parsed.errors), []); assert.equal(parsed.values.name, 'Người kiểm thử');
assert.equal(parsed.values.email, 'contact@fixture.invalid'); assert.equal(parsed.values.message, 'Nội dung\nkiểm thử.');
assert.equal(valid.get('name'), '  Người kiểm thử  ', 'Parser does not mutate the submitted form');
assert.equal(context.parse(form({ message: 'Dòng 1\r\nDòng 2\rDòng 3' })).values.message, 'Dòng 1\nDòng 2\nDòng 3', 'Native multipart and JS submissions normalize newlines consistently');
for (const field of ['name', 'email', 'topic', 'message', 'submissionID']) assert.ok(context.parse(form({ [field]: '' })).errors[field]);
for (const field of ['name', 'email', 'organization', 'message']) assert.ok(context.parse(form({ [field]: 'x'.repeat(settings.limits[field] + 1) })).errors[field]);
assert.ok(context.parse(form({ topic: 'unapproved-service' })).errors.topic);
assert.ok(context.parse(form({ email: 'invalid-email' })).errors.email);
assert.equal(context.parse(form({ website: 'spam.invalid' })).trap, true);
const file = form(); file.set('name', new Blob(['invalid']), 'name.txt'); assert.ok(context.parse(file).errors.name);
console.log(JSON.stringify({ result: 'PASS', scope: 'Contact input validation, no DB writes or browser', checks: ['required fields', 'length bounds', 'email/topic/UUID', 'honeypot', 'non-string fields', 'normalization and preservation'] }));
