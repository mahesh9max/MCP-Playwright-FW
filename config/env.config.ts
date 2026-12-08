import path from 'node:path';
import dotenv from 'dotenv';

export type TestEnvironment = 'dev' | 'qa' | 'staging';

export interface EnvironmentConfig {
  testEnvironment: TestEnvironment;
  baseUrl: string;
  apiBaseUrl: string;
  username: string | undefined;
  password: string | undefined;
  apiToken: string | undefined;
  headed: boolean;
}

function loadEnvironmentFiles(): void {
  const testEnvironment = (process.env.TEST_ENV ?? 'qa') as TestEnvironment;
  const environmentFile = path.resolve(
    process.cwd(),
    'config',
    'environments',
    `${testEnvironment}.env`,
  );
  dotenv.config({ path: environmentFile });
  dotenv.config({ path: path.resolve(process.cwd(), '.env') });
}

loadEnvironmentFiles();

function required(name: string, value: string | undefined): string {
  if (!value?.trim()) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

export function getEnvironmentConfig(): EnvironmentConfig {
  const testEnvironment = (process.env.TEST_ENV ?? 'qa') as TestEnvironment;
  if (!['dev', 'qa', 'staging'].includes(testEnvironment)) {
    throw new Error(`Unsupported TEST_ENV: ${testEnvironment}`);
  }

  return {
    testEnvironment,
    baseUrl: required('BASE_URL', process.env.BASE_URL),
    apiBaseUrl: required('API_BASE_URL', process.env.API_BASE_URL),
    username: process.env.TEST_USERNAME,
    password: process.env.TEST_PASSWORD,
    apiToken: process.env.API_TOKEN,
    headed: (process.env.HEADED ?? 'false').toLowerCase() === 'true',
  };
}
