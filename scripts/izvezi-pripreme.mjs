// Izvozi spisak svih priprema u docs/plan/pripreme.csv (jedan red = jedna priprema), za pregled usklađenosti sa programima.
// Pokreni posle izmjene pripreme/podaci.js: `npm run izvezi:pripreme`. Fajl nije dio sajta.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const izvor = fs.readFileSync(path.join(root, 'pripreme/podaci.js'), 'utf8');
const jedinice = vm.runInNewContext(`${izvor}\n;nastavneJedinice`);

const PROGRAM = { RS: 'Republika Srpska (RPZ)', FBiH: 'Federacija BiH (ZJNPP)' };
const KOLONE = [
  ['ID', (j) => j.id],
  ['Razred', (j) => j.razred],
  ['Predmet', (j) => j.predmet],
  ['Program', (j) => j.sistem.map((s) => PROGRAM[s] ?? s).join(' + ')],
  ['Cjelina', (j) => j.cjelina],
  ['Naslov', (j) => j.naziv],
  ['Tip časa', (j) => j.tipCasa],
  ['Adresa', (j) => `/pripreme/${j.slug}`],
];

const polje = (v) => {
  const s = String(v ?? '').trim();
  return /[";\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};
const redovi = [KOLONE.map(([ime]) => ime), ...jedinice.map((j) => KOLONE.map(([, uzmi]) => uzmi(j)))];

for (const [i, ime] of ['ID', 'Adresa'].map((k) => [KOLONE.findIndex(([n]) => n === k), k])) {
  const vrijednosti = redovi.slice(1).map((r) => r[i]);
  if (new Set(vrijednosti).size !== vrijednosti.length) throw new Error(`Kolona ${ime} ima duplikate.`);
}
const prazna = redovi.slice(1).filter((r) => r.some((v) => v === undefined || String(v).trim() === ''));
if (prazna.length > 0) throw new Error(`Priprema bez podatka: ${prazna.map((r) => r[0]).join(', ')}`);

// BOM i tačka-zarez: da Excel sa našim regionalnim podešavanjima odmah prikaže kolone i slova č, ć, š, ž, đ.
const izlaz = path.join(root, 'docs/plan/pripreme.csv');
fs.mkdirSync(path.dirname(izlaz), { recursive: true });
fs.writeFileSync(izlaz, `\uFEFF${redovi.map((r) => r.map(polje).join(';')).join('\r\n')}\r\n`);
console.log(`${redovi.length - 1} priprema → docs/plan/pripreme.csv`);
