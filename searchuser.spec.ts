import {test, expect} from '@playwright/test';
//Test : Search User in Orange HRM Demo application
test('Search User in Orange HRM Demo application', async ({ page }) => {    
    await page.goto('https://opensource-demo.orangehrmlive.com/');  
    // Login
    await page.locator('input[name="username"]').fill('Admin');
    await page.locator('input[name="password"]').fill('admin123');
    await page.locator('button[type="submit"]').click();
    // Wait for dashboard
    await page.waitForURL('**/dashboard/**');
    // Open Admin menu
    await page.getByRole('link', { name: 'Admin' }).click();
    // Wait for user management page
    await page.waitForURL('**/admin/viewSystemUsers/**');
    // Search for user
    await page.locator('input[placeholder="Search by Username"]').fill('TestUser123');
    await page.getByRole('button', { name: 'Search' }).click();
    // Wait for search results
    await page.waitForSelector('table tbody tr');
    // Verify user is found
    const userRow = page.locator('table tbody tr').filter({ hasText: 'TestUser123' });
    await expect(userRow).toBeVisible();
});