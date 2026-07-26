import { test, expect } from '@playwright/test';

test.describe('Accounts', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://crm.nitroberry.com/accounts');
    await page.waitForLoadState('domcontentloaded');
  });

  test('accounts page loads', async ({ page }) => {
    await expect(page).toHaveURL(/accounts/);
    await expect(page.getByRole('heading', { name: 'Accounts' })).toBeVisible();
  });

  test('create a new account', async ({ page }) => {
    await page.getByRole('button', { name: 'Create Account' }).click();
    await page.getByRole('menuitem', { name: 'New Account' }).click();

    await expect(page.getByRole('dialog', { name: 'Create Account' })).toBeVisible();

    await page.getByRole('textbox', { name: /company name/i }).fill('Test Account Co');
    await page.getByRole('textbox', { name: /website/i }).fill('https://testaccount.com');

    // Assigned To
    await page.getByRole('combobox').click();
    await page.getByRole('option', { name: 'RAHUL KANKARIYA' }).click();

    // Scroll to reveal Save button
    const dialog = page.getByRole('dialog', { name: 'Create Account' });
    await dialog.evaluate(el => el.scrollTop = el.scrollHeight);
    await page.waitForTimeout(500);

    const saveBtn = page.getByRole('button', { name: /save account/i });
    await saveBtn.scrollIntoViewIfNeeded();
    await saveBtn.click();

    await expect(page.getByRole('dialog', { name: 'Create Account' })).not.toBeVisible({ timeout: 10000 });
  });

  test('account list is visible', async ({ page }) => {
    const list = page.locator('table, [class*="list"], [class*="account"]');
    await expect(list.first()).toBeVisible();
  });

  test('has search bar', async ({ page }) => {
    await expect(page.getByPlaceholder(/search/i)).toBeVisible();
  });
});