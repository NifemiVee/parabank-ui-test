import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://parabank.parasoft.com/parabank/overview.htm');
  await page.locator('input[name="username"]').fill('john');
  await page.getByText('Password').click();
  await page.locator('input[name="password"]').click();
  await page.locator('input[name="password"]').fill('demo');
  await page.getByRole('button', { name: 'Log In' }).click();
 
  //Invalid payee details (Bills payment)

  await page.getByRole('link', { name: 'Bill Pay' }).click();
  await page.locator('input[name="payee.name"]').click();
  await page.locator('input[name="payee.address.street"]').click();
  await page.locator('input[name="payee.address.city"]').click();
  await page.locator('input[name="payee.address.state"]').click();
  await page.locator('input[name="payee.address.zipCode"]').click();
  await page.locator('input[name="payee.phoneNumber"]').click();
  await page.locator('input[name="payee.accountNumber"]').click();
  await page.locator('input[name="amount"]').click();
  await page.getByRole('button', { name: 'Send Payment' }).click();
  await page.getByText('Payee name is required.').click();
  await page.getByText('Address is required.').click();
  await page.getByText('City is required.').click();
  await page.getByText('State is required.').click();
  await page.getByText('Zip Code is required.').click();
  await page.getByText('Phone number is required.').click();
  await page.getByText('Account number is required. Please enter a valid number.', { exact: true }).click();
  await page.locator('#validationModel-verifyAccount-empty').click();
  await page.getByRole('cell', { name: 'The amount cannot be empty.' }).click();

});