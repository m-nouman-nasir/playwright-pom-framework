import { test, expect } from './fixtures';

test('logged-in session is reused from saved storage state', async ({ page }) => {
    // No login step here: the storage state saved by auth.setup.ts is loaded
    // by the chromium, firefox and webkit projects in playwright.config.ts
    await page.goto('/', { waitUntil: 'domcontentloaded' });

    await expect(page.getByText('Logged in as')).toBeVisible();
});
