import { test, expect } from '@playwright/test';

test.describe('Rogue AP Management', () => {
  test('should open SSID modal and create new SSID', async ({ page }) => {
    await page.goto('/rogue');
    
    // Open modal
    await page.getByRole('button', { name: 'Add New SSID' }).click();
    await expect(page.getByText('Add New SSID')).toBeVisible();

    // Fill SSID
    await page.locator('#ssid').fill('Test_Honeypot');
    
    // Toggle encryption
    await page.locator('#encryption').selectOption('WPA2');
    await expect(page.locator('#password')).toBeVisible();
    await page.locator('#password').fill('password123');

    // Submit
    await page.getByRole('button', { name: 'Create SSID' }).click();
    
    // Modal should close
    await expect(page.getByText('Add New SSID')).not.toBeVisible();
  });
});
