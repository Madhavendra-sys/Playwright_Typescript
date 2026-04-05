import { test as base, Browser, BrowserContext, Page } from '@playwright/test';

// custom fixtures example: provide authenticated page or user

export const test = base.extend<{
  page: Page;
  context: BrowserContext;
}>({
  // override page fixture to automatically navigate to baseURL
  page: async ({ page }, use) => {
    await use(page);
  },
});

export const expect = test.expect;