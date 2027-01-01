import { THOUSAND_IDS, type ThousandId } from '../ids';
import { Cell, Grid, Rule, Txt } from '../sheetParts';
import { facts, figures, pen, practice, solutions, story, worksheet, type Sections } from './practiceParts';

const arrow = 'M167 75 L175 80 L167 85';
const endPoint = (x: number) => `M${x - 4} 80 a4 4 0 1 0 8 0 a4 4 0 1 0 -8 0`;

const placeValues = [306, 470, 805, 932];
const addends = (n: number) => [Math.floor(n / 100) * 100, Math.floor(n / 10) % 10 * 10, n % 10];
const even = (n: number) => n % 2 === 0 ? 'paran' : 'neparan';

const sheets: Record<ThousandId, Sections> = {
  mathReview100: [
    practice('Saberi i oduzmi do 100.', 3, [
      ...facts('+', [26, 7], [38, 42], [16, 59], [44, 28], [55, 36], [63, 37]),
      ...facts('−', [72, 9], [81, 28], [95, 54], [64, 35], [90, 26], [100, 47]),
    ]),
    practice('Pomnoži, zatim podijeli.', 3, [
      ...facts('·', [6, 7], [8, 4], [9, 5], [3, 9], [8, 7], [6, 6]),
      ...facts(':', [56, 7], [36, 6], [63, 9], [48, 8], [72, 9], [24, 4]),
    ]),
    story('Koliko je karata ostalo?', [
      'Za predstavu ima 80 karata. Učenici su kupili 7 kompleta po 8 karata.',
      'Koliko karata još može da se proda?',
    ], '80 − 7 · 8 = 24 karte'),
  ],
  mathPlace1000: [
    practice('Pročitaj naglas i zapiši broj ciframa.', 2, [
      ['šest stotina', '600'], ['osam stotina', '800'], ['dvjesto trideset', '230'], ['petsto osamdeset', '580'],
      ['sedamsto četiri', '704'], ['četiristo četrnaest', '414'], ['devetsto jedan', '901'], ['hiljadu', '1000'],
    ]),
    practice('Rastavi broj na stotine, desetice i jedinice. Upiši i nule.', 1,
      placeValues.map((n) => [n + ' =', n + ' = ' + addends(n).join(' + ')])),
    practice('Nađi manji broj. Zapiši njegove susjede i je li manji broj paran.', 1,
      [[394, 349], [509, 590], [680, 608], [700, 699]].map(([a, b]) => {
        const n = Math.min(a, b);
        return [a + ' ili ' + b, `${n} → ${n - 1}, ${n + 1}, ${even(n)}`];
      })),
  ],
  mathMental1000: [
    practice('Računaj stotinama i deseticama.', 3, [
      ...facts('+', [300, 400], [120, 500], [460, 30], [200, 800], [640, 200], [950, 40]),
      ...facts('−', [900, 500], [650, 300], [850, 50], [700, 200], [380, 60], [460, 400]),
    ]),
    practice('Računaj bez prelaza. Koje se cifre mijenjaju?', 3, [
      ...facts('+', [432, 5], [432, 40], [432, 200], [324, 253], [501, 76], [242, 146]),
      ...facts('−', [859, 7], [859, 30], [859, 400], [584, 162], [638, 27], [996, 241]),
    ]),
    practice('Pređi preko desetice ili stotine. Rastavi drugi broj u glavi.', 3, [
      ...facts('+', [257, 6], [380, 50], [497, 8], [268, 45], [595, 17], [726, 89]),
      ...facts('−', [430, 50], [513, 8], [602, 7], [824, 57], [301, 18], [700, 34]),
    ]),
  ],
  mathScale1000: [
    practice('Pomnoži i podijeli brojevima 10 i 100.', 3, [
      ...facts('·', [34, 10], [7, 100], [60, 10], [9, 100], [81, 10], [10, 100]),
      ...facts(':', [560, 10], [800, 100], [90, 10], [700, 10], [400, 100], [300, 100]),
    ]),
    practice('Pomnoži desetice i stotine jednocifrenim brojem.', 3,
      facts('·', [30, 3], [40, 6], [200, 4], [80, 7], [300, 3], [90, 5], [60, 8], [100, 7], [70, 6], [50, 9], [400, 2], [20, 8])),
    practice('Podijeli desetice i stotine jednocifrenim brojem.', 3,
      facts(':', [80, 4], [240, 6], [800, 2], [630, 7], [350, 5], [600, 3], [320, 8], [360, 4], [900, 9], [500, 5], [480, 8], [210, 7])),
  ],
  mathDistribute1000: [
    practice('Pomnoži oba sabirka, pa saberi proizvode.', 1,
      [[20, 4, 3], [100, 32, 3], [60, 8, 5], [150, 7, 6]].map(([a, b, c]) =>
        [`(${a} + ${b}) · ${c} =`, `${a} · ${c} + ${b} · ${c} = ${(a + b) * c}`])),
    practice('Pomnoži oba broja u zagradi, pa oduzmi proizvode.', 1,
      [[50, 2, 6], [100, 7, 4], [200, 9, 3], [80, 6, 8]].map(([a, b, c]) =>
        [`(${a} − ${b}) · ${c} =`, `${a} · ${c} − ${b} · ${c} = ${(a - b) * c}`])),
    practice('Podijeli oba sabirka, pa saberi količnike.', 1,
      [[40, 8, 4], [60, 12, 6], [80, 16, 8], [300, 45, 5]].map(([a, b, c]) =>
        [`(${a} + ${b}) : ${c} =`, `${a} : ${c} + ${b} : ${c} = ${(a + b) / c}`])),
  ],
  mathMultiply1000: [
    practice('Pomnoži bez prelaza. Potpiši brojeve u mreži.', 3, facts('·', [42, 2], [231, 3], [204, 2]), true),
    practice('Pomnoži sa prelazom. Zabilježi šta prenosiš.', 3, facts('·', [37, 4], [168, 5], [126, 7]), true),
    story('Narudžba za biblioteku', [
      'Škola je naručila 4 paketa po 128 knjiga i još 36 slikovnica.',
      'Koliko će knjiga i slikovnica ukupno stići?',
    ], '4 · 128 + 36 = 548'),
  ],
  mathDivide1000: [
    practice('Podijeli pismeno. Započni prvom cifrom.', 3, facts(':', [84, 4], [648, 2], [735, 5]), true),
    practice('Počni sa dvije cifre. Provjeri množenjem.', 3, facts(':', [256, 4], [432, 6], [315, 7]), true),
    story('Pakovanje razglednica', [
      'Učenici su od 500 razglednica odvojili 32 za izložbu.',
      'Ostale su jednako podijelili u 6 kutija. Koliko je razglednica u svakoj?',
    ], '(500 − 32) : 6 = 78'),
  ],
  mathOrder1000: [
    practice('Pazi na zagrade. U svakom redu uporedi rezultate.', 2, [
      ['80 + 20 · 4 =', '80 + 20 · 4 = 160'], ['(80 + 20) · 4 =', '(80 + 20) · 4 = 400'],
      ['540 − 90 : 3 =', '540 − 90 : 3 = 510'], ['(540 − 90) : 3 =', '(540 − 90) : 3 = 150'],
      ['48 : 6 · 2 =', '48 : 6 · 2 = 16'], ['48 : (6 · 2) =', '48 : (6 · 2) = 4'],
      ['12 · 8 − 5 =', '12 · 8 − 5 = 91'], ['12 · (8 − 5) =', '12 · (8 − 5) = 36'],
    ]),
    practice('Pronađi nepoznati broj i provjeri rješenje.', 1, [
      ['4 · x = 148', '4 · x = 148; x = 37'], ['x : 6 = 75', 'x : 6 = 75; x = 450'],
      ['420 : x = 7', '420 : x = 7; x = 60'], ['x · 8 = 736', 'x · 8 = 736; x = 92'],
    ]),
    story('Koji broj nedostaje?', [
      'U 5 jednakih kutija i jednoj vrećici sa 16 perli nalazi se ukupno 216 perli.',
      'Napiši jednačinu i izračunaj koliko je perli u jednoj kutiji.',
    ], '5 · x + 16 = 216; x = 40'),
  ],
  mathLinesAngles: [
    figures('Napiši naziv ispod svakog crteža. Obrati pažnju na krajeve.', [
      `M29 80 H171 ${endPoint(25)} ${endPoint(175)}`,
      `M29 80 H175 ${arrow} ${endPoint(25)}`,
      'M25 80 H175 ' + arrow + ' M33 75 L25 80 L33 85',
    ], ['duž', 'poluprava', 'prava']),
    figures('Označi tjeme i napiši vrstu ugla.', [
      'M148 28 L44 120 H166', 'M110 24 V120 H184 M110 105 H125 V120', 'M28 38 L100 120 H186',
    ], ['oštri ugao', 'pravi ugao', 'tupi ugao']),
    {
      heading: 'Kroz tačku A nacrtaj pravu paralelnu sa p, a kroz B normalnu na p.',
      cols: 1, items: ['Prava kroz A ide vodoravno, a prava kroz B uspravno.'],
      drawing: <>
        <Grid x={10} y={8} cols={29} rows={8} cell={20} />
        <Rule x1={10} x2={590} y={108} />
        <Txt x={18} y={96}>p</Txt>
        <circle cx={150} cy={48} r={3} /><Txt x={160} y={36}>A</Txt>
        <circle cx={450} cy={148} r={3} /><Txt x={460} y={136}>B</Txt>
      </>,
    },
  ],
  mathCircles: [
    {
      heading: 'Posmatraj crtež. Upiši naziv svakog označenog dijela.',
      cols: 1, items: ['O – centar', 'OC – poluprečnik', 'AB – prečnik'],
      drawing: <>
        <circle cx={120} cy={92} r={72} {...pen} />
        <path d="M48 92H192 M120 92V20" {...pen} />
        {[[120, 92], [48, 92], [192, 92], [120, 20]].map(([x, y]) => <circle key={x + '-' + y} cx={x} cy={y} r={3} />)}
        <Txt x={128} y={107}>O</Txt><Txt x={30} y={92}>A</Txt>
        <Txt x={202} y={92}>B</Txt><Txt x={130} y={16}>C</Txt>
        {['O', 'OC', 'AB'].map((label, i) => <g key={label}>
          <Txt x={265} y={42 + 50 * i} size={16}>{label}</Txt>
          <Rule x1={306} x2={592} y={51 + 50 * i} />
        </g>)}
      </>,
    },
    practice('Izračunaj prečnik d ili poluprečnik r.', 2, [
      ['r = 4 cm, d =', 'd = 8 cm'], ['d = 12 cm, r =', 'r = 6 cm'],
      ['r = 7 mm, d =', 'd = 14 mm'], ['d = 80 mm, r =', 'r = 40 mm'],
      ['r = 15 cm, d =', 'd = 30 cm'], ['d = 26 cm, r =', 'r = 13 cm'],
    ]),
    {
      heading: 'Šestarom nacrtaj kružnicu oko S, r = 2 cm. Osjenči krug i ucrtaj prečnik.',
      cols: 1, items: ['S je centar. Prečnik prolazi kroz S i dug je 4 cm. Osjenčen je krug.'],
      drawing: <><Cell x={3} y={2} w={594} h={176} dash /><circle cx={300} cy={90} r={3} /><Txt x={308} y={101}>S</Txt></>,
    },
  ],
  mathPolygons: [
    figures('Odredi vrstu svakog trougla prema uglovima.', [
      'M25 126 L100 18 L175 126 Z', 'M35 26 V126 H170 Z M35 111 H50 V126', 'M15 126 L80 78 L185 126 Z',
    ], ['oštrougli', 'pravougli', 'tupougli']),
    practice('Odredi vrstu trougla prema stranicama i izračunaj obim.', 1, [
      ['5 cm, 5 cm, 5 cm', 'jednakostranični – 15 cm'],
      ['6 cm, 4 cm, 6 cm', 'jednakokraki – 16 cm'],
      ['3 cm, 4 cm, 5 cm', 'raznostranični – 12 cm'],
    ]),
    {
      heading: 'Nacrtaj likove i dijagonale. Za obim broji stranice polja.',
      cols: 2, items: ['O = 2 · (8 + 4) = 24', 'O = 4 · 5 = 20'],
      drawing: <>
        <Txt x={8} y={16}>Pravougaonik 8 × 4 polja</Txt><Txt x={310} y={16}>Kvadrat 5 × 5 polja</Txt>
        <Grid x={8} y={37} cols={14} rows={6} cell={20} /><Grid x={310} y={37} cols={14} rows={6} cell={20} />
        <Txt x={8} y={174}>O =</Txt><Rule x1={44} x2={288} y={179} />
        <Txt x={310} y={174}>O =</Txt><Rule x1={346} x2={590} y={179} />
      </>,
    },
  ],
  mathMeasures: [
    practice('Pretvori u naznačenu jedinicu za dužinu.', 2, [
      ['1 km = … m', '1 km = 1000 m'], ['65 cm = … mm', '65 cm = 650 mm'],
      ['6 dm = … cm', '6 dm = 60 cm'], ['840 mm = … cm', '840 mm = 84 cm'],
      ['7 m 4 dm = … dm', '7 m 4 dm = 74 dm'], ['2 m 8 cm = … cm', '2 m 8 cm = 208 cm'],
    ]),
    practice('Izrazi masu, količinu tečnosti i vrijeme u traženoj jedinici.', 2, [
      ['1 t = … kg', '1000 kg'], ['1 kg = … g', '1000 g'],
      ['3 hl = … l', '300 l'], ['8 l = … dl', '80 dl'],
      ['4 min = … s', '240 s'], ['3 h 15 min = … min', '195 min'],
      ['2 dana = … h', '48 h'], ['360 s = … min', '6 min'],
    ]),
    story('Sok za izlet (1 l = 10 dl)', [
      'U posudi je 5 l soka. Napunjeno je 18 čaša sa po 2 dl soka.',
      'Koliko je decilitara soka ostalo u posudi?',
    ], '5 · 10 = 50 dl. Ostalo je 50 − 18 · 2 = 14 dl.'),
  ],
  mathReview1000: [
    practice('Izračunaj. Pazi na redoslijed računskih operacija.', 2, [
      ...facts('+', [348, 257], [476, 388]), ...facts('−', [701, 324], [950, 478]),
      ...facts('·', [124, 6]), ...facts(':', [936, 4]),
      ['160 + 45 · 3 =', '160 + 45 · 3 = 295'], ['(700 − 64) : 6 =', '(700 − 64) : 6 = 106'],
    ]),
    practice('Dopuni podatke o vremenu, dužini, dijelovima cjeline i brojevima.', 1, [
      ['Pola sata je koliko minuta?', '30 min'], ['Četvrtina od 320 stranica', '80 stranica'],
      ['Koliko je 1 m u centimetrima?', '100 cm'], ['Broj nakon 799', '800'],
    ]),
    story('Ograda školskog vrta', [
      'Vrt oblika pravougaonika dug je 24 m i širok 15 m. Za ulaz ostaje 3 m.',
      'Koliko metara ograde treba kupiti za preostali dio obima?',
    ], '2 · (24 + 15) − 3 = 75 m'),
  ],
};

export const thousandSheets = Object.fromEntries(THOUSAND_IDS.map((id) => [id, () => worksheet(id, sheets[id])])) as Record<ThousandId, () => ReturnType<typeof worksheet>>;

export const thousandAnswers = (id: ThousandId) => solutions(sheets[id]);
