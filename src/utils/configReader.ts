import * as fs from 'fs';
import * as path from 'path';

export interface EnvConfig {
  baseUrl: string;
  [key: string]: any;
}

/**
 * Loads the JSON configuration for the requested environment.
 *
 * The environment is controlled via TEST_ENV environment variable
 * (defaulting to `staging`). A file with the same name must exist
 * under `config/` (e.g. `config/staging.json`).
 *
 * @param env optional override for the environment name
 */
export function loadEnvConfig(env?: string): EnvConfig {
  const name = env || (process.env.TEST_ENV as string | undefined) || 'staging';
  const filePath = path.resolve(__dirname, '../../config', `${name}.json`);
  if (!fs.existsSync(filePath)) {
    throw new Error(`Environment config not found: ${filePath}`);
  }
  const raw = fs.readFileSync(filePath, 'utf-8');
  return JSON.parse(raw) as EnvConfig;
}
