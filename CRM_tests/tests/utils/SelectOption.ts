export async function scrollPageToBottom(page) {
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.waitForTimeout(200);
}

export async function selectFirstOption(page, trigger) {
  for (let attempt = 1; attempt <= 2; attempt++) {
    const ok = await tryOnce(page, trigger);
    if (ok) return;

    await page.keyboard.press('Escape').catch(() => {});
    await page.waitForTimeout(400);
  }

  await scrollPageToBottom(page);
  await trigger.scrollIntoViewIfNeeded();
  await trigger.click().catch(() => {});
  await page.waitForTimeout(500);
  await page.keyboard.press('ArrowDown').catch(() => {});
  await page.keyboard.press('Enter').catch(() => {});
}

async function tryOnce(page, trigger) {
  await scrollPageToBottom(page);
  await trigger.scrollIntoViewIfNeeded();

  const optionsBefore = await page.getByRole('option').count();
  const buttonsBefore = await page.getByRole('button').count();
  const menuItemsBefore = await page.getByRole('menuitem').count();

  await trigger.click();

  const deadline = Date.now() + 8000;
  while (Date.now() < deadline) {
    const optCount = await page.getByRole('option').count();
    const menuCount = await page.getByRole('menuitem').count();
    const btnCount = await page.getByRole('button').count();
    if (optCount > optionsBefore || menuCount > menuItemsBefore || btnCount > buttonsBefore) {
      break;
    }
    await page.waitForTimeout(250);
  }

  if (await tryNewMatches(page.getByRole('option'), optionsBefore)) return true;
  if (await tryNewMatches(page.getByRole('menuitem'), menuItemsBefore)) return true;
  if (await tryNewMatches(page.getByRole('button'), buttonsBefore)) return true;
  return false;
}

async function tryNewMatches(locator, countBefore) {
  const countAfter = await locator.count();
  if (countAfter <= countBefore) return false;

  const genericLabels = ['cancel', 'close', 'clear', 'select account', 'select user', 'save'];

  for (let idx = countAfter - 1; idx >= countBefore; idx--) {
    try {
      const item = locator.nth(idx);
      if (!(await item.isVisible())) continue;

      const text = ((await item.textContent()) || '').trim().toLowerCase();
      if (genericLabels.some(g => text === g || text.startsWith(g))) continue;

      await item.click({ timeout: 1500 });
      return true;
    } catch {
      // not clickable/stable — try the next candidate
    }
  }
  return false;
}

export function comboboxAt(page, index) {
  return page.getByRole('combobox').nth(index);
}
