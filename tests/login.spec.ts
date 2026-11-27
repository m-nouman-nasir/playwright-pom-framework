import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/LoginPage';
import { existingUser } from './data/users';

test('user can log in with valid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(existingUser.email, existingUser.password);

    await expect(page.getByText('Logged in as')).toBeVisible();
});
