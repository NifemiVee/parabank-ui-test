import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  // Recording...await page.goto('https://parabank.parasoft.com/parabank/overview.htm');
  //account overview
  await page.goto('https://parabank.parasoft.com/parabank/overview.htm');
  await page.locator('input[name="username"]').fill('john');
  await page.getByText('Password').click();
  await page.locator('input[name="password"]').click();
  await page.locator('input[name="password"]').fill('demo');
  await page.getByRole('button', { name: 'Log In' }).click();

  //empty input update profile
  await page.getByRole('link', { name: 'Update Contact Info' }).click();
  await page.locator('[id="customer.firstName"]').click();
  await page.locator('[id="customer.firstName"]').fill('');
  await page.locator('[id="customer.lastName"]').click();
  await page.locator('[id="customer.lastName"]').fill('');
  await page.locator('[id="customer.address.street"]').click();
  await page.locator('[id="customer.address.street"]').fill('');
  await page.locator('[id="customer.address.city"]').click();
  await page.locator('[id="customer.address.city"]').fill('');
  await page.locator('[id="customer.address.state"]').click();
  await page.locator('[id="customer.address.state"]').fill('');
  await page.locator('[id="customer.address.zipCode"]').click();
  await page.locator('[id="customer.address.zipCode"]').fill('');
  // await page.getByRole('cell', { name: '-447-4000' }).click();
  await page.locator('[id="customer.phoneNumber"]').fill('');
  await page.getByRole('button', { name: 'Update Profile' }).click();

  await page.getByText('State is required.').click();
  await page.getByText('Zip Code is required.').click();


});