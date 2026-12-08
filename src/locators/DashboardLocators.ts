import { Locator, Page } from '@playwright/test';

export class DashboardLocators {
  readonly heading: Locator;
  readonly logoutButton: Locator;
  readonly userTable: Locator;

  constructor(page: Page) {
    this.heading = page.getByRole('heading', { name: 'Dashboard' });
    this.logoutButton = page.getByRole('button', { name: 'Logout' });
    this.userTable = page.getByRole('table');
  }
}
