// Generator listića iz matematike: izbor (razred, račun, brojevi…) i seme → uvijek isti zadaci, pa se listić može
// ponovo otvoriti iz adrese i rješenja uvijek odgovaraju. Deli se sa scripts/provjeri-rjesenja.mjs; bez koda za browser.
import { randInt, seeded, type Rnd } from './sheetParts';
import type { Locale } from '../i18n/config';

export const GRADES = ['1', '2', '3', '4', '5'] as const;
export const OPERATIONS = ['add', 'sub', 'addSub', 'mul', 'div', 'mulDiv'] as const;
export const CARRIES = ['any', 'without', 'with'] as const; // prelaz preko desetice
export const UNKNOWNS = ['result', 'missing'] as const;
export const DENSITIES = ['many', 'few'] as const;
export const VERSIONS = ['1', '2', '4'] as const;

export type Grade = (typeof GRADES)[number];
export type Operation = (typeof OPERATIONS)[number];
export type Carry = (typeof CARRIES)[number];

export interface Settings {
  grade: Grade;
  op: Operation;
  max: number;
  carry: Carry;
  unknown: (typeof UNKNOWNS)[number];
  density: (typeof DENSITIES)[number];
  versions: (typeof VERSIONS)[number];
}

export type Sign = '+' | '−' | '·' | ':';

export interface Problem {
  a: number;
  sign: Sign;
  b: number;
  result: number;
  hide: 0 | 1 | 2; // 0 = prvi broj, 1 = drugi broj, 2 = rezultat
}

const isMulDiv = (op: Operation) => op === 'mul' || op === 'div' || op === 'mulDiv';

// Dokle idu brojevi po razredu. Za množenje i dijeljenje to je najveći proizvod (100 = tablica množenja).
const ADD_MAX: Record<Grade, number[]> = { '1': [10, 20], '2': [20, 50, 100], '3': [100, 1000], '4': [1000, 10000, 1000000], '5': [1000, 10000, 1000000] };
const MUL_MAX: Record<Grade, number[]> = { '1': [], '2': [25, 100], '3': [100, 1000], '4': [100, 1000, 10000], '5': [1000, 10000, 100000] };

// Preporuke prema rasporedu gradiva u docs/plan/faza-2-npp-rs.md.
// Za FBiH zadržavamo raspone biblioteke dok traje provjera po kantonima.
export const PROGRAMS = ['Svi', 'RS', 'FBiH'] as const;
export type Program = (typeof PROGRAMS)[number];
const RS_ADD: Record<Grade, number[]> = { '1': [10], '2': [10, 20], '3': [20, 50, 100], '4': [100, 1000], '5': ADD_MAX['5'] };
const RS_MUL: Record<Grade, number[]> = { '1': [], '2': [], '3': [25, 100], '4': [100, 1000], '5': MUL_MAX['5'] };

export function rangesFor(grade: Grade, op: Operation, program: Program = 'Svi'): number[] {
  if (program === 'RS') return (isMulDiv(op) ? RS_MUL : RS_ADD)[grade];
  return (isMulDiv(op) ? MUL_MAX : ADD_MAX)[grade];
}
export const operationsFor = (grade: Grade, program: Program = 'Svi') =>
  OPERATIONS.filter((op) => rangesFor(grade, op, program).length > 0);
export const hasCarry = ({ op, max }: Pick<Settings, 'op' | 'max'>): boolean => !isMulDiv(op) && max > 10;
export const columnsFor = (max: number): 2 | 3 => (max > 1000 ? 2 : 3);
export const problemCount = ({ max, density }: Pick<Settings, 'max' | 'density'>): number => columnsFor(max) * (density === 'many' ? 16 : 8);

// Izbor koji ne važi (npr. množenje u 1. razredu, ručno izmijenjena adresa) prelazi u najbliži dozvoljeni.
const pick = <T extends string>(list: readonly T[], value: string | null | undefined, fallback: T): T => list.find((x) => x === value) ?? fallback;

export const PARAMS = { grade: 'razred', op: 'racun', max: 'do', carry: 'prelaz', unknown: 'trazi', density: 'zadataka', versions: 'grupa', seed: 'listic' } as const;

export function settingsFrom(params: URLSearchParams, program: Program = 'Svi'): Settings {
  const grade = pick(GRADES, params.get(PARAMS.grade), '2');
  const op = pick(operationsFor(grade, program), params.get(PARAMS.op), 'addSub');
  const ranges = rangesFor(grade, op, program);
  const wanted = Number(params.get(PARAMS.max));
  const max = ranges.includes(wanted) ? wanted : ranges[ranges.length - 1 - (ranges.length > 2 ? 1 : 0)];
  return {
    grade,
    op,
    max,
    carry: hasCarry({ op, max }) ? pick(CARRIES, params.get(PARAMS.carry), 'any') : 'any',
    unknown: pick(UNKNOWNS, params.get(PARAMS.unknown), 'result'),
    density: pick(DENSITIES, params.get(PARAMS.density), 'many'),
    versions: pick(VERSIONS, params.get(PARAMS.versions), '1'),
  };
}

export const SEED_LIMIT = 100000;
export function seedFrom(value: string | null): number | null {
  return value !== null && /^\d{1,5}$/.test(value) ? Number(value) : null;
}

// Prelazi li ijedna cifra u viši red pri sabiranju a + b.
export function carries(a: number, b: number): boolean {
  for (let [x, y] = [a, b]; x > 0 && y > 0; x = Math.floor(x / 10), y = Math.floor(y / 10)) if ((x % 10) + (y % 10) >= 10) return true;
  return false;
}

function addition(rnd: Rnd, { max, carry }: Settings, minus: boolean): Problem | null {
  // Mali brojevi u velikom opsegu bili bi prelaki, pa zbir i sabirci imaju donju granicu.
  const top = max >= 1000 ? max - 1 : max;
  const sum = randInt(rnd, max <= 20 ? Math.min(3, max) : Math.ceil(max / 5), top);
  const least = max <= 20 ? 1 : max <= 100 ? 2 : Math.floor(max / 100) + 1;
  const a = randInt(rnd, least, sum - least);
  const b = sum - a;
  if (carry !== 'any' && carries(a, b) !== (carry === 'with')) return null;
  return minus ? { a: sum, sign: '−', b: a, result: b, hide: 2 } : { a, sign: '+', b, result: sum, hide: 2 };
}

// Činioci po najvećem proizvodu: tablica, dvocifren · jednocifren, dvocifren · dvocifren, trocifren · dvocifren.
const FACTORS: Record<number, [x: [number, number], y: [number, number]]> = {
  25: [[1, 5], [1, 5]],
  100: [[1, 10], [1, 10]],
  1000: [[11, 99], [2, 9]],
  10000: [[11, 99], [11, 99]],
  100000: [[101, 999], [11, 99]],
};

function multiplication(rnd: Rnd, { max }: Settings, divide: boolean): Problem {
  const [x, y] = FACTORS[max];
  const p = randInt(rnd, ...x);
  const q = randInt(rnd, ...y);
  // Dijeli se manjim brojem (936 : 4), a u tablici bilo kojim od dva.
  if (divide) return { a: p * q, sign: ':', b: q, result: p, hide: 2 };
  return max <= 100 && rnd() < 0.5 ? { a: q, sign: '·', b: p, result: p * q, hide: 2 } : { a: p, sign: '·', b: q, result: p * q, hide: 2 };
}

export function makeProblems(settings: Settings, seed: number): Problem[] {
  const rnd = seeded(seed * 31 + 17);
  const count = problemCount(settings);
  const { op, unknown } = settings;
  const out: Problem[] = [];
  let used = new Set<string>();
  let misses = 0;
  while (out.length < count) {
    // Mješoviti listić: naizmjenično po parovima, da oba računa budu jednako zastupljena.
    const second = op === 'sub' || op === 'div' || ((op === 'addSub' || op === 'mulDiv') && out.length % 2 === 1);
    const problem = isMulDiv(op) ? multiplication(rnd, settings, second) : addition(rnd, settings, second);
    if (!problem) continue;
    const key = `${problem.a}${problem.sign}${problem.b}`;
    if (used.has(key)) {
      // Malo brojeva (npr. do 10) nema dovoljno različitih zadataka: tek kad se potroše, kreće novi krug.
      if (++misses > 400) {
        used = new Set(out.slice(-6).map((p) => `${p.a}${p.sign}${p.b}`));
        misses = 0;
      }
      continue;
    }
    misses = 0;
    used.add(key);
    if (unknown === 'missing') problem.hide = rnd() < 0.5 ? 0 : 1;
    out.push(problem);
  }
  // Naizmjenični redoslijed bi odao račun, pa se mješoviti zadaci na kraju ispremještaju.
  for (let i = out.length - 1; i > 0; i--) {
    const k = randInt(rnd, 0, i);
    [out[i], out[k]] = [out[k], out[i]];
  }
  return out;
}

// Svaka grupa (A, B…) ima svoje zadatke iste težine.
export const versionSeed = (seed: number, version: number) => seed + version * SEED_LIMIT;

export function formatNumber(n: number, locale: Locale): string {
  if (n < 10000) return String(n);
  return String(n).replace(/\B(?=(\d{3})+$)/g, locale === 'en' ? ',' : '\u00a0');
}

export const formatSign = (sign: Sign, locale: Locale): string => (locale !== 'en' ? sign : sign === '·' ? '×' : sign === ':' ? '÷' : sign);

export const answerText = (p: Problem, i: number, locale: Locale): string =>
  `${i + 1})  ${formatNumber(p.a, locale)} ${formatSign(p.sign, locale)} ${formatNumber(p.b, locale)} = ${formatNumber(p.result, locale)}`;
