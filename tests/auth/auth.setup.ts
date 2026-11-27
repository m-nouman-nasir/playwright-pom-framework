import { test as setup, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { existingUser } from '../data/users';

const authFile = 'playwright/.auth/user.json';

setup('log in once and save the session state', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(existingUser.email, existingUser.password);

    // Make sure the login succeeded before saving the state
    await expect(page.getByText('Logged in as')).toBeVisible();

    // Save cookies and local storage so other tests start already logged in
    await page.context().storageState({ path: authFile });
});
