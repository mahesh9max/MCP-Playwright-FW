import { expect, Locator, Page, APIResponse } from '@playwright/test';

export class AssertionUtils {
  static async visible(locator: Locator): Promise<void> {
    await expect(locator).toBeVisible();
  }

  static async text(locator: Locator, text: string | RegExp): Promise<void> {
    await expect(locator).toContainText(text);
  }

  static async url(page: Page, url: string | RegExp): Promise<void> {
    await expect(page).toHaveURL(url);
  }

  static async status(response: APIResponse, status: number): Promise<void> {
    expect(response.status()).toBe(status);
  }

  static async jsonValue(
    response: APIResponse,
    predicate: (body: unknown) => boolean,
  ): Promise<void> {
    expect(predicate(await response.json())).toBe(true);
  }
}
