import { test, expect } from '../src/fixtures';
import LoginPage from '../src/pages/loginPage';
import { loadTestData } from '../src/utils/dataLoader';
import { loadEnvConfig } from '../src/utils/configReader';

const users = loadTestData<{username:string;password:string;role:string}[]>('users.json');
const env = loadEnvConfig();

// Allure annotations via test.info().annotations

test.describe('Login feature', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    // navigate can use relative paths since baseURL is configured by env
    await loginPage.navigate('/login');
  });

  test('standard user can log in', async ({ page }) => {
    const loginPage = new LoginPage(page);
    test.info().annotations.push({ type: 'feature', description: 'Authentication' });
    test.info().annotations.push({ type: 'story', description: 'Valid credentials' });
    test.info().annotations.push({ type: 'severity', description: 'critical' });

    await loginPage.login(users[0].username, users[0].password);

    await test.step('check dashboard visible', async () => {
      await expect(page).toHaveURL(/dashboard/);
      await expect(page.getByRole('heading', { name: 'Welcome' })).toBeVisible();
    });
  });
});