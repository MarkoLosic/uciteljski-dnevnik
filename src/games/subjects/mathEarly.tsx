import type { FIRST_MATH, FIRST_TWO_MATH, SECOND_MATH, THIRD_MATH } from '../ids';
import { Grid, Rule, Txt } from '../sheetParts';
import { facts, figures, pen, practice, story, type Sections, type Section } from './practiceParts';

type EarlyId = 'testMathRS4' | (typeof FIRST_MATH | typeof FIRST_TWO_MATH | typeof SECOND_MATH | typeof THIRD_MATH)[number];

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

function route(heading: string, answer: string, target = false): Section {
  return {
    heading, cols: 1, items: [answer],
    drawing: <>
      <Grid x={215} y={5} cols={5} rows={5} cell={34} />
      <Txt x={300} y={90} anchor="middle" size={17}>A</Txt>
      {target && <Txt x={368} y={56} anchor="middle" size={17}>B</Txt>}
    </>,
  };
}

function choose(heading: string, marked: number[], underlined?: number[]): Section {
  const order = ['krug', 'kvadrat', 'krug', 'kvadrat', 'kvadrat', 'krug', 'kvadrat', 'kvadrat', 'krug'] as const;
  return {
    heading, cols: 1,
    items: [marked.join(', ') + (underlined ? ' / ' + underlined.join(', ') : ' (' + marked.length + ')')],
    drawing: order.map((shape, i) => (
      <g key={i} transform={`translate(${36 + i * 66} 66)`}>
        <path {...pen} d={shapes[shape]} transform={[1, 4, 6, 7].includes(i + 1) ? 'scale(1.5)' : 'scale(0.75)'} />
        <Txt x={0} y={52} anchor="middle" size={14}>{i + 1}</Txt>
      </g>
    )),
  };
}

export const earlyMath: Record<EarlyId, () => Sections> = {
  mathDirections: () => [
    route('Kreni od A. Nacrtaj put → → ↑. Označi cilj.', 'Cilj je jedno polje iznad i dva desno od A.'),
    route('Od A idi dva polja dolje i jedno lijevo. Ucrtaj i povratak.', '↓ ↓ ←   Primjer povratka: → ↑ ↑'),
    route('Dođi od A do B na dva načina u tri koraka.', 'Primjeri: → ↑ → i ↑ → →', true),
  ],
  mathTwoTraits: () => [
    choose('Zaokruži samo velike krugove.', [1, 6]),
    choose('Označi male kvadrate. Koliko ih ima?', [2, 5, 8]),
    choose('Precrtaj velike kvadrate i podvuci male krugove.', [4, 7], [3, 9]),
  ],
  mathSameSum: () => [
    practice('Izračunaj oba zbira u svakom redu.', 2, facts('+', [18, 7], [20, 5], [29, 14], [30, 13], [36, 24], [40, 20])),
    practice('Dopuni tako da zbir ostane isti.', 1, [
      ['27 + 18 = 30 + □', '27 + 18 = 30 + 15 = 45'], ['46 + 25 = □ + 21', '50 + 21 = 71'],
      ['19 + 39 = 18 + □', '18 + 40 = 58'], ['32 + 48 = □ + 50', '30 + 50 = 80'],
    ]),
    story('Koliko je kuglica u obje posude?', ['U jednoj je 38 kuglica, u drugoj 17. Premjesti dvije u prvu.', 'Napiši račun prije i poslije premještanja.'], '38 + 17 = 40 + 15 = 55'),
  ],
  mathSameDifference: () => [
    practice('Izračunaj obje razlike u svakom redu.', 2, facts('−', [43, 19], [44, 20], [62, 31], [61, 30], [56, 28], [58, 30])),
    practice('Dopuni tako da razlika ostane ista.', 1, [
      ['45 − 18 = □ − 20', '45 − 18 = 47 − 20 = 27'], ['72 − 32 = 70 − □', '70 − 30 = 40'],
      ['54 − 27 = □ − 30', '54 − 27 = 57 − 30 = 27'], ['81 − 49 = 82 − □', '81 − 49 = 82 − 50 = 32'],
    ]),
    story('Koliki je razmak?', ['Na brojevnoj liniji su označeni brojevi 29 i 65.', 'Pomjeri oba za jedno mjesto udesno. Zapiši obje razlike.'], '65 − 29 = 66 − 30 = 36'),
  ],
  mathSubtractSum: () => [
    practice('Izračunaj prvo zbir pa oduzmi.', 1, [
      ['(12 + 8) − 6', '(12 + 8) − 6 = 20 − 6 = 14'], ['(25 + 15) − 9', '(25 + 15) − 9 = 40 − 9 = 31'], ['(17 + 13) − 14', '(17 + 13) − 14 = 30 − 14 = 16'],
    ]),
    practice('Oduzmi od jednog broja u zagradi pa saberi.', 1, [
      ['(38 + 15) − 8', '(38 + 15) − 8 = 30 + 15 = 45'], ['(16 + 29) − 9', '(16 + 29) − 9 = 16 + 20 = 36'], ['(17 + 4) − 7', '(17 + 4) − 7 = 10 + 4 = 14'],
    ]),
    story('Koliko je krušaka ostalo?', ['U dvije korpe ima 24 i 16 krušaka. Djeca su pojela 6 krušaka.', 'Prikaži račun na dva načina.'], '(24 + 16) − 6 = 40 − 6 = 34 ili 24 + (16 − 6) = 34'),
  ],
  mathPathLength: () => [
    practice('Saberi dužine dijelova svakog puta.', 1, [
      ['3 cm + 7 cm + 5 cm', '15 cm'], ['8 cm + 9 cm + 6 cm', '23 cm'], ['12 cm + 5 cm + 13 cm', '30 cm'],
    ]),
    practice('Odredi dužinu koja nedostaje.', 1, [
      ['5 cm + □ cm = 12 cm', '7 cm'], ['□ cm + 8 cm + 6 cm = 20 cm', '6 cm'], ['7 cm + □ cm + 4 cm = 25 cm', '14 cm'],
    ]),
    story('Nacrtaj izlomljenu liniju od tri dijela.', ['Svaka stranica kvadratića vrijedi 1 cm. Crtaj po mreži.', 'Put treba biti dug 12 cm. Označi dužine svih dijelova.'], 'Primjer: 5 cm →, 2 cm ↑, 5 cm →. Ukupno 12 cm.'),
  ],
  mathSameProduct: () => [
    practice('Izračunaj oba proizvoda u svakom redu.', 2, facts('·', [2, 8], [4, 4], [6, 6], [3, 12], [8, 5], [4, 10])),
    practice('Dopuni tako da proizvod ostane isti.', 1, [
      ['4 · 8 = 2 · □', '2 · 16 = 32'], ['6 · 4 = □ · 2', '12 · 2 = 24'],
      ['5 · 12 = 10 · □', '10 · 6 = 60'], ['8 · 9 = 4 · □', '8 · 9 = 4 · 18 = 72'],
    ]),
    story('Koliko je stolica u novom redu?', ['U dvorani je 6 redova po 8 stolica. Sve stolice rasporedi', 'u 3 jednaka reda. Prikaži oba rasporeda množenjem.'], '6 · 8 = 3 · 16 = 48. U redu je 16 stolica.'),
  ],
  mathTimes100: () => [
    practice('Izračunaj svaki dio posebno.', 2, facts('·', [10, 4], [3, 4], [20, 3], [7, 3], [10, 5], [8, 5])),
    practice('Rastavi prvi broj na desetice i jedinice pa pomnoži.', 1, [
      ['13 · 4', '40 + 12 = 52'], ['27 · 3', '60 + 21 = 81'], ['18 · 5', '50 + 40 = 90'], ['24 · 4', '24 · 4 = 80 + 16 = 96'],
    ]),
    story('Koliko je ostalo praznih mjesta?', ['U 4 reda ima po 22 mjesta. Zauzeto je 75 mjesta.', 'Prvo izračunaj ukupan broj mjesta.'], '22 · 4 = 88, 88 − 75 = 13'),
  ],
  mathShare100: () => [
    practice('Podijeli oba broja u svakom redu.', 2, facts(':', [40, 4], [12, 4], [50, 5], [25, 5], [60, 6], [24, 6])),
    practice('Rastavi prvi broj tako da oba dijela možeš podijeliti.', 1, [
      ['52 : 4', '40 : 4 + 12 : 4 = 13'], ['75 : 5', '50 : 5 + 25 : 5 = 15'], ['84 : 6', '60 : 6 + 24 : 6 = 14'],
    ]),
    story('Koliko je jabuka u jednoj korpi?', ['U četiri korpe jednako rasporedi 92 jabuke.', 'Provjeri rezultat množenjem.'], '92 : 4 = 80 : 4 + 12 : 4 = 23, 23 · 4 = 92'),
  ],
  testMathRS2: () => [
    practice('I · Izračunaj. Svaki račun nosi 1 bod.', 2, [...facts('+', [6, 3], [12, 5]), ...facts('−', [18, 4], [10, 7])]),
    practice('II · Pronađi nepoznati broj. Svaki račun nosi 1 bod.', 2, [
      ['8 + □ = 15', '8 + 7 = 15'], ['□ + 6 = 14', '8 + 6 = 14'], ['16 − □ = 9', '16 − 7 = 9'], ['□ − 7 = 5', '12 − 7 = 5'],
    ]),
    story('III · Koliko je knjiga na polici na kraju? (4 boda)', ['Na polici je bilo 13 knjiga. Djeca su uzela 5, pa vratila 3.', 'Zapiši oba računa i odgovor.'], '13 − 5 = 8, 8 + 3 = 11. Na polici je 11 knjiga.'),
  ],
  testMathRS4: () => [
    practice('I · Izračunaj. Svaki račun nosi 1 bod.', 2, [...facts('+', [354, 243], [468, 157]), ...facts('−', [786, 432], [900, 365])]),
    practice('II · Prikaži postupak. Svaki račun nosi 2 boda.', 2, [...facts('·', [234, 4]), ...facts(':', [896, 4])], true),
    story('III · Koliki je obim pravougaonika? (4 boda)', ['Dužina je 36 cm, a širina je trećina dužine.', 'Izračunaj širinu pa obim. Uz odgovor napiši mjernu jedinicu.'], '36 : 3 = 12 cm. 2 · (36 + 12) = 96 cm.'),
  ],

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
