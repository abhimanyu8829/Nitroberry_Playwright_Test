import { Page } from '@playwright/test';

/**
 * The Mobile Number field has a country-code selector next to it. It isn't
 * always defaulted to India, and the app validates digit COUNT against
 * whatever country is currently selected (e.g. it demanded only 8 digits
 * when the selector showed "CN" instead of "IN") — so a 10-digit Indian
 * number can get rejected if the wrong country is active. This explicitly
 * opens that selector and picks "India" so the 10-digit validation matches.
 * Safe to call even if it's already set to India, or if the control can't
 * be found (never throws).
 */
export async function ensureIndiaCountryCode(page: Page) {
  try {
    // The country selector is the small button/combobox immediately to the
    // left of the Mobile Number input, showing something like "IN ..." or
    // "CN ..." plus a "+" and a country calling code.
    const countryTrigger = page
      .locator('button, [role="combobox"]')
      .filter({ hasText: '+' })
      .first();

    if ((await countryTrigger.count()) === 0) return;

    const beforeCount = await page.getByRole('option').count();
    await countryTrigger.click();
    await page.waitForTimeout(400);

    const indiaOption = page.getByText(/india/i).first();
    if ((await indiaOption.count()) > 0 && (await indiaOption.isVisible())) {
      await indiaOption.click({ timeout: 1500 });
      return;
    }

    // Couldn't find an explicit "India" option — close whatever opened so
    // it doesn't block subsequent steps.
    const afterCount = await page.getByRole('option').count();
    if (afterCount > beforeCount) {
      await page.keyboard.press('Escape').catch(() => {});
    }
  } catch {
    // Non-fatal — worst case the field keeps whatever default it had.
  }
}