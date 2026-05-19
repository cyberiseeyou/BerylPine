import { test, expect } from '@playwright/test';

test.describe('Pineapple UI Basic Flows', () => {
  test('should load dashboard with widgets', async ({ page }) => {
    await page.goto('/');
    
    // Check if dashboard widgets are visible
    await expect(page.getByText('System Health')).toBeVisible();
    await expect(page.getByText('Clients Summary')).toBeVisible();
    await expect(page.getByText('Active Attacks')).toBeVisible();
    await expect(page.getByText('Recent Logs')).toBeVisible();
  });

  test('should navigate to clients page', async ({ page }) => {
    await page.goto('/');
    await page.click('text=Clients');
    await expect(page.url()).toContain('/clients');
    await expect(page.getByRole('heading', { name: 'Connected Clients' })).toBeVisible();
  });

  test('should navigate to settings page', async ({ page }) => {
    await page.goto('/');
    await page.click('text=Settings');
    await expect(page.url()).toContain('/settings');
    await expect(page.getByText('System Settings')).toBeVisible();
  });

  test('should toggle dark mode', async ({ page }) => {
    await page.goto('/');
    const html = page.locator('html');
    
    // Initial state check - assuming it starts light or dark based on system
    const isDarkInitial = await html.evaluate(el => el.classList.contains('dark'));
    
    // Click theme toggle - assuming FiSun or FiMoon is used in ThemeToggle
    // We can use the button's class or title if available, but let's try finding the button
    const toggleButton = page.locator('button').filter({ has: page.locator('svg') }).last(); // Usually top right
    await toggleButton.click();
    
    const isDarkAfter = await html.evaluate(el => el.classList.contains('dark'));
    expect(isDarkAfter).not.toBe(isDarkInitial);
  });
});
