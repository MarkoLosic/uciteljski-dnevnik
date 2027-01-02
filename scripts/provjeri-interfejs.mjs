// Poslije npm run build. Za prvo lokalno pokretanje instaliraj Chromium: npx playwright install chromium
import assert from 'node:assert/strict';
import { chromium, webkit } from 'playwright';
import { preview } from 'vite';

const server = await preview({ preview: { host: '127.0.0.1', port: 0 } });
const baseURL = server.resolvedUrls.local[0];
async function provjeriPotpisListova(page) {
  for (const id of ['testMathRS2', 'testMathRS4', 'mathDirections', 'mathPathLength', 'sportCatch', 'sportChess', 'sportBreath', 'musicLabPercussion', 'musicLabCompose', 'artRain', 'artWheel12', 'digitalMaze', 'digitalQuiz', 'digitalCheck4', 'worldShadow', 'worldFirstCheck', 'worldReview', 'langMessages', 'mathFive']) {
    await page.goto('/radni-listovi/' + id);
    await page.locator('#rjesenja').waitFor();
    await page.evaluate(() => { window.print = () => {}; });
    for (const key of [false, true]) {
      if (key) await page.locator('section[aria-labelledby="rjesenja"] button').click();
      await page.emulateMedia({ media: 'print' });
      const pages = page.locator('article.sheet:visible');
      const count = !key && id === 'langMessages' ? 2 : 1;
      assert.equal(await pages.count(), count, id);
      for (const sheet of await pages.all()) {
        assert.equal(await sheet.evaluate(el => el.classList.contains('sheet-answers')), key);
        assert.match(await sheet.locator('.sheet-eyebrow').innerText(), /učiteljskidnevnik\.online/i);
        const footer = sheet.locator('.sheet-footer:visible');
        assert.match(await footer.innerText(), /© \d{4} Marko Lošić · www\.učiteljskidnevnik\.online/);
        assert.match(await footer.innerText(), /Zabranjeno objavljivanje i prodaja bez dozvole autora/);
        if (!key) assert.equal(await sheet.locator('.sheet-qr svg:visible').count(), 1);
      }
      await page.emulateMedia({ media: 'screen' });
    }
  }
}

async function provjeriKatalog(page) {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto('/radni-listovi');
  const cards = page.locator('main a.card:has(h3)');
  const input = page.locator('main input[type="search"]');
  assert.ok((await input.boundingBox()).y < 300);
  assert.ok((await cards.first().boundingBox()).y < 800);
  const sheet = cards.nth(40);
  await sheet.scrollIntoViewIfNeeded();
  const y = await page.evaluate(() => scrollY);
  const path = await sheet.getAttribute('href');
  for (const back of ['preglednik', 'link']) {
    await sheet.tap();
    await page.waitForURL((url) => url.pathname === path);
    const returnLink = page.locator('main a[href="/radni-listovi"]').first();
    await returnLink.waitFor();
    if (back === 'link') await returnLink.tap();
    else await page.goBack();
    await sheet.waitFor();
    await page.waitForFunction((position) => Math.abs(scrollY - position) < 10, y);
    assert.ok(await sheet.evaluate((el) => el === document.activeElement));
  }

  await page.locator('main search select').selectOption('math');
  await input.fill('množenje');
  await cards.first().evaluate((link) => link.click());
  await page.waitForURL((url) => url.pathname.startsWith('/radni-listovi/'));
  await page.locator('main a[href^="/radni-listovi?"]').first().waitFor();
  await page.goBack();
  await page.waitForFunction(() => document.activeElement.matches('main a.card'));
  assert.equal(await input.inputValue(), 'množenje');
  assert.equal(await page.locator('main search select').inputValue(), 'math');

  await page.locator('button[aria-controls="mobile-nav"]').tap();
  await page.locator('#mobile-nav a[href="/#pretraga"]').tap();
  const area = page.locator('#pretraga');
  const search = area.locator('input');
  await search.waitFor();
  await page.waitForFunction(() => document.activeElement.matches('#pretraga input'));
  assert.equal(await area.getByLabel('Moj razred').count(), 0);
  const historyKeys = () => page.evaluate(() => Object.keys(localStorage).filter((key) => key.startsWith('dnevnik_nedavno_')));
  assert.deepEqual(await historyKeys(), []);
  const draft = await page.evaluate(() => {
    for (const id of ['sr', 'bs', 'hr', 'en', 'de', 'pripreme']) {
      localStorage.setItem('dnevnik_nedavno_' + id, JSON.stringify([{ path: '/blog', title: 'Stari zapis', at: 1 }]));
    }
    localStorage.setItem('dnevnik_razred', '3');
    localStorage.setItem('pripreme_sacuvane', '["probna-priprema"]');
    return localStorage.getItem('pripreme_moja');
  });
  await page.reload();
  await search.waitFor();
  assert.equal(await page.evaluate(() => localStorage.getItem('dnevnik_razred')), null);
  assert.equal(await area.locator('a[href*="razred="]').count(), 0);
  assert.equal(await area.locator('form select').first().inputValue(), '');
  assert.deepEqual(await historyKeys(), []);
  assert.equal(await area.getByText(/Nedavno otvoreno|Obriši istoriju|Stari zapis/).count(), 0);
  assert.equal(await page.evaluate(() => localStorage.getItem('pripreme_moja')), draft);
  assert.equal(await page.evaluate(() => localStorage.getItem('pripreme_sacuvane')), '["probna-priprema"]');

  const toggleFilters = area.locator('button[aria-controls="filteri-pretrage"]');
  const filterPanel = area.locator('#filteri-pretrage');
  assert.equal(await toggleFilters.getAttribute('aria-expanded'), 'false');
  assert.ok(await filterPanel.isHidden());
  await toggleFilters.tap();
  await filterPanel.waitFor();
  await filterPanel.locator('select').first().focus();
  await page.keyboard.press('Escape');
  await filterPanel.waitFor({ state: 'hidden' });
  assert.ok(await toggleFilters.evaluate((button) => button === document.activeElement));
  await search.fill('множење 3. разред');
  const lessons = area.locator('a[href^="/pripreme/"]');
  await lessons.first().waitFor();
  for (const prefix of ['/radni-listovi/', '/provjere?', '/roditelji/', '/blog/']) {
    await area.locator('a[href^="' + prefix + '"]').first().waitFor();
  }
  await toggleFilters.tap();
  await area.getByLabel('Program', { exact: true }).selectOption('RS');
  await page.waitForURL((url) => url.searchParams.get('sistem') === 'RS');
  await area.getByLabel('Predmet', { exact: true }).selectOption('math');
  await page.waitForURL((url) => url.searchParams.get('predmet') === 'math');
  await toggleFilters.tap();
  await filterPanel.waitFor({ state: 'hidden' });
  assert.equal(await toggleFilters.innerText().then((s) => s.trim().slice(-1)), '3');
  assert.ok(await lessons.count() > 0);
  assert.ok(await lessons.evaluateAll((links) => links.every((link) => link.pathname.startsWith('/pripreme/3-razred-rs-'))));
  const generator = area.locator('a[href^="/provjere?"]');
  await generator.tap();
  await page.waitForURL((url) => url.searchParams.has('provjera'));
  assert.equal(await page.getByLabel('Oblast').inputValue(), 'mul');
  await page.goBack();
  await generator.waitFor();
  assert.equal(await search.inputValue(), 'множење 3. разред');
  await area.locator('form select').first().selectOption('');
  await page.waitForURL((url) => url.searchParams.get('razred') === 'svi');
  await page.waitForFunction(() => document.querySelector('#pretraga form select').value === '');
  await page.goto('/?predmet=digital&razred=3');
  await area.locator('a[href^="/radni-listovi/digital"]').first().waitFor();
  await area.locator('a[href^="/pripreme/3-razred-rs-digitalni-svijet"]').first().waitFor();
  assert.equal(await area.locator('option[value="digital"]').count(), 1);
  await page.goto('/?predmet=sport&razred=3');
  await area.locator('a[href^="/radni-listovi/sport"]').first().waitFor();
  await area.locator('a[href^="/pripreme/3-razred-rs-tjelesni-odgoj"]').first().waitFor();
  assert.equal(await area.locator('option[value="sport"]').count(), 1);
  await page.goto('/radni-listovi?oblast=sport&razred=3');
  await page.locator('main a[href="/radni-listovi/sportChess"]').first().waitFor();
  assert.equal(await page.locator('main a[href="/radni-listovi/sportCatch"]').count(), 0);
  await page.goto('/radni-listovi?oblast=music&razred=5');
  await page.locator('main a[href="/radni-listovi/musicLabCompose"]').first().waitFor();
  assert.equal(await page.locator('main a[href="/radni-listovi/musicLabVerse"]').count(), 0);
  await page.goto('/radni-listovi?oblast=art&razred=4');
  await page.locator('main a[href="/radni-listovi/artAvenue"]').first().waitFor();
  assert.equal(await page.locator('main a[href="/radni-listovi/artStreetDepth"]').count(), 0);
  await page.goto('/radni-listovi?oblast=digital&razred=5');
  await page.locator('main a[href="/radni-listovi/digitalQuiz"]').first().waitFor();
  assert.equal(await page.locator('main a[href="/radni-listovi/digitalMaze"]').count(), 0);
  await page.goto('/?predmet=math');
  const sheets = area.locator('a[href^="/radni-listovi/"]');
  await sheets.first().waitFor();
  const sheetGroup = area.locator('section:has(> h3)').filter({ has: page.locator('a[href^="/radni-listovi/"]') }).first();
  await sheetGroup.getByRole('button').tap();
  await sheets.nth(8).waitFor();
  const morePath = await sheets.nth(8).getAttribute('href');
  await sheets.nth(8).tap();
  await page.waitForURL((url) => url.pathname === morePath);
  await page.locator('main a[href="/radni-listovi"]').first().waitFor();
  await page.goBack();
  await sheets.nth(8).waitFor();
  assert.equal(await sheets.nth(8).getAttribute('href'), morePath);
  await page.goto('/?trazi=baloni');
  await area.locator('a[href^="/igre/"]').first().waitFor();

  for (const language of ['bs', 'hr', 'en', 'de']) {
    await page.goto('/' + language);
    await search.waitFor();
    assert.equal(await area.locator('select:not(#filteri-pretrage select)').count(), 0);
    await toggleFilters.tap();
    await area.locator('form select').nth(1).selectOption('math');
    await area.locator('a[href^="/' + language + '/"]').first().waitFor();
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  }

  await page.setViewportSize({ width: 1366, height: 800 });
  await page.goto('/');
  const more = page.locator('header details').filter({ hasText: 'Više' });
  await more.locator('summary').click();
  await more.locator('a[href="/provjere"]').waitFor();
  await page.keyboard.press('Escape');
  assert.ok(await more.evaluate((el) => !el.open && el.querySelector('summary') === document.activeElement));

  const banks = [];
  const onRequest = (request) => {
    const path = new URL(request.url()).pathname;
    if (path.startsWith('/pripreme/zadaci/')) banks.push(path.split('/').pop());
  };
  await page.evaluate(() => localStorage.setItem('dnevnik_nedavno_pripreme', '[]'));
  page.on('request', onRequest);
  await page.goto('/pripreme/index.html?predmet=Matematika&razred=3');
  assert.deepEqual(banks, ['osnova.js']);
  assert.deepEqual(await historyKeys(), []);
  const results = page.locator('.lesson-card');
  const initial = await results.count();
  await page.locator('#dugmeUcitajJos').click();
  const extended = await results.count();
  assert.ok(extended > initial);
  await page.reload();
  assert.equal(await results.count(), extended);
  await results.first().click();
  await page.locator('#dugmeZatvoriModal').waitFor();
  assert.deepEqual(banks.slice(1), ['osnova.js', 'matematika.js']);
  await page.keyboard.press('Escape');
  await page.waitForURL((url) => !url.hash);
  await page.locator('#filterPredmet').selectOption('Maternji jezik');
  // Odlazak iz prethodne pripreme može prijaviti hashchange dok se već učitava sljedeća.
  await results.first().evaluate((card) => {
    card.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  });
  await page.locator('#dugmeZatvoriModal').waitFor();
  assert.equal(banks.at(-1), 'jezik.js');
  assert.deepEqual(await historyKeys(), []);
  page.off('request', onRequest);
}

// Memorija samo za ovu stranicu. Provjera ne mijenja korisnikov međuspremnik.
async function kopiraj(page, id) {
  return page.evaluate(async id => {
    let tekst;
    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: async t => { tekst = t; } } });
    document.getElementById(id).click();
    return tekst;
  }, id);
}

async function provjeriPismo(page) {
  await page.goto('/pripreme/index.html');
  const adresa = async id => page.evaluate(id => nastavneJedinice.find(j => j.id === id).slug, id);
  async function otvori(id) {
    const slug = await adresa(id);
    await page.goto('/pripreme/index.html?predmet=Svi#priprema=' + slug);
    await page.waitForFunction(slug => document.getElementById('akcijaPrilagodi').href.includes('od=' + slug), slug);
    return slug;
  }
  await page.locator('#dugmePismo').click();
  const parovi = await page.evaluate(() => nastavneJedinice.flatMap(j => {
    const par = j.naziv.match(/(?:pisanje štampanog slova |pisanog slova )(\S+,? \S+)(?: – latinica|$)/);
    if (!par || j.naziv.includes('ćirilica')) return [];
    return [[par[1], window.AlatiPripreme.preslovi(j.naziv, j)]];
  }));
  assert.ok(parovi.length >= 60);
  for (const [par, naziv] of parovi) assert.ok(naziv.includes(par), naziv);
  const rimski = await otvori(686);
  const oznake = 'I, V, X, L, C, D, M';
  assert.ok((await page.locator('#modalNaslovJedinice').innerText()).includes(oznake));
  await page.locator('#dugmeGenerisiTriNivoa').click();
  await page.locator('#sekcijaTriNivoa').waitFor();
  assert.match(await page.locator('#sekcijaTriNivoa').innerText(), /CCCXLIX/);
  const tekst = await kopiraj(page, 'akcijaKopirajEDnevnik');
  assert.match(tekst, /I је 1, V је 5, X је 10, L је 50/);
  assert.match(tekst, /MMXXVI/);
  assert.match(tekst, /XXIV/);
  await otvori(394);
  assert.match(await page.locator('#modalNaslovJedinice').innerText(), /од I до XII/);
  await otvori(358);
  const poredi = await kopiraj(page, 'akcijaKopirajEDnevnik');
  assert.match(poredi, /латинично H/);
  assert.match(poredi, /изгледа као P/);
  assert.match(poredi, /Учитељ показује/);
  assert.match(poredi, /lj, nj и dž/);
  await otvori(583);
  assert.match(await page.locator('#modalGlavni').innerText(), /a, e, o се пишу/);
  assert.match(await page.locator('#modalGlavni').innerText(), /латинично u/);
  await otvori(597);
  assert.match(await page.locator('#modalNaslovJedinice').innerText(), /Lj lj, Nj nj, Dž dž/);
  await otvori(286);
  assert.match(await page.locator('#modalNaslovJedinice').innerText(), /слова A a – латиница/);
  assert.match(await kopiraj(page, 'akcijaKopirajEDnevnik'), /„Amila“, „avion“/);
  await page.goto('/pripreme/' + rimski + '/index.html');
  await page.waitForFunction(() => document.documentElement.lang === 'sr-Cyrl-BA');
  assert.ok((await page.locator('main').innerText()).includes(oznake));
}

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
    const canton = first.locator('#filterKanton');
    await canton.selectOption('KS');
    await first.locator('#filterPredmet').selectOption('Matematika');
    const multiply = first.locator('.lesson-card[data-slug*="pojam-mnozenja"]');
    await first.locator('[data-razred="2"]').click();
    assert.equal(await multiply.count(), 0);
    await first.locator('[data-razred="3"]').click();
    assert.equal(await multiply.locator('.badge-grade').innerText(), '3. razred');
    assert.match(await first.locator('#izvoriKantona a').getAttribute('href'), /Matematika.pdf#page=15$/);
    await first.reload();
    assert.equal(await canton.inputValue(), 'KS');
    await multiply.press('Enter');
    await first.locator('#dugmeZatvoriModal').waitFor();
    assert.match(await first.locator('#metaRazredOdjeljenje').textContent(), /3\. razred/);
    const adapt = await first.locator('#akcijaPrilagodi').getAttribute('href');
    assert.match(adapt, /kanton=KS/);
    const sharedLink = new URL(await kopiraj(first, 'akcijaKopirajLink'));
    assert.deepEqual(Object.fromEntries(sharedLink.searchParams), { sistem: 'FBiH', kanton: 'KS' });
    const recipient = await instance.newPage({ baseURL });
    recipient.setDefaultTimeout(6000);
    await recipient.goto(sharedLink.href);
    await recipient.locator('#dugmeZatvoriModal').waitFor();
    assert.equal(await recipient.locator('#filterKanton').inputValue(), 'KS');
    assert.match(await recipient.locator('#metaRazredOdjeljenje').textContent(), /3\. razred/);
    await recipient.close();
    const editor = await instance.newPage({ baseURL });
    editor.setDefaultTimeout(6000);
    await editor.goto(draft + new URL(adapt, baseURL).search);
    await editor.waitForFunction(() => document.querySelector('#moja-cjelina').value.includes('Kanton Sarajevo'), null, { timeout: 6000 });
    await editor.reload();
    assert.equal(await editor.locator('#moja-razred').inputValue(), '3');
    assert.match(await editor.locator('#moja-program option:checked').innerText(), /Kanton Sarajevo/);
    // Učitaj i nacrt sačuvan prije uvođenja oznaka kantona u obrazac.
    await editor.evaluate(() => {
      const draft = JSON.parse(localStorage.getItem('pripreme_moja'));
      localStorage.setItem('pripreme_moja', JSON.stringify({ ...draft, program: 'FBiH', kanton: 'Kanton Sarajevo' }));
    });
    await editor.reload();
    await editor.locator('#gotovaPriprema summary').click();
    const choices = editor.locator('#gotovaCas');
    const editorGrade = editor.locator('#gotovaRazred');
    await choices.locator('option[value*="pojam-mnozenja"]').waitFor({ state: 'attached' });
    assert.equal(await editorGrade.inputValue(), '3');
    assert.equal(await editor.locator('#gotovaPredmet').inputValue(), 'Matematika');
    await editorGrade.selectOption('2');
    assert.equal(await choices.locator('option[value*="pojam-mnozenja"]').count(), 0);
    await editorGrade.selectOption('3');
    const division = await choices.locator('option[value*="pojam-dijeljenja"]').getAttribute('value');
    await choices.selectOption(division);
    editor.once('dialog', dialog => dialog.accept());
    await editor.locator('#gotovaUcitaj').click();
    await editor.waitForFunction(() => document.querySelector('#moja-naziv').value.startsWith('Pojam dijeljenja'));
    await editor.reload();
    assert.equal(await editor.locator('#moja-program').inputValue(), 'KS');
    assert.equal(await editor.locator('#moja-razred').inputValue(), '3');
    assert.match(await editor.locator('#moja-cjelina').inputValue(), /Kanton Sarajevo/);
    assert.match(await kopiraj(editor, 'mojaKopiraj'), /Matematika \(3\. razred\)[\s\S]*Kanton Sarajevo/);
    await editor.locator('#moja-program').selectOption('FBiH');
    await editor.locator('#gotovaPriprema summary').click();
    await editorGrade.selectOption('2');
    await choices.locator('option[value*="pojam-mnozenja"]').waitFor({ state: 'attached' });
    await editor.locator('#moja-naziv').fill('Rimski brojevi');
    await editor.locator('#moja-glavniDio').fill('Uporedi I, V, L i XL. I učenik može provjeriti rezultat.');
    await editor.locator('#moja-pismo').selectOption('cir');
    const primjer = 'Упореди I, V, L и XL. И ученик може провјерити резултат.';
    assert.ok((await kopiraj(editor, 'mojaKopiraj')).includes(primjer));
    await editor.evaluate(() => window.dispatchEvent(new Event('beforeprint')));
    assert.equal(await editor.locator('#stampaPripreme [data-polje="glavniDio"]').textContent(), primjer);
    await provjeriPismo(editor);
    await editor.close();
    await first.locator('#dugmeGenerisiTriNivoa').click();
    await first.locator('#sekcijaTriNivoa').waitFor();
    await first.keyboard.press('Escape');
    await first.waitForURL(url => !url.hash);
    for (const width of [375, 768, 1024]) {
      await first.setViewportSize({ width, height: 812 });
      for (const code of ['TK', 'ZDK', 'BPK', 'SBK', 'KSB', 'ZZOO']) {
        await canton.selectOption(code);
        assert.equal(await multiply.count(), 1);
        assert.ok(await first.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      }
    }
    await first.setViewportSize({ width: 375, height: 812 });
    await first.locator('#dugmeResetujFiltere').click();
    assert.equal(await canton.isVisible(), false);
    assert.ok(!new URL(first.url()).searchParams.has('kanton'));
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
    const filter = (name) => first.getByRole('combobox', { name, exact: true });
    const select = async (name, value) => {
      const field = filter(name);
      await field.selectOption(value);
      await field.locator(`option[value="${value}"]:checked`).waitFor({ state: 'attached' });
    };
    const operation = filter('Račun');
    assert.equal(await operation.inputValue(), 'addSub');
    assert.equal(await operation.locator('option[value="mul"]').count(), 0);
    await first.goto(generator + '?razred=2&listic=73714&sistem=RS');
    const range = filter('Brojevi');
    const carry = filter('Prelaz preko desetice');
    assert.equal(await range.inputValue(), '20');
    await select('Prelaz preko desetice', 'with');
    await select('Brojevi', '10');
    await carry.waitFor({ state: 'detached' });
    await first.getByRole('radio', { name: '2. razred' }).press('ArrowRight');
    await first.getByRole('radio', { name: '3. razred', checked: true }).waitFor({ state: 'attached' });
    await select('Račun', 'mul');
    await carry.waitFor({ state: 'detached' });
    assert.equal(await range.inputValue(), '100');
    await select('Šta se traži', 'missing');
    await select('Broj zadataka', 'few');
    await select('Grupe', '2');
    await first.locator('article.sheet').nth(1).waitFor();
    await first.reload();
    await first.locator('article.sheet').nth(1).waitFor();
    assert.equal(new URL(first.url()).searchParams.get('listic'), '73714');
    assert.equal(await filter('Broj zadataka').inputValue(), 'few');
    assert.equal(await filter('Šta se traži').inputValue(), 'missing');
    assert.equal(await operation.inputValue(), 'mul');
    assert.ok(await first.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await select('Nastavni program', 'FBiH');
    await first.waitForURL((url) => url.searchParams.get('sistem') === 'FBiH');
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
    await provjeriKatalog(first);
    assert.deepEqual(errors, []);
    console.log(engine.name() + ' — nacrti, pretraga, povratak u katalog, meni, uklanjanje istorije, programi i ponovno otvaranje provjere rade ispravno.');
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

  await page.setViewportSize({ width: 1160, height: 800 });
  const header = page.locator('.site-header');
  const layout = () => header.locator('.header-bar a:visible, .header-bar button:visible, summary:visible')
    .evaluateAll(items => items.map(item => [item.getAttribute('href'), item.innerText, Math.round(item.getBoundingClientRect().left)]));
  for (const path of ['/en', '/de', '/bs', '/hr', '/']) {
    await page.goto(path);
    await header.locator('.header-nav').waitFor();
    assert.ok(await header.evaluate(el => el.scrollWidth <= el.clientWidth), 'Širina menija na ' + path);
  }
  for (const width of [320, 340, 360, 380]) {
    await page.setViewportSize({ width, height: 760 });
    assert.ok(await header.evaluate(el =>
      el.querySelector('.menu-btn').getBoundingClientRect().right < el.getBoundingClientRect().right,
    ), 'Dugme izlazi iz zaglavlja na širini ' + width);
  }
  await page.setViewportSize({ width: 1160, height: 800 });
  const homeLayout = await layout();
  assert.equal(await header.locator('.header-nav [aria-current="page"]').getAttribute('href'), '/');
  await header.locator('.theme-btn').click();
  const theme = await page.locator('html').getAttribute('data-theme');
  await header.locator('.header-nav a[href="/pripreme"]').click();
  await page.locator('#poljePretraga').waitFor();
  assert.equal(await header.locator('.header-nav [aria-current="page"]').getAttribute('href'), '/pripreme');
  assert.deepEqual(await layout(), homeLayout, 'Pomjeranje stavki pri otvaranju Priprema');
  assert.equal(await page.locator('html').getAttribute('data-theme'), theme);
  await header.locator('.language-btn').click();
  await header.locator('#language-menu a[href="/bs"]').waitFor();
  await page.keyboard.press('Escape');
  await header.locator('summary').click();
  await header.locator('.nav-more a[href="/provjere"]').click();
  await header.locator('.nav-more a[aria-current="page"][href="/provjere"]').waitFor({ state: 'attached' });
  assert.deepEqual(await layout(), homeLayout);

  await provjeriPotpisListova(page);
  await page.setViewportSize({ width: 667, height: 375 });
  const toggle = page.locator('button[aria-controls="mobile-nav"]');
  const menu = page.locator('#mobile-nav');
  const links = () => menu.locator('a').evaluateAll(items => items.map(a => [a.getAttribute('href'), a.textContent]));
  await page.goto('/');
  await toggle.tap();
  const expected = await links();
  await menu.locator('a[href="/pripreme"]').tap();
  await page.locator('#poljePretraga').waitFor();
  for (const path of ['/pripreme', '/pripreme/1-razred', '/', '/pripreme/index.html']) {
    if (path !== '/pripreme') await page.goto(path);
    await toggle.tap();
    await menu.waitFor();
    assert.deepEqual(await links(), expected, 'Redoslijed mobilnog menija na ' + path);
    assert.equal(await menu.locator('[aria-current="page"]').getAttribute('href'), path === '/' ? '/' : '/pripreme');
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
