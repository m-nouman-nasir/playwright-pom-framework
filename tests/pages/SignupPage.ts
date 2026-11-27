import { type Page, type Locator } from "@playwright/test";

export class SignupPage {
    readonly page: Page;

    // Step 1: "New User Signup!" form on the login page
    readonly nameInput: Locator;
    readonly emailInput: Locator;
    readonly signupButton: Locator;

    // Step 2: Account information form
    readonly passwordInput: Locator;
    readonly firstNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly addressInput: Locator;
    readonly countryDropdown: Locator;
    readonly stateInput: Locator;
    readonly cityInput: Locator;
    readonly zipcodeInput: Locator;
    readonly mobileNumberInput: Locator;
    readonly createAccountButton: Locator;

    // Step 3: "Account Created!" page
    readonly continueButton: Locator;

    constructor(page: Page) {
        this.page = page;

        this.nameInput = page.getByTestId('signup-name');
        this.emailInput = page.getByTestId('signup-email');
        this.signupButton = page.getByTestId('signup-button');

        this.passwordInput = page.getByTestId('password');
        this.firstNameInput = page.getByTestId('first_name');
        this.lastNameInput = page.getByTestId('last_name');
        this.addressInput = page.getByTestId('address');
        this.countryDropdown = page.getByTestId('country');
        this.stateInput = page.getByTestId('state');
        this.cityInput = page.getByTestId('city');
        this.zipcodeInput = page.getByTestId('zipcode');
        this.mobileNumberInput = page.getByTestId('mobile_number');
        this.createAccountButton = page.getByTestId('create-account');

        this.continueButton = page.getByTestId('continue-button');
    }

    async goto() {
        await this.page.goto('/login', { waitUntil: 'domcontentloaded' });
    }

    async initiateSignup(name: string, email: string) {
        await this.nameInput.fill(name);
        await this.emailInput.fill(email);
        await this.signupButton.click();
    }

    async fillAccountInformation(details: {
        password: string;
        firstName: string;
        lastName: string;
        address: string;
        country: string;
        state: string;
        city: string;
        zipcode: string;
        mobileNumber: string;
    }) {
        await this.passwordInput.fill(details.password);
        await this.firstNameInput.fill(details.firstName);
        await this.lastNameInput.fill(details.lastName);
        await this.addressInput.fill(details.address);
        await this.countryDropdown.selectOption(details.country);
        await this.stateInput.fill(details.state);
        await this.cityInput.fill(details.city);
        await this.zipcodeInput.fill(details.zipcode);
        await this.mobileNumberInput.fill(details.mobileNumber);
        await this.createAccountButton.click();
    }

    async continueAfterAccountCreated() {
        await this.continueButton.click();
    }
}
