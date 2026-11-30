const { test, expect } = require('@playwright/test');
const { boot, until, noErrors, testMode, at } = require('./helpers');

test('grocery: map to FreshCo, fill the cart, pay, drive home, cook from groceries', async ({ page }) => {
  await boot(page);
  await page.evaluate(() => { S.day = 6; S.min = 13 * 60; S.money = 200; setSpeed(4); enqueue(mapItem()[1]()); });
  await until(page, () => mode === 'map');
  await page.click('.place[data-k=grocery]');
  await page.click('#mgo');
  await at(page, 'grocery');
  for (const k of ['pantry', 'snacks']) {
    await page.evaluate(k => enqueue(groceryActs.pick(k)), k);
    await until(page, k => cart.includes(k), k);
  }
  await page.evaluate(() => enqueue(groceryActs.pay()));
  await until(page, () => !cart.length);
  expect(await page.evaluate(() => [S.pantry, S.snacks, S.money])).toEqual([1, 3, 188]);
  await page.evaluate(() => enqueue(groceryActs.leave(false)));
  await at(page, 'home');
  await page.evaluate(() => enqueue(acts.meal()));
  await until(page, () => S.pantry === 0, null, 90_000);
  expect(await page.evaluate(() => S.money)).toBe(188);   // cooked from groceries, no delivery charge
  noErrors(page);
});

test('mall: escalators up and down, and the glass elevator', async ({ page }) => {
  await boot(page);
  await page.evaluate(() => { S.day = 6; S.min = 13 * 60; setSpeed(4); startDrive(false, 'mall'); });
  await at(page, 'mall1');
  await page.evaluate(() => enqueue(mallActs.up()));
  await at(page, 'mall2');
  await page.evaluate(() => enqueue(mallActs.lift(6)));
  await until(page, () => mode === 'lift');
  await at(page, 'mall6');
  await page.evaluate(() => enqueue(mallActs.down()));
  await at(page, 'mall5');
  noErrors(page);
});

test('test mode restores the real game exactly', async ({ page }) => {
  await boot(page);
  await page.evaluate(() => { S.day = 3; S.min = 9 * 60; S.money = 42; setSpeed(0); });
  const key = () => JSON.stringify({ day: S.day, min: Math.round(S.min), money: S.money, job: S.job, need: Object.values(S.need).map(Math.round) });
  const before = await page.evaluate(key);
  await testMode(page);
  await page.evaluate(() => { teleport('diner'); S.min = 22 * 60; S.day += 2; });
  await page.waitForTimeout(5600);                          // autosave must keep the snapshot, not the test state
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem(KEY)).money)).toBe(42);
  await page.click('#tend');
  await until(page, () => !testMode && scene === 'home');
  expect(await page.evaluate(key)).toBe(before);
  noErrors(page);
});
