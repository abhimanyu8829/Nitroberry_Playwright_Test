import { test, expect } from '@playwright/test';

test.describe('Contacts', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://crm.nitroberry.com/contacts');
    await page.waitForLoadState('domcontentloaded');
    await page.waitForSelector('h1, h2', { timeout: 10000 });
  });

  test('contacts page loads', async ({ page }) => {
    await expect(page).toHaveURL(/contacts/);
    await expect(page.getByText('Contacts').first()).toBeVisible();
  });

  test('create a new contact', async ({ page }) => {
    await page.getByRole('button', { name: 'Create Contact' }).click();
    await page.getByRole('menuitem', { name: 'New Contact' }).click();
    const dialog = page.getByRole('dialog', { name: 'Create Contact' });
    await expect(dialog).toBeVisible();

    // Fill basic fields
    await page.getByRole('textbox', { name: 'Enter First Name' }).fill('Test');
    await page.getByRole('textbox', { name: 'Enter Last Name' }).fill('Contact');
    await page.getByRole('textbox', { name: 'Enter Email' }).fill('testcontact@test.com');
    await page.getByRole('textbox', { name: 'Enter Mobile' }).fill('8888888888');

    // Assigned To — locate trigger by aria-controls so it stays valid after text changes
    const userTrigger = dialog.locator('button').filter({ hasText: 'Select User' });
    const userPopoverId = await userTrigger.getAttribute('aria-controls');
    await userTrigger.click();
    await page.waitForTimeout(500);
    await page.locator(`#${userPopoverId}`).getByText('RAHUL KANKARIYA', { exact: true }).click();
    const userTriggerStable = dialog.locator(`button[aria-controls="${userPopoverId}"]`);
    await expect(userTriggerStable).toContainText('RAHUL KANKARIYA');

    // Accounts Select — same pattern
    const accountTrigger = dialog.locator('button').filter({ hasText: 'Select Account' });
    const accountPopoverId = await accountTrigger.getAttribute('aria-controls');
    await accountTrigger.click();
    await page.waitForTimeout(500);
    await page.locator(`#${accountPopoverId}`).getByText('Test Account Co', { exact: true }).click();
    const accountTriggerStable = dialog.locator(`button[aria-controls="${accountPopoverId}"]`);
    await expect(accountTriggerStable).toContainText('Test Account Co');

    // Scroll to bottom and save
    await dialog.evaluate(el => el.scrollTop = el.scrollHeight);
    await page.waitForTimeout(500);

    const saveBtn = page.getByRole('button', { name: /save contact/i });
    await saveBtn.scrollIntoViewIfNeeded();
    await saveBtn.click();

    await expect(dialog).not.toBeVisible({ timeout: 15000 });
  });

  test('contact list is visible', async ({ page }) => {
    const list = page.locator('table, [class*="list"], [class*="contact"]');
    await expect(list.first()).toBeVisible();
  });

  test('has search bar', async ({ page }) => {
    await expect(page.getByPlaceholder(/search contacts/i)).toBeVisible();
  });
});