import { test, expect } from '@playwright/test';

test('Search User in Orange HRM Demo application', async ({ page }) => {

  // Open application
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

  // Login
  await page.locator('input[name="username"]').fill('Admin');
  await page.locator('input[name="password"]').fill('admin123');

  await page.getByRole('button', { name: 'Login' }).click();

  // Click Admin menu
  await page.getByRole('link', { name: 'Admin' }).click();

  // Wait for Admin page
  await expect(page.locator('h5')).toHaveText('System Users');

  // Locate username textbox properly
  const usernameInput = page.locator(
    '//label[text()="Username"]/parent::div/following-sibling::div/input'
  );

  await usernameInput.waitFor();

  // Search user
  await usernameInput.fill('Admin');

  // Click Search
  await page.getByRole('button', { name: 'Search' }).click();

});
