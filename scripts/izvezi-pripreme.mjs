// Izvozi spisak svih priprema u docs/plan/pripreme.csv (jedan red = jedna priprema), za pregled usklađenosti sa programima.
// Pokreni posle izmjene pripreme/podaci.js: `npm run izvezi:pripreme`. Fajl nije dio sajta.
import fs from 'node:fs';
import { build } from 'esbuild';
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

// Prazno polje znači da tema nije povezana s tim programom.
const bundle = await build({ entryPoints: [path.join(root, 'plugins/kantoni.ts')], write: false, format: 'esm' });
const { kantonalniProgrami } = await import('data:text/javascript;base64,' + Buffer.from(bundle.outputFiles[0].contents).toString('base64'));
const programi = kantonalniProgrami(jedinice);
const fbih = jedinice.filter(j => j.sistem.includes('FBiH'));
const tabela = [
  ['ID', 'Predmet', 'Naslov', 'ZJNPP', ...Object.keys(programi), 'Adresa u opštoj zbirci'],
  ...fbih.map(j => [j.id, j.predmet, j.naziv, j.razred, ...Object.values(programi).map(p => p.raspored[j.id]), '/pripreme/' + j.slug]),
];
fs.writeFileSync(path.join(root, 'docs/plan/faza-2-fbih.csv'), '\uFEFF' + tabela.map(r => r.map(polje).join(';')).join('\r\n') + '\r\n');
const povezane = new Set(Object.values(programi).flatMap(p => Object.keys(p.raspored)));
console.log(`${povezane.size} od ${fbih.length} priprema ima bar jednu vezu → docs/plan/faza-2-fbih.csv`);
for (const [kod, p] of Object.entries(programi)) console.log(kod, p.naziv, Object.keys(p.raspored).length);
