import { test, expect } from '@playwright/test';

test.only('login-page', async ({ page }) => {
//Site Map Page
  await page.goto('https://parabank.parasoft.com/parabank/index.htm');
  await page.getByText('Site Map').click();
  await expect(page).toHaveURL(/sitemap/);
});