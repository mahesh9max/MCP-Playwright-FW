import { expect, test } from '@playwright/test';

test.describe('OrangeHRM employee workflow', () => {
  test('creates, searches, validates, and logs out an employee', async ({ page }) => {
    const baseUrl = 'https://opensource-demo.orangehrmlive.com';
    const firstName = 'Automation';
    const lastName = `Employee${Date.now()}`;
    const fullName = `${firstName} ${lastName}`;

    await test.step('Login and verify Dashboard', async () => {
      await page.goto(`${baseUrl}/web/index.php/auth/login`);
      await expect(page.getByRole('heading', { name: 'Login' })).toBeVisible();

      await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
      await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
      await page.getByRole('button', { name: 'Login' }).click();

      await expect(page).toHaveURL(/\/dashboard\/index$/);
      await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
    });

    await test.step('Navigate to PIM Add Employee and save', async () => {
      await page.getByRole('link', { name: 'PIM' }).click();
      await expect(page).toHaveURL(/\/pim\/viewEmployeeList$/);

      await page.getByRole('link', { name: 'Add Employee' }).click();
      await expect(page).toHaveURL(/\/pim\/addEmployee$/);
      await expect(page.getByRole('heading', { name: 'Add Employee' })).toBeVisible();

      await page.getByRole('textbox', { name: 'First Name' }).fill(firstName);
      await page.getByRole('textbox', { name: 'Last Name' }).fill(lastName);
      await page.getByRole('button', { name: 'Save' }).click();

      await expect(page).toHaveURL(/\/pim\/viewPersonalDetails\/empNumber\/\d+$/);
      await expect(page.getByRole('heading', { name: fullName })).toBeVisible();
    });

    await test.step('Navigate to Employee List and search', async () => {
      await page.getByRole('link', { name: 'Employee List' }).click();
      await expect(page).toHaveURL(/\/pim\/viewEmployeeList$/);

      await page
        .getByRole('textbox', { name: 'Type for hints...' })
        .first()
        .fill(fullName);
      await page.getByRole('button', { name: 'Search' }).click();

      await expect(page.getByText('(1) Record Found')).toBeVisible();
      const employeeRow = page
        .getByRole('row')
        .filter({ hasText: firstName })
        .filter({ hasText: lastName });
      await expect(employeeRow).toHaveCount(1);

      await employeeRow.locator('button').first().click();
    });

    await test.step('Open and validate employee details', async () => {
      await expect(page).toHaveURL(/\/pim\/viewPersonalDetails\/empNumber\/\d+$/);
      await expect(page.getByRole('heading', { name: fullName })).toBeVisible();
      await expect(page.getByRole('textbox', { name: 'First Name' })).toHaveValue(firstName);
      await expect(page.getByRole('textbox', { name: 'Last Name' })).toHaveValue(lastName);
    });

    await test.step('Logout and verify login page', async () => {
      await page.locator('.oxd-userdropdown-tab').click();
      await page.getByRole('menuitem', { name: 'Logout' }).click();

      await expect(page).toHaveURL(/\/auth\/login$/);
      await expect(page.getByRole('heading', { name: 'Login' })).toBeVisible();
      await expect(page.getByRole('textbox', { name: 'Username' })).toBeVisible();
      await expect(page.getByRole('textbox', { name: 'Password' })).toBeVisible();
    });
  });
});
