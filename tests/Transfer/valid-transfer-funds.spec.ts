import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://parabank.parasoft.com/parabank/index.htm');
  await page.locator('input[name="username"]').click();
  await page.locator('input[name="username"]').fill('john');
  await page.locator('input[name="password"]').click();
  await page.locator('input[name="password"]').fill('demo');
  await page.getByRole('button', { name: 'Log In' }).click();

// Valid Transfer Funds
    await page.getByRole('link', { name: 'Transfer Funds' }).click();
      await expect(page).toHaveURL(/transfer/);
    await page.getByRole('heading', { name: 'Transfer Funds' }).click();
    await page.getByText('Amount:').click();
    await page.locator('#amount').click();
    await page.locator('#amount').fill('5');
    // Wait for dropdowns
// await page.waitForSelector('#fromAccountId option');
// await page.waitForSelector('#toAccountId option');

// Collect options
const fromOptions = await page.locator('#fromAccountId option').all();
const toOptions = await page.locator('#toAccountId option').all();

// Extract only non-null values (type-safe)
const fromAccountValues = (await Promise.all(fromOptions.map(o => o.getAttribute('value'))))
  .filter((v): v is string => !!v);

const toAccountValues = (await Promise.all(toOptions.map(o => o.getAttribute('value'))))
  .filter((v): v is string => !!v);

// if (!fromAccountValues.length || !toAccountValues.length) {
//   throw new Error('No accounts found!');
// }

// Pick dynamically
const fromAccount = fromAccountValues[0];
const toAccount = toAccountValues.find(v => v !== fromAccount) || fromAccount;

// Select dynamically
await page.locator('#fromAccountId').selectOption({ value: fromAccount });
await page.locator('#toAccountId').selectOption({ value: toAccount });

console.log(`Selected From: ${fromAccount}, To: ${toAccount}`);

    // await page.locator('#fromAccountId').selectOption('12345');
    // await page.locator('#toAccountId').selectOption('12456');
    await page.getByRole('button', { name: 'Transfer' }).click();
    await page.getByRole('heading', { name: 'Transfer Complete!' }).click();
    await page.getByText('$5.00 has been transferred').click();
    await page.getByText('See Account Activity for more').click();
    
});