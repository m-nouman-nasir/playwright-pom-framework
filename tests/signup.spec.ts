import { test, expect } from '@playwright/test';
import { SignupPage } from './pages/SignupPage';
import { generateUniqueUser } from './data/users';

test('new user can sign up and create an account', async ({ page }) => {
    const signupPage = new SignupPage(page);
    const userData = generateUniqueUser();

    await signupPage.goto();
    await signupPage.initiateSignup(userData.name, userData.email);
    await signupPage.fillAccountInformation(userData);

    await expect(page.getByText('Account Created!')).toBeVisible();
});
