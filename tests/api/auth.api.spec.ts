import { test, expect } from '../../src/fixtures/api.fixture';
import { Endpoints } from '../../src/constants/Endpoints';

test.describe('Authentication API', () => {
  test.skip(
    process.env.TEST_API_CONFIGURED !== 'true',
    'Set TEST_API_CONFIGURED=true after implementing the authentication contract.',
  );

  test('login and bearer authorization', async ({ authClient }) => {
    const username = process.env.TEST_USERNAME;
    const password = process.env.TEST_PASSWORD;
    expect(username).toBeTruthy();
    expect(password).toBeTruthy();

    const token = await authClient.obtainToken(
      { username: username ?? '', password: password ?? '' },
      Endpoints.authLogin,
    );
    expect(token.length).toBeGreaterThan(0);
  });

  test('invalid credentials', async ({ authService }) => {
    const response = await authService.login({
      username: 'invalid.user',
      password: 'invalid-password',
    });
    expect([401, 403]).toContain(response.status());
  });
});
