import { test as base } from '@playwright/test';
import { ApiClient } from '../api/ApiClient';

export const test = base.extend({
  loginViaAPI: async ({ request }, use) => {
    const api = new ApiClient(request);
    await use(api);
  },
});

