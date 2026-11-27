import { defineConfig } from '@playwright/test';
import config from './playwright.config';
export default defineConfig({
  ...config,
  use: {
    ...config.use,
    channel: 'chrome',
    screenshot: 'off',
    baseURL: 'http://127.0.0.1:4337',
  },
  webServer: {
    ...config.webServer,
    command: 'npm run dev -- --host 127.0.0.1 --port 4337',
    url: 'http://127.0.0.1:4337/',
    reuseExistingServer: false,
  },
});
