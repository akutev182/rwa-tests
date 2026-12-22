// spec: specs/auth-login-logout.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Authentication', () => {
	test('Successful login with valid credentials', async ({ page }) => {
		// 1. Open `/signin`; enter `Heath93` in the username field and `s3cret` in the password field; click the sign-in button.
		await page.goto('http://localhost:3000/signin', { waitUntil: 'domcontentloaded' });
		await page.locator('#username').fill('Heath93');
		await page.locator('#password').fill('s3cret');
		await page.locator('[data-test="signin-submit"]').click();

		await expect(page).toHaveURL('http://localhost:3000/');
		await expect(page.locator('[data-test="nav-public-tab"]')).toBeVisible();
		await expect(page.locator('[data-test="sidenav-username"]')).toBeVisible();
		await expect(page.locator('[data-test="sidenav-username"]')).toContainText('@Heath93');

		// 2. Return to `/signin` through the address bar while remaining in the same session.
		await page.goto('http://localhost:3000/signin', { waitUntil: 'domcontentloaded' });

		await expect(page).toHaveURL('http://localhost:3000/');
		await expect(page.locator('[data-test="nav-public-tab"]')).toBeVisible();
		await expect(page.locator('[data-test="sidenav-username"]')).toBeVisible();
	});
});
