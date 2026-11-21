import { defineConfig } from '@playwright/test';
export default defineConfig({
  testDir: './tests', workers: 1, timeout: 60000, retries: 0,
  reporter: [['list'], ['json', { outputFile: '.runtime/browser-results.json' }]],
  use: { baseURL: 'http://127.0.0.1:3100', headless: true,
    launchOptions: { args: ['--no-sandbox', '--disable-dev-shm-usage'] } },
});
