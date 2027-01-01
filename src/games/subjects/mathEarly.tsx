import type { FIRST_MATH, FIRST_TWO_MATH, SECOND_MATH, THIRD_MATH } from '../ids';
import { Grid, Rule, Txt } from '../sheetParts';
import { facts, figures, pen, practice, story, type Sections, type Section } from './practiceParts';

type EarlyId = (typeof FIRST_MATH | typeof FIRST_TWO_MATH | typeof SECOND_MATH | typeof THIRD_MATH)[number];

function counters(heading: string, sign: '+' | '−', values: [number, number][]): Section {
  const pairs = facts(sign, ...values);
  return {
    heading, cols: 2, items: pairs.map(pair => pair[1]),
    drawing: values.map(([a, b], i) => (
      <g key={i} transform={`translate(${300 * (i % 2)} ${Math.floor(i / 2) * 86})`}>
        {Array.from({ length: sign === '+' ? a + b : a }, (_, j) => (
          <g key={j} transform={`translate(${17 + j * 25} 40)`}>
            <circle r={10} {...pen} fill={j >= a ? '#bcc5cf' : 'none'} />
            {sign === '−' && j >= a - b && <path d="M-11 11L11 -11" {...pen} />}
          </g>
        ))}
        <Txt x={148} y={40} size={19}>{pairs[i][0]}</Txt>
        <Rule x1={228} x2={282} y={54} />
      </g>
    )),
  };
}

function token(x: number, y: number, name: string) {
  return <g key={name}>
    <circle cx={x} cy={y} r={21} {...pen} />
    <Txt x={x} y={y} anchor="middle" size={20}>{name}</Txt>
  </g>;
}

const shapes = {
  krug: 'M-14 0a14 14 0 1 0 28 0a14 14 0 1 0 -28 0',
  kvadrat: 'M-13 -13h26v26h-26Z',
  trougao: 'M0 -16L16 12H-16Z',
};

function selectShapes(heading: string, names: (keyof typeof shapes)[], target: keyof typeof shapes): Section {
  const hits = names.flatMap((n, i) => n === target ? [i + 1] : []);
  return {
    heading, cols: 1, items: [`Mjesta slijeva: ${hits.join(', ')}. Ukupno: ${hits.length}.`],
    drawing: <>
      <rect x={6} y={16} width={582} height={88} rx={36} {...pen} />
      {names.map((n, i) => <path key={i} d={shapes[n]} transform={`translate(${48 + i * 62} 60)`} {...pen} />)}
      <Txt x={8} y={147} size={17}>Koliko ih ima?</Txt><Rule x1={140} x2={258} y={158} />
    </>,
  };
}

export const earlyMath: Record<EarlyId, () => Sections> = {
  mathPosition: () => [
    {
      heading: 'Oboji krug iznad stola. Precrtaj krug ispod stola.',
      cols: 1, items: ['Obojen A, precrtan C. Krug B je na stolu.'],
      drawing: <>
        <path d="M114 84H486V94H114Z M130 94V169 M470 94V169" {...pen} />
        {token(230, 30, 'A')}{token(382, 63, 'B')}{token(255, 132, 'C')}
      </>,
    },
    {
      heading: 'Red ide udesno. Oboji prvi krug i podvuci srednji.',
      cols: 1, items: ['Obojen C, podvučen B. A je iza B.'],
      drawing: <>
        {token(114, 85, 'A')}{token(248, 85, 'B')}{token(382, 85, 'C')}
        <path d="M457 85H552M534 67L552 85L534 103" {...pen} />
      </>,
    },
    {
      heading: 'Oboji krug u kutiji. Od dva izvan nje označi onaj bliži kutiji.',
      cols: 1, items: ['Obojen A, označen B. C je dalje od kutije.'],
      drawing: <>
        <rect x={36} y={15} width={180} height={132} {...pen} />
        {token(126, 80, 'A')}{token(270, 80, 'B')}{token(528, 80, 'C')}
      </>,
    },
  ],
  mathLinePaths: () => [
    figures('Za svaku liniju reci je li prava ili kriva. Podvuci prave.', [
      'M17 99L180 31', 'M20 90Q96 -40 176 100', 'M20 70H180',
    ], ['prava', 'kriva', 'prava']),
    figures('Podvuci zatvorene linije.', [
      'M35 89Q95 -22 165 89Q95 152 35 89Z', 'M95 24H32V117H168V24H123', 'M24 120L98 21L175 120Z',
    ], ['zatvorena', 'otvorena', 'zatvorena']),
    {
      heading: 'Zaokruži tačku unutar linije. Precrtaj tačku na liniji.',
      items: ['Zaokružena B, precrtana C. A je izvan linije.'], cols: 1,
      drawing: <>
        <ellipse cx={300} cy={88} rx={144} ry={69} {...pen} />
        {[61, 270, 444].map((x, i) => <g key={x}><circle cx={x} cy={88} r={4} /><Txt x={x + 12} y={84} size={18}>{'ABC'[i]}</Txt></g>)}
      </>,
    },
  ],
  mathFive: () => [
    counters('Prebroj bijele i sive kružiće zajedno.', '+', [[1, 2], [2, 2], [3, 2], [4, 1]]),
    counters('Koliko je kružića ostalo neprecrtano?', '−', [[3, 1], [4, 2], [5, 1], [5, 3]]),
    practice('Izračunaj bez slike.', 3, [...facts('+', [1, 1], [2, 3], [3, 1]), ...facts('−', [2, 1], [4, 3], [5, 2])]),
  ],
  mathStories10: () => [
    story('Jabuke u korpi', ['U korpi su 4 crvene i 3 zelene jabuke.', 'Koliko je jabuka u korpi?'], '4 + 3 = 7 jabuka'),
    story('Ptice na grani', ['Na grani je bilo 9 ptica. Odletjele su 4 ptice.', 'Koliko je ptica ostalo na grani?'], '9 − 4 = 5 ptica'),
    story('Lopte za igru', ['U kutiji je 6 lopti. Za igru treba 10 lopti.', 'Koliko lopti nedostaje?'], '10 − 6 = 4 lopte'),
  ],
  mathSegments: () => [
    {
      heading: 'Lenjirom spoji A i B, zatim C i D. Koja duž je duža?',
      items: ['AB ima 8 polja, CD ima 5 polja. Duža je AB.'], cols: 1,
      drawing: <>
        <Grid x={10} y={8} cell={32} rows={4} cols={18} />
        {[[1, 1], [9, 1], [12, 3], [17, 3]].map(([x, y], i) => <g key={i}>
          <circle cx={10 + 32 * x} cy={8 + 32 * y} r={3} />
          <Txt x={5 + 32 * x} y={23 + 32 * y} size={16}>{'ABCD'[i]}</Txt>
        </g>)}
        <Rule x1={10} x2={252} y={171} />
      </>,
    },
    {
      heading: 'Od M odbroji 7 polja udesno. Označi N i nacrtaj duž MN.',
      items: ['N je 7 polja desno od M u istom redu. Duž MN je vodoravna.'], cols: 1,
      drawing: <>
        <Grid x={10} y={16} cell={36} rows={4} cols={16} />
        <circle cx={118} cy={88} r={3} /><Txt x={100} y={104}>M</Txt>
      </>,
    },
    {
      heading: 'Nacrtaj duž EF dugu 5 cm i duž GH dugu 3 cm. Označi krajeve.',
      items: ['EF mjeri 5 cm, GH mjeri 3 cm. Provjeri lenjirom od oznake 0.'], cols: 1,
      drawing: <rect x={6} y={8} width={586} height={160} {...pen} strokeDasharray="4 6" />,
    },
  ],
  mathSubsets: () => [
    selectShapes('Zaokruži svaki krug.', ['krug', 'kvadrat', 'krug', 'trougao', 'krug', 'kvadrat', 'trougao', 'krug', 'kvadrat'], 'krug'),
    selectShapes('Precrtaj svaki kvadrat.', ['trougao', 'kvadrat', 'kvadrat', 'krug', 'trougao', 'kvadrat', 'krug', 'krug', 'trougao'], 'kvadrat'),
    selectShapes('Oboji sve trouglove.', ['kvadrat', 'trougao', 'krug', 'trougao', 'trougao', 'kvadrat', 'trougao', 'krug', 'trougao'], 'trougao'),
  ],
  mathStories20: () => [
    story('Na igralištu', ['Na igralištu je bilo 8 djece. Stiglo ih je još 7.', 'Koliko je djece sada na igralištu?'], '8 + 7 = 15 djece'),
    story('Posuđene knjige', ['Na polici je bilo 16 knjiga. Učenici su posudili 9 knjiga.', 'Koliko je knjiga ostalo na polici?'], '16 − 9 = 7 knjiga'),
    story('U autobusu', ['U autobusu je bilo 12 putnika. Izašlo je 5, a ušla su 4 putnika.', 'Koliko je putnika sada u autobusu?'], '12 − 5 + 4 = 11 putnika'),
  ],
  mathWholeTens: () => [
    practice('Koliko je to jedinica?', 2, [2, 5, 7, 4, 9, 10].map(n => [n + (n < 5 ? ' desetice' : ' desetica'), String(n * 10)])),
    practice('Računaj deseticama.', 3, [...facts('+', [40, 30], [50, 40], [20, 80], [60, 20], [30, 30], [70, 20]),
      ...facts('−', [80, 50], [90, 40], [100, 60], [60, 10], [70, 30], [50, 20])]),
    story('Paketi papira', ['U ladici je bilo 80 listova papira. Uzeli smo 30 pa još 20 listova.', 'Koliko je listova ostalo u ladici?'], '80 − 30 − 20 = 30 listova'),
  ],
  mathSteps: () => [
    practice('Izaberi mjeru za svaki predmet. Koristi pedalj, stopalo ili korak.', 1, [
      ['širina knjige', 'pedalj'], ['dužina hodnika', 'korak'], ['dužina male prostirke', 'stopalo'],
    ]),
    practice('Izmjeri i upiši koliko puta mjera stane duž predmeta.', 1, [
      ['širina stola u pedljima', 'Položi ruku od palca do malog prsta.'],
      ['dužina sobe u stopalima', 'Slaži stopala od pete do prstiju.'],
      ['dužina sobe u koracima', 'Kreni od istog mjesta i broji ujednačene korake.'],
    ]),
    story('Ista staza, različiti koraci', [
      'Ana je prešla stazu u 12 jednakih koraka, a Ivan u 9 jednakih koraka.',
      'Čiji je korak duži? Koliko je koraka više napravila Ana?',
    ], 'Ivanov korak je duži. Ana je napravila 12 − 9 = 3 koraka više.'),
  ],
  mathOrdinals: () => [
    practice('Napiši redni broj ciframa i dodaj tačku.', 1, [
      ['dvanaesti', '12.'], ['dvadeset prvi', '21.'], ['pedeset četvrti', '54.'], ['stoti', '100.'],
    ]),
    practice('Koje mjesto dolazi neposredno prije i poslije navedenog?', 2,
      [9, 20, 31, 49, 70, 99].map(n => [n + '. mjesto', `${n - 1}. i ${n + 1}.`])),
    story('Poredak na trci', [
      'Ema je stigla na 28. mjesto. Ivo je odmah ispred nje, a Una odmah iza.',
      'Napiši njihova imena i mjesta redom od prvog do posljednjeg u ovoj grupi.',
    ], '27. Ivo, 28. Ema, 29. Una'),
  ],
};
