// Provjerava rješenja uz radne listove (src/games/answers/): da li je svaki račun tačan i da li se njegovi
// brojevi zaista nalaze na listu, na svim jezicima. Pokreni posle svake izmjene lista ili rješenja.
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const { outputFiles } = await build({
  stdin: {
    contents: `
      import { createElement, Fragment } from 'react';
      import { renderToStaticMarkup } from 'react-dom/server';
      import { treeSheets, worksheets } from './src/games/worksheets';
      import { treeTexts } from './src/games/translateTree';
      import { treeKey } from './src/i18n/subjectText/types';
      import { subjectTextEn } from './src/i18n/subjectText/en';
      import { subjectTextDe } from './src/i18n/subjectText/de';
      import { dictionaries } from './src/i18n/dictionaries';
      import { WORD_PROBLEM_ANSWERS } from './src/games/answers/basic';
      import { solveColumn } from './src/games/answers/subjects';
      import { COLUMN_PUZZLES, HOUSE_MAP, RESULT_COLORS } from './src/games/subjects/math';
      import { subjectTextHr } from './src/i18n/subjectText/hr';
      import { answersFor, groupTitle } from './src/games/answers';
      import { worksheetsFor } from './src/games/ids';
      export { mazes } from './src/games/subjects/digital';
      export { SPORT_IDS, SPORT_GRADES, MUSIC_LAB_IDS, MUSIC_LAB_GRADES, ART_STUDIO_IDS, ART_STUDIO_GRADES, DIGITAL_IDS, DIGITAL_GRADES, WORLD_PRACTICE_IDS, WORLD_GRADES, LANGUAGE_PRACTICE_IDS, LANGUAGE_GRADES, THOUSAND_IDS, PRACTICE_IDS } from './src/games/ids';
      export { WORKSHEET_CATEGORIES } from './src/games/categories';
      export { toCyrillic } from './src/lib/cyrillic';
      export { ucitajPripreme } from './plugins/pripremeStranice';
      export { vezeCasa, pripremeZaListove } from './plugins/vezeListova';
      import { WORKSHEET_PACKS } from './src/games/packs';
      import * as generator from './src/games/mathGenerator';
      export { generator };
      export { LOCALES } from './src/i18n/config';
      export { subjectTextHr, subjectTextEn, subjectTextDe, treeSheets, treeTexts, treeKey, worksheets, worksheetsFor, answersFor, groupTitle, dictionaries, WORD_PROBLEM_ANSWERS, solveColumn, COLUMN_PUZZLES, HOUSE_MAP, RESULT_COLORS, WORKSHEET_PACKS };
      export const renderPages = (id, locale) => {
        const t = dictionaries[locale];
        const ws = t.games.worksheet;
        const pages = worksheets[id]({ alphabet: ws.alphabet, colorNames: t.games.colorNames, labels: ws.labels, ws });
        return pages.map((p) => renderToStaticMarkup(createElement(Fragment, null, p)));
      };
      export const render = (id, locale) => renderPages(id, locale).join('');
    `,
    resolveDir: root,
    loader: 'tsx',
  },
  bundle: true,
  write: false,
  platform: 'node',
  format: 'cjs',
  jsx: 'automatic',
  logLevel: 'error',
});
const mod = { exports: {} };
new Function('module', 'exports', 'require', outputFiles[0].text)(mod, mod.exports, createRequire(import.meta.url));
const m = mod.exports;

// WritingRow mjeri tekst u browseru; React na to upozorava pri svakom iscrtavanju u Node-u.
const { error } = console;
console.error = (...args) => String(args[0]).includes('useLayoutEffect does nothing on the server') || error(...args);

const problems = [];
// Premješten čas koristi pravila starog razreda, ali list mora odgovarati sadašnjem razredu.
const { jedinice } = m.ucitajPripreme(path.join(root, 'pripreme'));
const matematika = jedinice.filter((j) => j.predmet === 'Matematika');
const lessonsBySheet = m.pripremeZaListove(jedinice, {
  priprema: (j) => '/pripreme/' + j.slug,
  predmet: (razred, predmet) => '/pripreme/' + razred + '/' + predmet,
});
const linked = new Set();
const fourthGrade = new Set();
for (const lesson of matematika) {
  const { tema: links, opste } = m.vezeCasa(lesson);
  const tests = [...links, ...opste].map(link => link.url.split('/').pop());
  const rs = lesson.sistem.includes('RS');
  const expectedTest = rs && ['2', '4'].includes(lesson.razred) ? ['testMathRS' + lesson.razred] : [];
  if (tests.filter(id => id.startsWith('testMathRS')).join() !== expectedTest.join()
    || (rs && tests.some(id => ['testGrade2', 'testGrade4'].includes(id)))) {
    problems.push(lesson.slug + ': pogrešan test za program ili razred');
  }
  if (!links.some(link => m.answersFor(link.url.split('/').pop(), m.dictionaries.sr.games.worksheet).length)) {
    problems.push(lesson.slug + ': nema tematski list s rješenjima');
  }
  if (!lesson.sistem.includes('RS')) continue;
  for (const link of links) {
    const id = link.url.split('/').pop();
    linked.add(id);
    if (lesson.razred !== '4') continue;
    fourthGrade.add(id);
    if (!m.answersFor(id, m.dictionaries.sr.games.worksheet).length) problems.push(lesson.slug + ': nedostaju rješenja za ' + id);
    if (['mathBigNumbers', 'mathLongMultiply', 'mathEquations', 'testGrade4'].includes(id)) {
      problems.push(lesson.slug + ': zadaci iznad 1000 na listu ' + id);
    }
  }
}
for (const id of [...m.THOUSAND_IDS, ...m.PRACTICE_IDS]) {
  const expected = m.THOUSAND_IDS.includes(id) ? fourthGrade : linked;
  if (!expected.has(id) || !lessonsBySheet[id]?.lessons.some((l) => l.links.some((item) => item.system === 'RS'))) {
    problems.push(id + ': provjeri veze matematike RS u oba smjera');
  }
  for (const locale of ['sr', 'bs', 'hr']) {
    const ws = m.dictionaries[locale].games.worksheet;
    if (!m.worksheetsFor(locale).includes(id) || !ws.guides[id] || !ws.about[id]) problems.push(locale + ': nedostaje opis za ' + id);
    const groups = m.answersFor(id, ws);
    if (groups.length !== 3 || !groups.every((g, i) => g.task === i + 1)) problems.push(locale + ': nepotpun ključ za ' + id);
    if (m.THOUSAND_IDS.includes(id) && groups.some((g) => g.items.some((item) => (item.match(/\d+/g) ?? []).some((n) => Number(n) > 1000)))) {
      problems.push(locale + ': broj veći od 1000 u rješenjima za ' + id);
    }
  }
}
console.log('Matematika, RS i FBiH: ' + matematika.length + ' priprema, ' + linked.size + ' različitih tematskih listova za RS.');

// Otvoreni zadaci mogu stajati uz tematsku vježbu s primjerom ili kriterijem provjere.
function checkSubject(subject, practiceIds, grades, bothScripts) {
  const lessons = jedinice.filter(j => j.predmet === subject);
  const subjectLinks = new Set();
  for (const lesson of lessons) {
    const ids = m.vezeCasa(lesson).tema.map(link => link.url.split('/').pop());
    if (!ids.some(id => m.answersFor(id, m.dictionaries.sr.games.worksheet).length)) {
      problems.push(lesson.slug + ': nema tematski list s ključem ili primjerom odgovora');
    }
    for (const id of ids) subjectLinks.add(id);
  }
  for (const id of practiceIds) {
    if (!subjectLinks.has(id) || !lessonsBySheet[id]?.lessons.length) problems.push(id + ': provjeri veze lista u oba smjera');
    const [first, last] = grades[id];
    for (let grade = 1; grade <= 5; grade++) {
      if (m.WORKSHEET_CATEGORIES['grade' + grade].includes(id) !== (grade >= first && grade <= last)) {
        problems.push(id + ': provjeri kategoriju za ' + grade + '. razred');
      }
    }
    for (const locale of ['sr', 'bs', 'hr']) {
      const ws = m.dictionaries[locale].games.worksheet;
      if (!m.worksheetsFor(locale).includes(id) || !ws.guides[id] || !ws.about[id]) problems.push(locale + ': nedostaje opis za ' + id);
      const groups = m.answersFor(id, ws);
      if (groups.length !== 3 || !groups.every((g, i) => g.task === i + 1)) problems.push(locale + ': nepotpun ključ za ' + id);
      const pages = m.renderPages(id, locale);
      if (pages.length !== (bothScripts && locale !== 'hr' ? 2 : 1)) problems.push(locale + '/' + id + ': broj strana');
      if (bothScripts && locale !== 'hr' && pages.length === 2) {
        const [latin, cyrillic] = pages.map(page => [...page.matchAll(/<text\b[^>]*>(.*?)<\/text>/gs)].map(match => match[1]));
        if (!latin.length || latin.length !== cyrillic.length || latin.some((label, i) => m.toCyrillic(label) !== cyrillic[i])) {
          problems.push(locale + '/' + id + ': provjeri ćiriličnu stranu');
        }
      }
    }
  }
  console.log(subject + '. Broj priprema: ' + lessons.length + '. Broj novih listova: ' + practiceIds.length + '.');
}
checkSubject('Maternji jezik i književnost', m.LANGUAGE_PRACTICE_IDS, m.LANGUAGE_GRADES, true);
for (const [subject, sheetIds, grades] of [
  ['Likovna kultura', m.ART_STUDIO_IDS, m.ART_STUDIO_GRADES],
  ['Muzička kultura', m.MUSIC_LAB_IDS, m.MUSIC_LAB_GRADES],
  ['Tjelesni i zdravstveni odgoj', m.SPORT_IDS, m.SPORT_GRADES],
]) {
  checkSubject(subject, sheetIds, grades, false);
  const topics = new Map();
  for (const lesson of jedinice.filter(j => j.predmet === subject)) {
    const ids = m.vezeCasa(lesson).tema.map(item => item.url.split('/').pop());
    const id = ids[0];
    const key = lesson.razred + ' ' + lesson.naziv;
    if (ids.filter(item => sheetIds.includes(item)).length !== 1 ||
        grades[id]?.[0] !== Number(lesson.razred) ||
        (topics.has(id) && topics.get(id) !== key)) {
      problems.push(lesson.slug + ': nedostaje zaseban predložak za temu i razred');
    }
    topics.set(id, key);
  }
  if (new Set(topics.values()).size !== sheetIds.length) problems.push(subject + ': provjeriti duplikate predložaka');
}
checkSubject('Digitalni svijet', m.DIGITAL_IDS, m.DIGITAL_GRADES, false);
checkSubject('Moja okolina / Priroda i društvo', m.WORLD_PRACTICE_IDS, m.WORLD_GRADES, false);

// Prvi niz strelica u rješenju mora voditi od robota do zastavice.
for (const [name, id, task] of [
  ['first', 'digitalMaze', 0], ['second', 'digitalMaze', 1],
  ['repair', 'digitalCheck2', 2], ['stairs', 'digitalLoops', 0],
]) {
  const grid = m.mazes[name];
  const steps = { '↑': [-1, 0], '↓': [1, 0], '→': [0, 1], '←': [0, -1] };
  for (const locale of ['sr', 'bs', 'hr']) {
    const key = m.answersFor(id, m.dictionaries[locale].games.worksheet)[task].items[0];
    const path = key.split('.')[0].split(' ');
    let row = grid.findIndex(line => line.includes('R'));
    let col = grid[row].indexOf('R');
    for (const arrow of path) {
      if (!steps[arrow]) throw Error(id + ': nepoznat smjer ' + arrow);
      row += steps[arrow][0];
      col += steps[arrow][1];
      if (!grid[row]?.[col] || grid[row][col] === '#') problems.push(locale + '/' + name + ': put izlazi iz lavirinta ili prolazi kroz zid');
    }
    if (grid[row]?.[col] !== 'F') problems.push(locale + '/' + name + ': put ne završava na zastavici');
  }
}

const GLYPHS = { '½': '1/2', '¼': '1/4', '¾': '3/4', '⅔': '2/3', '⅓': '1/3', '⅖': '2/5', '⅘': '4/5', '⅙': '1/6', '⅚': '5/6', '⅜': '3/8', '⅞': '7/8' };
// „24 708“ (neprelomivi razmak) → 24708, „2,5“ → 2.5
const plain = (s) => s.replace(/(\d),(?=\d{3}(?!\d))/g, '$1').replace(/(\d)\u00a0(?=\d{3})/g, '$1').replace(/(\d),(\d)/g, '$1.$2');
// „x + 5 = 8;  x = 3“ → rješenje uvršteno u jednačinu, a „1 i 3/4“ → 1 + 3/4
const withSolution = (s) => {
  const x = s.match(/;\s+x = (\d+)/)?.[1];
  return (x ? s.replace(/\bx\b/g, x) : s).replace(/(\d+) i (\d+\/\d+)/g, '$1 + $2');
};
const text = (html) => plain(html).replace(/[½¼¾⅔⅓⅖⅘⅙⅚⅜⅞]/g, (g) => GLYPHS[g]).replace(/<[^>]+>/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/\s+/g, ' ');

const NUM = String.raw`\d+(?:[.,]\d+)*`;
const UNIT = String.raw`(?:\s?(?:KM|€|cm²|cm|m²|m|h|°|knjiga|books|Bücher)(?![\p{L}²]))?`;
const TERM = String.raw`\(?${NUM}\)?${UNIT}\)?`;
const EXPR = String.raw`\(?${TERM}(?:\s*[+−·×:÷/]\s*\(?${TERM})*`;
const RELATION = new RegExp(`${EXPR}(?:\\s*[=<>]\\s*${EXPR})+`, 'gu');
const numeric = (s) => s.replace(new RegExp(String.raw`(\d)\s?(?:KM|€|cm²|cm|m²|m|h|°|knjiga|books|Bücher)(?![\p{L}²])`, 'gu'), '$1').replace(/(\d)\.(\d{3})(?!\d)/g, '$1$2').replace(/°/g, '');

// „2 dm 5 cm“ → 250
const MM = { mm: 1, cm: 10, dm: 100, m: 1000, km: 1000000 };
const inMillimetres = (s) => [...s.matchAll(/(\d+)\s?(mm|cm|dm|km|m)/g)].reduce((sum, [, n, unit]) => sum + n * MM[unit], 0);

function evaluate(raw) {
  let s = numeric(raw).replace(/−/g, '-').replace(/[·×]/g, '*').replace(/[:÷]/g, '/').trim();
  const open = (s.match(/\(/g) ?? []).length;
  const close = (s.match(/\)/g) ?? []).length;
  if (open > close) s = s.replace('(', '');
  if (close > open) s = s.replace(/\)(?=[^)]*$)/, '');
  if (!/^[\d\s+\-*/().]+$/.test(s)) return NaN;
  return Function(`return (${s})`)();
}
const same = (a, b) => Math.abs(a - b) < 1e-9;

let equations = 0;
const without = [];
const withAnswers = new Set();

for (const locale of m.LOCALES) {
  const ws = m.dictionaries[locale].games.worksheet;
  for (const id of m.worksheetsFor(locale)) {
    const groups = m.answersFor(id, ws);
    if (groups.length === 0) {
      if (locale === 'sr') without.push(id);
      continue;
    }
    withAnswers.add(id);
    const items = groups.flatMap((g) => g.items).map(plain).map(withSolution);
    const where = `${locale}/${id}`;
    if (items.some((s) => !s || /undefined|NaN|null|\[object/.test(s))) problems.push(`${where}: prazno ili neispravno rješenje`);
    if (groups.some((g) => g.items.length === 0)) problems.push(`${where}: zadatak bez rješenja`);
    if (m.WORKSHEET_PACKS[id]) continue; // paket ponavlja rješenja svojih listova

    const numbersOnSheet = new Set((numeric(text(m.render(id, locale))).match(/\d+(?:\.\d+)?/g) ?? []));
    const results = new Set();
    const relations = [];
    for (const item of items) {
      if (/^\d+ (?:mm|cm|dm|km|m)\b[^=]*= \d+ \w+$/.test(item)) {
        equations++;
        const [a, b] = item.split('=').map(inMillimetres);
        if (a !== b) problems.push(`${where}: netačno pretvaranje „${item}“`);
        continue;
      }
      const rest = item.match(/^(?:\w\) )?.*?(\d+) [:÷] (\d+) = (\d+) +\(ost\. (\d+)\)/);
      if (rest) {
        const [a, b, q, r] = rest.slice(1).map(Number);
        equations++;
        if (q * b + r !== a || r >= b) problems.push(`${where}: netačno dijeljenje „${item}“`);
        continue;
      }
      for (const [relation] of item.matchAll(RELATION)) {
        if (/\d:\d\d/.test(relation)) continue; // sati
        relations.push(relation);
      }
    }
    for (const item of items) for (const [, n] of item.matchAll(/x = (\d+)/g)) results.add(n);
    for (const relation of relations) {
      const parts = relation.split(/\s*([=<>])\s*/);
      equations++;
      for (let i = 0; i + 2 < parts.length; i += 2) {
        const [a, op, b] = [evaluate(parts[i]), parts[i + 1], evaluate(parts[i + 2])];
        const ok = op === '=' ? same(a, b) : op === '<' ? a < b : a > b;
        if (!ok) problems.push(`${where}: netačno „${relation}“`);
        results.add(String(b)).add(String(a));
      }
    }
    // Brojevi u računu moraju biti na listu ili nastati u nekom od koraka. Izuzeci: listovi na kojima su
    // brojevi sličice ili dužine, i oni čija se rješenja računaju iz podataka lista.
    if (!['adding', 'timeClockMath', 'mathWordProblems', 'mathHouses', 'mathColumn', 'mathBarChart', 'mathMeasuring', 'mathGeometry', 'mathVolume', 'mathDecimals'].includes(id)) {
      for (const relation of relations) {
        for (const n of numeric(relation.split(/[=<>]/)[0]).match(/\d+(?:\.\d+)?/g) ?? []) {
          if (!numbersOnSheet.has(n) && !results.has(n)) problems.push(`${where}: broja ${n} iz „${relation}“ nema na listu`);
        }
      }
    }
  }

  // Tekstualni zadaci: računi moraju koristiti brojeve iz teksta, na svakom jeziku.
  ws.labels.wordProblems.forEach((task, i) => {
    const wanted = m.WORD_PROBLEM_ANSWERS[i].split('=')[0].match(/\d+/g);
    const inTask = task.match(/\d+/g) ?? [];
    const missing = inTask.filter((n) => !wanted.includes(n));
    if (missing.length > 0) problems.push(`${locale}/mathWordProblems ${i + 1}: broj ${missing} iz teksta nije u računu „${m.WORD_PROBLEM_ANSWERS[i]}“ (${task})`);
  });
  if (ws.labels.wordProblems.length !== m.WORD_PROBLEM_ANSWERS.length) problems.push(`${locale}/mathWordProblems: broj zadataka i rješenja nije isti`);
}

// „Oboji po rezultatu“: svaki račun na crtežu daje boju svog polja.
const drawn = [...m.render('mathColorResult', 'sr').matchAll(/>(\d+) ([+−]) (\d+)</g)].map(([, a, op, b]) => (op === '+' ? Number(a) + Number(b) : a - b));
const wanted = m.HOUSE_MAP.flatMap((row) => [...row].map((key) => m.RESULT_COLORS[key][0]));
if (drawn.join() !== wanted.join()) problems.push('mathColorResult: računi na crtežu ne daju kuću');

for (const p of m.COLUMN_PUZZLES) {
  if (m.solveColumn(...p).length !== 1) problems.push(`mathColumn: ${p.join(' ')} nema tačno jedno rješenje`);
}

const words = (s) => s.toLowerCase().match(/\p{L}+/gu) ?? [];
for (const id of ['langSentenceOrder', 'langCapitalMarks']) {
  const onSheet = new Set(words(text(m.render(id, 'sr'))));
  for (const w of m.answersFor(id, m.dictionaries.sr.games.worksheet).flatMap((g) => g.items).flatMap(words)) {
    if (!onSheet.has(w)) problems.push(`${id}: riječi „${w}“ nema na listu`);
  }
}

// Prevod crteža: ključ kojeg više nema na listu ni u rješenjima znači da je izvorni tekst promijenjen, pa bi ostao neprevedeno.
{
  const unescape = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&amp;/g, '&');
// HTML oznaka unutar SVG teksta se ne iscrtava, pa bi na listu nestao dio zadatka (umjesto <strong> ide <tspan>).
for (const locale of m.LOCALES) {
  for (const id of m.worksheetsFor(locale)) {
    for (const [, inner] of m.render(id, locale).matchAll(/<text\b[^>]*>(.*?)<\/text>/gs)) {
      const tag = inner.match(/<(?!\/|tspan\b|textPath\b|title\b)([a-z]+)/i)?.[1];
      if (tag) problems.push(`${locale}/${id}: <${tag}> unutar SVG teksta se ne vidi („${inner.replace(/<[^>]+>/g, '').trim()}“)`);
    }
  }
}

  const source = (id) => unescape(m.render(id, 'sr')) + '\n' + m.answersFor(id, m.dictionaries.sr.games.worksheet).flatMap((g) => [g.title ?? '', ...g.items]).join('\n');
  const cache = new Map();
  const sourceOf = (id) => {
    if (!cache.has(id)) cache.set(id, `${source(id)}\n${m.treeKey(source(id))}`);
    return cache.get(id);
  };
  for (const [locale, { common, sheets }] of Object.entries({ hr: m.subjectTextHr, en: m.subjectTextEn, de: m.subjectTextDe })) {
  for (const [id, table] of Object.entries(sheets)) {
    const all = sourceOf(id);
    for (const key of Object.keys(table)) if (!all.includes(key)) problems.push(`subjectText/${locale}.${id}: teksta „${key}“ nema na listu`);
  }
  const everything = [...new Set([...Object.keys(sheets), ...Object.keys(m.treeSheets)])].map(sourceOf).join('\n');
  for (const key of Object.keys(common)) if (!everything.includes(key)) problems.push(`subjectText/${locale}.common: teksta „${key}“ nema ni na jednom listu`);
  }

  // Na engleskom i njemačkom sav tekst testova i slikovnih bojanki mora biti preveden.
  for (const [locale, text] of Object.entries({ en: m.subjectTextEn, de: m.subjectTextDe })) {
    for (const [id, pages] of Object.entries(m.treeSheets)) {
      for (const key of m.treeTexts(pages())) {
        if (!/^[IVXLC\d+\-= ]+$/.test(key) && !(key in { ...text.common, ...text.sheets[id] })) problems.push(`${locale}/${id}: nije prevedeno „${key}“`);
      }
    }
  }
}

// Generator listića: svaki dozvoljen izbor, sa više brojeva listića — tačan račun, raspon, prelaz i ponavljanje zadataka.
let generated = 0;
{
  const g = m.generator;
  const count = (list) => new Set(list).size;
  for (const program of g.PROGRAMS) for (const grade of g.GRADES)
    for (const op of g.operationsFor(grade, program)) for (const max of g.rangesFor(grade, op, program)) {
    for (const carry of g.hasCarry({ op, max }) ? g.CARRIES : ['any']) for (const unknown of g.UNKNOWNS) for (const density of g.DENSITIES) {
      const settings = { grade, op, max, carry, unknown, density, versions: '1' };
      const where = `generator ${program}, ${grade}. razred, ${op}, do ${max}, ${carry}, ${unknown}, ${density}`;
      const query = new URLSearchParams(Object.entries(settings).map(([k, v]) => [g.PARAMS[k], String(v)]));
      if (JSON.stringify(g.settingsFrom(query, program)) !== JSON.stringify(settings)) problems.push(`${where}: adresa ne vraća isti izbor`);
      for (const seed of [0, 1, 777, 48213, 99999, g.versionSeed(5, 3)]) {
        const list = g.makeProblems(settings, seed);
        generated += list.length;
        if (list.length !== g.problemCount(settings)) problems.push(`${where}: ${list.length} zadataka`);
        if (JSON.stringify(list) !== JSON.stringify(g.makeProblems(settings, seed))) problems.push(`${where}: isti broj listića ne daje iste zadatke`);
        for (const p of list) {
          const { a, b, sign, result } = p;
          const value = sign === '+' ? a + b : sign === '−' ? a - b : sign === '·' ? a * b : a / b;
          const ok = value === result && [a, b, result].every((n) => Number.isInteger(n) && n > 0 && n <= max);
          const pair = sign === '+' ? [a, b] : sign === '−' ? [b, result] : null;
          const carryOk = carry === 'any' || !pair || g.carries(...pair) === (carry === 'with');
          if (!ok || !carryOk || (unknown === 'result') !== (p.hide === 2)) problems.push(`${where}: neispravan zadatak ${a} ${sign} ${b} = ${result}`);
        }
        const signs = count(list.map((p) => p.sign));
        if (signs !== (op === 'addSub' || op === 'mulDiv' ? 2 : 1)) problems.push(`${where}: pogrešne računske radnje`);
        const repeated = list.length - count(list.map((p) => `${p.a}${p.sign}${p.b}`));
        if (repeated > 0 && max > 25) problems.push(`${where}: ${repeated} ponovljenih zadataka`);
        if (repeated > list.length / 2) problems.push(`${where}: previše ponavljanja (${repeated})`);
      }
    }
  }
}

// Broj listova u opisu kataloga i na početnoj.
for (const locale of m.LOCALES) {
  const t = m.dictionaries[locale];
  const count = String(m.worksheetsFor(locale).length);
  for (const [where, s] of [['nav.worksheetsBadge', t.nav.worksheetsBadge], ['worksheet.sectionText', t.games.worksheet.sectionText]]) {
    if (s.match(/\d+/)?.[0] !== count) problems.push(`${locale}: ${where} ne navodi ${count} listova („${s.slice(0, 60)}…“)`);
  }
}

console.log(`Listova sa rješenjima: ${withAnswers.size}; provjerenih računa (svi jezici): ${equations}.`);
console.log(`Generator listića: ${generated} provjerenih zadataka.`);
console.log(`Bez rješenja (${without.length}): ${without.filter((id) => !id.startsWith('coloring')).join(', ')} i bojanke.`);
if (problems.length > 0) {
  console.error(`\nProblema: ${problems.length}`);
  for (const p of problems) console.error(`  ${p}`);
  process.exit(1);
}
console.log('Sve u redu.');
