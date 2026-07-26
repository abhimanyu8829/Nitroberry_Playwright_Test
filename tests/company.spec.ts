import { test, expect } from '@playwright/test';

test.describe('Company', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://cockpit.nitroberry.com/dashboard');
    await page.getByRole('link', { name: 'Company' }).click();
    await page.waitForLoadState('domcontentloaded');
    await page.waitForURL(/company/, { timeout: 15000 });
  });

  test('company page loads', async ({ page }) => {
    await expect(page).toHaveURL(/company/);
    await expect(page.getByRole('heading', { name: 'Company', exact: true })).toBeVisible();
  });

  test('company details form or info is visible', async ({ page }) => {
    const content = page.locator('[class*="company"], form, [class*="card"], [class*="detail"]');
    await expect(content.first()).toBeVisible();
  });
});

test.describe('Facility', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://cockpit.nitroberry.com/dashboard');
    await page.getByRole('link', { name: 'Facility' }).click();
    await page.waitForLoadState('domcontentloaded');
    await page.waitForURL(/site/, { timeout: 15000 });
  });

  test('facility page loads', async ({ page }) => {
    await expect(page).toHaveURL(/cockpit\.nitroberry\.com\/site/);
  });

  test('facility content is visible', async ({ page }) => {
    const content = page.locator('table, [class*="list"], [class*="card"], [class*="site"]');
    await expect(content.first()).toBeVisible();
  });
});

test.describe('Subscription', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://cockpit.nitroberry.com/dashboard');
    await page.getByRole('link', { name: 'Subscription' }).click();
    await page.waitForLoadState('domcontentloaded');
    await page.waitForURL(/plan/, { timeout: 15000 });
  });

  test('subscription page loads', async ({ page }) => {
    await expect(page).toHaveURL(/cockpit\.nitroberry\.com\/plan/);
  });

  test('subscription plan info is visible', async ({ page }) => {
    const content = page.locator('[class*="plan"], [class*="subscription"], [class*="card"]');
    await expect(content.first()).toBeVisible();
  });
});