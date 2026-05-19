import { test, expect } from '@playwright/test';

test.describe('Clients Page', () => {
  test('should display clients and trigger detect OS', async ({ page }) => {
    // Mock the wifi scan API which clients page uses (based on src/app/clients/page.tsx)
    // Actually the page uses /api/recon/wifi which returns { clients: [] } but in the code it says data?.clients
    await page.route('/api/recon/wifi', async route => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          clients: [
            { hostname: 'android-phone', ip: '192.168.8.145', mac: '00:11:22:33:44:55' }
          ]
        }),
      });
    });

    await page.route('/api/recon/os-detect', async route => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ os: 'Android 13' }),
      });
    });

    await page.goto('/clients');
    
    await expect(page.getByText('android-phone')).toBeVisible();
    await expect(page.getByText('192.168.8.145')).toBeVisible();

    // Trigger Detect OS
    await page.getByTitle('Detect OS').click();
    
    // Check if OS updated
    await expect(page.getByText('Android 13')).toBeVisible();
  });
});
