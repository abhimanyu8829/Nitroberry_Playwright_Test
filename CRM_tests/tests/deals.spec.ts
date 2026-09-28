import { test, expect } from '@playwright/test';
import { selectFirstOption } from './utils/selectOption';
import { dismissToastIfPresent } from './utils/dismissToast';
import { randomDealName, randomDealValue, randomStage } from './utils/randomData';

test.describe('Deals', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://crm.nitroberry.com/deals');
    await page.waitForLoadState('domcontentloaded');
  });

  test('deals page loads', async ({ page }) => {
    await expect(page).toHaveURL(/deals/);
    await expect(page.getByText('Deals').first()).toBeVisible();
  });

  test('create a new deal', async ({ page }) => {
    await page.getByRole('button', { name: 'Create Deal' }).click();
    await page.waitForURL(/\/deals\/new/, { timeout: 10000 }).catch(() => {});
    await page.waitForLoadState('domcontentloaded');

    await page.getByRole('textbox', { name: 'Enter Deal Name' }).fill(randomDealName());
    await page.getByRole('spinbutton', { name: 'Enter Value' }).fill(randomDealValue());
    await page.getByRole('textbox', { name: 'Enter Stage' }).fill(randomStage());

    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));

    await selectFirstOption(page, page.getByRole('combobox').first());
    await selectFirstOption(page, page.getByRole('button', { name: 'Select Account' }));

    await dismissToastIfPresent(page);

    const saveBtn = page.getByRole('button', { name: 'Save Deal' });
    await saveBtn.scrollIntoViewIfNeeded();
    await saveBtn.click();

    await expect(page).not.toHaveURL(/\/new/, { timeout: 15000 });
  });

  test('deal list is visible', async ({ page }) => {
    const list = page.locator('table, [class*="list"], [class*="deal"], [class*="kanban"]');
    await expect(list.first()).toBeVisible();
  });

  test('has search bar', async ({ page }) => {
    await expect(page.getByPlaceholder(/search/i).first()).toBeVisible();
  });
});
