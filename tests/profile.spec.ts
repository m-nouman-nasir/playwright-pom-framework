import { test, expect } from '@playwright/test';

test('logged-in session is reused from saved storage state', async ({ page }) => {
    // No login step here: the storage state saved by auth.setup.ts is loaded
    // by the chromium, firefox and webkit projects in playwright.config.ts
    await page.goto('/');

    await expect(page.getByText('Logged in as')).toBeVisible();
});
