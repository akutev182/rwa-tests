// spec: specs/payment.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Payment', () => {
	test('Pay button is disabled when the amount is empty', async ({ page }) => {
		// 1. Starting from the authenticated home page, open the New transaction form.
		await page.goto('http://localhost:3000/signin', { waitUntil: 'domcontentloaded' });
		await page.locator('#username').fill('Heath93');
		await page.locator('#password').fill('s3cret');
		await page.locator('[data-test="signin-submit"]').click();
		await expect(page.locator('[data-test="sidenav-username"]')).toBeVisible();

		await page.goto('http://localhost:3000/transaction/new', { waitUntil: 'domcontentloaded' });
		await expect(page).toHaveURL(/\/transaction\/new$/);
		await expect(page.getByText('Select Contact')).toBeVisible();

		// 2. Select another user from the recipient list.
		await page.getByText('Kristian Bradtke', { exact: true }).click();
		await expect(page.getByRole('heading', { name: 'Kristian Bradtke' })).toBeVisible();

		// 3. Leave the Amount field empty.
		const amountInput = page.locator('input[name="amount"]');
		const payButton = page.locator('[data-test="transaction-create-submit-payment"]');
		await expect(amountInput).toHaveValue('');
		await expect(payButton).toBeDisabled();
	});
});
