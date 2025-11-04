import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://parabank.parasoft.com/parabank/index.htm');
  await page.locator('input[name="username"]').click();
  await page.locator('input[name="username"]').fill('john');
  await page.locator('input[name="password"]').click();
  await page.locator('input[name="password"]').fill('demo');
  await page.getByRole('button', { name: 'Log In' }).click();

  // Insufficient down payment

  await page.getByRole('link', { name: 'Request Loan' }).click();
  await page.locator('#amount').click();
  await page.locator('#amount').fill('50000');
  await page.locator('#downPayment').click();
 // await page.locator('#downPayment').click();
  await page.locator('#downPayment').fill('50000000000000');
  await page.getByRole('button', { name: 'Apply Now' }).click();

  await page.getByRole('heading', { name: 'Loan Request Processed' }).click();
  await page.getByText('Status:').click();
  await page.getByRole('cell', { name: 'Denied' }).click();
  await page.getByText('You do not have sufficient funds for the given down payment.').click();
});