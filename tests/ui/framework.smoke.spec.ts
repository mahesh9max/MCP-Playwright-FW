import { test, expect } from '../../src/fixtures/test.fixture';

test.describe('Playwright framework smoke', () => {
  test('@smoke launches Chromium and renders a page', async ({ page }) => {
    await page.setContent(`
      <main>
        <h1>Framework Smoke Test</h1>
        <button>Continue</button>
      </main>
    `);

    await expect(page.getByRole('heading', { name: 'Framework Smoke Test' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Continue' })).toBeEnabled();
  });
});
