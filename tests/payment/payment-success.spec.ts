// spec: specs/payment.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Payment', () => {
	test('Successfully send a payment to another user', async ({ page }) => {
		// 1. Authenticate and open the new transaction form.
		await page.goto('http://localhost:3000/signin', { waitUntil: 'domcontentloaded' });
		await page.locator('#username').fill('Heath93');
		await page.locator('#password').fill('s3cret');
		await page.locator('[data-test="signin-submit"]').click();
		await expect(page.locator('[data-test="sidenav-username"]')).toBeVisible();

		await page.goto('http://localhost:3000/transaction/new', { waitUntil: 'domcontentloaded' });
		await expect(page).toHaveURL(/\/transaction\/new$/);
		await expect(page.getByText('Select Contact')).toBeVisible();

		// 2. Select Kristian Bradtke as the recipient.
		await page.getByText('Kristian Bradtke', { exact: true }).click();
		await expect(page.getByRole('heading', { name: 'Kristian Bradtke' })).toBeVisible();
		await expect(page.locator('input[name="amount"]')).toBeVisible();

		// 3. Enter the payment amount and note.
		await page.locator('input[name="amount"]').fill('10');
		await page.locator('input[name="description"]').fill('Test payment');
		await expect(page.locator('input[name="amount"]')).toHaveValue('$10');
		await expect(page.locator('input[name="description"]')).toHaveValue('Test payment');
		await expect(page.locator('[data-test="transaction-create-submit-payment"]')).toBeEnabled();

		// 4. Submit once and verify the completion view and confirmation.
		await page.locator('[data-test="transaction-create-submit-payment"]').click();
		await expect(page.getByRole('heading', { name: 'Kristian Bradtke' })).toBeVisible();
		await expect(page.getByRole('heading', { name: 'Paid $10.00 for Test payment' })).toBeVisible();
		await expect(page.getByRole('alert')).toContainText('Transaction Submitted!');
	});
});
