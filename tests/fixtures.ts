import { test as base, expect } from '@playwright/test';

// The public demo site loads Google ads that can trigger full-page
// interstitials and slow, never-ending navigations. Blocking them keeps
// the tests fast and stable without changing what is being tested.
const AD_HOSTS = /(googlesyndication|doubleclick|googleadservices|adservice\.google|googletagservices|fundingchoicesmessages)\./;

export const test = base.extend({
    page: async ({ page }, use) => {
        await page.route((url) => AD_HOSTS.test(url.hostname), (route) => route.abort());
        await use(page);
    },
});

export { expect };
