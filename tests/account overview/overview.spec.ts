import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
    await page.goto('https://parabank.parasoft.com/parabank/index.htm');
  await page.getByRole('heading', { name: 'Customer Login' }).click();
  await page.getByText('Username').click();
  await page.locator('input[name="username"]').click();
  await page.locator('input[name="username"]').fill('john');
  await page.locator('input[name="password"]').click();
  await page.locator('input[name="password"]').fill('demo');
  await page.getByRole('button', { name: 'Log In' }).click();


 await page.getByRole('link', { name: 'Accounts Overview' }).click();
  await expect(page).toHaveURL(/overview/);

  await page.getByRole('cell', { name: 'Account' }).click();
  await page.getByRole('cell', { name: 'Balance*' }).click();
  await page.getByRole('cell', { name: 'Available Amount' }).click();
  await page.getByRole('cell', { name: '*Balance includes deposits' }).click();
});
