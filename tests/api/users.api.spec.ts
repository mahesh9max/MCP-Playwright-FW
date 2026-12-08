import { test, expect } from '../../src/fixtures/api.fixture';
import { RandomDataUtils } from '../../src/utils/RandomDataUtils';
import userSchema from '../../schemas/user.schema.json';

test.describe('Users API', () => {
  test.skip(
    process.env.TEST_API_CONFIGURED !== 'true',
    'Set TEST_API_CONFIGURED=true after documenting and implementing the real API contract.',
  );

  let createdId: string | number | undefined;

  test.afterEach(async ({ userService }) => {
    if (createdId !== undefined) {
      await userService.deleteUser(createdId);
      createdId = undefined;
    }
  });

  test('@smoke GET all users', async ({ userService, schemaValidator }) => {
    const response = await userService.getAllUsers();
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(Array.isArray(body)).toBe(true);
  });

  test('GET user by ID', async ({ userService }) => {
    const created = await userService.createUser({
      name: RandomDataUtils.name(),
      username: RandomDataUtils.username(),
      email: RandomDataUtils.email(),
    });
    expect(created.status()).toBe(201);
    const createdBody = (await created.json()) as { id: string | number };
    createdId = createdBody.id;

    const response = await userService.getUserById(createdId);
    expect(response.status()).toBe(200);
  });

  test('POST create user', async ({ userService, schemaValidator }) => {
    const response = await userService.createUser({
      name: RandomDataUtils.name(),
      username: RandomDataUtils.username(),
      email: RandomDataUtils.email(),
    });
    expect(response.status()).toBe(201);
    const body = (await response.json()) as unknown;
    schemaValidator.validate<typeof body>(userSchema, body);
    createdId = (body as { id: string | number }).id;
  });

  test('@regression PUT update user', async ({ userService }) => {
    const created = await userService.createUser({
      name: RandomDataUtils.name(),
      username: RandomDataUtils.username(),
      email: RandomDataUtils.email(),
    });
    const createdBody = (await created.json()) as { id: string | number };
    createdId = createdBody.id;

    const response = await userService.updateUser(createdId, { name: RandomDataUtils.name() });
    expect(response.status()).toBe(200);
  });

  test('@regression PATCH update user', async ({ userService }) => {
    const created = await userService.createUser({
      name: RandomDataUtils.name(),
      username: RandomDataUtils.username(),
      email: RandomDataUtils.email(),
    });
    const createdBody = (await created.json()) as { id: string | number };
    createdId = createdBody.id;

    const response = await userService.patchUser(createdId, {
      phone: RandomDataUtils.phoneNumber(),
    });
    expect(response.status()).toBe(200);
  });

  test('DELETE user', async ({ userService }) => {
    const created = await userService.createUser({
      name: RandomDataUtils.name(),
      username: RandomDataUtils.username(),
      email: RandomDataUtils.email(),
    });
    const createdBody = (await created.json()) as { id: string | number };
    const response = await userService.deleteUser(createdBody.id);
    expect([200, 204]).toContain(response.status());
  });

  test('invalid endpoint', async ({ apiClient }) => {
    const response = await apiClient.get('/not-a-real-endpoint');
    expect(response.status()).toBeGreaterThanOrEqual(404);
  });

  test('unauthorized request', async ({ apiRequestContext }) => {
    const response = await apiRequestContext.get('/users', {
      headers: { Authorization: 'Bearer invalid-token' },
    });
    expect([401, 403]).toContain(response.status());
  });

  test('invalid request payload', async ({ userService }) => {
    const response = await userService.createUser({
      name: '',
      username: '',
      email: 'not-an-email',
    });
    expect([400, 422]).toContain(response.status());
  });
});
