import { FullConfig } from '@playwright/test';
import { loadEnvConfig } from './src/utils/configReader';

// global setup can be used to prepare environment (seed data, start services, etc.)
async function globalSetup(config: FullConfig) {
  const env = loadEnvConfig();
  console.log('Global setup running...');
  console.log(`Base URL for this run: ${env.baseUrl}`);
  // e.g. create test users via API or clear database
}

export default globalSetup;
