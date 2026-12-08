import { test, expect } from '../../src/fixtures/api.fixture';
import { RandomDataUtils } from '../../src/utils/RandomDataUtils';

test.describe('UI and API integration', () => {
  test.skip(
    process.env.TEST_API_CONFIGURED !== 'true' || process.env.TEST_APP_CONFIGURED !== 'true',
    'Configure both UI and API application contracts before running integration tests.',
  );

  test('create through API, validate in UI, and clean up', async ({ userService, page }) => {
    let createdId: string | number | undefined;
    try {
      const payload = {
        name: RandomDataUtils.name(),
        username: RandomDataUtils.username(),
        email: RandomDataUtils.email(),
      };
      const createResponse = await userService.createUser(payload);
      expect(createResponse.status()).toBe(201);
      const created = (await createResponse.json()) as { id: string | number };
      createdId = created.id;

      const getResponse = await userService.getUserById(createdId);
      expect(getResponse.status()).toBe(200);

      await page.goto('/login');
      await page.getByLabel('Username').fill(payload.username);
      await page.getByLabel('Password').fill(process.env.TEST_PASSWORD ?? 'ChangeMe123!');
      await page.getByRole('button', { name: 'Sign in' }).click();
      await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
    } finally {
      if (createdId !== undefined) {
        await userService.deleteUser(createdId);
      }
    }
  });
});
