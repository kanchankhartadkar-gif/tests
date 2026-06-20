import { test, expect } from '@playwright/test';
//Test : Login to Orange HRM Demo application 
test('Login to Orange HRM Demo application', async ({ page }) => {
  // Navigate to the Orange HRM Demo application
  await page.goto('https://opensource-demo.orangehrmlive.com/');                                    
    // Enter username
  await page.locator('[placeholder="Username"]').fill('Admin');
    // Enter password
  await page.locator('[placeholder="Password"]').fill('admin123');
    // Click the login button
  await page.locator('button[type="submit"]').click();
    // Verify that the dashboard page is displayed after successful login
  await expect(page.locator('h6.oxd-text--h6')).toHaveText('Dashboard');
});