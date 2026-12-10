import { test, expect } from '../../src/fixtures/test.fixture';
import type { Page } from '@playwright/test';

const origin = 'https://playwright-playground.com';

type Scenario = {
  name: string;
  path: string;
  run?: (page: Page) => Promise<void>;
};

async function openExercise(page: Page, path: string, title: string): Promise<void> {
  await page.goto(`${origin}${path}`);
  await page.waitForLoadState('domcontentloaded');
  await expect(page.getByRole('heading', { level: 1, name: title })).toBeVisible();
  await expect(page.getByRole('button', { name: /Exercise brief/ })).toBeVisible();
}

async function addDemoProductToCart(page: Page): Promise<void> {
  await page.goto(`${origin}/shop/product/nimbus-14-laptop`);
  await page.getByRole('button', { name: 'Add to cart' }).click();
  await expect(page.getByRole('link', { name: /Cart \(1\)/ })).toBeVisible();
}

const scenarios: Scenario[] = [
  {
    name: 'Basic Elements - Buttons',
    path: '/basic/buttons',
    run: async (page) => {
      const result = page.getByTestId('button-result');
      const doubleClick = page.getByRole('button', { name: 'Double click me' });
      await page.getByRole('button', { name: 'Click me', exact: true }).click();
      await expect(result).toHaveText('Button clicked');
      await doubleClick.click();
      await expect(result).toHaveText('Button clicked');
      await doubleClick.dblclick();
      await expect(result).toHaveText('Double click detected');
      await page.getByRole('button', { name: 'Right click me' }).click({ button: 'right' });
      await expect(result).toHaveText('Right click detected');
      await expect(page.getByRole('button', { name: 'Disabled button' })).toBeDisabled();
    },
  },
  {
    name: 'Basic Elements - Inputs',
    path: '/basic/inputs',
    run: async (page) => {
      await page.getByPlaceholder('Enter username').fill('qa-playwright');
      await page.getByPlaceholder('email@example.com').fill('qa@example.com');
      await page.getByPlaceholder('Enter password').fill('demo-secret');
      await page.getByRole('spinbutton').fill('42');
      await page.getByLabel(/date/i).fill('2026-12-10');
      await expect(page.getByPlaceholder('Enter username')).toHaveValue('qa-playwright');
      await expect(page.getByPlaceholder('email@example.com')).toHaveValue('qa@example.com');
      await expect(page.getByPlaceholder('Enter password')).toHaveAttribute('type', 'password');
    },
  },
  {
    name: 'Basic Elements - Checkboxes',
    path: '/basic/checkboxes',
    run: async (page) => {
      const boxes = page.getByRole('checkbox');
      await boxes.nth(0).check();
      await boxes.nth(1).check();
      await expect(boxes.nth(0)).toBeChecked();
      await expect(boxes.nth(1)).toBeChecked();
      await boxes.nth(0).uncheck();
      await expect(boxes.nth(0)).not.toBeChecked();
      await expect(boxes.nth(1)).toBeChecked();
    },
  },
  {
    name: 'Basic Elements - Radio Buttons',
    path: '/basic/radio-buttons',
    run: async (page) => {
      const firefox = page.getByRole('radio', { name: 'Firefox' });
      const safari = page.getByRole('radio', { name: 'Safari' });
      await firefox.check();
      await expect(firefox).toBeChecked();
      await safari.check();
      await expect(safari).toBeChecked();
      await expect(firefox).not.toBeChecked();
      await expect(page.getByRole('radio', { name: /Internet Explorer/i })).toBeDisabled();
    },
  },
  {
    name: 'Basic Elements - Dropdown',
    path: '/basic/dropdown',
    run: async (page) => {
      const country = page.getByRole('combobox').first();
      await country.selectOption({ label: 'Germany' });
      await expect(country).toHaveValue('de');
      const languages = page.getByRole('listbox');
      await languages.selectOption(['en', 'es']);
      await expect(languages).toHaveValues(['en', 'es']);
    },
  },
  {
    name: 'Basic Elements - Hover',
    path: '/basic/hover',
    run: async (page) => {
      await page.getByRole('button', { name: 'Move mouse here' }).hover();
      await expect(page.getByText(/hover state.*active/i)).toBeVisible();
      const shipping = page.getByRole('button', { name: 'Shipping info' });
      await shipping.hover();
      await expect(page.getByRole('tooltip')).toBeVisible();
    },
  },
  {
    name: 'Locators - Accessibility Tree',
    path: '/locators/accessibility-tree',
    run: async (page) => {
      const quantity = page.getByRole('spinbutton');
      await quantity.fill('3');
      await page.getByRole('checkbox').check();
      await expect(quantity).toHaveValue('3');
      await page.getByRole('button', { name: 'Dismiss notice' }).click();
      await expect(page.getByRole('button', { name: 'Dismiss notice' })).toHaveCount(0);
    },
  },
  {
    name: 'Locators - Challenges',
    path: '/locators/challenges',
    run: async (page) => {
      const product = page.getByText('Wireless Keyboard', { exact: true }).locator('..');
      await product.getByRole('button', { name: 'Add to cart' }).click();
      await expect(page.getByText(/Wireless Keyboard.*added/i)).toBeVisible();
    },
  },
  {
    name: 'Locators - Locator Logic',
    path: '/locators/logic',
    run: async (page) => {
      await page.getByRole('button', { name: /^(Sign in|Log in)$/ }).click();
      await expect(page.getByText(/signed in|welcome/i)).toBeVisible();
    },
  },
  {
    name: 'Dynamic Elements - Appear and Disappear',
    path: '/dynamic/appear-disappear',
    run: async (page) => {
      await page.getByRole('button', { name: 'Show element' }).click();
      await expect(page.getByText(/appeared|visible/i).last()).toBeVisible({ timeout: 5_000 });
      await page.getByRole('button', { name: 'Start loading' }).click();
      await expect(page.getByRole('status')).toBeVisible();
      await expect(page.getByText(/loaded|complete/i).last()).toBeVisible({ timeout: 5_000 });
    },
  },
  {
    name: 'Dynamic Elements - Changing Text',
    path: '/dynamic/changing-text',
    run: async (page) => {
      const status = page.getByRole('status').first();
      await page.getByRole('button', { name: 'Run job' }).click();
      await expect(status).toHaveText('Queued');
      await expect(status).toHaveText('Running');
      await expect(status).toHaveText('Passed');
      await page.getByRole('button', { name: 'Place order' }).click();
      await expect(page.getByText(/Order #[A-Z0-9-]+/)).toBeVisible();
    },
  },
  {
    name: 'Dynamic Elements - Progress Bar',
    path: '/dynamic/progress-bar',
    run: async (page) => {
      const progress = page.getByRole('progressbar');
      await page.getByRole('button', { name: 'Start progress' }).click();
      await expect(page.getByRole('button', { name: 'Start progress' })).toBeDisabled();
      await expect
        .poll(async () => Number(await progress.getAttribute('aria-valuenow')), {
          timeout: 20_000,
        })
        .toBe(100);
      await expect(page.getByText('Completed')).toBeVisible();
    },
  },
  {
    name: 'Dynamic Elements - Actionability',
    path: '/dynamic/actionability',
    run: async (page) => {
      await page.getByRole('button', { name: 'Prepare order' }).click();
      await page.getByRole('button', { name: 'Submit order' }).click();
      await expect(page.getByText(/order submitted|order confirmed/i)).toBeVisible();
    },
  },
  {
    name: 'Dynamic Elements - Flaky Lab',
    path: '/dynamic/flaky-lab',
    run: async (page) => {
      await page.getByRole('button', { name: 'Fetch report' }).click();
      await expect(page.getByText(/report/i).last()).toBeVisible();
      await expect(page.getByRole('button', { name: 'Quick save' })).toBeEnabled();
    },
  },
  {
    name: 'Dynamic Elements - Timers and Clock',
    path: '/dynamic/clock',
    run: async (page) => {
      await page.clock.install({ time: new Date('2026-12-12T12:00:00') });
      await page.goto(`${origin}/dynamic/clock`);
      await page.getByRole('button', { name: 'Start session' }).click();
      await expect(page.getByText('2:00')).toBeVisible();
      await page.clock.fastForward(90_000);
      await expect(page.getByText('0:30')).toBeVisible();
    },
  },
  {
    name: 'Forms - Login Form Validation',
    path: '/forms/login',
    run: async (page) => {
      await page.getByRole('button', { name: 'Login' }).click();
      await expect(page.getByLabel('Username')).toHaveAttribute('aria-invalid', 'true');
      await expect(page.getByLabel('Password')).toHaveAttribute('aria-invalid', 'true');
      await expect(page.getByRole('alert')).toBeVisible();
    },
  },
  {
    name: 'Forms - Form Validation',
    path: '/forms/validation',
    run: async (page) => {
      await page.getByRole('button', { name: 'Create account' }).click();
      await expect(page.getByRole('alert').first()).toBeVisible();
      await expect(page.getByPlaceholder('name@example.com')).toHaveAttribute(
        'aria-invalid',
        'true',
      );
    },
  },
  {
    name: 'Forms - Autocomplete',
    path: '/forms/autocomplete',
    run: async (page) => {
      const inputs = page.getByPlaceholder('Start typing...');
      await inputs.first().fill('united');
      await expect(page.getByText('United Kingdom')).toBeVisible();
      await expect(page.getByText('United States')).toBeVisible();
      await page.getByText('United Kingdom', { exact: true }).click();
      await expect(inputs.first()).toHaveValue('United Kingdom');
    },
  },
  {
    name: 'Forms - File Upload',
    path: '/forms/file-upload',
    run: async (page) => {
      const fileInput = page.locator('input[type="file"]').first();
      await fileInput.setInputFiles({
        name: 'playwright-note.txt',
        mimeType: 'text/plain',
        buffer: Buffer.from('QA playground upload'),
      });
      await expect(page.getByText('playwright-note.txt')).toBeVisible();
    },
  },
  {
    name: 'Forms - File Download',
    path: '/forms/file-download',
    run: async (page) => {
      const downloadPromise = page.waitForEvent('download');
      await page.getByRole('button', { name: /Export users as CSV/i }).click();
      const download = await downloadPromise;
      expect(download.suggestedFilename()).toMatch(/\.csv$/i);
    },
  },
  {
    name: 'Forms - Multi-step Form',
    path: '/forms/wizard',
    run: async (page) => {
      await page.getByRole('button', { name: 'Next' }).click();
      await expect(page.getByRole('alert').first()).toBeVisible();
      const fields = page.getByRole('textbox');
      await fields.nth(0).fill('Taylor QA');
      await fields.nth(1).fill('taylor@example.com');
      await page.getByRole('button', { name: 'Next' }).click();
      await expect(page.getByText(/Plan/i).last()).toBeVisible();
    },
  },
  {
    name: 'Authentication - Sign In and Sessions',
    path: '/auth/sign-in',
    run: async (page) => {
      await page.getByLabel('username').fill('invalid-user');
      await page.getByLabel('password').fill('incorrect-password');
      await page.getByRole('button', { name: 'Sign in' }).click();
      await expect(page.getByRole('alert')).toBeVisible();
    },
  },
  {
    name: 'Tables - Basic Table',
    path: '/tables/basic',
    run: async (page) => {
      const rows = page.getByRole('row');
      await expect(page.getByRole('table')).toBeVisible();
      await expect(page.locator('tbody').getByRole('row')).toHaveCount(4);
      const michael = rows.filter({ hasText: 'Michael' });
      await expect(michael).toContainText(/@/);
    },
  },
  {
    name: 'Tables - Sortable Table',
    path: '/tables/sortable',
    run: async (page) => {
      const age = page.getByRole('button', { name: 'Age' });
      await age.click();
      await expect(age).toHaveAttribute('aria-sort', 'ascending');
      await age.click();
      await expect(age).toHaveAttribute('aria-sort', 'descending');
    },
  },
  {
    name: 'Tables - Table Actions',
    path: '/tables/actions',
    run: async (page) => {
      const anna = page.getByRole('row').filter({ hasText: 'Anna' });
      await anna.getByRole('button', { name: 'Edit' }).click();
      await expect(anna.getByRole('textbox')).toBeVisible();
      await anna.getByRole('textbox').first().press('Escape');
      await expect(anna).toContainText('Anna');
    },
  },
  {
    name: 'Tables - Data Grid',
    path: '/tables/data-grid',
    run: async (page) => {
      await page.getByRole('button', { name: 'Next page' }).click();
      await expect(page.getByText('Page 2')).toBeVisible();
      await expect(page.locator('tbody').getByRole('row')).toHaveCount(5);
      await expect(page.getByRole('button', { name: 'Previous page' })).toBeEnabled();
    },
  },
  {
    name: 'Dialogs - JavaScript Dialogs',
    path: '/dialogs/javascript',
    run: async (page) => {
      page.once('dialog', async (dialog) => {
        expect(dialog.type()).toBe('alert');
        await dialog.accept();
      });
      await page.getByRole('button', { name: 'Alert' }).click();
      await expect(page.getByText(/alert accepted|alert dismissed/i)).toBeVisible();
    },
  },
  {
    name: 'Dialogs - Modals and Overlays',
    path: '/dialogs/modal',
    run: async (page) => {
      await page.getByRole('button', { name: 'Invite teammate' }).click();
      const email = page.getByLabel('Email');
      await expect(email).toBeFocused();
      await page.getByRole('button', { name: 'Invite', exact: true }).click();
      await expect(page.getByText(/required|valid email/i)).toBeVisible();
    },
  },
  {
    name: 'Dialogs - Tabs and Windows',
    path: '/dialogs/windows',
    run: async (page) => {
      const popupPromise = page.waitForEvent('popup');
      await page.getByRole('button', { name: 'Open preview window' }).click();
      const popup = await popupPromise;
      await expect(popup).toHaveURL(/preview/);
      await expect(popup.getByRole('heading')).toBeVisible();
      await popup.close();
    },
  },
  {
    name: 'Frames - iFrame Basics',
    path: '/frames/iframe',
    run: async (page) => {
      const embedded = page.frameLocator('iframe[title="Embedded Form"]');
      await embedded.getByLabel('Name').fill('Ada');
      await embedded.getByRole('button', { name: 'Submit' }).click();
      await expect(embedded.getByRole('status')).toHaveText('Hello, Ada');
      await expect(page.getByText('Hello, Ada')).toHaveCount(0);
      const newsletter = page.frameLocator('iframe[title="Newsletter signup"]');
      await newsletter.getByRole('checkbox').check();
    },
  },
  {
    name: 'Frames - Nested and Multiple Frames',
    path: '/frames/nested',
    run: async (page) => {
      await expect(page.locator('iframe')).toHaveCount(4);
      await expect(page.locator('iframe').first()).toBeAttached();
    },
  },
  {
    name: 'Frames - Embedded Widgets',
    path: '/frames/embeds',
    run: async (page) => {
      await page.getByRole('button', { name: 'Open chat' }).click();
      await expect(page.locator('iframe')).toHaveCount(1, { timeout: 5_000 });
    },
  },
  {
    name: 'Mouse and Keyboard - Keyboard Actions',
    path: '/keyboard/actions',
    run: async (page) => {
      const typeHere = page.getByPlaceholder('Type here...');
      await typeHere.pressSequentially('Playwright');
      await expect(typeHere).toHaveValue('Playwright');
      await expect(page.getByText('Keystrokes: 10')).toBeVisible();
      await typeHere.fill('Playwright');
      await expect(page.getByText('Keystrokes: 10')).toBeVisible();
    },
  },
  {
    name: 'Mouse and Keyboard - Drag and Drop',
    path: '/keyboard/drag-and-drop',
    run: async (page) => {
      const drag = page.getByText('Drag me', { exact: true });
      const target = page.getByText(/drop target/i);
      await drag.dragTo(target);
      await expect(page.getByText(/dropped successfully|drop successful/i)).toBeVisible();
    },
  },
  {
    name: 'Mouse and Keyboard - Mouse Actions',
    path: '/keyboard/mouse-actions',
    run: async (page) => {
      const files = page.getByRole('checkbox');
      await files.nth(0).click();
      await files.nth(1).click({ modifiers: ['Shift'] });
      await expect(page.getByText('4 files selected')).toBeVisible();
    },
  },
  {
    name: 'Content and Attributes - Content and Attributes',
    path: '/content/attributes',
    run: async (page) => {
      await expect(page.getByText('Hello Playwright', { exact: true })).toBeVisible();
      await expect(page.getByRole('button', { name: 'Click Me' })).toBeEnabled();
      await expect(page.getByRole('button', { name: 'Disabled Button' })).toBeDisabled();
    },
  },
  {
    name: 'Content and Attributes - Attributes vs Properties',
    path: '/content/properties',
    run: async (page) => {
      const nickname = page.getByRole('textbox').first();
      const original = await nickname.getAttribute('value');
      await nickname.fill('Ada');
      await expect(nickname).toHaveValue('Ada');
      await expect(nickname).toHaveAttribute('value', original ?? '');
      await expect(page.getByLabel(/work email/i)).toHaveAttribute('required', '');
    },
  },
  {
    name: 'Content and Attributes - ARIA Widgets',
    path: '/content/aria-widgets',
    run: async (page) => {
      const tabs = page.getByRole('tab');
      await expect(tabs).toHaveCount(3);
      await page.getByRole('tab', { name: 'Security' }).click();
      await expect(page.getByRole('tab', { name: 'Security' })).toHaveAttribute(
        'aria-selected',
        'true',
      );
      await page.getByRole('button', { name: 'Bold' }).click();
      await expect(page.getByRole('button', { name: 'Bold' })).toHaveAttribute(
        'aria-pressed',
        'true',
      );
    },
  },
  {
    name: 'Content and Attributes - Shadow DOM',
    path: '/content/shadow-dom',
    run: async (page) => {
      const ada = page.getByRole('button', { name: /Follow Ada Lovelace/i });
      await ada.click();
      await expect(page.getByRole('button', { name: /Following Ada Lovelace/i })).toBeVisible();
    },
  },
  {
    name: 'Content and Attributes - Page Audit',
    path: '/content/page-audit',
    run: async (page) => {
      await expect(page).toHaveTitle(/Page Audit/);
      await expect(page.locator('html')).toHaveAttribute('lang', /.+/);
      await expect(page.locator('img:not([alt])')).toHaveCount(1);
    },
  },
  {
    name: 'Network and API - API Playground',
    path: '/network/api',
    run: async (page) => {
      const responsePromise = page.waitForResponse(
        (response) =>
          response.url().includes('/api/users') && response.request().method() === 'GET',
      );
      await page.getByRole('button', { name: 'GET Users' }).click();
      const response = await responsePromise;
      expect(response.status()).toBe(200);
      await expect(page.getByRole('table')).toBeVisible();
    },
  },
  {
    name: 'Network and API - API Testing',
    path: '/network/api-testing',
    run: async (page) => {
      const response = await page.request.get(`${origin}/api/users`);
      expect(response.status()).toBe(200);
      const users: unknown = await response.json();
      expect(Array.isArray(users)).toBe(true);
      expect(users).toEqual(
        expect.arrayContaining([expect.objectContaining({ name: expect.any(String) })]),
      );
    },
  },
  {
    name: 'Network and API - Network Mocking',
    path: '/network/mocking',
    run: async (page) => {
      await page.route('**/api/products**', async (route) => {
        await route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify([{ id: 'mock-phone', name: 'Mock Phone', price: 99 }]),
        });
      });
      await page.getByRole('button', { name: 'Load Products' }).click();
      await expect(page.getByText('Mock Phone')).toBeVisible();
    },
  },
  {
    name: 'Debugging and Tracing - Reading Failures',
    path: '/debugging/failures',
    run: async (page) => {
      await page.getByRole('button', { name: 'Load results' }).click();
      await expect(page.getByText(/results loaded/i)).toBeVisible();
    },
  },
  {
    name: 'Debugging and Tracing - Trace Viewer',
    path: '/debugging/trace',
    run: async (page) => {
      await page.getByRole('button', { name: 'Check answers' }).click();
      await expect(page.getByRole('alert')).toBeVisible();
    },
  },
  {
    name: 'Debugging and Tracing - Debugging Toolkit',
    path: '/debugging/toolkit',
    run: async (page) => {
      await page.getByPlaceholder(/note/i).fill('QA sync check');
      await page.getByRole('button', { name: 'Add note' }).click();
      await page.getByRole('button', { name: 'Sync' }).click();
      await expect(page.getByText('All notes synced')).toBeVisible();
    },
  },
  {
    name: 'Mini Shop - First E2E Test',
    path: '/e2e/first-test',
  },
  {
    name: 'Mini Shop - Page Objects and Fixtures Concepts',
    path: '/e2e/page-objects',
  },
  {
    name: 'Mini Shop - Checkout Edge Cases',
    path: '/e2e/checkout',
  },
  {
    name: 'Mini Shop - UI and API Together',
    path: '/e2e/api-and-ui',
  },
];

const titles: Record<string, string> = {
  '/basic/buttons': 'Buttons',
  '/basic/inputs': 'Inputs',
  '/basic/checkboxes': 'Checkboxes',
  '/basic/radio-buttons': 'Radio Buttons',
  '/basic/dropdown': 'Dropdown',
  '/basic/hover': 'Hover',
  '/locators/accessibility-tree': 'Accessibility Tree',
  '/locators/challenges': 'Locator Challenges',
  '/locators/logic': 'Locator Logic',
  '/dynamic/appear-disappear': 'Appear & Disappear',
  '/dynamic/changing-text': 'Changing Text',
  '/dynamic/progress-bar': 'Progress Bar',
  '/dynamic/actionability': 'Actionability',
  '/dynamic/flaky-lab': 'Flaky Lab',
  '/dynamic/clock': 'Timers & Clock',
  '/forms/login': 'Login Form',
  '/forms/validation': 'Form Validation',
  '/forms/autocomplete': 'Autocomplete',
  '/forms/file-upload': 'File Upload',
  '/forms/file-download': 'File Download',
  '/forms/wizard': 'Multi-step Form',
  '/auth/sign-in': 'Sign In & Sessions',
  '/tables/basic': 'Basic Table',
  '/tables/sortable': 'Sortable Table',
  '/tables/actions': 'Table Actions',
  '/tables/data-grid': 'Data Grid',
  '/dialogs/javascript': 'JavaScript Dialogs',
  '/dialogs/modal': 'Modals & Overlays',
  '/dialogs/windows': 'Tabs & Windows',
  '/frames/iframe': 'iFrame Basics',
  '/frames/nested': 'Nested & Multiple Frames',
  '/frames/embeds': 'Embedded Widgets',
  '/keyboard/actions': 'Keyboard Actions',
  '/keyboard/drag-and-drop': 'Drag & Drop',
  '/keyboard/mouse-actions': 'Mouse Actions',
  '/content/attributes': 'Content & Attributes',
  '/content/properties': 'Attributes vs Properties',
  '/content/aria-widgets': 'ARIA Widgets',
  '/content/shadow-dom': 'Shadow DOM',
  '/content/page-audit': 'Page Audit',
  '/network/api': 'API Playground',
  '/network/api-testing': 'API Testing',
  '/network/mocking': 'Network Mocking',
  '/debugging/failures': 'Reading Failures',
  '/debugging/trace': 'Trace Viewer',
  '/debugging/toolkit': 'Debugging Toolkit',
  '/e2e/first-test': 'First E2E Test',
  '/e2e/page-objects': 'Page Objects & Fixtures',
  '/e2e/checkout': 'Checkout Edge Cases',
  '/e2e/api-and-ui': 'UI + API Together',
};

test.describe('QA Playground exercises', () => {
  for (const scenario of scenarios) {
    test(scenario.name, async ({ page }) => {
      await openExercise(page, scenario.path, titles[scenario.path] ?? scenario.name);
      if (scenario.run) {
        await scenario.run(page);
      }
    });
  }
});

test.describe('Mini Shop customer workflows', () => {
  test('searches Nimbus 14, selects storage, and validates cart total', async ({ page }) => {
    await page.goto(`${origin}/shop`);
    await page.getByRole('searchbox', { name: 'Search products' }).fill('Nimbus 14');
    await page.getByRole('button', { name: 'Search', exact: true }).click();
    await expect(page.getByText('1 product')).toBeVisible();
    await page.getByRole('link', { name: /Nimbus 14 Laptop/ }).click();
    await page.getByLabel('1 TB').check();
    await expect(page.getByText('$1,049.00', { exact: true })).toBeVisible();
    await page.getByRole('button', { name: 'Add to cart' }).click();
    await expect(page.getByRole('link', { name: /Cart \(1\)/ })).toBeVisible();
    await page.getByRole('link', { name: /Cart \(1\)/ }).click();
    await expect(page.getByText('$1,049.00', { exact: true })).toBeVisible();
  });

  test('applies the documented SAVE10 promo code', async ({ page }) => {
    await addDemoProductToCart(page);
    await page.goto(`${origin}/shop/cart`);
    await expect(page.getByRole('heading', { name: 'Your cart' })).toBeVisible();
    const promo = page.getByRole('textbox').last();
    await promo.fill('SAVE10');
    await page.getByRole('button', { name: 'Apply' }).click();
    await expect(page.getByText(/10%|discount/i)).toBeVisible();
  });

  test('continues as a guest and checks the delivery form', async ({ page }) => {
    await page.goto(`${origin}/shop`);
    await page.getByRole('searchbox', { name: 'Search products' }).fill('Nimbus 14');
    await page.getByRole('button', { name: 'Search', exact: true }).click();
    await page.getByRole('link', { name: /Nimbus 14 Laptop/ }).click();
    await page.getByRole('button', { name: 'Add to cart' }).click();
    await page.getByRole('link', { name: /Cart/ }).click();
    await page.getByRole('link', { name: 'Proceed to checkout' }).click();
    await page.getByRole('button', { name: 'Continue as guest' }).click();
    await expect(page.getByLabel('Email')).toBeVisible();
    await expect(page.getByLabel('Full name')).toBeVisible();
    await expect(page.getByLabel('Street address')).toBeVisible();
    await expect(page.getByLabel('Country')).toBeVisible();
  });

  test('rejects invalid promo input without entering payment information', async ({ page }) => {
    await addDemoProductToCart(page);
    await page.goto(`${origin}/shop/cart`);
    await expect(page.getByRole('heading', { name: 'Your cart' })).toBeVisible();
    await page.getByRole('textbox').last().fill('NOT-A-REAL-CODE');
    await page.getByRole('button', { name: 'Apply' }).click();
    await expect(page.getByText(/invalid|not recognized|not found|does not exist/i)).toBeVisible();
  });

  test('completes guest checkout with the published demo card and verifies the order', async ({
    page,
  }) => {
    await addDemoProductToCart(page);
    await page.goto(`${origin}/shop/cart`);
    await page.getByRole('link', { name: 'Proceed to checkout' }).click();
    await page.getByRole('button', { name: 'Continue as guest' }).click();
    await page.getByLabel('Email').fill('demo-buyer@example.com');
    await page.getByLabel('Full name').fill('QA Demo Buyer');
    await page.getByLabel('Street address').fill('123 Demo Street');
    await page.getByLabel('City').fill('Warsaw');
    await page.getByLabel('Postcode').fill('00-001');
    await page.getByRole('button', { name: 'Continue to payment' }).click();

    const payment = page.frameLocator('iframe[title="Secure payment"]');
    await payment.getByLabel('Card number').fill('4111 1111 1111 1111');
    await payment.getByLabel('Expiry date').fill('12/30');
    await payment.getByLabel('CVC').fill('123');
    await payment.getByLabel('Name on card').fill('QA Demo Buyer');
    await payment.getByRole('button', { name: /Pay/ }).click();

    await expect(page.getByRole('heading', { name: 'Thank you for your order!' })).toBeVisible();
    await expect(page.getByText(/Order number: QE-/)).toBeVisible();
    await expect(page.getByText('Total paid')).toBeVisible();
    await expect(page.getByText(/Paid with the card ending 1111/)).toBeVisible();
  });
});
