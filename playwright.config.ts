import { defineConfig, devices, ReporterDescription } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';

// load environment-specific settings from JSON files under `config/`
const ENV = process.env.TEST_ENV || 'staging';
let envConfig: Record<string, any> = {};
try {
  envConfig = JSON.parse(
    fs.readFileSync(path.resolve(__dirname, `config/${ENV}.json`), 'utf-8')
  );
  console.log(`Using environment configuration: ${ENV}`);
} catch (e) {
  console.warn(`Could not load environment config for ${ENV}, using default values`);
}

const reporters: ReporterDescription[] = [
  ['list'],
  ['html'],
  [
    'allure-playwright',
    {
      outputFolder: 'allure-results',
      detail: true,
      suiteTitle: false,
    },
  ],
];

export default defineConfig({
  testDir: './tests',
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: reporters,
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    // baseURL will be overridden by the chosen environment or fall back to demoqa
    baseURL: envConfig.baseUrl || 'https://demoqa.com',
    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    actionTimeout: 10000,
    navigationTimeout: 30000,
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },

    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },

    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],

  globalSetup: require.resolve('./global-setup.ts'),
  globalTeardown: require.resolve('./global-teardown.ts'),
});
