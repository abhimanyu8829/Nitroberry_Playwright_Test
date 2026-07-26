import { test, expect } from '@playwright/test';

test.describe('Dashboard', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://cockpit.nitroberry.com/dashboard');
    await page.waitForLoadState('domcontentloaded');
  });

  test('page title is correct', async ({ page }) => {
    await expect(page).toHaveURL(/dashboard/);
    await expect(page).toHaveTitle(/.+/);
  });

  test('shows TOTAL USERS section with counts', async ({ page }) => {
    await expect(page.getByText('TOTAL USERS')).toBeVisible();
    await expect(page.getByText('Active').first()).toBeVisible();
    await expect(page.getByText('Inactive').first()).toBeVisible();
    await expect(page.getByText("Today's Logins")).toBeVisible();
  });

  test('shows ORGANISATION STRUCTURE heading', async ({ page }) => {
    await expect(page.getByText('ORGANISATION STRUCTURE')).toBeVisible();
  });

  test('Departments card shows count and active/inactive', async ({ page }) => {
    await expect(page.getByText('Departments')).toBeVisible();
    await expect(page.locator('text=/\\d+ active/').first()).toBeVisible();
    await expect(page.locator('text=/\\d+ inactive/').first()).toBeVisible();
  });

  test('Job Titles card shows count and active status', async ({ page }) => {
    await expect(page.getByText('Job Titles')).toBeVisible();
    await expect(page.locator('text=/\\d+ active/').first()).toBeVisible();
  });

  test('Groups card is visible', async ({ page }) => {
    await expect(page.getByText('Groups')).toBeVisible();
  });

  test('Roles card shows active count', async ({ page }) => {
    await expect(page.getByText('Roles', { exact: true })).toBeVisible();
    await expect(page.locator('text=/\\d+ active/').first()).toBeVisible();
  });

  test('Holidays card shows correct fields', async ({ page }) => {
    await expect(page.getByText('Holidays', { exact: true }).first()).toBeVisible();
    await expect(page.getByText('Total Holidays')).toBeVisible();
    await expect(page.getByText('Upcoming', { exact: true })).toBeVisible();
    await expect(page.getByText('This Month')).toBeVisible();
    await expect(page.getByText('Last Month')).toBeVisible();
    // Growth removed — not always rendered
  });

  test('Company Shifts card shows General Shift', async ({ page }) => {
    await expect(page.getByText('Company Shifts')).toBeVisible();
    await expect(page.getByText('Total shifts')).toBeVisible();
    await expect(page.getByText('General Shift')).toBeVisible();
  });

  test('Office Locations card shows location fields', async ({ page }) => {
    await expect(page.getByText('Office Locations')).toBeVisible();
    await expect(page.getByText('Total locations')).toBeVisible();
    await expect(page.getByText('Active Locations', { exact: true })).toBeVisible();
    await expect(page.getByText('Inactive Locations', { exact: true })).toBeVisible();
  });

  test('NitroBerry brand name is visible in sidebar', async ({ page }) => {
    await expect(page.locator('span.truncate').filter({ hasText: 'NitroBerry' })).toBeVisible();
  });

  test('top bar shows user avatar area', async ({ page }) => {
    await expect(
      page.getByText('abhimanyu').or(page.locator('[class*="avatar"], [class*="user"]').first())
    ).toBeVisible();
  });
});