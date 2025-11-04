import { test, expect } from '@playwright/test';

test.only('login-page', async ({ page }) => {
  await page.goto('https://parabank.parasoft.com/parabank/index.htm');
  //contact Page
  await page.getByRole('link', { name: 'contact', exact: true }).click();   //contact icon
  await page.getByRole('link', { name: 'Contact Us' }).click();   //contact us link
  await expect(page).toHaveURL(/contact/);

});