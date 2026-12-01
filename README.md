# Playwright POM Framework (TypeScript)

[![Playwright Tests](https://github.com/noumannasir63/playwright-pom-framework/actions/workflows/playwright.yml/badge.svg)](https://github.com/noumannasir63/playwright-pom-framework/actions/workflows/playwright.yml)
![Playwright](https://img.shields.io/badge/Playwright-2EAD33?style=flat&logo=playwright&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat&logo=nodedotjs&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-2088FF?style=flat&logo=githubactions&logoColor=white)

End-to-end UI test automation for the [Automation Exercise](https://automationexercise.com) practice e-commerce site, built with **Playwright**, **TypeScript** and the **Page Object Model**.

## ✨ Highlights

- **Page Object Model:** locators and actions live in `LoginPage` and `SignupPage`, so tests stay short and readable
- **Stable locators:** `getByTestId` mapped to the site's `data-qa` attributes (`testIdAttribute: 'data-qa'`)
- **Authenticate once, reuse the session:** a setup project signs up a fresh user, saves the storage state, and the browser projects start already logged in
- **Cross-browser:** the logged-in tests run on Chromium (Chrome), Firefox and WebKit (Safari)
- **Test data generation:** every signup run creates a unique user with a timestamp-based email
- **Environment-based credentials:** `TEST_USER_EMAIL` and `TEST_USER_PASSWORD` override the demo account used by the login test
- **CI ready:** GitHub Actions runs the suite on every push and pull request and uploads the HTML report
- **Stable on a public site:** a custom fixture blocks third-party ad requests, pages wait for `domcontentloaded`, and CI retries flaky runs with traces on the first retry

## 🧪 Test scenarios

| Test | Project | What it checks |
|---|---|---|
| `auth.setup.ts` | setup | Signs up a fresh user and saves the session to `playwright/.auth/user.json` |
| `login.spec.ts` | no-auth | Valid credentials log the user in |
| `signup.spec.ts` | no-auth | A new user can complete the two-step signup and see "Account Created!" |
| `profile.spec.ts` | chromium, firefox, webkit | The saved session is reused: the home page shows "Logged in as" without logging in again |

## 📁 Project structure

```
playwright-pom-framework/
├── .github/workflows/playwright.yml   # CI pipeline
├── playwright.config.ts                # projects, base URL, retries, reporter
├── tests/
│   ├── auth/auth.setup.ts              # signs up a fresh user and saves storage state
│   ├── data/users.ts                   # test data and unique-user generator
│   ├── fixtures.ts                     # custom test fixture that blocks ad requests
│   ├── pages/
│   │   ├── LoginPage.ts
│   │   └── SignupPage.ts
│   ├── login.spec.ts
│   ├── profile.spec.ts
│   └── signup.spec.ts
└── package.json
```

## 🚀 Getting started

Requirements: Node.js 18+.

```bash
git clone https://github.com/noumannasir63/playwright-pom-framework.git
cd playwright-pom-framework
npm ci
npx playwright install --with-deps
```

## ▶️ Running the tests

```bash
npm test                 # all projects
npm run test:chromium    # setup + login/signup + Chromium only
npm run test:headed      # watch the browser
npm run report           # open the last HTML report
```

To use your own account:

```bash
# Linux / macOS
TEST_USER_EMAIL=you@example.com TEST_USER_PASSWORD=secret npm test

# Windows PowerShell
$env:TEST_USER_EMAIL="you@example.com"; $env:TEST_USER_PASSWORD="secret"; npm test
```

## 🔁 Continuous integration

`.github/workflows/playwright.yml` installs dependencies and browsers, runs the suite on every push and pull request to `main`, and uploads `playwright-report/` as a build artifact for 30 days.

## 👤 Author

**Muhammad Nouman Nasir** — Senior QA Engineer · QA Automation · SDET
[LinkedIn](https://www.linkedin.com/in/muhammad-nouman-nasir) · [GitHub](https://github.com/noumannasir63) · [Portfolio](https://m-nouman-nasir.github.io)
