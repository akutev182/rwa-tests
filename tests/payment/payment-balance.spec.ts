// spec: specs/payment.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Payment', () => {
	test('Account balance decreases after a payment', async ({ page }) => {
		// 1. Starting from the authenticated home page, record the displayed Account Balance.
		await page.goto('http://localhost:3000/signin', { waitUntil: 'domcontentloaded' });
		await page.locator('#username').fill('Heath93');
		await page.locator('#password').fill('s3cret');
		await page.locator('[data-test="signin-submit"]').click();
		await expect(page.locator('[data-test="sidenav-username"]')).toBeVisible();

		const balanceLocator = page.locator('[data-test="sidenav-user-balance"]');
		await expect(balanceLocator).toBeVisible();
		const startingBalanceText = await balanceLocator.textContent();
		const startingBalance = Number(startingBalanceText?.replace(/[^0-9.-]/g, ''));

		// 2. Open the New transaction form, select another user, enter $10.00 and a note, then click Pay once.
		await page.goto('http://localhost:3000/transaction/new', { waitUntil: 'domcontentloaded' });
		await expect(page).toHaveURL(/\/transaction\/new$/);
		await expect(page.getByText('Select Contact')).toBeVisible();
		await page.getByText('Kristian Bradtke', { exact: true }).click();
		await expect(page.getByRole('heading', { name: 'Kristian Bradtke' })).toBeVisible();

		await page.locator('input[name="amount"]').fill('10');
		await page.locator('input[name="description"]').fill('Test payment');
		await expect(page.locator('[data-test="transaction-create-submit-payment"]')).toBeEnabled();
		await page.locator('[data-test="transaction-create-submit-payment"]').click();

		await expect(page.getByRole('heading', { name: 'Paid $10.00 for Test payment' })).toBeVisible();
		await expect(page.getByRole('alert')).toContainText('Transaction Submitted!');

		// 3. Check that the displayed Account Balance decreased by exactly $10.00.
		await expect(balanceLocator).toBeVisible();
		await expect.poll(async () => {
			const updatedBalanceText = await balanceLocator.textContent();
			const updatedBalance = Number(updatedBalanceText?.replace(/[^0-9.-]/g, ''));
			return startingBalance - updatedBalance;
		}).toBeCloseTo(10, 2);
	});
});
