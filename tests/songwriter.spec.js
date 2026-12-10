const { test, expect } = require('@playwright/test');
const { boot, until, noErrors, testMode } = require('./helpers');

test('write a song in the songwriter and play its notes at a gig', async ({ page }) => {
  await boot(page);
  await page.evaluate(() => { S.skill = 1.5; setSpeed(4); openSongEditor(); });
  await until(page, () => mode === 'write');
  await page.fill('#swt', 'Queen City Nights');
  await page.click('#swclear');
  // Paint a melody: one note in each of the first 12 columns.
  for (let c = 0; c < 12; c++) await page.click(`#swgrid i[data-c="${c}"][data-v="${c % 8}"]`);
  await page.click('#swplay');
  await page.waitForTimeout(600);
  await page.click('#swwrite');
  await until(page, () => mode === 'play' && queue.length === 1);
  await until(page, () => S.songData && S.songData['Queen City Nights'], null, 90_000);
  expect(await page.evaluate(() => S.songData['Queen City Nights'].mel.filter(v => v >= 0).length)).toBe(12);

  // At the gig, the song's chart uses exactly those notes, three times over.
  await testMode(page);
  await page.evaluate(() => { S.songs = ['Queen City Nights']; S.songData = { 'Queen City Nights': JSON.parse(JSON.stringify(sw.song)) };
    S.songData['Queen City Nights'].mel = Array(32).fill(-1).map((_, i) => i < 12 ? i % 8 : -1); teleport('club'); S.min = 20 * 60; openGig(); });
  await until(page, () => mode === 'gig');
  const idx = await page.evaluate(() => rg.set.indexOf('Queen City Nights'));
  expect(idx).toBeGreaterThanOrEqual(0);
  const n = await page.evaluate(i => { const sg = chartFromSong('Queen City Nights', 1, S.songData['Queen City Nights']); return [sg.notes.length, sg.notes.every(x => x.m > 40)]; }, idx);
  expect(n).toEqual([36, true]);
  // Play the original for a few seconds: notes fall, and the chord backing follows the written progression.
  await page.click('#rstart');
  await page.evaluate(i => startSong(i), idx);
  await page.waitForTimeout(3500);
  expect(await page.evaluate(() => [rg.song.own, rg.song.prog.length])).toEqual([true, 4]);
  await page.click('#rauto');
  await page.click('#bow');
  noErrors(page);
});
