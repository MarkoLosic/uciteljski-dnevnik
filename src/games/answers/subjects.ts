// Rješenja listova po predmetima (sr, bs i hr, kao i listovi). Što se može, računa se iz podataka lista;
// ostalo je pisano rukom, pa se pri izmjeni zadatka u `subjects/` mijenja i ovdje.
import type { WorksheetId } from '../ids';
import {
  AREA_FIGURES, COLUMN_PUZZLES, COLUMN_TASKS, FRUIT, HOUSE_MAP, LO_SHU, MAGIC, MAP_ITEMS, REMAINDERS, REMAINDER_DRILLS, RESULT_COLORS, STRIPS, TENS_CARDS,
} from '../subjects/math';
import { CROSS_HINTS, CROSS_PICTURES, OPPOSITES } from '../subjects/language';
import { BARS, HIDDEN, MELODY, NOTE_SUMS, READ_NOTES, RHYTHMS, TONES, TONE_PAIRS, WORD_GRID, wordSearch } from '../subjects/music';
import { YOUNG } from '../subjects/world';
import { sheetTranslation, translateText } from '../../i18n/subjectText/types';
import type { AnswerSheet } from './types';

// Površina i obim figure iz njene putanje („M1 1h5v3h-5z“): vodoravni i uspravni pomaci po kvadratićima.
export function measureFigure(d: string): { perimeter: number; area: number } {
  let [x, y] = [0, 0];
  const points = [[x, y]];
  for (const [, axis, step] of d.matchAll(/([hv])(-?\d+)/g)) {
    if (axis === 'h') x += Number(step);
    else y += Number(step);
    points.push([x, y]);
  }
  let perimeter = 0;
  let twice = 0;
  points.forEach(([ax, ay], i) => {
    const [bx, by] = points[(i + 1) % points.length];
    perimeter += Math.abs(ax - bx) + Math.abs(ay - by);
    twice += ax * by - bx * ay;
  });
  return { perimeter, area: Math.abs(twice) / 2 };
}

// Zvjezdice u stupcu: tačna je jedina kombinacija cifara koja daje upisani rezultat.
export function solveColumn(top: string, op: string, bottom: string, result: string): string[] {
  const fill = (s: string) => Array.from({ length: 10 }, (_, d) => Number(s.replace('*', `${d}`)));
  return fill(top).flatMap((a) =>
    fill(bottom).filter((b) => (op === '+' ? a + b : a - b) === Number(result)).map((b) => `${a} ${op} ${b} = ${result}`),
  );
}

const division = ([a, b]: [number, number]) => `${a} : ${b} = ${Math.floor(a / b)}  (ost. ${a % b})`;

const BEATS = { whole: 4, half: 2, quarter: 1, eighth: 0.5 } as const;
const beats = (notes: (keyof typeof BEATS)[]) => notes.reduce((sum, n) => sum + BEATS[n], 0);
const NOTE_FOR: Record<number, string> = { 4: 'cijela nota', 2: 'polovina', 1: 'četvrtina', 0.5: 'osmina' };
// „BBBRR“ → „3 plava, 2 crvena“.
const runs = (row: string) =>
  (row.match(/(.)\1*/g) ?? []).map((run) => `${run.length} ${RESULT_COLORS[run[0] as keyof typeof RESULT_COLORS][1]}`).join(', ');

const crossed = (entries: { word: string; at: number }[]) =>
  `${entries.map(({ word }) => word).join(', ')}  →  ${entries.map(({ word, at }) => word[at]).join('')}`;

const SAY = { ta: 'TA', titi: 'TI-TI', pause: 'ŠŠŠ' } as const;

export const subjectAnswers: Partial<Record<WorksheetId, AnswerSheet>> = {
  // ---------- matematika ----------
  mathTensOnes: () => [
    { task: 1, cols: 3, items: TENS_CARDS.map((n) => `${Math.floor(n / 10)} D ${n % 10} J = ${n}`) },
    {
      task: 2,
      cols: 3,
      items: ['47 = 40 + 7', '60 + 3 = 63', '5 D 8 J = 58', '86 = 80 + 6', '20 + 9 = 29', '9 D 0 J = 90', '93 = 90 + 3', '70 + 5 = 75', '1 D 6 J = 16'],
    },
    { task: 3, items: ['38 < 53 < 58 < 83 < 85'] },
    { task: 4, items: ['najveći: 85;  najmanji: 35', 'svi: 35, 38, 53, 58, 83, 85'] },
  ],
  mathColorResult: (ws) => [
    { title: 'Na slici je kuća. Boje polja po redovima, slijeva nadesno:', items: HOUSE_MAP.map((row, r) => ws.answers.row(r + 1, runs(row))) },
    { title: 'Rezultat 15', items: ['npr. 9 + 6,  10 + 5,  20 − 5'] },
  ],
  mathMagicSquares: () => [
    {
      task: 1,
      cols: 2,
      items: MAGIC.map(({ times, plus }) => {
        const v = LO_SHU.map((n) => n * times + plus);
        return `zbir ${v[0] + v[1] + v[2]}:  ${[0, 3, 6].map((i) => v.slice(i, i + 3).join(' ')).join('  |  ')}`;
      }),
    },
    {
      task: 2,
      items: [
        `desni kvadrat:  ${[0, 3, 6].map((i) => LO_SHU.slice(i, i + 3).map((n) => n + 10).join(' ')).join('  |  ')}`,
        'zbir lijevog 15, zbir desnog 45; i desni je magičan',
      ],
    },
  ],
  mathPerimeterArea: () => [
    {
      task: 1,
      cols: 2,
      items: AREA_FIGURES.map((d, i) => {
        const { perimeter, area } = measureFigure(d);
        return `${i + 1}.  O = ${perimeter} cm,  P = ${area} cm²`;
      }),
    },
    { task: 2, items: ['1 × 5 (5 cm²),  2 × 4 (8 cm²)  i  3 × 3 (9 cm²)', 'najveću površinu ima kvadrat 3 × 3'] },
  ],
  mathMeasuring: () => {
    const lengths = STRIPS.map(([name, from, to]) => [name, to - from] as const).sort((a, b) => b[1] - a[1]);
    const [longest, shortest] = [lengths[0], lengths[lengths.length - 1]];
    return [
      {
        task: 1,
        items: [
          STRIPS.map(([name, from, to]) => `${name} ${to - from} cm`).join(',  '),
          `najduža je ${longest[0]}, najkraća je ${shortest[0]}, razlika je ${longest[1]} − ${shortest[1]} = ${longest[1] - shortest[1]} cm`,
        ],
      },
      {
        task: 2,
        cols: 3,
        items: ['1 m = 10 dm', '3 m = 300 cm', '2 dm 5 cm = 25 cm', '1 dm = 10 cm', '50 mm = 5 cm', '1 m 20 cm = 120 cm', '1 cm = 10 mm', '400 cm = 4 m', '1 km = 1000 m'],
      },
    ];
  },
  mathBarChart: () => {
    const votes = Object.fromEntries(FRUIT);
    const best = [...FRUIT].sort((a, b) => b[1] - a[1])[0];
    return [
      {
        task: 1,
        items: [
          `najomiljenije voće: ${best[0]} (${best[1]})`,
          `bananu voli ${votes.banana} učenika`,
          `jabuka više nego grožđe: ${votes.jabuka} − ${votes['grožđe']} = ${votes.jabuka - votes['grožđe']}`,
          `ukupno: ${FRUIT.map(([, v]) => v).join(' + ')} = ${FRUIT.reduce((sum, [, v]) => sum + v, 0)}`,
        ],
      },
      { task: 2, items: ['visina stupca je broj iz tabele: pješke 9, autobus 6, auto 7, bicikl 2'] },
    ];
  },
  mathColumn: () => [
    { task: 1, cols: 2, items: COLUMN_TASKS.map(([a, op, b]) => `${a} ${op} ${b} = ${op === '+' ? a + b : a - b}`) },
    { task: 2, cols: 2, items: COLUMN_PUZZLES.flatMap((p) => solveColumn(...p)) },
    { task: 3, items: ['648 − 175 = 473;  473 + 89 = 562', 'provjera: 562 − 89 = 473;  473 + 175 = 648', 'U biblioteci su sada 562 knjige.'] },
  ],
  mathNumberPatterns: () => [
    {
      task: 1,
      items: [
        '15, 18, 21, 24  (dodaj 3)', '57, 67, 77, 87  (dodaj 10)', '40, 35, 30, 25  (oduzmi 5)', '24, 20, 16, 12  (oduzmi 4)', '16, 32, 64, 128  (pomnoži sa 2)',
        '125, 150, 175, 200  (dodaj 25)', '11, 16, 22, 29  (dodaj 1, pa 2, pa 3…)', '12, 14, 17, 19  (naizmjenično dodaj 2 i 3)',
      ].map((s, i) => `${i + 1}.  ${s}`),
    },
    { task: 2, items: ['umjesto 17 treba 16 (dodaje se 4)', 'umjesto 65 treba 60 (oduzima se 10)'] },
  ],
  mathRemainders: () => [
    { task: 1, cols: 3, items: REMAINDERS.map(division) },
    { task: 2, cols: 3, items: REMAINDER_DRILLS.map(division) },
    {
      task: 3,
      items: [`a) 5 čamaca  (${division([27, 6])})`, `b) 3 pune kutije  (${division([35, 10])})`, 'dodajemo jedan čamac jer i preostala 3 učenika moraju da stignu'],
    },
  ],
  mathCoordinates: () => [
    { task: 1, cols: 4, items: MAP_ITEMS.map(([, name, x, y]) => `${name} (${x}, ${y})`) },
    { task: 2, items: ['kućica'] },
  ],

  // ---------- jezik ----------
  langSyllables: () => [
    {
      task: 1,
      cols: 2,
      items: ['ri-ba (2)', 'pas (1)', 'ja-bu-ka (3)', 'sun-ce (2)', 'ki-šo-bran (3)', 'a-u-to (3)', 'kor-nja-ča (3)', 'zec (1)', 'o-lov-ka (3)', 'ma-čka (2)'],
    },
    { task: 2, cols: 3, items: ['škola', 'ptica', 'knjiga', 'mlijeko', 'vrata', 'ruka'] },
    { task: 3, items: ['npr. pas (1), ku-ća (2), li-va-da (3), te-le-vi-zor (4)'] },
  ],
  langWordTypes: () => [
    {
      task: 1,
      items: ['imenice: livada, sat, drvo, sestra, kiša, knjiga', 'glagoli: trči, piše, spava, pjeva, crta, skače', 'pridjevi: visok, zelena, tužan, brz, topla, slatko'],
    },
    { task: 2, items: ['iste riječi, svaka u svojoj koloni'] },
    { task: 3, items: ['npr. sestra (imenica), trči (glagol), crvena (pridjev)'] },
  ],
  langSentenceOrder: () => [
    { task: 1, items: ['Danas idemo u park.', 'Moja sestra čita knjigu.', 'Ptice lete na jug.', 'Baka peče ukusan kolač.', 'U dvorištu pada snijeg.'] },
  ],
  langCapitalMarks: () => [
    { task: 1, items: ['Moj drug Petar živi u Banjoj Luci.', 'Da li Ana ima psa?', 'Rijeka Drina je zelena.', 'U nedjelju idemo na Jahorinu.'] },
    { task: 2, cols: 2, items: ['Kako se zoveš?', 'Zovem se Iva.', 'Pazi, auto!', 'Gdje je moja lopta?', 'Danas pada kiša.', 'Ura, pobijedili smo!'] },
  ],
  langOpposites: () => [
    { task: 1, cols: 2, items: OPPOSITES.map(([a, b]) => `${a} – ${b}`) },
    { task: 2, cols: 2, items: ['kuća – dom', 'brzo – hitro', 'lijep – krasan', 'hrabar – odvažan', 'doktor – ljekar', 'put – cesta'] },
    { task: 3, items: ['NOVA kuća je VELIKA.', 'Zimi su dani DUGI i TOPLI.  (rečenica više nije istinita: takvi su dani ljeti)'] },
  ],
  langGenderNumber: () => [
    {
      task: 1,
      cols: 2,
      items: [
        'taj zec – zečevi', 'ta knjiga – knjige', 'to selo – sela', 'ta olovka – olovke', 'taj drug – drugovi', 'to jezero – jezera', 'ta lopta – lopte', 'taj prozor – prozori',
      ],
    },
    { task: 2, cols: 2, items: ['ptice – ptica', 'djeca – dijete', 'cvjetovi – cvijet', 'ljudi – čovjek', 'psi – pas', 'jabuke – jabuka'] },
    { task: 3, items: ['Učenici čitaju knjige.'] },
  ],
  langIjeJe: () => [
    { task: 1, cols: 3, items: ['mlijeko', 'mjesto', 'snijeg', 'pjesma', 'zvijezda', 'vjetar', 'cvijet', 'dvije', 'bijelo', 'mjesec', 'riječ', 'dijete'] },
    { task: 2, cols: 3, items: ['cvjetić', 'zvjezdica', 'rječnik', 'mljekar', 'djeca', 'ljepši'] },
    { task: 3, items: ['Djeca piju mlijeko i gledaju snijeg.'] },
  ],
  langReading: () => [
    {
      task: 1,
      items: [
        'Radnja se događa zimi.', 'Na stazi, na putu do škole.', 'Izgubio je rukavicu i bilo mu je hladno.', 'npr. O zahvalnosti i prijateljstvu.',
      ],
    },
    { task: 2, items: ['redom:  NE,  DA,  DA'] },
  ],
  langCrossword: () => [
    { task: 1, items: [crossed(CROSS_PICTURES)] },
    { task: 2, items: [crossed(CROSS_HINTS)] },
  ],

  // ---------- likovno ----------
  artColorWheel: () => [
    { items: ['crvena + žuta = narandžasta', 'žuta + plava = zelena', 'plava + crvena = ljubičasta'] },
  ],

  // ---------- muzičko ----------
  musicNotes: (ws) => [{ task: 2, items: READ_NOTES.map((row, r) => ws.answers.row(r + 1, row.map((t) => (t === 7 ? 'do (gornje)' : TONES[t][1])).join(', '))) }],
  musicTrebleClef: () => [{ task: 1, items: ['brojevi linija odozgo nadolje: 5, 4, 3, 2, 1'] }],
  musicNoteValues: () => [
    { task: 2, cols: 3, items: NOTE_SUMS.map((notes, i) => `${i + 1}.  ${beats(notes)}`) },
    {
      task: 3,
      cols: 2,
      items: BARS.map((notes, i) => `${i + 1}. takt: ${NOTE_FOR[4 - beats(notes)]}`),
    },
    { title: 'Pitanja na dnu lista', items: ['4 četvrtine u cijeloj noti', '4 osmine u polovini'] },
  ],
  musicRhythm: (ws) => [{ task: 1, items: RHYTHMS.map((row, r) => ws.answers.row(r + 1, row.map((b) => SAY[b]).join('  '))) }],
  musicInstruments: () => [
    { task: 1, items: ['žičani (plavo): gitara, violina', 'duvački (crveno): truba, frula', 'udaraljke (zeleno): bubanj, triangl, zvečke', 'sa dirkama (žuto): klavir, harmonika'] },
    { task: 2, items: ['npr. … trzamo žice', 'npr. … duvamo u usnik', 'npr. … udarimo po opni'] },
  ],
  musicLoudSoft: () => [
    { task: 1, items: ['tri zvučnika, npr.: avion, školsko zvono, sirena auta, bubanj', 'jedan zvučnik, npr.: mačka prede, snijeg pada, lišće šušti, sat kuca'] },
  ],
  musicHighLow: () => [
    { task: 1, cols: 3, items: TONE_PAIRS.map(([a, b], i) => `${i + 1}. par: ${a > b ? 'prva' : 'druga'} nota`) },
    { task: 2, items: [MELODY.slice(1).map((t, i) => (t > MELODY[i] ? '↑' : t < MELODY[i] ? '↓' : '→')).join('   ')] },
    { task: 3, items: ['visok glas: miš, ptica, komarac', 'dubok glas: medvjed, lav, krava'] },
  ],
  musicKeyboard: () => [{ task: 2, items: ['Melodija je „Blistaj, blistaj, zvijezdo mala“.', 'Peti red je isti kao prvi, a šesti kao drugi.'] }],
  musicWords: (ws) => {
    const translation = sheetTranslation(ws.subjectText, 'musicWords');
    const tr = (s: string) => (translation ? translateText(s, translation) : s);
    const { found } = wordSearch(WORD_GRID, HIDDEN.map(tr));
    return [
      { task: 1, cols: 2, items: found.map(({ word, row, col, across }) => `${word} ${across ? '→' : '↓'}  ${row}. red, ${col}. ${tr('kolona')}`) },
      { task: 2, items: ['hor;  tempo;  nota'] },
    ];
  },

  // ---------- svijet oko nas ----------
  worldSenses: () => [{ task: 1, cols: 2, items: ['oko – vid', 'uho – sluh', 'nos – miris', 'jezik – ukus', 'ruka (koža) – dodir'] }],
  worldBody: () => [
    { task: 1, cols: 4, items: ['glava', 'vrat', 'rame', 'lakat', 'stomak', 'šaka', 'koljeno', 'stopalo'].map((s, i) => `${i + 1}. ${s}`) },
    { task: 2, cols: 2, items: ['hodam i skačem: nogu', 'pišem i crtam: ruku (šaka)', 'dišem: pluća', 'hranu žvaćem: zuba'] },
  ],
  worldPlantParts: () => [
    { task: 1, cols: 4, items: ['1. cvijet', '2. stabljika', '3. list', '4. korijen'] },
    { task: 2, items: ['korijen – upija vodu i drži biljku u zemlji', 'stabljika – nosi vodu do listova i cvijeta', 'list – uz pomoć svjetlosti pravi hranu', 'cvijet – privlači pčele i leptire', 'sjeme – iz njega raste nova biljka'] },
    { task: 3, items: ['npr. korijen: mrkva;  list: salata;  plod: jabuka;  sjeme: pasulj'] },
  ],
  worldPlantGrowth: () => [
    { task: 1, items: ['slike slijeva nadesno: 3, 1, 4, 2'] },
    { task: 3, items: ['za klijanje trebaju voda, vazduh i toplota, a za dalji rast i svjetlost', 'prvo izraste korijen'] },
  ],
  worldAnimalYoung: () => [
    { task: 1, cols: 3, items: YOUNG.map(([a, b]) => `${a} – ${b}`) },
    { task: 2, items: ['domaće: kokoš, krava, koza, ovca', 'divlje: vuk, lisica, jež, medvjed, vjeverica, sova'] },
    { task: 3, items: ['npr. krava daje mlijeko i meso, a ovca vunu'] },
  ],
  worldLivingNature: () => [
    { task: 1, items: ['živa bića: mačka, cvijet, ptica, jela, riba, bubamara', 'neživa priroda: sunce, stijena, oblak, voda, Mjesec, snijeg'] },
    { task: 2, items: ['rastu, hrane se, dišu, razmnožavaju se'] },
  ],
  worldWaterCycle: () => [
    { task: 1, cols: 2, items: ['1. isparavanje', '2. nastaju oblaci', '3. kiša i snijeg', '4. rijeka vraća vodu'] },
    { task: 2, cols: 3, items: ['kiša – tečno', 'led – čvrsto', 'vodena para – gasovito', 'rijeka – tečno', 'snijeg – čvrsto', 'rosa – tečno'] },
  ],
  worldCompass: () => [
    { task: 1, items: ['desno I (istok), dolje J (jug), lijevo Z (zapad)', 'Sunce izlazi na istoku, a zalazi na zapadu.'] },
    { task: 2, items: ['sjeverno: park', 'istočno: prodavnica', 'južno: Lukina kuća', 'zapadno: biblioteka', 'sjeveroistočno: brdo'] },
    { task: 3, items: ['stigao si kod prodavnice', 'od biblioteke do parka: npr. 2 polja na istok, pa 2 polja na sjever'] },
  ],
  worldFloatSink: () => [
    { task: 1, items: ['obično plivaju: drvena olovka, plastični čep, jabuka', 'obično tonu: kamenčić, metalna spajalica, novčić, gumica za brisanje'] },
    { task: 2, items: ['plivaju predmeti od drveta i lagane plastike, i jabuka (u njoj ima vazduha)', 'Ne tonu svi veliki predmeti: važni su materijal i oblik (npr. veliki brod pliva).'] },
  ],
};
