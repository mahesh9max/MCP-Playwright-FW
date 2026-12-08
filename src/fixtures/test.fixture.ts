import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';
import { HomePage } from '../pages/HomePage';
import { AuthHelper } from '../helpers/AuthHelper';
import { BrowserHelper } from '../helpers/BrowserHelper';
import { NavigationHelper } from '../helpers/NavigationHelper';
import { Logger } from '../utils/Logger';

type UiFixtures = {
  loginPage: LoginPage;
  dashboardPage: DashboardPage;
  homePage: HomePage;
  authHelper: AuthHelper;
  browserHelper: BrowserHelper;
  navigationHelper: NavigationHelper;
  logger: Logger;
};

export const test = base.extend<UiFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  dashboardPage: async ({ page }, use) => {
    await use(new DashboardPage(page));
  },
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  authHelper: async ({ page }, use) => {
    await use(new AuthHelper(new LoginPage(page)));
  },
  browserHelper: async ({ browser }, use) => {
    await use(new BrowserHelper(browser));
  },
  navigationHelper: async ({ page }, use) => {
    await use(new NavigationHelper(page));
  },
  logger: async ({}, use) => {
    await use(new Logger('ui-test'));
  },
});

export { expect } from '@playwright/test';
