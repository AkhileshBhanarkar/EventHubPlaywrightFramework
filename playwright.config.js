import { defineConfig } from '@playwright/test';
import 'dotenv/config';
import { env } from './utils/env';

module.exports = defineConfig({
   testDir: './tests',
  timeout: 30*1000, // Global level Test Timeout
  expect:{
    timeout:10000 // Gloabl level Expect Timeout
  },
  reporter: 'html',
  use: {
   baseUrl: env.uiBaseUrl,
   browserName:'chromium',
   headless: false,
   screenshot: 'on', // 
   trace: 'retain-on-failure', // on, off, on-first-retry
   actionTimeout: 10*1000, // Global level Action Timeout
   navigationTimeout: 30*1000, // will wait for this much time for page to load
  },
});
