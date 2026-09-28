import { test, expect } from '@playwright/test';
import { selectFirstOption } from './utils/selectOption';
import { dismissToastIfPresent } from './utils/dismissToast';
import { randomCompanyName, randomWebsite } from './utils/randomData';

test.describe('Accounts', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://crm.nitroberry.com/accounts');
    await page.waitForLoadState('domcontentloaded');
  });

  test('accounts page loads', async ({ page }) => {
    await expect(page).toHaveURL(/accounts/);
    await expect(page.getByText('Accounts').first()).toBeVisible();
  });

  test('create a new account', async ({ page }) => {
    await page.getByRole('button', { name: 'Create Account' }).click();
    await page.waitForURL(/\/accounts\/new/, { timeout: 10000 }).catch(() => {});
    await page.waitForLoadState('domcontentloaded');

    await page.getByRole('textbox', { name: 'Enter Company Name' }).fill(randomCompanyName());
    await page.getByRole('textbox', { name: 'Enter Website' }).fill(randomWebsite());

    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));

    // Assigned To — real role="combobox".
    await selectFirstOption(page, page.getByRole('combobox').first());

    await dismissToastIfPresent(page);

    const saveBtn = page.getByRole('button', { name: 'Save Account' });
    await saveBtn.scrollIntoViewIfNeeded();
    await saveBtn.click();

    await expect(page).not.toHaveURL(/\/new/, { timeout: 15000 });
  });

  test('account list is visible', async ({ page }) => {
    const list = page.locator('table, [class*="list"], [class*="account"]');
    await expect(list.first()).toBeVisible();
  });

  test('has search bar', async ({ page }) => {
    await expect(page.getByPlaceholder(/search/i).first()).toBeVisible();
  });
});