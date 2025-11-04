import { test, expect } from '@playwright/test';

test.only('login-page', async ({ page }) => {
//Locations Page
  await page.goto('https://parabank.parasoft.com/parabank/index.htm');

  await page.locator('#headerPanel').getByRole('link', { name: 'Locations' }).click();
  await expect(page).toHaveURL(/solutions/);
  await page.getByText('Solutions').nth(4).click();
  await page.getByRole('heading', { name: 'The Parasoft Continuous' }).click();
});