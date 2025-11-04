import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
    await page.goto('https://parabank.parasoft.com/parabank/index.htm');
  await page.getByRole('heading', { name: 'Customer Login' }).click();
  await page.getByText('Username').click();
  await page.locator('input[name="username"]').click();
  await page.locator('input[name="username"]').fill('john');
  await page.locator('input[name="password"]').click();
  await page.locator('input[name="password"]').fill('demo');
  await page.getByRole('button', { name: 'Log In' }).click();

            await page.getByRole('link', { name: 'Log out' }).click();
  await expect(page).toHaveURL(/ConnType/);
});
