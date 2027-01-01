// Poslije builda. Bez argumenata pregleda sve dopune od januara, inače samo navedene listove.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { preview } from 'vite';
import { build } from 'esbuild';

const bundle = await build({ entryPoints: ['src/games/ids.ts'], write: false, format: 'esm' });
const sheets = await import('data:text/javascript;base64,' + Buffer.from(bundle.outputFiles[0].contents).toString('base64'));
const ids = process.argv.length > 2 ? process.argv.slice(2) : [
  ...sheets.PRACTICE_IDS, ...sheets.THOUSAND_IDS, ...sheets.LANGUAGE_PRACTICE_IDS, ...sheets.WORLD_PRACTICE_IDS,
  ...sheets.DIGITAL_IDS, ...sheets.ART_STUDIO_IDS, ...sheets.MUSIC_LAB_IDS, ...sheets.SPORT_IDS,
];
const queue = ['sr', 'bs', 'hr'].flatMap(locale => ids.map(id => ({ locale, id })));
const errors = [];
let checked = 0;
let pages = 0;
const server = await preview({ configFile: false, preview: { host: '127.0.0.1', port: 0 } });
const baseURL = server.resolvedUrls.local[0];
let browser;
async function worker() {
  const page = await browser.newPage({ baseURL, reducedMotion: 'reduce' });
  page.setDefaultTimeout(8000);
  await page.addInitScript(() => { window.print = () => {}; });
  await page.emulateMedia({ media: 'print' });
  page.on('pageerror', e => errors.push(page.url() + ' ' + e.message));
  while (queue.length) {
    const { locale, id } = queue.shift();
    const path = (locale === 'sr' ? '' : '/' + locale) + '/radni-listovi/' + id;
    try {
      await page.goto(path, { waitUntil: 'domcontentloaded' });
      const button = page.locator('section[aria-labelledby="rjesenja"] button');
      await button.waitFor({ state: 'attached' });
      for (const key of [false, true]) {
        if (key) await button.evaluate(el => el.click());
        const sheetsOnPaper = page.locator('article.sheet:visible');
        const issues = await sheetsOnPaper.evaluateAll(async (articles, answers) => {
          await document.fonts.ready;
          const issues = [];
          for (const sheet of articles) {
            if (sheet.classList.contains('sheet-answers') !== answers) issues.push('pogrešna strana');
            const footer = sheet.querySelector('.sheet-footer');
            if (!footer?.innerText.includes('Marko Lošić')) issues.push('potpis');
            if (!answers && !sheet.querySelector('.sheet-qr svg')) issues.push('QR');
            if (sheet.scrollWidth > sheet.clientWidth + 1) issues.push('širina');
            const bottom = footer?.getBoundingClientRect().top;
            for (const child of sheet.children) {
              if (child !== footer && child.getBoundingClientRect().bottom > bottom + 1) issues.push('podnožje');
            }
            for (const svg of sheet.querySelectorAll('svg[viewBox^="0 0 600 "]')) {
              const rect = svg.getBoundingClientRect();
              for (const node of svg.querySelectorAll('text')) {
                const t = node.getBoundingClientRect();
                if (t.width && (t.left < rect.left - 1 || t.right > rect.right + 1 || t.bottom > rect.bottom + 1 || t.top < rect.top - 1))
                  issues.push('izvan crteža: ' + node.textContent);
              }
            }
          }
          return issues;
        }, key);
        const count = await sheetsOnPaper.count();
        assert.ok(key ? count === 1 : count > 0, 'broj strana ' + count);
        pages += count;
        for (const issue of issues) errors.push(path + (key ? ' ključ ' : ' list ') + issue);
      }
      if (++checked % 100 === 0) console.log('Pregledano:', checked);
    } catch (e) { errors.push(path + ' ' + e.message); }
  }
}
try {
  browser = await chromium.launch();
  await Promise.all(Array.from({ length: 4 }, worker));
  console.log('Listova:', ids.length, 'jezičkih verzija:', checked, 'strana:', pages, 'problema:', errors.length);
  if (errors.length) {
    console.error(errors.join('\n'));
    process.exitCode = 1;
  }
} finally {
  await browser?.close();
  server.httpServer.close();
}
