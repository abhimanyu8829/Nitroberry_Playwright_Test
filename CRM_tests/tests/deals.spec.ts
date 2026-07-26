import { test, expect } from '@playwright/test';

test.describe('Deals', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://crm.nitroberry.com/deals');
    await page.waitForLoadState('domcontentloaded');
    await page.waitForSelector('h1, h2', { timeout: 10000 });
  });

  test('deals page loads', async ({ page }) => {
    await expect(page).toHaveURL(/deals/);
    await expect(page.getByText('Deals').first()).toBeVisible();
  });

  test('create a new deal', async ({ page }) => {
    await page.getByRole('button', { name: 'Create Deal' }).click();
    await page.getByRole('menuitem', { name: 'New Deal' }).click();
    const dialog = page.getByRole('dialog', { name: 'Create Deal' });
    await expect(dialog).toBeVisible();

    // Deal Name (required)
    await page.getByRole('textbox', { name: 'Deal Name' }).fill('Test Deal');

    // Assigned To — locate trigger by aria-controls so it stays valid after text changes
    const userTrigger = dialog.locator('button').filter({ hasText: 'Select User' });
    const userPopoverId = await userTrigger.getAttribute('aria-controls');
    await userTrigger.click();
    await page.waitForTimeout(500);
    await page.locator(`#${userPopoverId}`).getByText('RAHUL KANKARIYA', { exact: true }).click();
    const userTriggerStable = dialog.locator(`button[aria-controls="${userPopoverId}"]`);
    await expect(userTriggerStable).toContainText('RAHUL KANKARIYA');

    // Accounts Select (required) — same pattern
    const accountTrigger = dialog.locator('button').filter({ hasText: 'Select Account' });
    const accountPopoverId = await accountTrigger.getAttribute('aria-controls');
    await accountTrigger.click();
    await page.waitForTimeout(500);
    await page.locator(`#${accountPopoverId}`).getByText('Test Account Co', { exact: true }).click();
    const accountTriggerStable = dialog.locator(`button[aria-controls="${accountPopoverId}"]`);
    await expect(accountTriggerStable).toContainText('Test Account Co');

    // Estimated Deal Value (required)
    await page.getByPlaceholder('Estimated Deal Value').fill('50000');

    // Scroll to bottom and save
    await dialog.evaluate(el => el.scrollTop = el.scrollHeight);
    await page.waitForTimeout(500);

    const saveBtn = page.getByRole('button', { name: /save deal/i });
    await saveBtn.scrollIntoViewIfNeeded();
    await saveBtn.click();

    await expect(dialog).not.toBeVisible({ timeout: 15000 });
  });

  test('deal list is visible', async ({ page }) => {
    const list = page.locator('table, [class*="list"], [class*="deal"], [class*="kanban"]');
    await expect(list.first()).toBeVisible();
  });

  test('has search bar', async ({ page }) => {
    await expect(page.getByPlaceholder(/search deals/i)).toBeVisible();
  });
});