import assert from 'node:assert/strict';
import { readdir, readFile, stat } from 'node:fs/promises';
import { resolve, relative, dirname, extname, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const root = fileURLToPath(new URL('../', import.meta.url));
const source = resolve(root, 'src');
async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const found = [];
  for (const entry of entries) {
    if (['.git', 'node_modules', '.next', '.runtime', 'test-results', 'playwright-report'].includes(entry.name)) continue;
    const path = resolve(dir, entry.name);
    if (entry.isDirectory()) found.push(...await walk(path));
    else found.push(path);
  }
  return found;
}
const files = await walk(root);
const html = files.filter(f => f.startsWith(source + sep) && f.endsWith('.html'));
const ids = new Map();
let localLinks = 0;
let docLinks = 0;
const errors = [];
const exists = async p => { try { return (await stat(p)).isFile(); } catch { return false; } };
for (const file of files.filter(f => f.endsWith('.json'))) {
  try { JSON.parse(await readFile(file, 'utf8')); }
  catch (e) { errors.push(relative(root, file) + ': invalid JSON: ' + e.message); }
}
for (const file of files.filter(f => ['.js', '.mjs'].includes(extname(f)))) {
  const result = spawnSync(process.execPath, ['--check', file], { encoding: 'utf8', windowsHide: true });
  if (result.error || result.status !== 0) errors.push(relative(root, file) + ': invalid JavaScript');
}
for (const file of html) {
  const text = await readFile(file, 'utf8');
  const found = [...text.matchAll(/\bid=["']([^"']+)["']/g)].map(m => m[1]);
  if (new Set(found).size !== found.length) errors.push(relative(root, file) + ': duplicate IDs');
  ids.set(file, new Set(found));
}
for (const file of html) {
  const text = await readFile(file, 'utf8');
  for (const match of text.matchAll(/\b(?:href|src)=["']([^"']+)["']/g)) {
    const raw = match[1].replaceAll('&amp;', '&');
    const url = new URL(raw, 'https://local.test/' + relative(source, file).split(sep).join('/'));
    if (url.origin !== 'https://local.test') continue;
    localLinks++;
    const path = resolve(source, '.' + decodeURIComponent(url.pathname));
    const candidates = [path, path + '.html', resolve(path, 'index.html')];
    let target;
    for (const candidate of candidates) if (await exists(candidate)) { target = candidate; break; }
    if (!target) { errors.push(relative(root, file) + ': missing ' + raw); continue; }
    if (url.hash && ids.has(target) && !ids.get(target).has(decodeURIComponent(url.hash.slice(1)))) {
      errors.push(relative(root, file) + ': missing fragment ' + raw);
    }
  }
}
for (const file of files.filter(f => f.endsWith('.md') && !f.startsWith(source + sep))) {
  const text = await readFile(file, 'utf8');
  for (const match of text.matchAll(/\[[^\]]*\]\(([^)\s]+)\)/g)) {
    const raw = match[1];
    if (/^[a-z][a-z0-9+.-]*:/i.test(raw) || raw.startsWith('#')) continue;
    docLinks++;
    const destination = resolve(dirname(file), decodeURIComponent(raw.split('#')[0]));
    try { await stat(destination); } catch { errors.push(relative(root, file) + ': missing doc target ' + raw); }
  }
}
assert.equal(html.length, 13, 'Restored baseline should contain 13 HTML pages');
const config = JSON.parse(await readFile(resolve(root, 'vercel.json'), 'utf8'));
assert.equal(config.outputDirectory, 'src', 'Vercel output must match source directory');
for (const error of errors) console.error(error);
if (errors.length) process.exitCode = 1;
else console.log(JSON.stringify({ result: 'PASS', htmlPages: html.length, localLinks, docLinks, checks: ['JSON', 'JavaScript syntax', 'HTML IDs', 'local targets and fragments', 'documentation targets', 'Vercel output'] }, null, 2));
