import * as fs from 'fs';
import * as path from 'path';

/**
 * Reads a JSON file from the `test-data` directory and returns the parsed
 * object.  The return type is generic to allow callers to declare the
 * expected shape.
 *
 * @param filename filename relative to `test-data` (e.g. "users.json")
 */
export function loadTestData<T>(filename: string): T {
  const filePath = path.resolve(__dirname, '../../test-data', filename);
  if (!fs.existsSync(filePath)) {
    throw new Error(`Test data file not found: ${filePath}`);
  }
  const raw = fs.readFileSync(filePath, 'utf-8');
  return JSON.parse(raw) as T;
}
