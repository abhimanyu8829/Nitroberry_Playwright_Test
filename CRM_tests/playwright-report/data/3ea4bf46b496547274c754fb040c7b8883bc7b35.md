# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: auth\login.setup.ts >> authenticate as CRM user
- Location: tests\auth\login.setup.ts:6:6

# Error details

```
Error: page.goto: net::ERR_ABORTED; maybe frame was detached?
Call log:
  - navigating to "https://app.nitroberry.com/login?callbackUrl=https%3A%2F%2Fcrm.nitroberry.com%2Fdashboard", waiting until "load"

```

# Test source

```ts
  1  | import { test as setup, expect } from '@playwright/test';
  2  | import path from 'path';
  3  | 
  4  | const authFile = path.join(__dirname, 'storageState.json');
  5  | 
  6  | setup('authenticate as CRM user', async ({ page }) => {
> 7  |   await page.goto('https://app.nitroberry.com/login?callbackUrl=https%3A%2F%2Fcrm.nitroberry.com%2Fdashboard');
     |              ^ Error: page.goto: net::ERR_ABORTED; maybe frame was detached?
  8  | 
  9  |   await page.waitForLoadState('domcontentloaded');
  10 | 
  11 |   // Wait out Vercel security checkpoint
  12 |   await page.waitForFunction(
  13 |     () => !document.body?.innerText?.includes('verifying your browser'),
  14 |     { timeout: 30000 }
  15 |   );
  16 | 
  17 |   const emailField = page
  18 |     .getByRole('textbox', { name: 'Email' })
  19 |     .or(page.locator('input[type="email"]'));
  20 | 
  21 |   await emailField.first().waitFor({ state: 'visible', timeout: 20000 });
  22 |   await emailField.first().fill('rahul@kankariya.com');
  23 | 
  24 |   const passwordField = page
  25 |     .getByRole('textbox', { name: 'Password' })
  26 |     .or(page.locator('input[type="password"]'));
  27 | 
  28 |   await passwordField.first().fill('N@123456');
  29 |   await page.getByRole('button', { name: 'Sign in' }).click();
  30 | 
  31 |   await page.waitForURL('**/dashboard', { timeout: 30000 });
  32 |   await expect(page).toHaveURL(/dashboard/);
  33 | 
  34 |   await page.context().storageState({ path: authFile });
  35 |   console.log('✅ CRM Auth state saved');
  36 | });
```