// spec: specs/auth-login-logout.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Authentication', () => {
  test('Logout', async ({ page }) => {
    // 1. Log in with the valid credentials from the seed test; click the `Logout` button in the side panel.
    await page.goto('http://localhost:3000/signin');
    await page.locator('#username').fill('Heath93');
    await page.locator('#password').fill('s3cret');
    await page.locator('[data-test="signin-submit"]').click();
    await expect(page.locator('[data-test="sidenav-username"]')).toBeVisible();

    await page.locator('[data-test="sidenav-signout"]').click();

    await expect(page).toHaveURL('http://localhost:3000/signin');
    await expect(page.getByRole('heading', { name: 'Sign in' })).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Username' })).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Password' })).toBeVisible();

    // After returning to the home page, the user is redirected to `/signin`.
    await page.goto('http://localhost:3000/');

    await expect(page).toHaveURL('http://localhost:3000/signin');
    await expect(page.getByRole('heading', { name: 'Sign in' })).toBeVisible();
  });
});
