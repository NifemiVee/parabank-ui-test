import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://parabank.parasoft.com/parabank/overview.htm');
  await page.locator('input[name="username"]').fill('john');
  await page.getByText('Password').click();
  await page.locator('input[name="password"]').click();
  await page.locator('input[name="password"]').fill('demo');
  await page.getByRole('button', { name: 'Log In' }).click();

  //invalid amount in find transactions

  await page.getByRole('link', { name: 'Find Transactions' }).click();
  await page.locator('#findByAmount').click();
  await page.getByText('Invalid amount').click();

});