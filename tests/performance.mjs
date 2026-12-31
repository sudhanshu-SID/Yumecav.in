import { chromium } from 'playwright-core';
import { preview } from 'vite';
import assert from 'node:assert/strict';

const server = await preview({ preview: { host: '127.0.0.1', port: 4193, strictPort: true } });
const origin = 'http://127.0.0.1:4193';
let browser;
try {
  browser = await chromium.launch({ channel: 'chrome' });
  for (const width of [390, 1366]) {
    const page = await browser.newPage({ viewport: { width, height: 820 } });
    const errors = [];
    const frames = new Set();
    page.on('pageerror', error => errors.push(error.name));
    page.on('response', response => {
      if (response.status() >= 400) errors.push(response.status());
    });
    await page.route('**/*', route => {
      const url = new URL(route.request().url());
      if (url.pathname.startsWith('/poster_reveal/')) frames.add(url.pathname);
      return url.origin === origin ? route.continue() : route.abort();
    });
    await page.goto(origin, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(2500);
    const stats = await page.evaluate(() => {
      const entries = performance.getEntriesByType('resource');
      return {
        images: entries.filter(r => r.initiatorType === 'img').length,
        bytes: entries.reduce((n, r) => n + r.encodedBodySize, 0),
        styled: !!document.querySelector('link[rel=stylesheet]') && document.images.length > 0,
        overflow: document.body.scrollWidth > innerWidth,
      };
    });
    console.log(width, stats);
    assert.ok(stats.styled && !stats.overflow && stats.bytes < 4000000);
    assert.equal(frames.size, 0);
    await page.locator('#poster-reveal').evaluate(element =>
      element.scrollIntoView({ block: 'start', behavior: 'instant' })
    );
    const poster = page.getByAltText('Poster Reveal Animation');
    await poster.waitFor();
    await page.waitForFunction(() => document.querySelector('img[alt="Poster Reveal Animation"]').naturalWidth > 0);
    await page.waitForTimeout(1400);
    console.log('Frames requested at rest:', frames.size);
    assert.ok(frames.size <= 16);
    await page.evaluate(() => window.scrollBy({ top: innerHeight * 1.5, behavior: 'instant' }));
    await page.waitForFunction(() => {
      const img = document.querySelector('img[alt="Poster Reveal Animation"]');
      return img.naturalWidth && /0007[345]\.webp/.test(img.src);
    }, null, { timeout: 8000 });
    assert.deepEqual(errors, []);
    await page.close();
  }
} finally {
  await browser?.close();
  await server.close();
}
