import { test, expect } from '@playwright/test';

test('seed', async ({ page }) => {
	await page.goto('http://localhost:3000/signin');
	await page.locator('#username').fill('Heath93');
	await page.locator('#password').fill('s3cret');
	await page.locator('[data-test="signin-submit"]').click();
	await expect(page.locator('[data-test="sidenav-username"]')).toBeVisible();
});