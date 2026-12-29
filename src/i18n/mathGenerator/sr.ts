import type { Carry, Operation, Settings } from '../../games/mathGenerator';

// Tekst generatora listića iz matematike (src/pages/MathGenerator.tsx).
export interface MathGeneratorTexts {
  title: string;
  description: string;
  eyebrow: string;
  intro: string;
  promo: string; // kratak tekst uz link u katalogu i na listovima iz računanja
  cta: string;
  grade: string;
  gradeName: (g: string) => string;
  op: string;
  ops: Record<Operation, string>;
  range: string;
  upTo: (n: string) => string;
  table: (n: number) => string; // tablica množenja do 5 · 5 ili 10 · 10
  carry: string;
  carries: Record<Carry, string>;
  unknown: string;
  unknowns: Record<Settings['unknown'], string>;
  count: string;
  counts: (n: number, few: boolean) => string;
  versions: string;
  versionNames: Record<Settings['versions'], string>;
  fresh: string;
  freshNote: string;
  print: string;
  number: string; // „Listić br.“
  version: (letter: string) => string;
  sheetTitles: Record<Operation, string>;
  sheetText: Record<Settings['unknown'], string>;
  howTitle: string;
  how: string[];
}

export const mathGeneratorSr: MathGeneratorTexts = {
  title: 'Generator listića iz matematike',
  description: 'Napravi nove listiće iz sabiranja, oduzimanja, množenja i dijeljenja za 1–5. razred: izaberi raspon brojeva, odštampaj grupe A i B i rješenja. Besplatno.',
  eyebrow: 'Matematika · 1–5. razred',
  intro: 'Izaberite razred, račun i raspon brojeva, a listić sa novim zadacima je odmah spreman za štampu. Svaki listić ima svoj broj i svoja rješenja.',
  promo: 'Svaki put novi zadaci, sa rješenjima i grupama A–D.',
  cta: 'Otvori generator listića',
  grade: 'Razred',
  gradeName: (g) => `${g}. razred`,
  op: 'Račun',
  ops: { add: 'Sabiranje', sub: 'Oduzimanje', addSub: 'Sabiranje i oduzimanje', mul: 'Množenje', div: 'Dijeljenje', mulDiv: 'Množenje i dijeljenje' },
  range: 'Brojevi',
  upTo: (n) => `do ${n}`,
  table: (n) => `tablica do ${n} · ${n}`,
  carry: 'Prelaz preko desetice',
  carries: { any: 'Svejedno', without: 'Bez prelaza', with: 'Sa prelazom' },
  unknown: 'Šta se traži',
  unknowns: { result: 'Rezultat', missing: 'Nepoznati broj' },
  count: 'Broj zadataka',
  counts: (n, few) => (few ? `${n}, sa mjestom za račun` : `${n}`),
  versions: 'Grupe',
  versionNames: { '1': 'Jedan listić', '2': 'A i B', '4': 'A, B, C i D' },
  fresh: 'Novi zadaci',
  freshNote: 'Adresa stranice pamti baš ovaj listić. Sačuvajte je ako vam rješenja trebaju kasnije.',
  print: 'Štampaj listić',
  number: 'Listić br.',
  version: (l) => `Grupa ${l}`,
  sheetTitles: { add: 'Sabiranje', sub: 'Oduzimanje', addSub: 'Sabiranje i oduzimanje', mul: 'Množenje', div: 'Dijeljenje', mulDiv: 'Množenje i dijeljenje' },
  sheetText: { result: 'Izračunaj i upiši rezultat.', missing: 'Pronađi broj koji nedostaje i upiši ga.' },
  howTitle: 'Kako ga koristiti',
  how: [
    'Za kontrolni izaberite grupe A i B: zadaci su različiti, a težina je ista.',
    'Za kratku vježbu na početku časa dovoljno je manje zadataka, uz mjesto za račun.',
    'Nepoznati broj, na primjer 7 + □ = 12, provjerava da li dijete razumije vezu između računa.',
    'Rješenja se štampaju odvojeno i imaju isti broj kao listić.',
  ],
};
