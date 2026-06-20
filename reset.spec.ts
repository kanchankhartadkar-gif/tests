import { test, expect } from '@playwright/test';

test('Reset Search User in Orange HRM Demo application', async ({ page }) => {

  // Open application
  await page.goto(
    'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login',
    {
      waitUntil: 'domcontentloaded',
      timeout: 60000
    }
  );

  // Login
  await page.locator('input[name="username"]').fill('Admin');

  await page.locator('input[name="password"]').fill('admin123');

  await page.getByRole('button', { name: 'Login' }).click();

  // Admin page
  await page.getByRole('link', { name: 'Admin' }).click();

  // Wait for page
  await expect(page.locator('h5')).toHaveText('System Users');

  // Username field
  const usernameInput = page.locator(
    '//label[text()="Username"]/ancestor::div[contains(@class,"oxd-input-group")]//input'
  );

  // Search user
  await usernameInput.fill('TestUser123');

  await page.getByRole('button', { name: 'Search' }).click();

  // Reset
  await page.getByRole('button', { name: 'Reset' }).click();

  // Verify cleared
  await expect(usernameInput).toHaveValue('');

});