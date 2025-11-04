import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';

test('test', async ({ page }) => {
//No input Register attempt
  await page.goto('https://parabank.parasoft.com/parabank/index.htm');
  await page.getByRole('link', { name: 'Register' }).click();
  await page.getByRole('heading', { name: 'Signing up is easy!' }).click();
  await page.getByText('If you have an account with').click();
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
  await page.locator('[id="customer.phoneNumber"]').click();
  await page.locator('[id="customer.phoneNumber"]').fill('');
  await page.locator('[id="customer.ssn"]').click();
  await page.locator('[id="customer.ssn"]').fill('');
  await page.locator('[id="customer.username"]').click();
   await page.locator('[id="customer.username"]').fill('');
  await page.locator('[id="customer.password"]').click();
  await page.locator('[id="customer.password"]').click();
  await page.locator('[id="customer.password"]').fill('');
  await page.locator('#repeatedPassword').click();
  await page.locator('#repeatedPassword').fill('');
  await page.getByRole('button', { name: 'Register' }).click();
await page.getByText('First name is required.').click();
await page.getByRole('cell', { name: 'Last name is required.' }).click();
await page.getByText('Address is required.').click();
await page.getByText('City is required.').click();
await page.getByText('State is required.').click();
await page.getByText('Zip Code is required.').click();
await page.getByText('Social Security Number is').click();
await page.getByText('Username is required.').click();
await page.getByRole('cell', { name: 'Password is required.' }).click();
await page.getByText('Password confirmation is').click();
});

