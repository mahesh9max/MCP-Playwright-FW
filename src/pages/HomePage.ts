import { Page } from '@playwright/test';
import { HomeLocators } from '../locators/HomeLocators';

export class HomePage {
  readonly locators: HomeLocators;

  constructor(private readonly page: Page) {
    this.locators = new HomeLocators(page);
  }

  async open(): Promise<void> {
    await this.page.goto('/');
  }

  async navigateToLogin(): Promise<void> {
    await this.locators.loginLink.click();
  }
}
