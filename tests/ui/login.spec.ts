import { test, expect } from '../../src/fixtures/test.fixture';
import testData from '../../test-data/testData.json';

test.describe('Login page', () => {
  test.skip(
    process.env.TEST_APP_CONFIGURED !== 'true',
    'Set TEST_APP_CONFIGURED=true after updating selectors and the login contract.',
  );

  test('@smoke successful login', async ({ loginPage, dashboardPage, logger }) => {
    logger.info('Arrange: open login page');
    await loginPage.open();

    logger.info('Act: submit valid credentials');
    await loginPage.login(testData.validUsername, testData.validPassword);

    logger.info('Assert: dashboard is visible');
    await expect(dashboardPage.locators.heading).toBeVisible();
  });

  test('invalid username', async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login(testData.invalidUsername, testData.validPassword);
    await expect(loginPage.locators.errorMessage).toBeVisible();
  });

  test('invalid password', async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login(testData.validUsername, testData.invalidPassword);
    await expect(loginPage.locators.errorMessage).toBeVisible();
  });

  test('empty username and password', async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.clickLogin();
    await expect(loginPage.locators.errorMessage).toBeVisible();
  });

  test('login page validation', async ({ loginPage }) => {
    await loginPage.open();
    expect(await loginPage.isLoginPageVisible()).toBe(true);
    await expect(loginPage.locators.username).toBeVisible();
    await expect(loginPage.locators.password).toBeVisible();
  });
});
