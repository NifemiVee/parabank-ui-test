import { test, expect } from '@playwright/test';

test.only('login-page', async ({ page }) => {
  //Admin Page
  await page.goto('https://parabank.parasoft.com/parabank/index.htm');
  await page.getByRole('link', { name: 'Admin Page' }).click();
  await expect(page).toHaveURL(/admin/);
 await page.getByRole('heading', { name: 'Administration' }).click();
  await page.getByRole('heading', { name: 'Database' }).click();
  await page.getByRole('heading', { name: 'Data Access Mode' }).click();
  await page.getByRole('heading', { name: 'Application Settings' }).click();
  await page.getByRole('heading', { name: 'Web Service' }).click();
  await page.getByRole('button', { name: 'Submit' }).click();

});