export async function dismissToastIfPresent(page) {
  try {
    const region = page.getByRole('region', { name: 'Notifications (F8)' });
    const closeBtn = region.getByRole('button').first();
    if (await closeBtn.count() > 0 && await closeBtn.isVisible()) {
      await closeBtn.click({ timeout: 1500 });
    }
  } catch {
    // no toast present — nothing to do
  }
}
