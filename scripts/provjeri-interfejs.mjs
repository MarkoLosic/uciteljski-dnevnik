// Poslije npm run build. Za prvo lokalno pokretanje instaliraj Chromium: npx playwright install chromium
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { preview } from 'vite';

const server = await preview({ configFile: false, preview: { host: '127.0.0.1', port: 0 } });
const baseURL = server.resolvedUrls.local[0];
let browser;
try {
  browser = await chromium.launch();
  const page = await browser.newPage({ baseURL, hasTouch: true, reducedMotion: 'reduce' });
  page.setDefaultTimeout(5000);
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.route('**/*', route =>
    route.request().url().startsWith(baseURL) ? route.continue() : route.abort()
  );

  await page.setViewportSize({ width: 667, height: 375 });
  for (const [path, id] of [['/', 'mobile-nav'], ['/pripreme/index.html', 'mobilniMeni']]) {
    await page.goto(path);
    const toggle = page.locator(`button[aria-controls="${id}"]`);
    await toggle.tap();
    const menu = page.locator('#' + id);
    await menu.waitFor();
    const box = await menu.boundingBox();
    assert.ok(box.y + box.height <= 375, 'Meni izlazi iz ekrana na ' + path);
    const last = menu.locator('a').last();
    await last.focus();
    assert.ok(await last.evaluate(el => el.getBoundingClientRect().bottom <= innerHeight));
    await page.keyboard.press('Escape');
    await menu.waitFor({ state: 'hidden' });
    assert.ok(await toggle.evaluate(el => el === document.activeElement));
  }

  await page.setViewportSize({ width: 360, height: 800 });
  const search = page.locator('#poljePretraga');
  assert.ok((await search.boundingBox()).y < 450, 'Pretraga je prenisko');
  await search.fill('množenje');
  const cards = page.locator('.lesson-card');
  const titles = await cards.allTextContents();
  assert.ok(titles.length > 0);
  for (const query of ['mnozenje', 'множење']) {
    await search.fill(query);
    assert.deepEqual(await cards.allTextContents(), titles);
  }
  await search.press('Enter');
  assert.equal(await page.evaluate(() => document.activeElement.id), 'brojacRezultata');

  for (const key of ['Enter', 'Space', 'tap']) {
    await page.goto('/pripreme/index.html?pretraga=sabiranje');
    const levels = page.locator('.btn-card-levels').first();
    if (key === 'tap') await levels.tap();
    else await levels.press(key);
    await page.locator('#sekcijaTriNivoa').waitFor();
  }
  assert.deepEqual(errors, []);
  console.log('Mobilni meni, pretraga i pripreme za tri nivoa rade ispravno.');
} finally {
  await browser?.close();
  server.httpServer.close();
}
