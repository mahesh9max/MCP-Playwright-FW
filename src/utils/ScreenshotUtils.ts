import path from 'node:path';
import { Page } from '@playwright/test';

export class ScreenshotUtils {
  constructor(private readonly page: Page) {}

  async capture(name: string, fullPage = false): Promise<string> {
    const safeName = name.replace(/[^a-zA-Z0-9_-]/g, '-');
    const filePath = path.resolve(process.cwd(), 'test-results', 'screenshots', `${safeName}.png`);
    await this.page.screenshot({ path: filePath, fullPage });
    return filePath;
  }

  async captureOnFailure(testName: string): Promise<string> {
    return this.capture(`failure-${testName}-${Date.now()}`);
  }
}
