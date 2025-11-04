import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';

test('test', async ({ page }) => {
  // Register successfully
  await page.goto('https://parabank.parasoft.com/parabank/index.htm');
  await page.getByRole('link', { name: 'Register' }).click();

  await page.getByRole('heading', { name: 'Signing up is easy!' }).click();
  await page.getByText('If you have an account with').click();
  await page.locator('[id="customer.firstName"]').click();
  await page.locator('[id="customer.firstName"]').fill('Sam');
  await page.locator('[id="customer.lastName"]').click();
  await page.locator('[id="customer.lastName"]').fill('Smith');
  await page.locator('[id="customer.address.street"]').click();
  await page.locator('[id="customer.address.street"]').click();
  await page.locator('[id="customer.address.street"]').fill('24, Island');
  await page.locator('[id="customer.address.city"]').click();
  await page.locator('[id="customer.address.city"]').fill('Ikeja');
  await page.locator('[id="customer.address.state"]').click();
  await page.locator('[id="customer.address.state"]').fill('Lagos');
  await page.locator('[id="customer.address.zipCode"]').click();
  await page.locator('[id="customer.address.zipCode"]').fill('123456');
  await page.locator('[id="customer.phoneNumber"]').click();
  await page.locator('[id="customer.phoneNumber"]').fill('07023456876');
  await page.locator('[id="customer.ssn"]').click();
  await page.locator('[id="customer.ssn"]').fill('123');
  await page.locator('[id="customer.username"]').click();
  const randomUsername = faker.internet.username();
//await page.fill('#username', randomUsername);
   await page.locator('[id="customer.username"]').fill(randomUsername);


  await page.locator('[id="customer.password"]').click();
  await page.locator('[id="customer.password"]').click();
  await page.locator('[id="customer.password"]').fill('Sammy@1234');
  await page.locator('#repeatedPassword').click();
  await page.locator('#repeatedPassword').fill('Sammy@1234');
  await page.getByRole('button', { name: 'Register' }).click();

  await expect(page).toHaveURL(/register/);

 await expect(page.getByText('Your account was created successfully. You are now logged in.')).toBeVisible();
await expect(page.getByText('Welcome Sam Smith')).toBeVisible();


  await page.getByRole('heading', { name: 'Account Services' }).click();
  await page.getByText('Welcome Sam Smith').click();

});

