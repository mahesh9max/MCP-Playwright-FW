import { test, expect } from '../../src/fixtures/test.fixture';

test.describe('Dashboard', () => {
  test.skip(
    process.env.TEST_APP_CONFIGURED !== 'true',
    'Set TEST_APP_CONFIGURED=true after configuring the application.',
  );

  test('@regression dashboard heading and logout', async ({ loginPage, dashboardPage }) => {
    await loginPage.open();
    await loginPage.login(process.env.TEST_USERNAME ?? '', process.env.TEST_PASSWORD ?? '');

    await expect(dashboardPage.locators.heading).toBeVisible();
    await expect(dashboardPage.locators.logoutButton).toBeVisible();
  });
});
