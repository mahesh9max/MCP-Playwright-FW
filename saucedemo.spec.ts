import { expect, test, type Locator, type Page } from '@playwright/test';

const BASE_URL = 'https://www.saucedemo.com/';
const VALID_USERNAME = 'standard_user';
const PASSWORD = 'secret_sauce';

function dataTest(page: Page, name: string): Locator {
  return page.locator(`[data-test="${name}"]`);
}

async function login(page: Page, username: string, password: string): Promise<void> {
  await page.goto(BASE_URL);
  await dataTest(page, 'username').fill(username);
  await dataTest(page, 'password').fill(password);
  await dataTest(page, 'login-button').click();
}

test.describe('SauceDemo shopping workflow', () => {
  test('logs in with valid credentials and displays the product listing', async ({ page }) => {
    await login(page, VALID_USERNAME, PASSWORD);

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(dataTest(page, 'title')).toHaveText('Products');
    await expect(dataTest(page, 'inventory-item-name')).toHaveCount(6);
    await expect(dataTest(page, 'inventory-item-name').first()).toHaveText('Sauce Labs Backpack');
  });

  test('shows an error for invalid credentials', async ({ page }) => {
    await login(page, 'invalid_user', PASSWORD);

    await expect(dataTest(page, 'error')).toContainText(
      'Username and password do not match any user in this service',
    );
    await expect(page).toHaveURL(BASE_URL);
  });

  test('opens product details and verifies the selected product', async ({ page }) => {
    await login(page, VALID_USERNAME, PASSWORD);
    await dataTest(page, 'item-4-title-link').click();

    await expect(page).toHaveURL(/inventory-item\.html\?id=4/);
    await expect(page.locator('.inventory_details_name')).toHaveText('Sauce Labs Backpack');
    await expect(page.locator('.inventory_details_desc')).not.toBeEmpty();
    await expect(page.locator('.inventory_details_price')).toHaveText('$29.99');
  });

  test('sorts products by price in ascending and descending order', async ({ page }) => {
    await login(page, VALID_USERNAME, PASSWORD);

    const productNames = dataTest(page, 'inventory-item-name');
    const expectedAscending = [
      'Sauce Labs Onesie',
      'Sauce Labs Bike Light',
      'Sauce Labs Bolt T-Shirt',
      'Test.allTheThings() T-Shirt (Red)',
      'Sauce Labs Backpack',
      'Sauce Labs Fleece Jacket',
    ];
    const expectedDescending = [
      'Sauce Labs Fleece Jacket',
      'Sauce Labs Backpack',
      'Sauce Labs Bolt T-Shirt',
      'Test.allTheThings() T-Shirt (Red)',
      'Sauce Labs Bike Light',
      'Sauce Labs Onesie',
    ];

    await dataTest(page, 'product-sort-container').selectOption('lohi');
    await expect(productNames).toHaveText(expectedAscending);

    await dataTest(page, 'product-sort-container').selectOption('hilo');
    await expect(productNames).toHaveText(expectedDescending);
  });

  test('adds and removes products and validates cart contents', async ({ page }) => {
    await login(page, VALID_USERNAME, PASSWORD);
    await dataTest(page, 'add-to-cart-sauce-labs-backpack').click();
    await dataTest(page, 'add-to-cart-sauce-labs-bike-light').click();
    await expect(dataTest(page, 'shopping-cart-badge')).toHaveText('2');
    await dataTest(page, 'shopping-cart-link').click();

    await expect(dataTest(page, 'inventory-item-name')).toHaveText([
      'Sauce Labs Backpack',
      'Sauce Labs Bike Light',
    ]);

    await dataTest(page, 'remove-sauce-labs-bike-light').click();
    await expect(dataTest(page, 'shopping-cart-badge')).toHaveText('1');
    await expect(dataTest(page, 'inventory-item-name')).toHaveText('Sauce Labs Backpack');
  });

  test('completes checkout and verifies order confirmation', async ({ page }) => {
    await login(page, VALID_USERNAME, PASSWORD);
    await dataTest(page, 'add-to-cart-sauce-labs-backpack').click();
    await dataTest(page, 'shopping-cart-link').click();
    await dataTest(page, 'checkout').click();
    await dataTest(page, 'firstName').fill('Alex');
    await dataTest(page, 'lastName').fill('Tester');
    await dataTest(page, 'postalCode').fill('12345');
    await dataTest(page, 'continue').click();

    await expect(dataTest(page, 'inventory-item-name')).toHaveText('Sauce Labs Backpack');
    await expect(dataTest(page, 'subtotal-label')).toContainText('$29.99');
    await dataTest(page, 'finish').click();

    await expect(dataTest(page, 'complete-header')).toHaveText('Thank you for your order!');
    await expect(dataTest(page, 'complete-text')).toContainText(
      'Your order has been dispatched',
    );
  });

  test('logs out and returns to the login page', async ({ page }) => {
    await login(page, VALID_USERNAME, PASSWORD);
    await page.getByRole('button', { name: 'Open Menu' }).click();
    await dataTest(page, 'logout-sidebar-link').click();

    await expect(page).toHaveURL(BASE_URL);
    await expect(dataTest(page, 'login-button')).toBeVisible();
  });
});
