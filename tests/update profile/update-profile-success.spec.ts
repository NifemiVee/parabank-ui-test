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

//update profile success
  await page.getByRole('link', { name: 'Update Contact Info' }).click();
   await expect(page).toHaveURL(/updateprofile/);
  await page.locator('[id="customer.firstName"]').click();
  await page.locator('[id="customer.firstName"]').fill('John');
  await page.locator('[id="customer.lastName"]').click();
  await page.locator('[id="customer.lastName"]').fill('Smith');
  await page.locator('[id="customer.address.street"]').click();
  await page.locator('[id="customer.address.street"]').fill('island way');
  await page.locator('[id="customer.address.city"]').click();
  await page.locator('[id="customer.address.city"]').fill('New York');
  await page.locator('[id="customer.address.state"]').click();
  await page.locator('[id="customer.address.state"]').fill('Lagos');
  await page.locator('[id="customer.address.zipCode"]').click();
  await page.locator('[id="customer.address.zipCode"]').fill('3456');
 // await page.getByRole('cell', { name: '-447-4000' }).click();
  await page.locator('[id="customer.phoneNumber"]').fill('08123478908');
  await page.getByRole('button', { name: 'Update Profile' }).click();
  await page.getByRole('heading', { name: 'Profile Updated' }).click();
  
  
});