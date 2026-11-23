import { readdir, mkdir, readFile, writeFile, rm, lstat } from 'node:fs/promises';
import { resolve, relative, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const source = resolve(root, 'src');
const output = resolve(root, 'dist');
const runtimeExtensions = new Set(['.html', '.css', '.js', '.svg']);
const runtimeData = new Set(['robots.txt', 'search-index.json']);

// Chỉ xuất tệp runtime; snapshot và tài liệu không thuộc bản web.
async function collect(directory) {
  const files = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = resolve(directory, entry.name);
    if (entry.isSymbolicLink()) throw new Error('Preview source must not contain symlinks');
    if (entry.isDirectory()) files.push(...await collect(path));
    else if (entry.isFile()) {
      const name = relative(source, path);
      if (runtimeExtensions.has(extname(name)) || runtimeData.has(name)) files.push(path);
    }
  }
  return files;
}

const files = await collect(source);
if (!files.includes(resolve(source, 'index.html'))) throw new Error('Preview needs index.html');
try {
  if ((await lstat(output)).isSymbolicLink()) throw new Error('Preview output must not be a symlink');
} catch (error) {
  if (error.code !== 'ENOENT') throw error;
}
await rm(output, { recursive: true, force: true });
for (const path of files) {
  const destination = resolve(output, relative(source, path));
  await mkdir(resolve(destination, '..'), { recursive: true });
  await writeFile(destination, await readFile(path));
}
console.log(JSON.stringify({ result: 'PASS', outputDirectory: 'dist', runtimeFiles: files.length }));
