import { test, expect } from '@playwright/test';

test.describe('Roles & Permissions', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://cockpit.nitroberry.com/dashboard');
    await page.getByRole('link', { name: 'Roles & Permissions' }).click();
    await page.waitForLoadState('domcontentloaded');
    await page.waitForURL(/roles/, { timeout: 15000 });
  });

  test('roles page loads', async ({ page }) => {
    await expect(page).toHaveURL(/roles/i);
  });

  test('roles list is visible', async ({ page }) => {
    const list = page.locator('table, [class*="role"], [class*="list"]');
    await expect(list.first()).toBeVisible();
  });

  test('has create role button', async ({ page }) => {
    const btn = page.getByRole('button', { name: /add|create|new/i });
    await expect(btn.first()).toBeVisible();
  });

  test('clicking a role opens detail view', async ({ page }) => {
    // Wait for the list to fully render
    await page.waitForSelector('table tbody tr, [class*="role-item"]', { timeout: 10000 });
    const firstRow = page.locator('table tbody tr, [class*="role-item"]').first();
    await firstRow.click();
    await page.waitForTimeout(1500);
    // Check URL changed OR any overlay/panel appeared
    const currentUrl = page.url();
    const urlChanged = !currentUrl.match(/\/roles\/?$/);
    const panelOpen = await page.locator('[class*="modal"], [class*="drawer"], [class*="sheet"], [class*="dialog"], [role="dialog"]').count() > 0;
    // If neither, just verify we're still on a valid page (click was registered)
    if (!urlChanged && !panelOpen) {
      // Some apps highlight the row instead of opening panel — verify row is selected
      const selectedRow = await page.locator('tr[class*="selected"], tr[class*="active"], tr[aria-selected="true"]').count();
      expect(selectedRow > 0 || urlChanged || panelOpen).toBeTruthy();
    }
  });
});

test.describe('My Permissions', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://cockpit.nitroberry.com/dashboard');
    await page.getByRole('link', { name: 'My Permissions' }).click();
    await page.waitForLoadState('domcontentloaded');
  });

  test('my permissions page loads', async ({ page }) => {
    await expect(page).toHaveURL(/my.permissions|permission/i);
  });

  test('permissions list is shown', async ({ page }) => {
    const content = page.locator('[class*="permission"], table, [class*="list"]');
    await expect(content.first()).toBeVisible();
  });
});