import { defineConfig, devices } from '@playwright/test';
import { getEnvironmentConfig } from './env.config';

const env = getEnvironmentConfig();

export default defineConfig({
  testDir: '../tests',
  timeout: 30_000,
  expect: { timeout: 7_500 },
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 2 : 0,
  ...(process.env.CI ? { workers: 2 } : {}),
  outputDir: '../test-results',
  reporter: [
    ['html', { outputFolder: '../reports/html', open: 'never' }],
    ['line'],
    ['allure-playwright', { detail: true, outputFolder: '../reports/allure' }],
  ],
  use: {
    headless: !env.headed,
    baseURL: env.baseUrl,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'on-first-retry',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    // { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    // { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
});
