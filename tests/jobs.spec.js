const { test, expect } = require('@playwright/test');
const { boot, until, noErrors, testMode, at } = require('./helpers');

test('office: drive to Gridline and punch in', async ({ page }) => {
  await boot(page);
  await page.evaluate(() => { S.day = 1; S.min = 8 * 60; hire('office'); setSpeed(4); startDrive(false); });
  await at(page, 'office');
  await page.evaluate(() => { S.free = true; });
  await until(page, () => day && day.punched, null, 90_000);
  noErrors(page);
});

test('chef: cook a lunch-rush ticket by hand, then autopilot the rest', async ({ page }) => {
  await boot(page);
  await testMode(page);
  await page.evaluate(() => { teleport('diner'); S.min = 11 * 60 + 35; setSpeed(4); enqueue(dinerActs.rush()); });
  await until(page, () => mode === 'rush');
  await until(page, () => rush && rush.tickets.length > 0);
  const keys = await page.evaluate(() => rush.tickets[0].items.map(it => String(BINS.indexOf(it) + 1)));
  for (const k of keys) await page.keyboard.press(k);
  await until(page, () => rush.grill.every(g => !g || itemState(g) !== 'raw') && (!rush.fryer || itemState(rush.fryer) !== 'raw'), null, 20_000);
  for (const [i, k] of ['q', 'w', 'e'].entries()) if (await page.evaluate(i => !!rush.grill[i], i)) await page.keyboard.press(k);
  if (await page.evaluate(() => !!rush.fryer)) await page.keyboard.press('r');
  await page.keyboard.press(' ');
  await until(page, () => rush.good >= 1, null, 10_000);
  await page.click('#rauto2');
  await page.click('#rok');
  await until(page, () => mode === 'play' && day.rushDone && !day.missed);
  expect(await page.evaluate(() => day.rush.good)).toBeGreaterThanOrEqual(1);
  noErrors(page);
});

test('musician: the gig starts, its clock runs, and the set wraps up', async ({ page }) => {
  await boot(page);
  await testMode(page);
  await page.evaluate(() => { S.skill = 1.2; S.songs = ['Late Shift Blues']; teleport('club'); S.min = 20 * 60; openGig(); });
  await until(page, () => mode === 'gig');
  await page.click('#rstart');
  await until(page, () => rg && rg.phase === 'play');
  const t0 = await page.evaluate(() => songTime());
  await page.waitForTimeout(2500);
  // The music clock must keep moving (a stalled clock froze the notes once).
  expect(await page.evaluate(() => songTime())).toBeGreaterThan(t0 + 1.5);
  await page.click('#rauto');
  await page.click('#bow');
  await until(page, () => mode === 'play' && day.showDone);
  noErrors(page);
});
