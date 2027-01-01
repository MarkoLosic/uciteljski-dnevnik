import { PRACTICE_IDS, type PracticeId, type UPPER_MATH } from '../ids';
import { big } from './grades45';
import { earlyMath } from './mathEarly';
import { extraGeometry } from './mathExtraGeometry';
import { practice, solutions, story, worksheet, type Pair, type Sections } from './practiceParts';

function sums(sign: '+' | '−', ...values: [number, number][]): Pair[] {
  return values.map(([a, b]) => {
    const prompt = `${big(a)} ${sign} ${big(b)} =`;
    return [prompt, prompt + ' ' + big(sign === '+' ? a + b : a - b)];
  });
}

const upperMath: Record<(typeof UPPER_MATH)[number] | 'mathVariables', () => Sections> = {
  mathLargeSums: () => [
    practice('Izračunaj usmeno. Zapiši samo rezultat.', 2, [
      ...sums('+', [4200, 600], [5600, 400], [17000, 3000], [32400, 5000]),
      ...sums('−', [8000, 300], [12000, 4000], [54000, 6000], [86500, 500]),
    ]),
    practice('Potpiši brojeve u mreži i saberi.', 3, sums('+', [23514, 4325], [37468, 2957], [458769, 67284]), true),
    practice('Potpiši brojeve u mreži i oduzmi.', 3, sums('−', [87564, 3421], [40126, 8379], [600000, 241356]), true),
  ],
  mathSumRules: () => [
    practice('Združi brojeve koji daju punu stotinu pa saberi.', 1, [
      ['275 + 68 + 25', '(275 + 25) + 68 = 368'],
      ['38 + 417 + 62', '(38 + 62) + 417 = 517'],
      ['145 + 0 + 55', '(145 + 55) + 0 = 200'],
      ['630 + 246 + 70', '(630 + 70) + 246 = 946'],
    ]),
    practice('Prvo saberi oba broja koja oduzimaš.', 1,
      [[940, 75, 25], [1600, 180, 20], [3250, 360, 140], [7800, 650, 0]].map(([a, b, c]) =>
        [`${big(a)} − ${b} − ${c}`, `${big(a)} − (${b} + ${c}) = ${big(a - b - c)}`])),
    practice('Izračunaj i provjeri obrnutom operacijom.', 1, [
      ['2 350 + 480 =', '2 350 + 480 = 2 830, 2 830 − 480 = 2 350'],
      ['4 050 + 950 =', '4 050 + 950 = 5 000, 5 000 − 950 = 4 050'],
      ['7 000 − 625 =', '7 000 − 625 = 6 375, 6 375 + 625 = 7 000'],
      ['3 410 − 270 =', '3 410 − 270 = 3 140, 3 140 + 270 = 3 410'],
    ]),
  ],
  mathFactorRules: () => [
    practice('Promijeni redoslijed i združi dva broja za lakši račun.', 1, [
      ['25 · 37 · 4', '(25 · 4) · 37 = 3 700'],
      ['8 · 13 · 125', '(8 · 125) · 13 = 13 000'],
      ['50 · 19 · 2', '(50 · 2) · 19 = 1 900'],
      ['5 · 36 · 20', '(5 · 20) · 36 = 3 600'],
    ]),
    practice('Pomnoži ili podijeli svaki broj u zagradi pa izračunaj.', 1, [
      ['(400 + 12) · 5', '400 · 5 + 12 · 5 = 2 060'],
      ['(100 − 3) · 24', '100 · 24 − 3 · 24 = 2 328'],
      ['(900 + 54) : 9', '900 : 9 + 54 : 9 = 106'],
      ['(720 − 48) : 8', '720 : 8 − 48 : 8 = 84'],
    ]),
    practice('Podijeli jedan činilac. Provjeri množenjem.', 1,
      [[360, 7, 9], [640, 3, 8], [250, 6, 5]].map(([a, b, d]) => {
        const q = a / d * b;
        return [`(${a} · ${b}) : ${d}`, `(${a} : ${d}) · ${b} = ${q}, ${q} · ${d} = ${big(a * b)}`];
      })),
  ],
  mathVariables: () => [
    practice('Uvrsti broj umjesto slova a i izračunaj.', 1,
      [0, 4, 10, 25].map(a => [`12 · a + 5     (a = ${a})`, `12 · ${a} + 5 = ${12 * a + 5}`])),
    practice('Izračunaj za b = 36 i c = 6. Pazi na zagrade.', 1, [
      ['b + c · 2', '36 + 6 · 2 = 48'], ['(b + c) · 2', '(36 + 6) · 2 = 84'],
      ['b : c + c', '36 : 6 + 6 = 12'], ['b : (c + c)', '36 : (6 + 6) = 3'],
    ]),
    story('Zapiši izraz sa slovom pa uvrsti broj.', [
      'U svakoj od 8 kutija ima po n olovaka. Još 12 olovaka je na stolu.',
      'Koliko je ukupno olovaka ako je n = 15?',
    ], '8 · n + 12 → 8 · 15 + 12 = 132 olovke'),
  ],
  mathMultiStep: () => [
    story('Koliko je knjiga na posljednjoj polici?', [
      'Od 1 240 knjiga, na 8 polica stalo je po 145 knjiga.',
      'Sve preostale knjige stale su na još jednu policu.',
    ], '1 240 − 8 · 145 = 80 knjiga'),
    story('Koliko je sadnica dobila svaka škola?', [
      'Rasadnik je pripremio 24 kutije po 36 sadnica. Zadržao je 64 sadnice.',
      'Ostatak je podijelio jednako na 5 škola.',
    ], '(24 · 36 − 64) : 5 = 160 sadnica'),
    story('Za koliko je metara duža prva staza?', [
      'Prva staza ima 6 dijelova po 325 m. Druga ima 4 dijela po 410 m.',
      'Izračunaj dužinu svake staze prije nego što ih uporediš.',
    ], '6 · 325 = 1 950 m, 4 · 410 = 1 640 m, 1 950 − 1 640 = 310 m'),
  ],
  mathReviewLarge: () => [
    practice('Izračunaj u mreži.', 3, [
      ...sums('−', [23004, 7598]), ['356 · 24', '356 · 24 = 8 544'], ['8 736 : 12', '8 736 : 12 = 728'],
    ], true),
    practice('Pronađi nepoznati broj.', 1, [
      ['x + 2 460 = 8 000', 'x + 2 460 = 8 000; x = 5 540'],
      ['9 000 − x = 375', '9 000 − x = 375; x = 8 625'],
      ['x · 32 = 1 600', 'x · 32 = 1 600; x = 50'],
      ['x : 25 = 48', 'x : 25 = 48; x = 1 200'],
    ]),
    story('Kolika je površina preostalog dijela dvorišta?', [
      'Pravougaono dvorište dugo je 48 m i široko 35 m.',
      'Dio dvorišta u obliku kvadrata stranice 12 m zauzima povrtnjak.',
    ], '48 · 35 − 12 · 12 = 1 536 m²'),
  ],
};

const sheets: Record<PracticeId, () => Sections> = { ...earlyMath, ...upperMath, ...extraGeometry };

export const practiceSheets = Object.fromEntries(
  PRACTICE_IDS.map(id => [id, () => worksheet(id, sheets[id]())]),
) as Record<PracticeId, () => ReturnType<typeof worksheet>>;

export const practiceAnswers = (id: PracticeId) => solutions(sheets[id]());
