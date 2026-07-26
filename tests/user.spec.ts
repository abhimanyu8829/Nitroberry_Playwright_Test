import { test, expect } from '@playwright/test';

test.describe('User', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://cockpit.nitroberry.com/dashboard');
    await page.waitForLoadState('domcontentloaded');
    await page.getByRole('link', { name: 'User' }).click();
    await expect(page).toHaveURL(/\/user/, { timeout: 20000 });
  });

  test('user page loads', async ({ page }) => {
    await expect(page).toHaveURL(/\/user/);
  });

  test('user list or table is visible', async ({ page }) => {
    const table = page.locator('table, [class*="list"], [class*="user-list"], [class*="grid"]');
    await expect(table.first()).toBeVisible();
  });

  test('has add/invite user button', async ({ page }) => {
    const btn = page.getByRole('button', { name: /add|invite|create|new/i });
    await expect(btn.first()).toBeVisible();
  });
});

test.describe('Group', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://cockpit.nitroberry.com/dashboard');
    await page.waitForLoadState('domcontentloaded');
    await page.getByRole('link', { name: 'Group' }).click();
    await expect(page).toHaveURL(/\/group/, { timeout: 20000 });
  });

  test('group page loads', async ({ page }) => {
    await expect(page).toHaveURL(/\/group/);
  });

  test('group list or empty state is visible', async ({ page }) => {
    const list = page.locator('table, [class*="list"], [class*="group"]');
    const empty = page.getByText(/no group|no data|empty/i);
    expect((await list.count()) > 0 || (await empty.count()) > 0).toBeTruthy();
  });

  test('has create group button', async ({ page }) => {
    const btn = page.getByRole('button', { name: /add|create|new/i });
    await expect(btn.first()).toBeVisible();
  });
});