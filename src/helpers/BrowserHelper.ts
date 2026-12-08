import { Browser, BrowserContext, Page } from '@playwright/test';

export class BrowserHelper {
  constructor(private readonly browser: Browser) {}

  async newIsolatedPage(): Promise<{ context: BrowserContext; page: Page }> {
    const context = await this.browser.newContext();
    const page = await context.newPage();
    return { context, page };
  }
}
