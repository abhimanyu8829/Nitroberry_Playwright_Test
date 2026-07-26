import { test, expect } from '@playwright/test';

test.describe('Leads', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://crm.nitroberry.com/leads');
    await page.waitForLoadState('domcontentloaded');
  });

  test('leads page loads', async ({ page }) => {
    await expect(page).toHaveURL(/leads/);
    await expect(page.getByRole('heading', { name: 'Leads' })).toBeVisible();
  });

  test('create a new lead', async ({ page }) => {
    const uniqueId = Date.now();
    const testEmail = `testlead${uniqueId}@test.com`;

    // Open create form
    await page.getByRole('button', { name: 'Create Lead' }).click();
    await page.getByRole('menuitem', { name: 'New Lead' }).click();

    // Wait for dialog
    await expect(page.getByRole('dialog', { name: 'Create Lead' })).toBeVisible();

    // Fill form fields
    await page.getByRole('textbox', { name: 'Enter First Name' }).fill('Test');
    await page.getByRole('textbox', { name: 'Enter Last Name' }).fill('Lead');
    await page.getByRole('textbox', { name: 'Enter Email' }).fill(testEmail);
    await page.getByRole('textbox', { name: 'Enter Mobile' }).fill('9999999999');
    await page.getByRole('textbox', { name: 'Enter Company Name' }).fill('Test Company');
    await page.getByRole('textbox', { name: 'Enter Website' }).fill('https://test.com');

    // Select Assigned To
    await page.getByRole('combobox').click();
    await page.getByRole('option', { name: 'RAHUL KANKARIYA' }).click();

    // Scroll to bottom of dialog to reveal Save button
    const dialog = page.getByRole('dialog', { name: 'Create Lead' });
    await dialog.evaluate(el => el.scrollTop = el.scrollHeight);
    await page.waitForTimeout(500);

    // Click Save
    const saveBtn = page.getByRole('button', { name: 'Save Lead' });
    await saveBtn.scrollIntoViewIfNeeded();
    await saveBtn.click();

    // Verify lead was created — unique email guarantees this matches only the new row
    await expect(page.getByRole('dialog', { name: 'Create Lead' })).not.toBeVisible({ timeout: 10000 });
    await expect(page.getByRole('cell', { name: testEmail, exact: true })).toBeVisible();
  });

  test('lead list shows existing leads', async ({ page }) => {
    const list = page.locator('table, [class*="list"], [class*="lead"]');
    await expect(list.first()).toBeVisible();
  });

  test('has search bar', async ({ page }) => {
    await expect(page.getByPlaceholder(/search for leads/i)).toBeVisible();
  });
});