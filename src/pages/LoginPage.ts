import { Page } from '@playwright/test';
import { LoginLocators } from '../locators/LoginLocators';
import { WaitUtils } from '../utils/WaitUtils';

export class LoginPage {
  readonly locators: LoginLocators;
  private readonly waits: WaitUtils;


  
  constructor(private readonly page: Page) {
    this.locators = new LoginLocators(page);
    this.waits = new WaitUtils(page);
  }

  async open(): Promise<void> {
    await this.page.goto('/login');
    await this.waits.forPageLoad('domcontentloaded');
  }

  async enterUsername(username: string): Promise<void> {
    await this.locators.username.fill(username);
  }

  async enterPassword(password: string): Promise<void> {
    await this.locators.password.fill(password);
  }

  async clickLogin(): Promise<void> {
    await this.locators.loginButton.click();
  }

  async login(username: string, password: string): Promise<void> {
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.clickLogin();
  }

  async isLoginPageVisible(): Promise<boolean> {
    await this.waits.forVisible(this.locators.heading);
    return this.locators.heading.isVisible();
  }

  async errorMessage(): Promise<string> {
    await this.waits.forVisible(this.locators.errorMessage);
    return (await this.locators.errorMessage.textContent()) ?? '';
  }
}
