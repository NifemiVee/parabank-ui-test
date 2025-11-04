import { test, expect } from '@playwright/test';

test.only('login-page', async ({ page }) => {
  await page.goto('https://parabank.parasoft.com/parabank/index.htm');
  // Products Page
  await page.locator('#headerPanel').getByRole('link', { name: 'Products' }).click();
  await expect(page).toHaveURL(/products/);
  await page.getByText('PRODUCTS', { exact: true }).click();
  await page.getByRole('heading', { name: 'Innovative and Intelligent' }).click();
});