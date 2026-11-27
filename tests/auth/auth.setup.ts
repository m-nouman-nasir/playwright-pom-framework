import { test as setup, expect } from '../fixtures';
import { SignupPage } from '../pages/SignupPage';
import { generateUniqueUser } from '../data/users';

const authFile = 'playwright/.auth/user.json';

// Signs up a fresh user on every run and saves that session. A dedicated
// account means no other test can log it out or change its state.
setup('sign up a fresh user and save the session state', async ({ page }) => {
    const signupPage = new SignupPage(page);
    const user = generateUniqueUser();

    await signupPage.goto();
    await signupPage.initiateSignup(user.name, user.email);
    await signupPage.fillAccountInformation(user);
    await expect(page.getByText('Account Created!')).toBeVisible();

    await signupPage.continueAfterAccountCreated();
    await expect(page.getByText('Logged in as')).toBeVisible();

    // Save cookies and local storage so other tests start already logged in
    await page.context().storageState({ path: authFile });
});
