import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 60000, // 60s per test: the public demo site can be slow

  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry twice on CI and once locally, for transient demo-site issues */
  retries: process.env.CI ? 2 : 1,
  /* 1 worker on CI, 2 locally, to keep load on the demo site low */
  workers: process.env.CI ? 1 : 2,
  /* Reporter to use. */
  reporter: 'html',

  use: {
    baseURL: 'https://automationexercise.com',
    trace: 'on-first-retry',
    testIdAttribute: 'data-qa',
    launchOptions: {
        args: ['--disable-blink-features=AutomationControlled'],
    },
  },

  projects: [
    {
        name: 'setup',
        use: { ...devices['Desktop Chrome'] },
        testMatch: /.*\.setup\.ts/,
    },

    {
        name: 'no-auth',
        use: { ...devices['Desktop Chrome'] },
        testMatch: /(login|signup)\.spec\.ts/,
    },

    {
        name: 'chromium',
        use: {
            ...devices['Desktop Chrome'],
            channel: 'chrome',
            storageState: 'playwright/.auth/user.json',
        },
        dependencies: ['setup'],
        testIgnore: /(login|signup)\.spec\.ts/,
    },

    {
        name: 'firefox',
        use: {
            ...devices['Desktop Firefox'],
            storageState: 'playwright/.auth/user.json',
        },
        dependencies: ['setup'],
        testIgnore: /(login|signup)\.spec\.ts/,
    },

    {
        name: 'webkit',
        use: {
            ...devices['Desktop Safari'],
            storageState: 'playwright/.auth/user.json',
        },
        dependencies: ['setup'],
        testIgnore: /(login|signup)\.spec\.ts/,
    },
  ],
});
