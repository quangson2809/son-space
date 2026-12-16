import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { mkdir, writeFile } from 'node:fs/promises';
import { createServer } from 'node:net';
import { setTimeout as pause } from 'node:timers/promises';

/**
 * Starts a loopback Next.js production server on an ephemeral port and waits for readiness.
 * @param {{ readinessPath?: string, expectedStatus?: number, maxAttempts?: number, intervalMs?: number, env?: NodeJS.ProcessEnv }} [options]
 */
export async function startNextServer({
  readinessPath = '/__readiness-missing',
  expectedStatus = 404,
  maxAttempts = 60,
  intervalMs = 500,
  env = process.env,
} = {}) {
  const listener = createServer();
  listener.listen(0, '127.0.0.1');
  await once(listener, 'listening');
  const address = listener.address();
  assert.ok(address && typeof address !== 'string');
  await new Promise((resolve, reject) => listener.close(error => error ? reject(error) : resolve(undefined)));
  const base = 'http://127.0.0.1:' + address.port;
  const server = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'start', '-H', '127.0.0.1', '-p', String(address.port)], {
    stdio: 'ignore',
    env: { ...env, NEXT_TELEMETRY_DISABLED: '1' },
  });
  let exited = false;
  server.once('exit', () => { exited = true; });
  const stop = async () => {
    if (exited || server.exitCode !== null) return;
    const closed = once(server, 'exit');
    server.kill('SIGTERM');
    await Promise.race([closed, pause(5000)]);
    if (!exited && server.exitCode === null) server.kill('SIGKILL');
  };
  try {
    let ready = false;
    for (let attempt = 0; attempt < maxAttempts; attempt++) {
      if (exited || server.exitCode !== null) throw new Error('Next server exited before readiness');
      try {
        const response = await fetch(base + readinessPath, { signal: AbortSignal.timeout(1000) });
        if (response.status === expectedStatus) { ready = true; break; }
      } catch {}
      await pause(intervalMs);
    }
    assert.ok(ready, 'Next production server must start');
    return { base, stop };
  } catch (error) {
    await stop();
    throw error;
  }
}

/**
 * Writes a noindex HTML verification receipt and optional JSON report.
 * @param {string} directory
 * @param {string} title
 * @param {string} message
 * @param {unknown} [json]
 */
export async function writeReceipt(directory, title, message, json) {
  await mkdir(directory, { recursive: true });
  await writeFile(
    directory + '/index.html',
    `<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="robots" content="noindex,nofollow"><title>${title}</title><p>${message}</p></html>`,
  );
  if (json !== undefined) {
    await writeFile(directory + '/receipt.json', JSON.stringify(json, null, 2) + '\n');
  }
}
