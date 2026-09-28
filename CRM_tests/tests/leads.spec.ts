import { test, expect } from '@playwright/test';
import { selectFirstOption } from './utils/selectOption';
import { dismissToastIfPresent } from './utils/dismissToast';
import { randomFirstName, randomLastName, randomEmail, randomCompanyName } from './utils/randomData';

test.describe('Leads', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://crm.nitroberry.com/leads');
    await page.waitForLoadState('domcontentloaded');
  });

  test('leads page loads', async ({ page }) => {
    await expect(page).toHaveURL(/leads/);
    await expect(page.getByText('Leads').first()).toBeVisible();
  });

  test('create a new lead', async ({ page }) => {
    await page.getByRole('button', { name: 'Create Lead' }).click();
    await page.getByRole('menuitem', { name: 'New Lead' }).waitFor({ state: 'visible', timeout: 10000 });
    await page.getByRole('menuitem', { name: 'New Lead' }).click();

    // "New Lead" navigates to a full /leads/new page (same pattern as
    // Contacts/Accounts/Deals) rather than opening a modal dialog.
    await page.waitForURL(/\/leads\/new/, { timeout: 10000 }).catch(() => {});
    await page.waitForLoadState('domcontentloaded');

    await page.getByRole('textbox', { name: 'Enter First Name' }).waitFor({ state: 'visible', timeout: 10000 });
    await page.getByRole('textbox', { name: 'Enter First Name' }).fill(randomFirstName());
    await page.getByRole('textbox', { name: 'Enter Last Name' }).fill(randomLastName());
    await page.getByRole('textbox', { name: 'Enter Email' }).fill(randomEmail());
    await page.getByRole('textbox', { name: 'Enter Company Name' }).fill(randomCompanyName());

    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));

    // Assigned To — real role="combobox"; pick whichever user comes up.
    await selectFirstOption(page, page.getByRole('combobox').first());

    await dismissToastIfPresent(page);

    const saveBtn = page.getByRole('button', { name: 'Save Lead' });
    await saveBtn.scrollIntoViewIfNeeded();
    await saveBtn.click();

    await expect(page).not.toHaveURL(/\/new/, { timeout: 15000 });
  });

  test('lead list shows existing leads', async ({ page }) => {
    const list = page.locator('table, [class*="list"], [class*="lead"]');
    await expect(list.first()).toBeVisible();
  });

  test('has search bar', async ({ page }) => {
    await expect(page.getByPlaceholder(/search/i).first()).toBeVisible();
  });
});