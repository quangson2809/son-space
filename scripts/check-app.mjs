import assert from 'node:assert/strict';
import { readFile, readdir, stat } from 'node:fs/promises';
import { resolve, dirname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { normalizeSearch, pageNumber, searchQuery } from '../src/content/search.ts';

const root = fileURLToPath(new URL('../', import.meta.url));
async function walk(dir) {
  const result = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (['node_modules', '.git', '.next', 'dist'].includes(entry.name)) continue;
    const path = resolve(dir, entry.name);
    if (entry.isDirectory()) result.push(...await walk(path));
    else if (entry.isFile()) result.push(path);
  }
  return result;
}
const files = await walk(root);
for (const file of files.filter(path => path.endsWith('.json'))) JSON.parse(await readFile(file, 'utf8'));
let docLinks = 0;
for (const file of files.filter(path => path.endsWith('.md') && !path.includes('/prototype/src/'))) {
  for (const match of (await readFile(file, 'utf8')).matchAll(/\[[^\]]*\]\(([^)\s]+)\)/g)) {
    if (/^[a-z][a-z0-9+.-]*:/i.test(match[1]) || match[1].startsWith('#')) continue;
    const path = resolve(dirname(file), decodeURIComponent(match[1].split('#')[0]));
    assert.ok(!relative(root, path).startsWith('..'), 'Document target outside repository');
    await stat(path); docLinks++;
  }
}
const pkg = JSON.parse(await readFile(resolve(root, 'package.json'), 'utf8'));
const lock = JSON.parse(await readFile(resolve(root, 'package-lock.json'), 'utf8'));
for (const [name, version] of Object.entries({ ...pkg.dependencies, ...pkg.devDependencies })) {
  assert.equal(lock.packages['node_modules/' + name]?.version, version, 'Locked dependency ' + name);
}
assert.equal(JSON.parse(await readFile(resolve(root, 'vercel.json'), 'utf8')).framework, 'nextjs');
assert.equal(normalizeSearch('Sinh viên cần đầu tư ĐÚNG'), 'sinh vien can dau tu dung');
assert.equal(normalizeSearch('  Đường\n  về  '), 'duong ve');
assert.equal(pageNumber('-2'), 1); assert.equal(pageNumber(['2']), 1); assert.equal(pageNumber('2'), 2);
assert.equal(searchQuery(['secret']), '');
console.log(JSON.stringify({ result: 'PASS', scope: 'Root Next/Payload source, lockfile, documentation links and input normalization; not browser/UAT', docLinks }));
