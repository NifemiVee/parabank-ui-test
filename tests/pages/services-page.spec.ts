import { test, expect } from '@playwright/test';

test.only('login-page', async ({ page }) => {
  await page.goto('https://parabank.parasoft.com/parabank/index.htm');
  // Services Page
  await page.locator('#headerPanel').getByRole('link', { name: 'Services' }).click();
  await expect(page).toHaveURL(/services/);
    await page.getByText('Bookstore services:').click();
  await page.getByText('Available ParaBank SOAP').click();
  await page.getByText('Available RESTful services:').click();
});