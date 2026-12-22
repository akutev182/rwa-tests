// spec: specs/auth-login-logout.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Authentication', () => {
  test('Failed login with invalid credentials', async ({ page }) => {
    // 1. Open `/signin`; enter `Heath93` and an invalid password; click the sign-in button.
    await page.goto('http://localhost:3000/signin');
    await page.locator('#username').fill('Heath93');
    await page.locator('#password').fill('wrong-password');
    await page.locator('[data-test="signin-submit"]').click();

    await expect(page).toHaveURL('http://localhost:3000/signin');
    await expect(page.getByRole('heading', { name: 'Sign in' })).toBeVisible();
    await expect(page.getByText('Username or password is invalid')).toBeVisible();
    await expect(page.locator('[data-test="sidenav-username"]')).not.toBeVisible();
  });
});
