// Rješenja listova za 4. i 5. razred (subjects/grades45.tsx). Što se može, računa se iz podataka lista.
import type { WorksheetId } from '../ids';
import {
  BASINS, BIG_PAIRS, BOXES, CASES, CASE_FORMS, CASE_TASKS, CHAINS, COMMON, CUBOIDS, DECIMAL_ORDER, DECIMAL_TASKS, DIVISIBLE, DIVISORS, EQUATIONS, EXPRESSIONS, FACTORIZE, FEEDERS,
  FRACTION_SUMS, HABITAT_PAIRS, IMPROPER, INFINITIVES, LINE_POINTS, LONG_DIVISIONS, LONG_TIMES_1, LONG_TIMES_2, MEMBERS, MIXED, NEIGHBOUR_NUMBERS, NETS, PERSONS, PLACES, PLACE_NUMBERS,
  PLANETS, RENAME, SIEVE, SUBJECTS, TENSES, TENSE_CHANGES, TOWNS, big, type Fraction,
} from '../subjects/grades45';
import type { AnswerSheet } from './types';

const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
const lcm = (a: number, b: number) => (a * b) / gcd(a, b);
const show = ([a, b]: Fraction) => `${a}/${b}`;
const number = (s: string) => Number(s.replace(',', '.'));

function primeFactors(n: number): number[] {
  for (let p = 2; p * p <= n; p++) if (n % p === 0) return [p, ...primeFactors(n / p)];
  return [n];
}

const primes = Array.from({ length: SIEVE - 1 }, (_, i) => i + 2).filter((n) => primeFactors(n).length === 1);

// „1/2 + 1/3 = 3/6 + 2/6 = 5/6“
function fractionSum([[a, b], op, [c, d]]: (typeof FRACTION_SUMS)[number]): string {
  const bottom = lcm(b, d);
  const [first, second] = [(a * bottom) / b, (c * bottom) / d];
  const top = op === '+' ? first + second : first - second;
  const steps = [`${show([a, b])} ${op} ${show([c, d])}`];
  if (b !== d) steps.push(`${show([first, bottom])} ${op} ${show([second, bottom])}`);
  steps.push(show([top, bottom]));
  const common = gcd(top, bottom);
  if (common > 1) steps.push(show([top / common, bottom / common]));
  return steps.join(' = ');
}

export const grades45Answers: Partial<Record<WorksheetId, AnswerSheet>> = {
  mathBigNumbers: () => [
    { task: 1, items: PLACE_NUMBERS.map((n) => `${big(n)}:  ${[...String(n).padStart(6, ' ')].map((d, i) => (d === ' ' ? '' : `${d} ${PLACES[i]}`)).filter(Boolean).join(',  ')}`) },
    { task: 2, items: [big(24708), big(306040), big(57309), `${big(83062)} = ${big(80000)} + ${big(3000)} + 60 + 2`] },
    { task: 3, cols: 2, items: BIG_PAIRS.map(([a, b]) => `${big(a)} ${a < b ? '<' : '>'} ${big(b)}`) },
    { task: 4, items: NEIGHBOUR_NUMBERS.map((n) => `${big(n - 1)} – ${big(n)} – ${big(n + 1)};  zaokruženo ${big(Math.round(n / 1000) * 1000)}`) },
  ],
  mathLongMultiply: () => [
    { task: 1, cols: 3, items: LONG_TIMES_1.map(([a, b]) => `${big(a)} · ${b} = ${big(a * b)}`) },
    { task: 2, cols: 3, items: LONG_TIMES_2.map(([a, b]) => `${big(a)} · ${b} = ${big(a * b)}`) },
    { task: 3, cols: 3, items: LONG_DIVISIONS.map(([a, b]) => `${big(a)} : ${b} = ${big(a / b)}`) },
    { task: 4, items: [`24 · 135 = ${big(3240)}`, `${big(3240)} : 18 = 180`, 'Svako odjeljenje dobija 180 svezaka.'] },
  ],
  mathEquations: () => [
    { task: 1, cols: 2, items: EXPRESSIONS.map(([s, result]) => `${s} = ${result}`) },
    { task: 2, items: EQUATIONS.map(([s, x, check]) => `${s};   x = ${x}   (${check})`) },
    { task: 3, items: ['x + 18 < 25:  1, 2, 3, 4, 5, 6', '4 · x < 24:  1, 2, 3, 4, 5'] },
    { task: 4, items: ['8 · x − 20 = 140;   x = 20   (8 · 20 − 20 = 140)'] },
  ],
  mathDivisibility: () => [
    { task: 1, items: [primes.join(', ')] },
    { task: 2, items: DIVISIBLE.map((n) => `${n}:  sa ${DIVISORS.filter((d) => n % d === 0).join(', ')}`) },
    { task: 3, cols: 3, items: COMMON.map(([a, b]) => `${a} i ${b}:  NZD ${gcd(a, b)},  NZS ${lcm(a, b)}`) },
    { task: 4, cols: 3, items: FACTORIZE.map((n) => `${n} = ${primeFactors(n).join(' · ')}`) },
  ],
  mathFractionOps: () => [
    { task: 1, cols: 4, items: RENAME.map(({ from: [a, b], top, bottom }) => `${show([a, b])} = ${show([top ?? (a * (bottom ?? b)) / b, bottom ?? (b * (top ?? a)) / a])}`) },
    {
      task: 2,
      cols: 4,
      items: [
        ...IMPROPER.map(([a, b]) => `${show([a, b])} = ${Math.floor(a / b)} i ${show([a % b, b])}`),
        ...MIXED.map(([whole, [a, b]]) => `${whole} i ${show([a, b])} = ${show([whole * b + a, b])}`),
      ],
    },
    { task: 3, cols: 2, items: FRACTION_SUMS.map(fractionSum) },
    { task: 4, items: ['zajedno: 1/4 + 3/8 = 2/8 + 3/8 = 5/8', 'ostalo je: 8/8 − 5/8 = 3/8'] },
  ],
  mathDecimals: () => [
    { task: 1, cols: 4, items: ['7/10 = 0,7', '23/100 = 0,23', '0,9 = 9/10', '0,05 = 5/100'] },
    { task: 2, cols: 4, items: LINE_POINTS.map(([name, tenths]) => `${name} = ${String(tenths / 10).replace('.', ',')}`) },
    { task: 3, items: [[...DECIMAL_ORDER].sort((a, b) => number(a) - number(b)).join(' < '), '3,7 ≈ 4;   6,2 ≈ 6;   9,51 ≈ 10'] },
    { task: 4, cols: 3, items: DECIMAL_TASKS.map(([s, result]) => `${s} = ${result}`) },
    { task: 5, items: ['3 · 1,35 = 4,05', '2 · 0,80 = 1,60', 'zajedno 4,05 + 1,60 = 5,65 KM', 'vrate 10 − 5,65 = 4,35 KM'] },
  ],
  mathVolume: () => [
    { task: 1, cols: 2, items: CUBOIDS.map(([a, b, c], i) => `${i + 1}.  ${a} · ${b} · ${c} = ${a * b * c} cm³`) },
    { task: 2, items: ['6 strana, 12 ivica, 8 tjemena'] },
    { task: 3, items: BOXES.map(([name, a, b, c]) => `${name} (${a}, ${b}, ${c}):  P = ${2 * (a * b + a * c + b * c)} cm²,  V = ${a * b * c} cm³`) },
    { task: 4, items: [NETS.flatMap(({ cube }, i) => (cube ? ['ABC'[i]] : [])).join(' i ')] },
  ],

  langSentenceParts: () => [
    { task: 1, items: SUBJECTS.map(([s, subject, predicate]) => `${s}  subjekat: ${subject};  predikat: ${predicate}`) },
    { task: 2, items: MEMBERS.map(([q, word, member]) => `${q}  ${word} – ${member}`) },
    { task: 3, items: ['npr. Veliki pas čuva naše dvorište.'] },
    { task: 4, items: ['npr. Djevojčica uveče pjeva pjesmu u svojoj sobi.'] },
  ],
  langCases: () => [
    { task: 1, cols: 2, items: CASES.map(([name, , a, b]) => `${name}: ${a}, ${b}`) },
    { task: 2, cols: 2, items: CASE_TASKS.map(([s, name]) => `${s}  ${name}`) },
    { task: 3, cols: 2, items: CASE_FORMS.map(([start, , form]) => `${start} ${form}.`) },
  ],
  langVerbTenses: () => [
    { task: 1, items: TENSES.map(([name, words]) => `${name.toLowerCase()}: ${words.join(', ')}`) },
    { task: 2, items: TENSE_CHANGES.map(([, past, future]) => `${past}  /  ${future}`) },
    { task: 3, cols: 2, items: PERSONS.map(([w, person]) => `${w} – ${person}`) },
    { task: 4, cols: 4, items: INFINITIVES.map(([w, inf]) => `${w} – ${inf}`) },
  ],

  worldRivers: () => [
    { task: 1, items: BASINS.map(([name, rivers]) => `${name.toLowerCase()}: ${rivers.join(', ')}`) },
    { task: 2, cols: 2, items: TOWNS.map(([town, river]) => `${town} – ${river}`) },
    { task: 3, cols: 3, items: ['1. izvor', '2. pritoka', '3. ušće'] },
    { task: 4, items: ['Vrbas se ulijeva u rijeku Savu, a ona u rijeku Dunav, koji teče u Crno more.', 'Neretva se ulijeva u Jadransko more.'] },
  ],
  worldSolarSystem: () => [
    { task: 1, cols: 4, items: PLANETS.map((p, i) => `${i + 1}. ${p}`) },
    { task: 2, cols: 4, items: ['Jupiter', 'Merkur', 'Mars', 'Zemlja'] },
    { task: 3, items: ['desna polovina, okrenuta od Sunca'] },
    { task: 4, items: ['24 sata;  dan i noć', '365 dana (svake četvrte godine 366);  godišnja doba', 'satelit;  zvijezda'] },
  ],
  worldFoodChain: () => [
    { task: 1, items: CHAINS.map((chain) => chain.join(' → ')) },
    { task: 2, items: FEEDERS.map(([name, list]) => `${name.toLowerCase()}: ${list.join(', ')}`) },
    { task: 3, cols: 3, items: HABITAT_PAIRS.map(([a, b]) => `${a} – ${b}`) },
    { task: 4, items: ['npr. Zečevi ne bi imali hranu, pa bi ih bilo sve manje. Tako bi i lisica ostala bez dijela hrane.'] },
  ],
};
