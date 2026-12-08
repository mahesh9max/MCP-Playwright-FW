import { test as base, APIRequestContext } from '@playwright/test';
import { getEnvironmentConfig } from '../../config/env.config';
import { ApiClient } from '../api/clients/ApiClient';
import { AuthClient } from '../api/clients/AuthClient';
import { UserService } from '../api/services/UserService';
import { AuthService } from '../api/services/AuthService';
import { SchemaValidator } from '../api/validators/SchemaValidator';
import { Logger } from '../utils/Logger';

type ApiFixtures = {
  apiRequestContext: APIRequestContext;
  apiClient: ApiClient;
  authClient: AuthClient;
  userService: UserService;
  authService: AuthService;
  schemaValidator: SchemaValidator;
  apiLogger: Logger;
};

export const test = base.extend<ApiFixtures>({
  apiRequestContext: async ({ playwright }, use) => {
    const environment = getEnvironmentConfig();
    const headers: Record<string, string> = {};
    if (environment.apiToken) headers.Authorization = `Bearer ${environment.apiToken}`;
    const context = await playwright.request.newContext({
      baseURL: environment.apiBaseUrl,
      extraHTTPHeaders: headers,
    });
    await use(context);
    await context.dispose();
  },
  apiLogger: async ({}, use) => {
    await use(new Logger('api-test'));
  },
  apiClient: async ({ apiRequestContext, apiLogger }, use) => {
    const environment = getEnvironmentConfig();
    await use(
      new ApiClient(
        apiRequestContext,
        { baseURL: environment.apiBaseUrl, timeout: 30_000 },
        apiLogger,
      ),
    );
  },
  authClient: async ({ apiRequestContext, apiClient }, use) => {
    await use(new AuthClient(apiRequestContext, apiClient));
  },
  userService: async ({ apiClient }, use) => {
    await use(new UserService(apiClient));
  },
  authService: async ({ apiClient }, use) => {
    await use(new AuthService(apiClient));
  },
  schemaValidator: async ({}, use) => {
    await use(new SchemaValidator());
  },
});

export { expect } from '@playwright/test';
