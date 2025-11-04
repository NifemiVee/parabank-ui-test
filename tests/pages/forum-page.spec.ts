import { test, expect } from '@playwright/test';

test.only('login-page', async ({ page }) => {
  await page.goto('https://parabank.parasoft.com/parabank/index.htm');
//Forum Page
  await page.getByRole('link', { name: 'Forum' }).click();
  await expect(page).toHaveURL(/forums/);
});