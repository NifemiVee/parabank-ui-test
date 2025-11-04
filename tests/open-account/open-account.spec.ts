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


  await page.getByRole('link', { name: 'Open New Account' }).click();

  
  await expect(page).toHaveURL(/openaccount/);

  await page.getByText('What type of Account would').click();
  await page.locator('#type').selectOption('1');
  await page.locator('#type').selectOption('0');
  await page.getByRole('button', { name: 'Open New Account' }).click();


});
