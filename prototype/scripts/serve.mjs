import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { resolve, relative, extname, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../src/', import.meta.url));
const port = Number(process.env.PORT || 4173);
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8', '.svg': 'image/svg+xml', '.txt': 'text/plain; charset=utf-8', '.md': 'text/markdown; charset=utf-8' };

async function findFile(pathname) {
  const candidate = resolve(root, '.' + pathname);
  const rel = relative(root, candidate);
  if (rel === '..' || rel.startsWith('..' + sep) || rel.includes('\0')) return null;
  const candidates = [candidate];
  if (!extname(candidate)) candidates.push(candidate + '.html');
  candidates.push(resolve(candidate, 'index.html'));
  for (const file of candidates) {
    try { if ((await stat(file)).isFile()) return file; } catch {}
  }
  return null;
}

const server = createServer(async (req, res) => {
  if (!['GET', 'HEAD'].includes(req.method)) {
    res.writeHead(405, { Allow: 'GET, HEAD' }).end();
    return;
  }
  let pathname;
  try { pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname); }
  catch { res.writeHead(400).end('Invalid URL'); return; }
  try {
    const file = await findFile(pathname);
    const selected = file || resolve(root, '404.html');
    const data = await readFile(selected);
    res.writeHead(file ? 200 : 404, {
      'Content-Type': types[extname(selected)] || 'application/octet-stream',
      'Content-Length': data.length,
      'X-Content-Type-Options': 'nosniff',
      'X-Robots-Tag': 'noindex, nofollow',
      'Cache-Control': 'no-store'
    });
    res.end(req.method === 'HEAD' ? undefined : data);
  } catch {
    res.writeHead(500).end('Local server error');
  }
});
server.on('error', error => { console.error(error.message); process.exitCode = 1; });
server.listen(port, '127.0.0.1', () => console.log('Local preview: http://127.0.0.1:' + port));
