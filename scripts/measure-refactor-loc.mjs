import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';

const ref = process.argv[2] || 'HEAD';
const git = (...args) => execFileSync('git', args, { maxBuffer: 32 * 1024 * 1024 });
const commit = git('rev-parse', '--verify', ref + '^{commit}').toString().trim();
const paths = git('ls-tree', '-r', '--name-only', '-z', commit).toString().split('\0').filter(Boolean);
const generated = p => p === 'next-env.d.ts' || p === 'src/payload-types.ts' || p.endsWith('/importMap.ts');
function classify(p) {
  if (generated(p)) return 'generated';
  if (p.startsWith('src/migrations/')) return p.endsWith('.json') ? 'schemaSnapshots' : 'migrations';
  if (p.startsWith('src/') && /\.(tsx?|css|jsx?|mjs|cjs)$/.test(p)) return 'runtime';
  if (p.startsWith('scripts/') && /\.(tsx?|mjs|cjs|jsx?|py|sh)$/.test(p)) return 'scripts';
  if (p.startsWith('prototype/') && /\.(mjs|js|html|css)$/.test(p)) return 'prototype';
  if (p.startsWith('.github/workflows/') || (!p.includes('/') && /\.(mjs|json)$/.test(p) && p !== 'package-lock.json')) return 'config';
  return null;
}
const groups = Object.fromEntries(['runtime', 'scripts', 'config', 'prototype', 'migrations', 'generated', 'schemaSnapshots'].map(k => [k, { files: 0, loc: 0, nonblank: 0, bytes: 0 }]));
const details = [];
for (const path of paths) {
  const group = classify(path);
  if (!group) continue;
  const bytes = git('show', commit + ':' + path);
  const lines = bytes.toString('utf8').split(/\r?\n/);
  if (lines.at(-1) === '') lines.pop();
  const row = { path, group, loc: lines.length, nonblank: lines.filter(line => line.trim()).length, bytes: bytes.length, sha256: createHash('sha256').update(bytes).digest('hex') };
  for (const key of ['loc', 'nonblank', 'bytes']) groups[group][key] += row[key];
  groups[group].files++;
  details.push(row);
}
const total = Object.entries(groups).filter(([key]) => key !== 'schemaSnapshots').reduce((acc, [, row]) => ({ files: acc.files + row.files, loc: acc.loc + row.loc, nonblank: acc.nonblank + row.nonblank, bytes: acc.bytes + row.bytes }), { files: 0, loc: 0, nonblank: 0, bytes: 0 });
console.log(JSON.stringify({ commit, trackedFiles: paths.length, groups, total, details }, null, 2));
