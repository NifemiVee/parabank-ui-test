import { test, expect } from '@playwright/test';

test.only('login-page', async ({ page }) => {
  await page.goto('https://parabank.parasoft.com/parabank/index.htm');

  // landing Page
  await expect(page).toHaveURL(/parabank/);
  await page.getByRole('img', { name: 'ParaBank' }).click();
  await page.getByText('Experience the difference').click();
  await page.goto('https://parabank.parasoft.com/parabank/index.htm');
  await page.getByText('Solutions About Us Services Products Locations Admin Page home about contact').click();
  await page.getByRole('link', { name: 'Forgot login info?' }).click();
  await page.getByRole('link', { name: 'Register' }).click();
  await page.getByRole('button', { name: 'Log In' }).click();
  await page.locator('input[name="username"]').click();
  await page.getByText('Username', { exact: true }).click();
  await page.getByText('Password', { exact: true }).click();
  await page.locator('input[name="password"]').click();
  await page.getByRole('heading', { name: 'Customer Login' }).click();
  await page.goto('https://parabank.parasoft.com/parabank/index.htm');


  //Solutions
  await page.getByText('Solutions').click();


  // About Us Page
  await page.locator('#headerPanel').getByRole('link', { name: 'About Us' }).click();   //about us link
  await page.getByRole('link', { name: 'about', exact: true }).click();  //about icon
  await expect(page).toHaveURL(/about/);
  await page.getByRole('heading', { name: 'ParaSoft Demo Website' }).click();
  await page.getByText('ParaBank is a demo site used').click();
  await page.getByText('In other words: ParaBank is').click();
  await page.getByText('For more information about').click();

  //contact Page
  await page.getByRole('link', { name: 'contact', exact: true }).click();   //contact icon
  await page.getByRole('link', { name: 'Contact Us' }).click();   //contact us link
  await expect(page).toHaveURL(/contact/);



  // Services Page
  await page.locator('#headerPanel').getByRole('link', { name: 'Services' }).click();
  await expect(page).toHaveURL(/services/);
    await page.getByText('Bookstore services:').click();
  await page.getByText('Available ParaBank SOAP').click();
  await page.getByText('Available RESTful services:').click();

  // Products Page
  await page.locator('#headerPanel').getByRole('link', { name: 'Products' }).click();
  await expect(page).toHaveURL(/products/);
  await page.getByText('PRODUCTS', { exact: true }).click();
  await page.getByRole('heading', { name: 'Innovative and Intelligent' }).click();

//Locations Page
  await page.goto('https://parabank.parasoft.com/parabank/index.htm');

  await page.locator('#headerPanel').getByRole('link', { name: 'Locations' }).click();
  await expect(page).toHaveURL(/solutions/);
  await page.getByText('Solutions').nth(4).click();
  await page.getByRole('heading', { name: 'The Parasoft Continuous' }).click();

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
  
//Forum Page
  await page.getByRole('link', { name: 'Forum' }).click();
  await expect(page).toHaveURL(/forums/);


//Site Map Page
  await page.goto('https://parabank.parasoft.com/parabank/index.htm');
  await page.getByText('Site Map').click();
  await expect(page).toHaveURL(/sitemap/);
});