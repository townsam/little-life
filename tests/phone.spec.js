const { test, expect } = require('@playwright/test');
const { boot, until, noErrors } = require('./helpers');

test('the phone opens, gets texts and can invite a friend over', async ({ page }) => {
  await boot(page);
  // Bills arriving and a friend asking to hang out both send texts.
  await page.evaluate(() => {
    phState(); S.rel.priya = 60; S.min = 12 * 60 + 29; S.day = 6;
    S.bills = [{ amt: 346, due: 8, late: 0 }];
    textMe('priya', 'Wanna hang out today?', { ask: 'hang' });
  });
  await until(page, () => S.texts.some(m => m.from === 'landlord'));
  await expect(page.locator('#phonebtn')).toHaveText(/Phone \(\d\)/);

  await page.keyboard.press('p');
  await until(page, () => mode === 'phone');
  for (const app of ['cal', 'people', 'bank', 'places', 'msgs']) {
    await page.click(`[data-app="${app}"]`);
    await page.click('#phhome');
  }
  await page.click('[data-app="msgs"]');
  await page.click('[data-thread="priya"]');
  await page.click('[data-yes="1"]');
  expect(await page.evaluate(() => pendingVisits.some(v => v.id === 'priya'))).toBe(true);
  await page.click('#phx');
  await until(page, () => mode === 'play');
  await until(page, () => S.texts.some(m => m.from === 'priya' && m.body === 'On my way!'));
  noErrors(page);
});
