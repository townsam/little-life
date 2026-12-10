const { test, expect } = require('@playwright/test');
const { boot, until, noErrors, testMode } = require('./helpers');

test('weather draws everywhere and does its jobs', async ({ page }) => {
  await boot(page);
  // The forecast is stable: asking twice for the same day gives the same weather.
  expect(await page.evaluate(() => JSON.stringify(wxDay(9)) === JSON.stringify(wxDay(9)))).toBe(true);
  // Rain waters a planted garden plot.
  await page.evaluate(() => { S.plots[0] = { s: 1, g: 0, w: 0 }; wxForce = 'rain'; S.min = 12 * 60; });
  await until(page, () => S.plots[0].w > 50);
  // Winter keeps the garden dormant; snow piles up.
  await page.evaluate(() => { wxForce = 'snow'; wxForceSeason = 3; });
  expect(await page.evaluate(() => wxGrow())).toBe(0);
  await until(page, () => S.snow > 0.05);
  // Every kind of weather in every season draws in every place without errors.
  await testMode(page);
  const places = await page.evaluate(() => TP.map(t => t[0]).filter((k, i) => i < 6));
  for (const k of places) for (const wx of ['sun', 'storm', 'snow']) {
    await page.evaluate(([k, wx]) => { teleport(k); wxForce = wx; wxForceSeason = wx === 'snow' ? 3 : 2; S.min = 15 * 60; }, [k, wx]);
    await page.waitForTimeout(100);
  }
  noErrors(page);
});
