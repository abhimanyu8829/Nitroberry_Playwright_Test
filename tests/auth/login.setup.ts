import { test as setup, expect } from '@playwright/test';
import path from 'path';

const authFile = path.join(__dirname, 'storageState.json');

setup('authenticate as admin', async ({ page }) => {
  await page.goto('https://app.nitroberry.com/login?callbackUrl=https%3A%2F%2Fcockpit.nitroberry.com%2Fdashboard');

  // Wait for Vercel security checkpoint to pass (it auto-resolves after verification)
  await page.waitForFunction(
    () => !document.body?.innerText?.includes('verifying your browser'),
    { timeout: 30000 }
  );

  await page.waitForLoadState('domcontentloaded');

  const emailField = page
    .getByRole('textbox', { name: 'Email' })
    .or(page.locator('input[type="email"]'))
    .or(page.locator('input[name="email"]'));

  await emailField.first().waitFor({ state: 'visible', timeout: 20000 });
  await emailField.first().fill('rahul@kankariya.in');

  const passwordField = page
    .getByRole('textbox', { name: 'Password' })
    .or(page.locator('input[type="password"]'));

  await passwordField.first().fill('N@123456');
  await page.getByRole('button', { name: 'Sign in' }).click();

  await page.waitForURL('**/dashboard', { timeout: 30000 });
  await expect(page).toHaveURL(/dashboard/);

  await page.context().storageState({ path: authFile });
  console.log('✅ Auth state saved');
});