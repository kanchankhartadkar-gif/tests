import {test, expect} from '@playwright/test';
//Test : Add User in Orange HRM Demo application
test('Add User in Orange HRM Demo application', async ({ page }) => {

  await page.goto('https://opensource-demo.orangehrmlive.com/');

  // Login
  await page.locator('input[name="username"]').fill('Admin');
  await page.locator('input[name="password"]').fill('admin123');
  await page.locator('button[type="submit"]').click();

 // Wait for dashboard
  await page.waitForURL('**/dashboard/**');

  // Open Admin menu
  await page.getByRole('link', { name: 'Admin' }).click();

  // Click Add button
  await page.getByRole('button', { name: 'Add' }).click();

  // Wait for form
  await page.waitForSelector('input[placeholder="Type for hints..."]');
  //user role
  // Click User Role dropdown
await page.locator('.oxd-select-text').nth(0).click();

// Select Admin
await page.getByRole('option', { name: 'Admin' }).click();

  // Employee Name
  await page.locator('input[placeholder="Type for hints..."]').fill('Rohit Kumar');
// Wait for dropdown suggestion
  await page.waitForTimeout(2000);

  // Select suggestion
  //await page.keyboard.press('ArrowDown');
  //await page.keyboard.press('Enter');
  //status
  // Open Status dropdown
await page.locator('.oxd-select-text').nth(1).click();

// Select Enabled
await page.getByText('Enabled').click();

  // Username
  //await page.locator('div').filter({ hasText: /^Username$/ }).locator('..').locator('input').fill('TestUser123');
await page.getByRole('textbox').nth(2).fill('kan123');
// Password
await page.locator(
  '//label[text()="Password"]/ancestor::div[contains(@class,"oxd-input-group")]//input'
).fill('Admin@123');

// Confirm Password
await page.locator(
  '//label[text()="Confirm Password"]/ancestor::div[contains(@class,"oxd-input-group")]//input'
).fill('Admin@123');
//save
await page.getByRole('button', { name: 'Save' }).click();
}

);

