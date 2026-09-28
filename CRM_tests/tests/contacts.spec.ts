import { test, expect } from '@playwright/test';
import { selectFirstOption } from './utils/selectOption';
import { dismissToastIfPresent } from './utils/dismissToast';
import { randomFirstName, randomLastName, randomEmail, randomMobile } from './utils/randomData';

test.describe('Contacts', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://crm.nitroberry.com/contacts');
    await page.waitForLoadState('domcontentloaded');
  });

  test('contacts page loads', async ({ page }) => {
    await expect(page).toHaveURL(/contacts/);
    await expect(page.getByText('Contacts').first()).toBeVisible();
  });

  test('create a new contact', async ({ page }) => {
    await page.goto('https://crm.nitroberry.com/contacts/new');
    await page.waitForLoadState('domcontentloaded');
    await page.waitForTimeout(1000);

    await page.getByRole('textbox', { name: 'Enter First Name' }).fill(randomFirstName());
    await page.getByRole('textbox', { name: 'Enter Last Name' }).fill(randomLastName());
    await page.getByRole('textbox', { name: 'Enter Email' }).fill(randomEmail());
    await page.getByRole('textbox', { name: 'Enter Mobile' }).fill(randomMobile());

    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(500);

    await selectFirstOption(page, page.getByRole('combobox').first());
    await page.waitForTimeout(500);

    const accountBtn = page.getByRole('button', { name: 'Select Account' });
    if (await accountBtn.count() > 0) {
      await selectFirstOption(page, accountBtn);
    }

    await page.waitForTimeout(500);
    await dismissToastIfPresent(page);

    const saveBtn = page.getByRole('button', { name: 'Save Contact' });
    await saveBtn.scrollIntoViewIfNeeded();
    await saveBtn.click();
    await page.waitForTimeout(1000);

    // Get ALL red/required field labels to know exactly what's missing
    const redLabels = await page.locator('[class*="error"], [class*="invalid"], [aria-invalid="true"]').allTextContents();
    const requiredTexts = await page.locator('text=/is required/i').allTextContents();
    
    if (redLabels.length > 0 || requiredTexts.length > 0) {
      throw new Error(`Missing fields:\n${[...redLabels, ...requiredTexts].join('\n')}`);
    }

    await expect(page).not.toHaveURL(/\/new/, { timeout: 15000 });
  });

  test('contact list is visible', async ({ page }) => {
    const list = page.locator('table, [class*="list"], [class*="contact"]');
    await expect(list.first()).toBeVisible();
  });

  test('has search bar', async ({ page }) => {
    await expect(page.getByPlaceholder(/search/i).first()).toBeVisible();
  });
});