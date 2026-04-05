import { test, expect } from '@playwright/test';
import { loadEnvConfig } from '../src/utils/configReader';

const env = loadEnvConfig();

// simple sanity checks against the DemoQA home page

test('demoqa home page title', async ({ page }) => {
  await page.goto(env.baseUrl);
  await expect(page).toHaveTitle(/demosite/);
});

// example of navigating via baseURL and interacting with page

test('navigate to elements section', async ({ page }) => {
  await page.goto(env.baseUrl);
  await page.getByRole('heading', { name: 'Welcome to ToolsQA' });
  await page.getByText('Elements').click();
  await expect(page).toHaveURL(/elements/);
});
