const { test, expect } = require('@playwright/test');
const { boot, noErrors, testMode } = require('./helpers');

test('boots cleanly and draws every place by day and by night', async ({ page }) => {
  await boot(page);
  await testMode(page);
  const places = await page.evaluate(() => TP.map(t => t[0]));
  expect(places.length).toBeGreaterThan(5);
  for (const k of places) for (const h of [12, 22]) {
    await page.evaluate(([k, h]) => { teleport(k); S.min = h * 60; }, [k, h]);
    await page.waitForTimeout(120);                       // let a few frames render
    expect(await page.evaluate(() => mode), `${k} at ${h}:00`).toBe('play');
  }
  noErrors(page);
});

test('the save survives a reload', async ({ page }) => {
  await boot(page);
  await page.evaluate(() => { S.money = 4321; S.name = 'Leo'; });
  await page.waitForTimeout(5600);                          // autosave runs every 5 seconds
  await page.reload();
  await page.waitForFunction(() => typeof S !== 'undefined' && mode === 'play');
  expect(await page.evaluate(() => S.money)).toBe(4321);
  noErrors(page);
});
