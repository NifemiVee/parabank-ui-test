import { test, expect } from '@playwright/test';

test.only('test', async ({ page }) => {

  //login successfully
  await page.goto('https://parabank.parasoft.com/parabank/index.htm');
  await page.getByRole('heading', { name: 'Customer Login' }).click();
  await page.getByText('Username').click();
  await page.locator('input[name="username"]').click();
  await page.locator('input[name="username"]').fill('Sammy');
  await page.locator('input[name="password"]').click();
  await page.locator('input[name="password"]').fill('Sammy@1234');
  await page.getByRole('button', { name: 'Log In' }).click();

  //login with invalid credentials

  await page.goto('https://parabank.parasoft.com/parabank/index.htm');
  await page.locator('input[name="password"]').click();
  await page.locator('input[name="password"]').fill('sam@1234');
  await page.getByRole('button', { name: 'Log In' }).click();
  await page.getByRole('heading', { name: 'Error!' }).click();
  await page.getByText('The username and password could not be verified.').click();
  await page.goto('https://parabank.parasoft.com/parabank/index.htm');
});