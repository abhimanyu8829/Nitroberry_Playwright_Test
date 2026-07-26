import { test, expect } from '@playwright/test';

test.describe('Job Title', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://cockpit.nitroberry.com/dashboard');
    await page.getByRole('link', { name: 'Job Title' }).click();
    await page.waitForLoadState('networkidle');
  });

  test('job title page loads', async ({ page }) => {
    await expect(page).toHaveURL(/job/i);
  });

  test('job title list is visible', async ({ page }) => {
    const list = page.locator('table, [class*="list"], [class*="job"]');
    await expect(list.first()).toBeVisible();
  });

  test('has create job title button', async ({ page }) => {
    const btn = page.getByRole('button', { name: /add|create|new/i });
    await expect(btn).toBeVisible();
  });
});

test.describe('Department', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://cockpit.nitroberry.com/dashboard');
    await page.getByRole('link', { name: 'Department' }).click();
    await page.waitForLoadState('networkidle');
  });

  test('department page loads', async ({ page }) => {
    await expect(page).toHaveURL(/department/i);
  });

  test('department list is visible', async ({ page }) => {
    const list = page.locator('table, [class*="list"], [class*="department"]');
    await expect(list.first()).toBeVisible();
  });

  test('has create department button', async ({ page }) => {
    const btn = page.getByRole('button', { name: /add|create|new/i });
    await expect(btn).toBeVisible();
  });
});
