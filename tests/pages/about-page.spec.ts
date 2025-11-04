import { test, expect } from '@playwright/test';

test.only('login-page', async ({ page }) => {
  await page.goto('https://parabank.parasoft.com/parabank/index.htm');
  // About Us Page
  await page.locator('#headerPanel').getByRole('link', { name: 'About Us' }).click();   //about us link
  await page.getByRole('link', { name: 'about', exact: true }).click();  //about icon
  await expect(page).toHaveURL(/about/);
  await page.getByRole('heading', { name: 'ParaSoft Demo Website' }).click();
  await page.getByText('ParaBank is a demo site used').click();
  await page.getByText('In other words: ParaBank is').click();
  await page.getByText('For more information about').click();
});