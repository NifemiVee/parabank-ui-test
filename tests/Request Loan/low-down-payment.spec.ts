import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  // Low down payment
  await page.goto('https://parabank.parasoft.com/parabank/index.htm');
  await page.locator('input[name="username"]').click();
  await page.locator('input[name="username"]').fill('john');
  await page.locator('input[name="password"]').click();
  await page.locator('input[name="password"]').fill('demo');
  await page.getByRole('button', { name: 'Log In' }).click();


  await page.getByRole('link', { name: 'Request Loan' }).click();
  await page.locator('#amount').click();
  await page.locator('#amount').fill('50000');
  await page.locator('#downPayment').click();
 // await page.locator('#downPayment').click();
  await page.locator('#downPayment').fill('0');
  await page.getByRole('button', { name: 'Apply Now' }).click();

  await page.getByRole('heading', { name: 'Loan Request Processed' }).click();
  await page.getByText('Status:').click();
  await page.getByRole('cell', { name: 'Denied' }).click();
  await page.getByText('We cannot grant a loan in').click();

});