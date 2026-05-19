import { test, expect } from '@playwright/test';

test.describe('Attack Wizards', () => {
  test('should complete deauth wizard', async ({ page }) => {
    await page.goto('/attacks/deauth');
    
    // Step 1: Target
    await expect(page.getByText('Step 1: Select Target')).toBeVisible();
    const targetInput = page.getByPlaceholder('e.g. 192.168.1.50');
    await targetInput.fill('00:11:22:33:44:55');
    await page.getByRole('button', { name: 'Next' }).click();

    // Step 2: Intensity
    await expect(page.getByText('Step 2: Attack Intensity')).toBeVisible();
    await page.locator('#packets').fill('50');
    await page.locator('#reason').selectOption('4');
    
    // Launch
    const launchButton = page.getByRole('button', { name: 'Launch Attack' });
    await expect(launchButton).toBeVisible();
    // We don't want to actually trigger a shell command in E2E if we can avoid it, 
    // but clicking it should at least not crash.
    await launchButton.click();
  });
});
