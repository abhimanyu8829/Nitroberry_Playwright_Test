import { test, expect } from '@playwright/test';

test.describe('Storage', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://cockpit.nitroberry.com/dashboard');
    await page.getByRole('link', { name: 'Storage' }).click();
    await page.waitForLoadState('networkidle');
  });

  test('storage page loads', async ({ page }) => {
    await expect(page).toHaveURL(/storage/i);
  });
});

test.describe('Support', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://cockpit.nitroberry.com/dashboard');
    await page.getByRole('link', { name: 'Support' }).click();
    await page.waitForLoadState('networkidle');
  });

  test('support page loads', async ({ page }) => {
    await expect(page).toHaveURL(/support/i);
  });
});

test.describe('Announcements', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://cockpit.nitroberry.com/dashboard');
    await page.getByRole('link', { name: 'Announcements' }).click();
    await page.waitForLoadState('networkidle');
  });

  test('announcements page loads', async ({ page }) => {
    await expect(page).toHaveURL(/announcement/i);
  });

  test('has create announcement button', async ({ page }) => {
    const btn = page.getByRole('button', { name: /add|create|new/i });
    await expect(btn).toBeVisible();
  });

  test('announcement list or empty state is shown', async ({ page }) => {
    const list = page.locator('[class*="announcement"], table, [class*="list"]');
    const empty = page.getByText(/no announcement|no data|empty/i);
    expect((await list.count()) > 0 || (await empty.count()) > 0).toBeTruthy();
  });
});

test.describe('Audit Log', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://cockpit.nitroberry.com/dashboard');
    await page.getByRole('link', { name: 'Audit Log' }).click();
    await page.waitForLoadState('networkidle');
  });

  test('audit log page loads', async ({ page }) => {
    await expect(page).toHaveURL(/audit/i);
  });

  test('audit log table has entries', async ({ page }) => {
    const rows = page.locator('table tbody tr, [class*="log-row"], [class*="entry"]');
    await expect(rows.first()).toBeVisible({ timeout: 10000 });
  });

  test('has date or search filter', async ({ page }) => {
    const filter = page
      .getByRole('searchbox')
      .or(page.getByPlaceholder(/search|filter/i))
      .or(page.locator('[type="date"]'));
    await expect(filter.first()).toBeVisible();
  });
});

test.describe('Usage Analytics', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://cockpit.nitroberry.com/dashboard');
    await page.getByRole('link', { name: 'Usage Analytics' }).click();
    await page.waitForLoadState('networkidle');
  });

  test('usage analytics page loads', async ({ page }) => {
    await expect(page).toHaveURL(/usage|analytic/i);
  });

  test('shows chart or metric cards', async ({ page }) => {
    const content = page.locator(
      'canvas, svg[class*="chart"], [class*="metric"], [class*="stat"], [class*="card"]'
    );
    await expect(content.first()).toBeVisible({ timeout: 10000 });
  });
});
