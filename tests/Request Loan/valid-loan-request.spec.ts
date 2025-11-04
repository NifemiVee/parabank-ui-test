import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://parabank.parasoft.com/parabank/index.htm');
  await page.locator('input[name="username"]').click();
  await page.locator('input[name="username"]').fill('john');
  await page.locator('input[name="password"]').click();
  await page.locator('input[name="password"]').fill('demo');
  await page.getByRole('button', { name: 'Log In' }).click();


  //Valid loan request

    await page.getByRole('link', { name: 'Request Loan' }).click();
     await expect(page).toHaveURL(/requestloan/);
    await page.locator('#amount').click();
    await page.locator('#amount').fill('4');
    await page.locator('#downPayment').click();
    await page.locator('#downPayment').fill('50');
    await page.getByRole('button', { name: 'Apply Now' }).click();
    await page.getByRole('heading', { name: 'Loan Request Processed' }).click();
    await page.getByRole('cell', { name: 'Status:' }).click();
    await page.getByRole('cell', { name: 'Approved' }).click();
    await page.getByText('Congratulations, your loan').click();
    await page.getByText('Your new account number:').click();
    await page.getByRole('link', { name: 'Accounts Overview' }).click();
    await page.getByRole('heading', { name: 'Accounts Overview' }).click();
    // await page.getByRole('link', { name: '14343' }).click();
    await page.goto('https://parabank.parasoft.com/parabank/activity.htm?id=19560');
    await page.getByRole('link', { name: 'Accounts Overview' }).click();
    await page.getByText('Accounts Overview Account').click();

  
});