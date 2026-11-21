import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import { resolve, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const read = path => readFile(resolve(root, path), 'utf8');
const reqText = await read('docs/01-product/requirements.md');
const backlogText = await read('docs/05-agile/product-backlog.md');
const ucText = await read('docs/01-product/use-cases.md');
const screenText = await read('docs/03-design/screen-specifications.md');
const testText = await read('docs/05-agile/test-strategy.md');
const trace = JSON.parse(await read('docs/05-agile/traceability.json'));
const errors = [];
const check = (condition, message) => { if (!condition) errors.push(message); };
const ids = (text, regex) => new Set([...text.matchAll(regex)].map(m => m[1]));
const needs = ids(reqText, /^\| (REQ-\d+) \|/gm);
const requirements = ids(reqText, /^\| ((?:FR|NFR)-\d+) \|/gm);
const useCases = ids(ucText, /^## (UC-\d+) /gm);
const screens = ids(screenText, /^\| (UI-\d+) \|/gm);
const tests = ids(testText, /^\| (T-\d+) \|/gm);
const stories = new Map();

for (const line of backlogText.split('\n')) {
  const cells = line.split('|').slice(1, -1).map(x => x.trim());
  if (!/^PW-\d+[A-D]?$/.test(cells[0] ?? '')) continue;
  const [id, result, type, group, status, dependencyText] = cells;
  check(cells.length === 6, id + ': malformed backlog row');
  check(!stories.has(id), 'Duplicate backlog ID: ' + id);
  check(['Story', 'Enabler', 'Epic'].includes(type), id + ': invalid type');
  check(['Inbox', 'Refinement', 'Ready', 'In Progress', 'Review', 'Verify', 'Done', 'Epic'].includes(status), id + ': invalid status');
  stories.set(id, { dependencies: [...(dependencyText ?? '').matchAll(/PW-\d+[A-D]?/g)].map(m => m[0]), status, result, group });
}
for (let n = 1; n <= 30; n++) check(stories.has('PW-' + String(n).padStart(2, '0')), 'Lost historical ID PW-' + n);
const visiting = new Set(), visited = new Set();
function visit(id) {
  if (visited.has(id)) return;
  if (visiting.has(id)) { errors.push('Dependency cycle at ' + id); return; }
  visiting.add(id);
  for (const dep of stories.get(id)?.dependencies ?? []) {
    check(stories.has(dep), id + ': missing dependency ' + dep);
    if (stories.has(dep)) visit(dep);
  }
  visiting.delete(id); visited.add(id);
}
for (const id of stories.keys()) visit(id);

async function checkPath(path, context) {
  const target = resolve(root, path);
  check(!relative(root, target).startsWith('..'), context + ': path outside repository');
  try { check((await stat(target)).isFile(), context + ': not a file ' + path); }
  catch { errors.push(context + ': missing file ' + path); }
}
const tracedNeeds = new Set();
for (const item of trace.confirmedNeeds) {
  check(needs.has(item.id), 'Unknown confirmed need: ' + item.id);
  check(!tracedNeeds.has(item.id), 'Duplicate confirmed need: ' + item.id);
  tracedNeeds.add(item.id);
  check(item.requirements.length > 0 || (item.processStories?.length > 0 && item.processDocuments?.length > 0), item.id + ': no fulfillment path');
  for (const id of item.requirements) check(requirements.has(id), item.id + ': missing requirement ' + id);
  for (const id of item.processStories ?? []) check(stories.has(id), item.id + ': missing process story ' + id);
  for (const path of item.processDocuments ?? []) await checkPath(path, item.id);
}
for (const id of needs) check(tracedNeeds.has(id), 'Untraced confirmed need: ' + id);

const traced = new Set();
for (const row of trace.requirements) {
  check(requirements.has(row.id), 'Unknown requirement: ' + row.id);
  check(!traced.has(row.id), 'Duplicate trace row: ' + row.id);
  traced.add(row.id);
  for (const [field, known] of [['useCases', useCases], ['screens', screens], ['stories', stories], ['tests', tests]]) {
    check(Array.isArray(row[field]), row.id + ': missing trace field ' + field);
    if (field !== 'screens') check(row[field]?.length > 0, row.id + ': empty ' + field);
    for (const id of row[field] ?? []) check(known.has(id), row.id + ': missing ' + field + ' ' + id);
  }
  check(row.design?.length > 0, row.id + ': missing design document');
  for (const path of row.design ?? []) await checkPath(path, row.id);
}
for (const id of requirements) check(traced.has(id), 'Untraced requirement: ' + id);
assert.equal(trace.baseline, 'SDLC 3.0', 'Unexpected traceability baseline');
if (errors.length) {
  for (const error of errors) console.error(error);
  process.exitCode = 1;
} else {
  console.log(JSON.stringify({
    result: 'PASS', confirmedNeeds: needs.size, requirements: requirements.size,
    useCases: useCases.size, screens: screens.size, testScenarios: tests.size, backlogItems: stories.size,
    checks: ['trace IDs and document paths', 'confirmed need coverage', 'requirement coverage', 'backlog IDs and states', 'historical ID retention', 'dependency references and cycles'],
    scope: 'Plan consistency only; not functionality, browser, CMS or UAT'
  }, null, 2));
}
