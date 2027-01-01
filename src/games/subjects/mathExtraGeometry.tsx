import type { FIFTH_MATH } from '../ids';
import { Grid, Rule, Txt, polar } from '../sheetParts';
import { figures, pen, practice, story, type Section, type Sections } from './practiceParts';

type ExtraId = Exclude<(typeof FIFTH_MATH)[number], 'mathVariables'>;

// Nulti krak ide udesno. Mjeru računamo od njega suprotno od kazaljke na satu.
function angles(heading: string, degrees: number[], names?: string[]): Section {
  const paths = degrees.map(d => {
    const x = d > 90 ? 94 : 48;
    const [u, v] = polar(x, 120, 95, 90 - d);
    return `M${x + 95} 120H${x}L${u} ${v}`;
  });
  return figures(heading, paths, names ?? degrees.map(d => d + '°'));
}

function complements(heading: string, total: number, degrees: number[]) {
  return practice(heading, 2, degrees.map(d => [d + '°', `${total}° − ${d}° = ${total - d}°`]));
}

function reflection(heading: string, points: [number, number][], close: boolean): Section {
  const names = 'ABCDE';
  return {
    heading, cols: 1,
    items: ['Broj polja udesno od ose u istom redu: ' + points.map(([x], i) => `${names[i]}′ ${6 - x}`).join(', ')],
    drawing: <>
      <Grid x={132} y={6} cell={28} cols={12} rows={6} />
      <path {...pen} d="M300 6V174" strokeDasharray="6 4" />
      <path {...pen} d={points.map(([x, y], i) => `${i ? 'L' : 'M'}${132 + x * 28} ${6 + y * 28}`).join(' ') + (close ? ' Z' : '')} />
      {points.map(([x, y], i) => <g key={i}>
        <circle cx={132 + x * 28} cy={6 + y * 28} r={3.5} />
        <Txt x={132 + x * 28} y={6 + y * 28 + (y < 3 ? -13 : 13)} anchor="middle">{names[i]}</Txt>
      </g>)}
    </>,
  };
}

const quadrilaterals = ['M40 20H160V140H40Z', 'M18 40H182V120H18Z', 'M16 126L65 28H135L184 126Z'];

export const extraGeometry: Record<ExtraId, () => Sections> = {
  mathSetOps: () => [
    practice('Za A = {1, 2, 3, 5} i B = {2, 4, 5, 6} odredi skupove.', 1, [
      ['A ∩ B', '{2, 5}'], ['A ∪ B', '{1, 2, 3, 4, 5, 6}'], ['A ∖ B', '{1, 3}'], ['B ∖ A', '{4, 6}'],
    ]),
    practice('Je li navedeni skup podskup skupa A iz prvog zadatka?', 2, [
      ['{1, 5}', 'da'], ['{2, 4}', 'ne'], ['{3}', 'da'], ['{1, 2, 3, 5}', 'da'], ['{6}', 'ne'], ['∅', 'da'],
    ]),
    story('Ko čita i stripove i priče?', [
      'Stripove čitaju Ana, Ivo i Ema. Priče čitaju Ema, Ana i Una.',
      'Napiši imena djece koja čitaju oboje i broj djece koja čitaju bar jedno.',
    ], 'Ana i Ema čitaju oboje. Ukupno četvero djece čita bar jedno.'),
  ],
  mathChords: () => [
    {
      heading: 'O je centar. Odredi vrstu svake duži što preciznije.',
      items: ['AB – prečnik', 'OC – poluprečnik', 'CD – tetiva'], cols: 3,
      drawing: <>
        <circle cx={117} cy={94} r={75} {...pen} />
        <path {...pen} d="M42 94H192 M117 94L57 49H177" />
        <circle cx={117} cy={94} r={3} />
        <Txt x={24} y={94}>A</Txt><Txt x={199} y={94}>B</Txt><Txt x={112} y={110}>O</Txt>
        <Txt x={39} y={39}>C</Txt><Txt x={184} y={39}>D</Txt>
        {['AB', 'OC', 'CD'].map((s, i) => <g key={s}>
          <Txt x={252} y={34 + 52 * i}>{s}</Txt><Rule x1={290} x2={590} y={44 + 52 * i} />
        </g>)}
      </>,
    },
    {
      heading: 'Podebljaj kraći luk PQ i osjenči manji kružni isječak POQ.',
      items: ['Luk je gornja desna četvrtina kružnice. Isječak je dio između luka, OP i OQ.'], cols: 1,
      drawing: <>
        <circle cx={293} cy={94} r={72} {...pen} />
        <path {...pen} d="M293 22V94H365" />
        <Txt x={289} y={9}>P</Txt><Txt x={374} y={94}>Q</Txt><Txt x={276} y={105}>O</Txt>
      </>,
    },
    figures('Koliko zajedničkih tačaka imaju kružnice u svakom paru?', [96, 84, 52].map(d =>
      [100 - d / 2, 100 + d / 2].map(x => `M${x - 42} 78a42 42 0 1 0 84 0a42 42 0 1 0 -84 0`).join(' ')), ['0', '1', '2']),
  ],
  mathAnglePairs: () => [
    angles('Imenuj uglove prema veličini.', [45, 90, 135], ['oštri', 'pravi', 'tupi']),
    complements('Nađi komplementni ugao. Zajedno daju 90°.', 90, [42, 75, 18, 35, 64, 9]),
    complements('Nađi suplementni ugao. Zajedno daju 180°.', 180, [140, 73, 110, 90, 32, 165]),
  ],
  mathProtractor: () => [
    angles('Izmjeri uglomjerom. Zapiši mjere u stepenima.', [30, 70, 120]),
    {
      heading: 'Od označenog kraka nacrtaj iznad linije uglove od 55° i 135°.',
      cols: 2, items: ['55° prema gore i udesno', '135° prema gore i ulijevo'],
      drawing: [70, 446].map(x => <g key={x}><circle cx={x} cy={153} r={3} /><Rule x1={x} x2={x + 132} y={153} /></g>),
    },
    practice('Izračunaj mjere bez uglomjera.', 2, [[35, 42], [110, 25], [72, 18], [125, 45], [160, 35], [90, 28]].map(([a, b], i) => {
      const prompt = a + '°' + (i < 3 ? ' + ' : ' − ') + b + '° =';
      return [prompt, prompt + ' ' + (i < 3 ? a + b : a - b) + '°'];
    })),
  ],
  mathMirror: () => [
    reflection('Preslikaj duž AB preko isprekidane ose.', [[1, 4], [4, 1]], false),
    reflection('Preslikaj trougao ABC. Spoji dobijene tačke.', [[1, 5], [3, 1], [5, 5]], true),
    reflection('Nacrtaj odraz kuće s druge strane ose.', [[1, 5], [1, 2], [3, 1], [5, 2], [5, 5]], true),
  ],
  mathTriangleAngles: () => [
    practice('Odredi vrstu trougla prema dužinama stranica.', 1, [
      ['5 cm, 5 cm, 5 cm', 'jednakostranični'], ['6 cm, 4 cm, 6 cm', 'jednakokraki'],
      ['3 cm, 4 cm, 5 cm', 'raznostranični'], ['8 cm, 8 cm, 3 cm', 'jednakokraki'],
    ]),
    practice('Izračunaj treći ugao. Zbir sva tri je 180°.', 2,
      [[40, 50], [65, 55], [30, 110], [90, 45], [80, 75], [60, 60]].map(([a, b]) =>
        [`${a}° i ${b}°`, `180° − ${a}° − ${b}° = ${180 - a - b}°`])),
    practice('Odredi vrstu trougla prema uglovima.', 1, [
      ['55°, 60°, 65°', 'oštrougli'], ['40°, 50°, 90°', 'pravougli'], ['25°, 45°, 110°', 'tupougli'],
    ]),
  ],
  mathQuads: () => [
    figures('Imenuj svaki lik što preciznije.', quadrilaterals, ['kvadrat', 'pravougaonik', 'jednakokraki trapez']),
    figures('Ucrtaj dijagonale. Jesu li okomite jedna na drugu?', quadrilaterals, ['da', 'ne', 'ne']),
    practice('Odgovori za prva dva lika. Drugi lik nije kvadrat.', 1, [
      ['Broj osa simetrije kvadrata', '4'], ['Broj osa simetrije drugog lika', '2'],
      ['Mjera svakog ugla oba lika', '90°'], ['Jesu li dijagonale kvadrata jednake?', 'da'],
    ]),
  ],
  mathBridge: () => [
    practice('Napiši sve djelioce datog broja.', 1, [
      ['12', '1, 2, 3, 4, 6, 12'], ['18', '1, 2, 3, 6, 9, 18'], ['25', '1, 5, 25'], ['31', '1, 31'],
    ]),
    practice('Skrati razlomak do kraja.', 2, [
      ['6/12', '1/2'], ['9/15', '3/5'], ['12/18', '2/3'], ['16/20', '4/5'], ['15/25', '3/5'], ['18/24', '3/4'],
    ]),
    story('Može li trougao imati dva prava ugla?', [
      'Zbir uglova u trouglu je 180°. Oba predložena ugla imaju po 90°.',
      'Izračunaj koliko ostaje za treći ugao i objasni odgovor.',
    ], '180° − 90° − 90° = 0°. Ne može, jer treći ugao mora biti veći od nule.'),
  ],
};
