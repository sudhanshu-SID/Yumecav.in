import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';
import { preview } from 'vite';

const origin = 'http://127.0.0.1:4196';
const server = await preview({ preview: { host: '127.0.0.1', port: 4196, strictPort: true } });
let browser;
try {
  browser = await chromium.launch({ channel: 'chrome' });
  for (const width of [390, 1366]) {
    const page = await browser.newPage({ viewport: { width, height: 820 } });
    page.setDefaultTimeout(7000);
    const errors = [];
    page.on('pageerror', e => errors.push(e.name));
    let feed = 'published';
    await page.route('**/*', async route => {
      const url = new URL(route.request().url());
      if (url.origin !== origin) return route.abort();
      if (url.pathname === '/feed.json') {
        if (feed === 'error') return route.fulfill({ status: 503 });
        if (feed === 'updated') return route.fulfill({ json: [{ title: 'Fresh arrival', image: '/stickkers.webp' }] });
      }
      return route.continue();
    });
    await page.clock.install();
    await page.goto(origin);
    const tiles = page.locator('section[aria-labelledby="category-title"]');
    await tiles.scrollIntoViewIfNeeded();
    await page.waitForFunction(() => {
      const images = Array.from(document.querySelectorAll('[aria-labelledby="category-title"] img'));
      return images.length === 8 && images.every(img => img.naturalWidth);
    });
    for (const name of ['Stickers', 'Anime', 'Cinematic', 'Music', 'Abstract', 'Sports', 'View All']) {
      await tiles.getByRole('button', { name: new RegExp(name) }).click();
      const active = ['Stickers', 'View All'].includes(name) ? 'All' : name;
      await page.locator('button[aria-pressed=true]').filter({ hasText: active }).waitFor();
      await page.getByText(/Found [1-9]\d* artifacts/).waitFor();
      await page.getByRole('button', { name: 'Close collection' }).click();
    }
    await tiles.getByRole('button', { name: /Limited Drops/ }).click();
    await page.waitForFunction(() => Math.abs(document.getElementById('drops').getBoundingClientRect().top - 80) < 5);
    if (width < 768) await page.getByLabel('Toggle Menu').click();
    await page.getByRole('link', { name: 'Live Feed', exact: true }).click();
    const gallery = page.locator('#live-feed');
    await page.waitForFunction(() => document.querySelectorAll('#live-feed button img').length === 5);
    await gallery.getByRole('button', { name: /^View / }).first().click();
    await page.getByRole('dialog').waitFor();
    await page.keyboard.press('Escape');
    await page.getByRole('dialog').waitFor({ state: 'hidden' });
    feed = 'error';
    await gallery.getByRole('button', { name: 'Refresh' }).click();
    await gallery.getByText(/Couldn’t refresh/).waitFor();
    assert.equal(await gallery.locator('button img').count(), 5);
    feed = 'updated';
    await page.clock.fastForward(61000);
    await gallery.getByText('Fresh arrival').waitFor();
    assert.equal(await gallery.locator('button img').count(), 1);
    assert.deepEqual(errors, []);
    console.log(width, 'categories, navigation, photo viewer, offline recovery and update passed');
    await page.close();
  }
} finally {
  await browser?.close();
  await server.close();
}
