// Shared helpers. Game globals (S, scene, mode, day, acts, ...) live in the page's shared global scope,
// so page.evaluate can read and call them directly.
const path = require('path');
const { expect } = require('@playwright/test');
const GAME = 'file://' + path.resolve(__dirname, '..', 'index.html');

// Load a fresh game (no save) and collect any page errors on page.errors.
async function boot(page) {
  page.errors = [];
  page.on('pageerror', e => page.errors.push(String(e)));
  await page.goto(GAME);
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.waitForFunction(() => typeof S !== 'undefined' && mode === 'play');
  await page.evaluate(() => { S.free = false; });
}
// Wait until a JS condition in the page is true.
const until = (page, fn, arg, timeout = 60_000) => page.waitForFunction(fn, arg, { timeout });
// Fail the test if the game threw anything.
const noErrors = page => expect(page.errors, page.errors.join('\n')).toEqual([]);
// Turn on test mode (needs to be at home) so trips cost nothing and every place is open.
async function testMode(page) { await page.click('#testbtn'); await until(page, () => testMode === true); }
const at = (page, sceneName) => until(page, s => scene === s && mode === 'play', sceneName);

module.exports = { GAME, boot, until, noErrors, testMode, at };
