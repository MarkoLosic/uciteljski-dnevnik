// Poslije npm run build. Za prvo lokalno pokretanje instaliraj Chromium: npx playwright install chromium
import assert from 'node:assert/strict';
import { chromium, webkit } from 'playwright';
import { preview } from 'vite';

const server = await preview({ configFile: false, preview: { host: '127.0.0.1', port: 0 } });
const baseURL = server.resolvedUrls.local[0];
async function provjeriPouzdanost(engine) {
  const instance = await engine.launch();
  try {
    const context = await instance.newContext({ baseURL, hasTouch: true, reducedMotion: 'reduce', viewport: { width: 375, height: 812 } });
    context.setDefaultTimeout(6000);
    const errors = [];
    context.on('page', (tab) => tab.on('pageerror', (error) => errors.push(error.message)));
    await context.route('**/*', (route) =>
      route.request().url().startsWith(baseURL) ? route.continue() : route.abort(),
    );
    const first = await context.newPage();
    const second = await context.newPage();
    const draft = '/pripreme/moja-priprema/index.html';
    const title = first.locator('#moja-naziv');
    const read = () => second.evaluate(() => JSON.parse(localStorage.getItem('pripreme_moja')).naziv);
    await first.goto(draft);
    await title.fill('Prvi naslov');
    await first.getByText('Sačuvano na ovom uređaju.', { exact: true }).waitFor();
    await second.goto(draft);
    await second.locator('#moja-naziv').fill('Novi naslov');
    await second.getByText('Sačuvano na ovom uređaju.', { exact: true }).waitFor();
    await first.goto('/');
    assert.equal(await read(), 'Novi naslov');

    await first.goto(draft);
    assert.equal(await title.inputValue(), 'Novi naslov');
    await second.locator('#moja-naziv').fill('Zadnji naslov');
    await second.getByText('Sačuvano na ovom uređaju.', { exact: true }).waitFor();
    await title.fill('Moja kopija');
    await first.getByText(/sačuvan kao zasebna kopija/).waitFor();
    assert.equal(await read(), 'Zadnji naslov');
    await first.reload();
    assert.equal(await title.inputValue(), 'Zadnji naslov');
    await first.locator('#nacrti').selectOption({ index: 1 });
    assert.equal(await title.inputValue(), 'Moja kopija');
    first.once('dialog', (dialog) => dialog.accept());
    await first.locator('#mojaObrisi').click();
    await first.locator('#izborNacrta').waitFor({ state: 'hidden' });
    assert.equal(await read(), 'Zadnji naslov');
    await first.evaluate(() => { Storage.prototype.setItem = () => { throw new Error('Nema mjesta'); }; });
    await title.fill('Nesačuvano');
    await first.getByText(/Nacrt nije sačuvan/).waitFor();

    await first.goto('/pripreme/index.html');
    const search = first.locator('#poljePretraga');
    const slugs = () => first.locator('.lesson-card').evaluateAll((cards) => cards.map((card) => card.dataset.slug));
    await search.fill('množenje 3. razred RS');
    const expected = await slugs();
    assert.ok(expected.length && expected.every((slug) => slug.startsWith('3-razred-rs-')));
    await search.fill('РС трећи разред множење');
    assert.deepEqual(await slugs(), expected);
    await search.fill('mnozenje sa 5');
    assert.ok((await slugs())[0].includes('mnozenje-i-dijeljenje-brojem-5'));
    await search.fill('sabiranje do 100');
    assert.ok((await slugs()).some((slug) => slug.includes('sabiranje') && slug.includes('do-100')));
    await search.fill('tablica matematika množenje');
    assert.ok((await slugs()).length);
    await search.fill('');
    const system = first.locator('#filterSistem');
    await system.selectOption('FBiH');
    assert.ok(await first.locator('#filterPredmet option[value="Digitalni svijet"]').isDisabled());
    await system.selectOption('RS');
    await first.locator('#filterPredmet').selectOption('Digitalni svijet');
    const card = first.locator('.lesson-card').first();
    await card.press('Enter');
    await first.locator('#dugmeZatvoriModal').waitFor();
    await first.keyboard.press('Shift+Tab');
    assert.ok(await first.evaluate(() => !!document.activeElement.closest('[role=dialog]')));
    await first.keyboard.press('Escape');
    await first.waitForURL((url) => !url.hash);
    assert.ok(await card.evaluate((el) => el === document.activeElement));
    await first.goBack();
    assert.ok(!first.url().includes('#priprema='));
    await first.goto('/pripreme/index.html#priprema=' + expected[0]);
    await first.locator('#dugmeZatvoriModal').click();
    await first.waitForURL((url) => !url.hash);
    assert.ok(first.url().includes('/pripreme/index.html'));

    const generator = '/radni-listovi/generator-matematika';
    await first.goto(generator);
    await first.waitForURL((url) => url.searchParams.has('listic'));
    assert.equal(await first.getByLabel('Nastavni program').inputValue(), 'RS');
    assert.equal(await first.getByRole('button', { name: 'Množenje', exact: true }).count(), 0);
    await first.goto(generator + '?razred=2&racun=mul&do=100');
    await first.waitForURL((url) => url.searchParams.has('listic'));
    assert.equal(new URL(first.url()).searchParams.get('razred'), '3');
    await first.goto(generator + '?razred=2&racun=mul&do=100&listic=27');
    assert.equal(await first.getByLabel('Nastavni program').inputValue(), 'Svi');

    await first.goto('/provjere');
    const grade = first.getByLabel('Razred');
    const subject = first.getByLabel('Oblast');
    await grade.selectOption('2');
    assert.equal(await subject.locator('option').count(), 3);
    assert.match(await first.locator('.test-paper').first().innerText(), /do 20/);
    await grade.selectOption('3');
    await subject.selectOption('mul');
    await first.getByLabel('Težina').selectOption('2');
    await first.getByLabel('Broj grupa').selectOption('4');
    await first.getByLabel('Broj zadataka').selectOption('20');
    await first.getByLabel('Trajanje').selectOption('45');
    await first.getByLabel('Bodova po zadatku').selectOption('3');
    await first.locator('.toolbox summary').click();
    await first.getByLabel('Ocjena 2').fill('');
    await first.getByLabel('Ocjena 2').pressSequentially('45');
    await first.waitForURL((url) => url.searchParams.get('skala') === '45,65,80,90');
    const link = first.url();
    assert.equal(new URL(link).searchParams.get('minuta'), '45');
    assert.equal(new URL(link).searchParams.get('bodova'), '3');
    await first.evaluate(() => {
      Object.defineProperty(navigator, 'clipboard', { value: { writeText: async (text) => { window.copied = text; } } });
    });
    await first.getByRole('button', { name: 'Kopiraj vezu' }).click();
    assert.equal(await first.evaluate(() => window.copied), link);
    const tasks = await first.locator('.test-paper').allTextContents();
    assert.equal(tasks.length, 4);
    await first.reload();
    await first.locator('.test-paper').first().waitFor();
    assert.deepEqual(await first.locator('.test-paper').allTextContents(), tasks);
    await second.evaluate(() => localStorage.setItem('pripreme_program', 'FBiH'));
    await second.goto(link);
    assert.equal(await second.getByLabel('Nastavni program').inputValue(), 'RS');
    assert.equal(await second.getByLabel('Ocjena 2').inputValue(), '45');
    assert.deepEqual(await second.locator('.test-paper').allTextContents(), tasks);
    await first.getByText('Novi zadaci', { exact: false }).first().click();
    await first.waitForURL((url) => url.searchParams.get('provjera') !== new URL(link).searchParams.get('provjera'));
    const number = new URL(first.url()).searchParams.get('provjera');
    await first.locator('.test-paper p').first().filter({ hasText: 'Br. ' + number }).waitFor();
    assert.notDeepEqual(await first.locator('.test-paper').allTextContents(), tasks);
    for (const width of [375, 768, 1024]) {
      await first.setViewportSize({ width, height: 812 });
      assert.ok(await first.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    }
    assert.deepEqual(errors, []);
    console.log(engine.name() + ' — nacrti, pretraga, fokus, programi i ponovno otvaranje provjere rade ispravno.');
  } finally {
    await instance.close();
  }
}

let browser;
try {
  await provjeriPouzdanost(chromium);
  if (process.env.PROVJERI_WEBKIT) await provjeriPouzdanost(webkit);
  browser = await chromium.launch();
  const page = await browser.newPage({ baseURL, hasTouch: true, reducedMotion: 'reduce' });
  page.setDefaultTimeout(5000);
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.route('**/*', (route) =>
    route.request().url().startsWith(baseURL) ? route.continue() : route.abort(),
  );

  await page.setViewportSize({ width: 667, height: 375 });
  for (const [path, id] of [
    ['/', 'mobile-nav'],
    ['/pripreme/index.html', 'mobilniMeni'],
  ]) {
    await page.goto(path);
    const toggle = page.locator(`button[aria-controls="${id}"]`);
    await toggle.tap();
    const menu = page.locator('#' + id);
    await menu.waitFor();
    const box = await menu.boundingBox();
    assert.ok(box.y + box.height <= 375, 'Meni izlazi iz ekrana na ' + path);
    const last = menu.locator('a').last();
    await last.focus();
    assert.ok(await last.evaluate((el) => el.getBoundingClientRect().bottom <= innerHeight));
    await page.keyboard.press('Escape');
    await menu.waitFor({ state: 'hidden' });
    assert.ok(await toggle.evaluate((el) => el === document.activeElement));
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
  assert.ok(await page.locator('.print-credit:visible').count());
  const samples = await page.evaluate(() => {
    const format = window.AlatiPripreme.tekstZaDnevnik;
    return [format({ naziv: 'Primjer' }, false, ''), format({ naziv: 'Primjer' })];
  });
  assert.ok(!samples[0].includes('Marko Lošić'));
  assert.match(samples[1], /Marko Lošić · www.učiteljskidnevnik.online/);
  const fits = async () =>
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), page.url());
  await page.goto('/provjere');
  await page.getByLabel('Broj grupa').selectOption('4');
  await page.getByLabel('Broj zadataka').selectOption('20');
  await page.getByLabel('Razred').selectOption('5');
  await page.getByLabel('Težina').selectOption('2');
  await fits();
  const sheets = page.locator('.test-paper');
  assert.equal(await sheets.count(), 4);
  const tasks = await sheets.locator('li').allInnerTexts();
  assert.equal(tasks.length, 80);
  assert.notDeepEqual(tasks.slice(0, 20), tasks.slice(20, 40));
  const checkPages = async (count) => {
    await page.emulateMedia({ media: 'print' });
    const credits = page.locator(count === 1 ? 'style[data-print-credit], .print-credit:visible' : '.test-paper .material-credit:visible');
    assert.equal(await credits.count(), count);
    for (const text of await credits.allTextContents()) {
      assert.match(text, /© \d{4} Marko Lošić · www\.učiteljskidnevnik\.online/);
      assert.ok(text.includes('Zabranjeno objavljivanje i prodaja bez dozvole autora.'));
    }
    const pdf = await page.pdf({ preferCSSPageSize: true });
    await page.emulateMedia({ media: 'screen' });
    assert.equal(pdf.toString('latin1').match(/\/Type\s*\/Page\b/g)?.length, count);
  };
  await checkPages(4);
  await page.evaluate(() => {
    window.print = () => {};
  });
  await page.getByText('Štampaj rješenja').click();
  const solved = await sheets.locator('li').allInnerTexts();
  for (const [i, row] of solved.entries()) {
    const [a, b, result] = row.match(/\d+/g).slice(1, 4).map(Number);
    assert.equal(row.includes('+') ? a + b : a - b, result);
    assert.equal(row, tasks[i].replace('____', String(await sheets.locator('li strong').nth(i).innerText())));
  }
  await checkPages(4);
  await page.evaluate(() => window.dispatchEvent(new Event('afterprint')));
  assert.deepEqual(await sheets.locator('li').allInnerTexts(), tasks);
  await page.getByLabel('Razred').selectOption('1');
  assert.equal(await page.getByLabel('Oblast').locator('option').count(), 3);
  await page.goto('/ucionica');
  const tool = page.getByLabel('Alat', { exact: true });
  for (let i = 0; i < 11; i++) {
    await tool.selectOption(String(i));
    assert.match(await page.locator('.board .material-credit').innerText(), /Marko Lošić/);
    await fits();
  }
  await tool.selectOption('9');
  await page.getByText('Promiješaj').click();
  assert.equal(await page.locator('.board input').count(), 0);
  for (const word of ['Mala', 'ptica', 'gradi', 'gnijezdo.'])
    await page.getByRole('button', { name: word, exact: true }).click();
  assert.equal(await page.locator('.board [role=status]').innerText(), 'Bravo!');
  await tool.selectOption('2');
  await page.locator('.board textarea').fill('A\nB\nC\nD\nE');
  await page.getByText('Podijeli u grupe').click();
  assert.equal(await page.locator('.board [role=status] p').count(), 2);
  await tool.selectOption('4');
  await page.getByText('+ 5 minuta').click();
  assert.equal(await page.locator('.board strong').innerText(), '09:20');
  await page.goto('/bs/roditelji');
  await page.locator('summary').filter({ hasText: 'Matematika kod kuće' }).click();
  await page.getByText('Tablica množenja', { exact: false }).first().click();
  const topics = page.locator('.veceras select');
  await topics.waitFor();
  assert.equal(await topics.locator('option').count(), 13);
  await page.locator('.veceras button[aria-pressed]').nth(1).click();
  assert.match(await page.locator('.veceras [role=status]').innerText(), /Bravo/);
  for (let i = 0; i < 13; i++) {
    await topics.selectOption({ index: i });
    assert.equal(await page.locator('.veceras ol').first().locator('li').count(), 3);
    await fits();
  }
  await checkPages(1);
  console.log('Provjere, štampa, učionica i kućne vježbe rade ispravno.');
  assert.deepEqual(errors, []);
  console.log('Mobilni meni, pretraga i pripreme za tri nivoa rade ispravno.');
} finally {
  await browser?.close();
  server.httpServer.close();
}
