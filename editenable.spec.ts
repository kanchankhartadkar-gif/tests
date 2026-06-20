import { test, expect } from '@playwright/test';

test('Edit Enable Search User in Orange HRM Demo application', async ({ page }) => {

  // Open app
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login',
    {
      waitUntil: 'commit',
      timeout: 60000
    }
  );

  // Login
  await page.locator('input[name="username"]').fill('Admin');

  await page.locator('input[name="password"]').fill('admin123');

  await page.getByRole('button', { name: 'Login' }).click();

  // Open Admin
  await page.getByRole('link', { name: 'Admin' }).click();

  // Verify System Users page
  await expect(page.locator('h5')).toHaveText('System Users');

  // Username search field
  const usernameInput = page.locator(
    '//label[text()="Username"]/ancestor::div[contains(@class,"oxd-input-group")]//input'
  );

  // Search user
  await usernameInput.fill('QA Tester');

  await page.getByRole('button', { name: 'Search' }).click();

  // Wait for results
  await page.locator('.oxd-table-card').first().waitFor();

  // Click Edit button properly
  await page.locator('button:has(i.bi-pencil-fill)').first().click();

  // Wait for page load
  await page.waitForLoadState('networkidle');

  // Verify Edit page
  //await expect(page.locator('h6')).toHaveText('Edit User');
await expect(
  page.getByRole('heading', { name: 'Edit User' })
).toHaveText('Edit User');
  // Verify Username field enabled
  await expect(
    page.locator(
      '//label[text()="Username"]/ancestor::div[contains(@class,"oxd-input-group")]//input'
    )
  ).toBeEnabled();
  //change status to disabled
 // Status dropdown
  const statusDropdown = page.locator('.oxd-select-text').nth(1);

  // Open dropdown
  await statusDropdown.click();

  // Select Disabled
  await page.getByText('Disabled').click();

  // Save
  await page.getByRole('button', { name: 'Save' }).click();

  // Verify success message
  await expect(
    page.locator('.oxd-toast-content')
  ).toContainText('Success');



});