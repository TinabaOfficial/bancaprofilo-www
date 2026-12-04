import { defineConfig } from '@playwright/test';
import base from './playwright.config';

export default defineConfig({
  ...base,
  testMatch: ['savings.review.spec.ts', 'deposit.review.spec.ts'],
  workers: 1,
  use: {
    ...base.use,
    channel: 'msedge',
    baseURL: 'http://127.0.0.1:4331',
  },
  webServer: {
    command: 'npm run dev -- --host 127.0.0.1 --port 4331',
    env: { PLAYWRIGHT_TEST: 'true' },
    url: 'http://127.0.0.1:4331/',
    reuseExistingServer: true,
    timeout: 120_000,
  },
});
