import { Page } from '@playwright/test';
import { DashboardLocators } from '../locators/DashboardLocators';

export class DashboardPage {
  readonly locators: DashboardLocators;

  constructor(private readonly page: Page) {
    this.locators = new DashboardLocators(page);
  }

  async validateVisible(): Promise<boolean> {
    await this.locators.heading.waitFor({ state: 'visible' });
    return this.locators.heading.isVisible();
  }

  async logout(): Promise<void> {
    await this.locators.logoutButton.click();
  }

  async isUserListed(username: string): Promise<boolean> {
    return this.locators.userTable.getByText(username).isVisible();
  }
}
