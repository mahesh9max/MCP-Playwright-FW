import { Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

export class AuthHelper {
  constructor(private readonly loginPage: LoginPage) {}

  async login(username: string, password: string): Promise<void> {
    await this.loginPage.open();
    await this.loginPage.login(username, password);
  }

  async loginWithUi(page: Page, username: string, password: string): Promise<void> {
    const loginPage = new LoginPage(page);
    await loginPage.open();
    await loginPage.login(username, password);
  }
}
