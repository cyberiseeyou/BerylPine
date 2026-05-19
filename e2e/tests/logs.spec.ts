import { test, expect } from '@playwright/test';

test.describe('Logs Page', () => {
  test('should display log entries and allow clearing', async ({ page }) => {
    await page.goto('/logs');
    
    await expect(page.getByText('System Logs')).toBeVisible();
    
    // Wait for at least one mock log entry to appear
    // Mock logs are added every 3 seconds in LogViewer.tsx
    await expect(page.locator('.font-mono >> text=]')).toBeVisible({ timeout: 10000 });

    const logLines = page.locator('.font-mono >> div');
    const initialCount = await logLines.count();
    expect(initialCount).toBeGreaterThan(0);

    // Clear logs
    await page.getByTitle('Clear').click();
    
    // Should show "Waiting for logs..."
    await expect(page.getByText('Waiting for logs...')).toBeVisible();
  });
});
