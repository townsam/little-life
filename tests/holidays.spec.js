const { test, expect } = require('@playwright/test');
const { boot, until, noErrors, testMode } = require('./helpers');
// The game day of a holiday in the first year.
const dayOf = (page, id) => page.evaluate(id => { const h = HOLIDAYS.find(x => x.id === id); return h.se * SEASON_LEN + h.d; }, id);

test('holidays: days off, the calendar, fireworks, Halloween and Thanksgiving', async ({ page }) => {
  await boot(page);
  // Thanksgiving closes the office; the club still plays.
  const thanks = await dayOf(page, 'thanks');
  await page.evaluate(d => { S.job = { kind: 'office', lvl: 0, perf: 50 }; S.day = d; }, thanks);
  expect(await page.evaluate(() => [workday(), jobOff(S.day)])).toEqual([false, 'Thanksgiving']);
  expect(await page.evaluate(d => calendarFor(d, (d - 1) % 7).some(e => /Thanksgiving/.test(e[1])), thanks)).toBe(true);
  // Grandma comes over at 5 and the feast is on the stove's menu.
  await page.evaluate(() => { S.min = 17 * 60 - 1; });
  await until(page, () => visitors().some(n => n.id === 'grandma'));
  expect(await page.evaluate(() => O('stove').menu(O('stove')).some(i => /Thanksgiving feast/.test(i[0])))).toBe(true);
  await page.evaluate(() => { S.money = 500; enqueue(hacts.feast()); setSpeed(4); });
  await until(page, () => S.left >= 3, null, 120_000);

  // Halloween: costumes show up in the wardrobe, and candy duty rings the doorbell.
  await page.evaluate(d => { S.day = d; S.min = 18 * 60; }, await dayOf(page, 'halloween'));
  expect(await page.evaluate(() => O('wardrobe').menu(O('wardrobe')).some(i => /costume/.test(i[0])))).toBe(true);
  await page.evaluate(() => { cancelAll(); enqueue(hacts.candy()); });
  await until(page, () => guy.pose && guy.pose.until);

  // Summer fireworks draw over the yard at night, and New Year's countdown fires at midnight.
  await page.evaluate(d => { cancelAll(); S.day = d; S.min = 21.6 * 60; }, await dayOf(page, 'fireworks'));
  await until(page, () => fireworksOn() && fwP.length > 0);
  await page.evaluate(d => { S.day = d; S.min = 1439; S.need.fun = 50; }, await dayOf(page, 'nye'));
  await until(page, () => holidayToday() && holidayToday().id === 'newyear' && S.need.fun > 60);
  noErrors(page);
});

test('a heavy snow cancels work and friends swap holiday gifts', async ({ page }) => {
  await boot(page);
  await page.evaluate(() => { S.job = { kind: 'chef', lvl: 0, perf: 50 }; let d = 3 * SEASON_LEN + 2; while (!JOBS.chef.days.includes((d - 1) % 7)) d++; S.day = d; S.snow = 0.8; wxForce = 'snow'; S.min = 6.5 * 60 - 1; });
  await until(page, () => S.snowDay === S.day);
  expect(await page.evaluate(() => workday())).toBe(false);
  await page.evaluate(d => { S.rel.theo = 50; S.day = d; S.min = 9 * 60 - 1; S.money = 100; }, await dayOf(page, 'winter'));
  await until(page, () => S.money >= 150);
  await page.keyboard.press('p');
  await page.click('[data-app="people"]');
  await page.click('[data-who="theo"]');
  await page.click('[data-px]');
  expect(await page.evaluate(() => S.rel.theo)).toBe(58);
  noErrors(page);
});
