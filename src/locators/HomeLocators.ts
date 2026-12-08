import { Locator, Page } from '@playwright/test';

export class HomeLocators {
  readonly heading: Locator;
  readonly loginLink: Locator;

  constructor(page: Page) {
    this.heading = page.getByRole('heading', { name: 'Home' });
    this.loginLink = page.getByRole('link', { name: 'Login' });
  }
}
