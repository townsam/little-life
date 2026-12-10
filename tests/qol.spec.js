const { test, expect } = require('@playwright/test');
const path = require('path'), fs = require('fs'), os = require('os');
const { boot, until, noErrors } = require('./helpers');
const ready = page => page.waitForFunction(() => typeof S !== 'undefined' && mode === 'play');

test('settings: 24-hour clock, larger text and volume stick', async ({ page }) => {
  await boot(page);
  await page.evaluate(() => { S.min = 18 * 60 + 30; });
  await page.click('#setbtn');
  await until(page, () => mode === 'settings');
  await page.click('#seth24');
  await page.click('#setbig');
  await page.fill('#setvol', '0.3');
  await page.click('#setx');
  await expect(page.locator('#clock')).toHaveText(/18:3\d/);
  expect(await page.evaluate(() => document.body.classList.contains('bigtext'))).toBe(true);
  await page.reload(); await ready(page);
  expect(await page.evaluate(() => [SETTINGS.h24, SETTINGS.big, SETTINGS.vol])).toEqual([true, true, 0.3]);
  noErrors(page);
});

test('save slots: a named new game in slot 2, then back to slot 1', async ({ page }) => {
  await boot(page);
  await page.evaluate(() => { S.money = 777; });
  await page.click('#savebtn');
  await until(page, () => mode === 'saves');
  await page.click('[data-fresh="2"]');
  await until(page, () => mode === 'newgame');
  await page.fill('#ngname', 'Maya');
  await Promise.all([page.waitForEvent('load'), page.click('#ngf button[type=submit]')]);
  await ready(page);
  expect(await page.evaluate(() => [SLOT, S.name, S.money])).toEqual([2, 'Maya', 150]);
  // Slot 1 kept its game.
  await page.click('#savebtn');
  await expect(page.locator('.svslot').first()).toContainText('$777');
  await Promise.all([page.waitForEvent('load'), page.click('[data-load="1"]')]);
  await ready(page);
  expect(await page.evaluate(() => [SLOT, S.money])).toEqual([1, 777]);

  // Load a backup file into this slot.
  const f = path.join(os.tmpdir(), 'll-backup.json');
  fs.writeFileSync(f, JSON.stringify(Object.assign(await page.evaluate(() => JSON.parse(JSON.stringify(S))), { money: 4242, name: 'Backup' })));
  await page.click('#savebtn');
  await Promise.all([page.waitForEvent('load'), page.setInputFiles('#savimp', f)]);
  await ready(page);
  expect(await page.evaluate(() => [S.money, S.name])).toEqual([4242, 'Backup']);

  // Start over in this slot with a new name.
  await page.click('#reset');
  await page.fill('#ngname', 'Sam');
  await page.click('#ngf button[type=submit]');
  expect(await page.evaluate(() => [S.name, S.money, document.getElementById('name').value])).toEqual(['Sam', 150, 'Sam']);
  noErrors(page);
});
