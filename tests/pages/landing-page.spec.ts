import { test, expect } from '@playwright/test';

test.only('login-page', async ({ page }) => {
  await page.goto('https://parabank.parasoft.com/parabank/index.htm');

  // landing Page
  await expect(page).toHaveURL(/parabank/);
  await page.getByRole('img', { name: 'ParaBank' }).click();
  await page.getByText('Experience the difference').click();
  await page.goto('https://parabank.parasoft.com/parabank/index.htm');
  await page.getByText('Solutions About Us Services Products Locations Admin Page home about contact').click();
  await page.getByRole('link', { name: 'Forgot login info?' }).click();
  await page.getByRole('link', { name: 'Register' }).click();
  await page.getByRole('button', { name: 'Log In' }).click();
  await page.locator('input[name="username"]').click();
  await page.getByText('Username', { exact: true }).click();
  await page.getByText('Password', { exact: true }).click();
  await page.locator('input[name="password"]').click();
  await page.getByRole('heading', { name: 'Customer Login' }).click();
  await page.goto('https://parabank.parasoft.com/parabank/index.htm');


  //Solutions
  await page.getByText('Solutions').click();

});