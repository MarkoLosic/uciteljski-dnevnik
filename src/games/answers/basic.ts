// Rješenja opštih listova (matematika, slova, logika, vrijeme). Brojevi se računaju iz istih podataka
// iz kojih se crta list; ručno su pisani samo odgovori za zadatke čiji je tekst u samom crtežu.
import type { WorksheetId } from '../ids';
import {
  ADDITIONS, BRIDGE_PAIRS, BRIDGE_WORDS, CALENDAR_DAYS, CALENDAR_START, CLOCK_MATH, COMPARE_ROWS, COUNT_ROWS, DIFF_A, DIFF_B, DRILL_SETS, HOUSES, JUMPS,
  MATCH_TIMES, MONTHS_TO_MATCH, MONTH_GAPS, NEIGHBORS, NEIGHBOUR_DAYS, NUMBER_TRAINS, PYRAMIDS_100, PYRAMIDS_20, READ_HOURS, READ_TIMES, SIZE_ROWS,
  SUBTRACTIONS, SYLLABLE_ROWS, houseParts, houseSeed, lineGaps, pyramidRows, solve, timeText,
} from '../worksheets';
import { toCyrillic } from '../writingHandbook';
import type { AnswerSheet } from './types';

const drills =
  (id: keyof typeof DRILL_SETS): AnswerSheet =>
  (ws) =>
    DRILL_SETS[id].map((tasks, i) => ({
      title: ws.page(i + 1, DRILL_SETS[id].length),
      cols: 3,
      items: tasks.map((d) => `${d.a} ${d.op} ${d.b} = ${solve(d)}`),
    }));

const pyramids = (set: typeof PYRAMIDS_20) => set.map(({ base }) => pyramidRows(base).reverse().map((row) => row.join(', ')).join('  |  '));

const INITIAL_WORDS = ['SUNCE', 'JABUKA', 'RIBA', 'KUĆA', 'MAČKA', 'ZEC', 'CVIJET', 'PAS', 'PTICA', 'RAKETA', 'OBLAK', 'LIST'];

const SEASON_KEYS = ['winter', 'spring', 'summer', 'autumn'] as const;
const seasonOf = (month: number) => SEASON_KEYS[Math.floor(((month + 1) % 12) / 3)];

const weekday = (day: number) => (CALENDAR_START + day - 1) % 7;

// Po jedan račun za svaki zadatak iz `labels.wordProblems`; brojevi su isti na svim jezicima.
export const WORD_PROBLEM_ANSWERS = [
  '3 + 4 = 7', '12 − 5 = 7', '3 · 7 = 21', '4 · 2 = 8', '8 + 4 = 12', '12 : 4 = 3', '18 + 9 = 27', '15 − 9 = 6', '3 · 20 = 60', '12 − 9 + 7 = 10',
];

export const basicAnswers: Partial<Record<WorksheetId, AnswerSheet>> = {
  mathAdd10: drills('mathAdd10'),
  mathSub10: drills('mathSub10'),
  mathMissing: drills('mathMissing'),
  mathAddSub20: drills('mathAddSub20'),
  mathAddSub100: drills('mathAddSub100'),
  mathMultiply: drills('mathMultiply'),
  mathDivide: drills('mathDivide'),

  adding: () => [{ items: ADDITIONS.map(([, a, b]) => `${a} + ${b} = ${a + b}`) }],
  subtraction: () => [{ items: SUBTRACTIONS.map(([, a, b]) => `${a} − ${b} = ${a - b}`) }],
  compareNumbers: () => [{ items: COMPARE_ROWS.map(([, a, b]) => `${a} ${a > b ? '>' : a < b ? '<' : '='} ${b}`) }],
  count: (ws) => [{ items: COUNT_ROWS.map(([, n], i) => ws.answers.row(i + 1, `${n}`)) }],
  sizes: (ws) => [
    {
      items: SIZE_ROWS.map(([, sizes], i) => {
        const sorted = [...sizes].sort((a, b) => a - b);
        return ws.answers.row(i + 1, sizes.map((s) => sorted.indexOf(s) + 1).join(', '));
      }),
    },
  ],
  missingNumbers: (ws) => [
    { task: 1, items: NUMBER_TRAINS.map((train, i) => ws.answers.row(i + 1, train.flatMap((n, k) => (n === null ? [k + 1] : [])).join(', '))) },
    { task: 2, cols: 2, items: NEIGHBORS.map((n) => `${n - 1} – ${n} – ${n + 1}`) },
  ],
  mathNumberLine: (ws) => [
    {
      items: JUMPS.map(([from, jump], r) =>
        ws.answers.row(r + 1, `${[...lineGaps(r)].sort((a, b) => a - b).join(', ')};  ${from} ${jump > 0 ? '+' : '−'} ${Math.abs(jump)} = ${from + jump}`),
      ),
    },
  ],
  mathHouses: () => [
    { cols: 2, items: HOUSES.map((n, i) => `${n}:  ${houseParts(n, houseSeed(i)).map((a) => `${a} + ${n - a}`).join(',  ')}`) },
  ],
  mathPyramids: (ws) => [
    { title: ws.page(1, 2), cols: 2, items: pyramids(PYRAMIDS_20) },
    { title: ws.page(2, 2), cols: 2, items: pyramids(PYRAMIDS_100) },
  ],
  mathWordProblems: () => [{ items: WORD_PROBLEM_ANSWERS.map((s, i) => `${i + 1}.  ${s}`) }],

  // „Šta ne pripada“: mjesto sličice u redu, slijeva.
  odd: (ws) => [{ items: [4, 2, 5, 2, 5, 5].map((n, i) => ws.answers.picture(i + 1, `${n}`)) }],
  differences: (ws) => [
    {
      items: [0, 1, 2].map((r) =>
        ws.answers.picture(r + 1, [0, 1, 2, 3].filter((c) => DIFF_A[r * 4 + c] !== DIFF_B[r * 4 + c]).map((c) => c + 1).join(', ')),
      ),
    },
  ],

  timeSequence: (ws) => [{ items: ['2, 4, 1, 3', '2, 3, 1', '3, 1, 2', '3, 1, 2'].map((s, i) => ws.answers.row(i + 1, s)) }],
  timeClock: (ws) => [{ title: ws.page(1, 2), cols: 3, items: READ_HOURS.map((h) => `${h}:00`) }],
  timeClockRead: (ws) => [
    { title: ws.page(1, 2), cols: 4, items: READ_TIMES.map(timeText) },
    { title: ws.page(2, 2), items: MATCH_TIMES.map((time, i) => ws.answers.row(i + 1, timeText(time))) },
  ],
  timeClockMath: () => [
    {
      cols: 2,
      items: CLOCK_MATH.map(([h, m, add]) => `${timeText([h, m])} ${add > 0 ? '+' : '−'} ${Math.abs(add)} h = ${timeText([((h + add + 11) % 12) + 1, m])}`),
    },
  ],
  timeDaysOrder: ({ labels }) => [
    { title: labels.daysOrder.neighbours, items: NEIGHBOUR_DAYS.map((d) => `${labels.weekdays[(d + 6) % 7]} – ${labels.weekdays[d]} – ${labels.weekdays[(d + 1) % 7]}`) },
    { title: labels.daysOrder.missingMonth, cols: 2, items: MONTH_GAPS.map(([months]) => months.map((m) => labels.months[m]).join(', ')) },
    { title: labels.daysOrder.monthSeason, cols: 2, items: MONTHS_TO_MATCH.map((m) => `${labels.months[m]} – ${labels.seasons[seasonOf(m)]}`) },
  ],
  timeCalendar: ({ labels }) => {
    const days = Array.from({ length: CALENDAR_DAYS }, (_, i) => i + 1);
    const sundays = days.filter((d) => weekday(d) === 6);
    return [
      {
        items: [
          labels.weekdays[weekday(1)],
          labels.weekdays[weekday(15)],
          `${sundays.length}  (${sundays.join(', ')})`,
          days.filter((d) => weekday(d) >= 5).join(', '),
          `${CALENDAR_DAYS}`,
          `${10 + 7}`,
          `${20 - 2}`,
        ].map((s, i) => `${i + 1}.  ${s}`),
      },
    ];
  },

  initialLetterLatin: () => [{ cols: 3, items: INITIAL_WORDS }],
  initialLetterCyrillic: () => [{ cols: 3, items: INITIAL_WORDS.map(toCyrillic) }],
  syllablesLatin: () => [{ cols: 3, items: SYLLABLE_ROWS.map((r) => r.partsLat.join('')) }],
  syllablesCyrillic: () => [{ cols: 3, items: SYLLABLE_ROWS.map((r) => r.partsCyr.join('')) }],
  scriptBridge: () => [
    { task: 1, cols: 4, items: BRIDGE_PAIRS.map(([lat, cyr]) => `${lat} – ${cyr}`) },
    { task: 2, cols: 2, items: BRIDGE_WORDS.map(([, lat, cyr]) => `${lat} – ${cyr}`) },
  ],

  mathFractions: () => [
    { task: 1, cols: 2, items: ['½ = 1 od 2 dijela', '¾ = 3 od 4 dijela', '⅔ = 2 od 3 dijela', '⅚ = 5 od 6 dijelova'] },
    { task: 2, cols: 4, items: ['1/4', '2/4 (ili 1/2)', '3/8', '3/5'] },
    { task: 3, cols: 2, items: ['1/4 < 3/4', '5/6 > 1/6', '2/5 < 4/5', '3/8 < 7/8', '3/3 = 1', '4/4 > 2/4'] },
  ],
  mathGeometry: () => [
    { task: 1, items: ['kvadrat: 4 stranice, 4 tjemena', 'trougao: 3 stranice, 3 tjemena', 'pravougaonik: 4 stranice, 4 tjemena', 'krug: 0 stranica, 0 tjemena'] },
    { task: 2, items: ['kocka – drvena kockica za igru', 'kugla – fudbalska lopta', 'valjak – konzerva soka', 'kvadar – kutija za cipele'] },
    { task: 3, items: ['redom: duž AB, prava p, poluprava Oa, kriva linija'] },
  ],
  mathEvenOdd: () => [
    { task: 1, items: ['plavo (parni): 4, 12, 18, 26, 40, 52, 78, 94', 'žuto (neparni): 7, 15, 21, 33, 47, 65, 81, 99'] },
    { task: 2, items: ['a) 6 – paran', 'b) 7 – neparan', 'c) 8 – paran'] },
    { task: 3, items: ['a) 8, 10, 14', 'b) 7, 9, 13'] },
  ],
  mathMoney: () => [
    { task: 1, items: ['10 + 5 + 2 + 1 = 18 KM', '20 + 10 + 5 + 2 = 37 KM', '50 + 20 + 1 = 71 KM'] },
    { task: 2, items: ['a) 3 + 1 + 6 = 10 KM', 'b) 8 + 4 + 3 = 15 KM', 'c) 6 + 8 = 14 KM'] },
    { task: 3, items: ['a) 10 − 4 = 6 KM', 'b) 20 − 14 = 6 KM', 'c) 50 − 35 = 15 KM'] },
  ],
  mathRomanNumerals: () => [
    { task: 1, cols: 4, items: ['3 – III', '4 – IV', '7 – VII', '9 – IX', '12 – XII', '14 – XIV', '16 – XVI', '19 – XIX'] },
    { task: 2, cols: 4, items: ['2 – II', '6 – VI', '8 – VIII', '11 – XI', '13 – XIII', '15 – XV', '17 – XVII', '20 – XX'] },
    { task: 3, cols: 2, items: ['V + II = VII', 'X + IV = XIV', 'IX − IV = V', 'XV − VI = IX', 'VIII + VII = XV', 'XX − XI = IX'] },
  ],
  mathMultiplicationGrid: () => [
    { task: 1, cols: 2, items: ['3 × 4 = 12', '4 × 6 = 24', '2 × 7 = 14', '5 × 5 = 25'] },
    { task: 2, cols: 3, items: ['3 × 4 = 12', '2 × 6 = 12', '4 × 5 = 20'] },
    { task: 3, cols: 5, items: [1, 2, 3, 4, 5].flatMap((r) => [1, 2, 3, 4, 5].map((c) => `${r * c}`)) },
  ],
};
