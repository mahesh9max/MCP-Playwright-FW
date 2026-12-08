import { Locator, Page, Response } from '@playwright/test';

export class WaitUtils {
  constructor(private readonly page: Page) {}

  async forVisible(locator: Locator, timeout?: number): Promise<void> {
    if (timeout === undefined) await locator.waitFor({ state: 'visible' });
    else await locator.waitFor({ state: 'visible', timeout });
  }

  async forHidden(locator: Locator, timeout?: number): Promise<void> {
    if (timeout === undefined) await locator.waitFor({ state: 'hidden' });
    else await locator.waitFor({ state: 'hidden', timeout });
  }

  async forUrl(url: string | RegExp, timeout?: number): Promise<void> {
    if (timeout === undefined) await this.page.waitForURL(url);
    else await this.page.waitForURL(url, { timeout });
  }

  async forPageLoad(state: 'load' | 'domcontentloaded' | 'networkidle' = 'load'): Promise<void> {
    await this.page.waitForLoadState(state);
  }

  async forResponse(
    urlPredicate: (response: Response) => boolean,
    action: () => Promise<void>,
  ): Promise<Response> {
    const responsePromise = this.page.waitForResponse(urlPredicate);
    await action();
    return responsePromise;
  }
}
