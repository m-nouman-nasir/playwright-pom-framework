// Shape of the user data used by the signup flow
export interface UserData {
    name: string;
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    address: string;
    country: string;
    state: string;
    city: string;
    zipcode: string;
    mobileNumber: string;
}

// Existing demo account used by the login and auth-setup tests.
// Override with TEST_USER_EMAIL / TEST_USER_PASSWORD environment variables.
export const existingUser = {
    email: process.env.TEST_USER_EMAIL ?? 'testuser1788638328702@example.com',
    password: process.env.TEST_USER_PASSWORD ?? 'Test@1234',
};

// Generates a new, unique user on every call (timestamp-based email)
export function generateUniqueUser(): UserData {
    const timestamp = Date.now();
    return {
        name: 'Test User',
        email: `testuser${timestamp}@example.com`,
        password: 'Test@1234',
        firstName: 'Test',
        lastName: 'User',
        address: '123 Main Street',
        country: 'Canada',
        state: 'Ontario',
        city: 'Toronto',
        zipcode: '12345',
        mobileNumber: '1234567890',
    };
}
