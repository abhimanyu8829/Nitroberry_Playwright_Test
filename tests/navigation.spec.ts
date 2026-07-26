import { test, expect } from '@playwright/test';

const PAGES = [
  { name: 'Dashboard',            url: /cockpit\.nitroberry\.com\/dashboard/ },
  { name: 'Company',              url: /cockpit\.nitroberry\.com\/company/ },
  { name: 'Facility',             url: /cockpit\.nitroberry\.com\/site/ },
  { name: 'Subscription',         url: /cockpit\.nitroberry\.com\/plan/ },
  { name: 'User',                 url: /\/user/ },
  { name: 'Group',                url: /\/group/ },
  { name: 'Job Title',            url: /job/ },
  { name: 'Department',           url: /department/ },
  { name: 'Roles & Permissions',  url: /roles|permission/ },
  { name: 'Storage',              url: /storage/ },
  { name: 'Support',              url: /support/ },
  { name: 'Announcements',        url: /announcement/ },
  { name: 'Audit Log',            url: /audit/ },
  { name: 'Usage Analytics',      url: /usage|analytic/ },
  { name: 'My Permissions',       url: /my.permissions|permission/ },
];

test.describe('Sidebar navigation', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://cockpit.nitroberry.com/dashboard');
    await page.waitForLoadState('domcontentloaded');
    // Wait for sidebar links to be ready before each test
    await page.waitForSelector('a[href]', { timeout: 10000 });
  });

  for (const { name, url } of PAGES) {
    test(`navigates to "${name}"`, async ({ page }) => {
      const link = page.getByRole('link', { name, exact: true });
      await expect(link).toBeVisible({ timeout: 10000 });
      await link.click();
      await expect(page).toHaveURL(url, { timeout: 20000 });
    });
  }
});