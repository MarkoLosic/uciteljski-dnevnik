// Listovi za 4. i 5. razred: matematika, jezik, priroda i društvo. Podaci zadataka su izvezeni jer se iz njih
// računaju rješenja (src/games/answers/grades45.ts).
import type { ReactNode } from 'react';
import { Cell, Grid, INK, MUTED, Page, Rule, Task, TRACE_GRAY, Txt } from '../sheetParts';
import { toCyrillic } from '../writingHandbook';

interface TrProps {
  tr: (s: string) => string;
}

const line = { fill: 'none', stroke: INK, strokeWidth: 2.2, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

// „24708“ → „24 708“ (neprelomivi razmak); u 5. razredu je tačka rezervisana, a zapeta je decimalna.
export const big = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0');

// Dvije kolone za spajanje linijom.
function Match({ left, right, y, gap = 30, x1 = 170, x2 = 400, size = 15 }: { left: string[]; right: string[]; y: number; gap?: number; x1?: number; x2?: number; size?: number }) {
  return (
    <>
      {left.map((s, i) => (
        <g key={s}>
          <Txt x={x1 - 16} y={y + i * gap} anchor="end" size={size} weight={600}>{s}</Txt>
          <circle cx={x1} cy={y + i * gap} r="4.5" fill={INK} />
          <circle cx={x2} cy={y + i * gap} r="4.5" fill={INK} />
          <Txt x={x2 + 16} y={y + i * gap} size={size}>{right[i]}</Txt>
        </g>
      ))}
    </>
  );
}

// Riječi za razvrstavanje; širina okvira prati dužinu riječi, pa duge riječi ne izlaze iz njega.
function Bank({ words, y, perRow, h = 30 }: { words: string[]; y: number; perRow: number; h?: number }) {
  const rows = Array.from({ length: Math.ceil(words.length / perRow) }, (_, i) => words.slice(i * perRow, (i + 1) * perRow));
  return (
    <>
      {rows.map((row, r) => {
        const unit = (598 - (row.length - 1) * 8) / row.reduce((sum, w) => sum + w.length + 4, 0);
        let next = 1;
        return row.map((w) => {
          const x = next;
          const width = (w.length + 4) * unit;
          next += width + 8;
          return (
            <g key={w}>
              <Cell x={x} y={y + r * (h + 8)} w={width} h={h} r={h / 2} dash />
              <Txt x={x + width / 2} y={y + r * (h + 8) + h / 2 + 0.5} anchor="middle" size={13.5}>{w}</Txt>
            </g>
          );
        });
      })}
    </>
  );
}

function Table({ x = 1, y, cols, rows, h }: { x?: number; y: number; cols: number[]; rows: number; h: number }) {
  const w = cols.reduce((a, b) => a + b, 0);
  let d = '';
  for (let r = 0; r <= rows; r++) d += `M${x} ${y + r * h}h${w}`;
  let cx = x;
  for (const c of [0, ...cols]) {
    cx += c;
    d += `M${cx} ${y}v${rows * h}`;
  }
  return <path d={d} fill="none" stroke={INK} strokeWidth="1.3" />;
}

// ---------- veliki brojevi ----------

export const PLACES = ['SH', 'DH', 'H', 'S', 'D', 'J'];
export const PLACE_NUMBERS = [48203, 305617, 720054, 96480];
export const BIG_PAIRS: [number, number][] = [[45018, 45108], [699999, 700000], [80400, 8040], [120505, 120055]];
export const NEIGHBOUR_NUMBERS = [45999, 270000, 18436];

function BigNumbers() {
  return (
    <Page height={650}>
      <Task y={12} n={1}>Upiši cifre u tabelu: stotine, desetice i jedinice hiljada, pa S, D i J.</Task>
      <Table x={20} y={30} cols={[140, 70, 70, 70, 70, 70, 70]} rows={5} h={31} />
      {PLACES.map((p, i) => <Txt key={p} x={195 + i * 70} y={46} anchor="middle" weight={700}>{p}</Txt>)}
      {PLACE_NUMBERS.map((n, i) => <Txt key={n} x={90} y={77 + i * 31} anchor="middle" size={16} weight={600}>{big(n)}</Txt>)}
      <Task y={216} n={2}>Zapiši broj ciframa, a posljednji rastavi na zbir.</Task>
      {['dvadeset četiri hiljade sedam stotina osam', 'tri stotine šest hiljada četrdeset', `${big(50000)} + ${big(7000)} + 300 + 9`, `${big(83062)} =`].map((s, i) => (
        <g key={s}>
          <Txt x={6} y={246 + i * 32} size={15}>{s}</Txt>
          <Rule x1={i === 3 ? 90 : 330} y={255 + i * 32} />
        </g>
      ))}
      <Task y={388} n={3}>Uporedi brojeve. Upiši &lt; ili &gt;.</Task>
      {BIG_PAIRS.map(([a, b], i) => {
        const x = (i % 2) * 306;
        const y = 422 + Math.floor(i / 2) * 42;
        return (
          <g key={a}>
            <Txt x={x + 110} y={y} anchor="end" size={17} weight={600}>{big(a)}</Txt>
            <Cell x={x + 126} y={y - 15} w={30} h={30} />
            <Txt x={x + 172} y={y} size={17} weight={600}>{big(b)}</Txt>
          </g>
        );
      })}
      <Task y={504} n={4}>Popuni tabelu. Zaokruži broj na najbližu hiljadu.</Task>
      <Table x={20} y={522} cols={[140, 140, 140, 140]} rows={4} h={31} />
      {['prethodnik', 'broj', 'sljedbenik', 'zaokruženo'].map((s, i) => <Txt key={s} x={90 + i * 140} y={538} anchor="middle" size={13} weight={700}>{s}</Txt>)}
      {NEIGHBOUR_NUMBERS.map((n, i) => <Txt key={n} x={230} y={569 + i * 31} anchor="middle" size={16} weight={600}>{big(n)}</Txt>)}
    </Page>
  );
}

// ---------- pismeno množenje i dijeljenje ----------

export const LONG_TIMES_1: [number, number][] = [[3456, 4], [5072, 3], [24708, 6]];
export const LONG_TIMES_2: [number, number][] = [[246, 35], [318, 24], [407, 56]];
export const LONG_DIVISIONS: [number, number][] = [[9456, 4], [8036, 4], [864, 24]];

function LongMultiply() {
  const cell = 19;
  const block = (tasks: [number, number][], op: string, y: number, rows: number) =>
    tasks.map(([a, b], i) => (
      <g key={a}>
        <Txt x={4 + i * 203} y={y} size={17} weight={700}>{`${big(a)} ${op} ${b} =`}</Txt>
        <Grid x={2 + i * 203} y={y + 16} cols={10} rows={rows} cell={cell} />
      </g>
    ));
  return (
    <Page height={650}>
      <Task y={12} n={1}>Pomnoži jednocifrenim brojem.</Task>
      {block(LONG_TIMES_1, '·', 40, 3)}
      <Task y={138} n={2}>Pomnoži dvocifrenim brojem. Pazi gdje potpisuješ drugi djelimični proizvod.</Task>
      {block(LONG_TIMES_2, '·', 166, 5)}
      <Task y={302} n={3}>Podijeli. U jednom količniku se kriju dvije nule!</Task>
      {block(LONG_DIVISIONS, ':', 330, 6)}
      <Task y={486} n={4}>Riješi zadatak.</Task>
      <Txt x={0} y={514}>Škola je kupila 24 paketa po 135 svezaka. Dijeli ih jednako na 18 odjeljenja.</Txt>
      <Txt x={0} y={536}>Koliko svezaka dobija svako odjeljenje?</Txt>
      <Txt x={0} y={572}>Račun:</Txt>
      <Rule x1={60} y={580} />
      <Rule x1={60} y={608} />
      <Txt x={0} y={634}>Odgovor:</Txt>
      <Rule x1={74} y={642} />
    </Page>
  );
}

// ---------- izrazi i jednačine ----------

export const EXPRESSIONS: [string, string][] = [
  ['240 + 60 · 5', '540'], ['(240 + 60) · 5', '1\u00a0500'], ['900 : 9 − 45', '55'], ['720 − 120 : 4', '690'], ['36 · (25 − 15)', '360'], ['480 : (8 · 6)', '10'],
];
// Jednačina, rješenje i provjera.
export const EQUATIONS: [string, string, string][] = [
  ['x + 1\u00a0250 = 4\u00a0000', '2\u00a0750', '2\u00a0750 + 1\u00a0250 = 4\u00a0000'],
  ['x − 380 = 920', '1\u00a0300', '1\u00a0300 − 380 = 920'],
  ['6 · x = 14\u00a0520', '2\u00a0420', '6 · 2\u00a0420 = 14\u00a0520'],
  ['x : 24 = 315', '7\u00a0560', '7\u00a0560 : 24 = 315'],
  ['9\u00a0600 : x = 40', '240', '9\u00a0600 : 240 = 40'],
  ['3 · x + 15 = 60', '15', '3 · 15 + 15 = 60'],
];

function Equations() {
  return (
    <Page height={650}>
      <Task y={12} n={1}>Izračunaj. Prvo zagrade, zatim množenje i dijeljenje, pa sabiranje i oduzimanje.</Task>
      {EXPRESSIONS.map(([s], i) => {
        const x = (i % 2) * 306;
        const y = 46 + Math.floor(i / 2) * 38;
        return (
          <g key={s}>
            <Txt x={x + 6} y={y} size={16.5} weight={600}>{s} =</Txt>
            <Rule x1={x + 150} x2={x + 290} y={y + 9} />
          </g>
        );
      })}
      <Task y={168} n={2}>Riješi jednačine i provjeri rješenje.</Task>
      {EQUATIONS.map(([s], i) => {
        const x = (i % 2) * 306;
        const y = 188 + Math.floor(i / 2) * 90;
        return (
          <g key={s}>
            <Cell x={x + 1} y={y} w={292} h={82} r={10} />
            <Txt x={x + 14} y={y + 19} size={16.5} weight={700}>{s}</Txt>
            <Txt x={x + 14} y={y + 45}>x =</Txt>
            <Rule x1={x + 42} x2={x + 280} y={y + 52} />
            <Txt x={x + 14} y={y + 68} size={12.5}>Provjera:</Txt>
            <Rule x1={x + 76} x2={x + 280} y={y + 74} />
          </g>
        );
      })}
      <Task y={484} n={3}>Napiši sve prirodne brojeve (1, 2, 3 …) koji su rješenje nejednačine.</Task>
      {['x + 18 < 25', '4 · x < 24'].map((s, i) => (
        <g key={s}>
          <Txt x={6 + i * 306} y={516} size={16.5} weight={600}>{s}</Txt>
          <Rule x1={112 + i * 306} x2={290 + i * 306} y={524} />
        </g>
      ))}
      <Task y={560} n={4}>Zapiši jednačinom i riješi.</Task>
      <Txt x={0} y={588}>Zamislio sam broj. Pomnožio sam ga sa 8, pa oduzeo 20. Dobio sam 140. Koji je to broj?</Txt>
      <Rule y={632} />
    </Page>
  );
}

// ---------- djeljivost ----------

export const SIEVE = 50;
export const DIVISORS = [2, 3, 5, 9, 10];
export const DIVISIBLE = [90, 135, 248, 411, 525];
export const COMMON: [number, number][] = [[12, 18], [15, 20], [8, 12]];
export const FACTORIZE = [36, 60, 84];

function Divisibility() {
  return (
    <Page height={650}>
      <Task y={12} n={1}>Eratostenovo sito: precrtaj 1, pa sve sadržaoce brojeva 2, 3, 5 i 7, ali ne i njih.</Task>
      <Txt x={0} y={36}>Brojeve koji su ostali zaokruži. To su prosti brojevi do 50.</Txt>
      {Array.from({ length: SIEVE }, (_, i) => (
        <g key={i}>
          <rect x={30 + (i % 10) * 54} y={54 + Math.floor(i / 10) * 32} width="54" height="32" fill="#fff" stroke={TRACE_GRAY} strokeWidth="1.3" />
          <Txt x={57 + (i % 10) * 54} y={70.5 + Math.floor(i / 10) * 32} anchor="middle" size={16} weight={600}>{i + 1}</Txt>
        </g>
      ))}
      <Task y={248} n={2}>Kojim brojevima je djeljiv? Stavi znak ×. Dijeliti ne moraš: sjeti se pravila.</Task>
      <Table x={30} y={266} cols={[140, 80, 80, 80, 80, 80]} rows={6} h={28} />
      {['broj', ...DIVISORS.map((d) => `sa ${d}`)].map((s, i) => <Txt key={s} x={i ? 130 + i * 80 : 100} y={280.5} anchor="middle" weight={700}>{s}</Txt>)}
      {DIVISIBLE.map((n, i) => <Txt key={n} x={100} y={308.5 + i * 28} anchor="middle" size={16} weight={600}>{n}</Txt>)}
      <Task y={464} n={3}>Nađi najveći zajednički djelilac (NZD) i najmanji zajednički sadržalac (NZS).</Task>
      {COMMON.map(([a, b], i) => (
        <g key={a}>
          <Txt x={6 + i * 202} y={494} size={16} weight={700}>{a} i {b}</Txt>
          <Txt x={6 + i * 202} y={522}>NZD = _______</Txt>
          <Txt x={6 + i * 202} y={548}>NZS = _______</Txt>
        </g>
      ))}
      <Task y={584} n={4}>Rastavi na proste činioce, npr. 12 = 2 · 2 · 3.</Task>
      {FACTORIZE.map((n, i) => (
        <g key={n}>
          <Txt x={6 + i * 202} y={622} size={16} weight={700}>{n} =</Txt>
          <Rule x1={44 + i * 202} x2={188 + i * 202} y={631} />
        </g>
      ))}
    </Page>
  );
}

// ---------- računanje sa razlomcima ----------

export type Fraction = [top: number, bottom: number];
export const RENAME: { from: Fraction; top?: number; bottom?: number }[] = [{ from: [2, 3], bottom: 12 }, { from: [3, 5], bottom: 20 }, { from: [18, 24], bottom: 4 }, { from: [15, 25], top: 3 }];
export const IMPROPER: Fraction[] = [[7, 4], [11, 3]];
export const MIXED: [whole: number, part: Fraction][] = [[2, [1, 5]], [3, [1, 2]]];
export const FRACTION_SUMS: [Fraction, '+' | '−', Fraction][] = [
  [[2, 9], '+', [5, 9]], [[7, 8], '−', [3, 8]], [[1, 2], '+', [1, 3]], [[3, 4], '−', [1, 6]], [[2, 5], '+', [3, 10]], [[5, 6], '−', [1, 4]],
];

// Razlomak centriran na (x, y); bez broja ostaje prazan kvadratić za upis.
function Frac({ x, y, top, bottom }: { x: number; y: number; top?: number; bottom?: number }) {
  return (
    <>
      <line x1={x - 13} x2={x + 13} y1={y} y2={y} stroke={INK} strokeWidth="1.8" />
      {[top, bottom].map((n, i) =>
        n === undefined ? (
          <Cell key={i} x={x - 12} y={i ? y + 4 : y - 26} w={24} h={22} r={3} />
        ) : (
          <Txt key={i} x={x} y={i ? y + 15 : y - 13} anchor="middle" size={18} weight={600}>{n}</Txt>
        ),
      )}
    </>
  );
}

const Sign = ({ x, y, children }: { x: number; y: number; children: ReactNode }) => <Txt x={x} y={y} anchor="middle" size={18} weight={700}>{children}</Txt>;

function FractionOps() {
  return (
    <Page height={650}>
      <Task y={12} n={1}>Proširi ili skrati razlomak: upiši broj koji nedostaje.</Task>
      {RENAME.map(({ from: [a, b], top, bottom }, i) => (
        <g key={i}>
          <Frac x={36 + i * 151} y={62} top={a} bottom={b} />
          <Sign x={68 + i * 151} y={62}>=</Sign>
          <Frac x={100 + i * 151} y={62} top={top} bottom={bottom} />
        </g>
      ))}
      <Task y={122} n={2}>Pretvori nepravi razlomak u mješoviti broj i obrnuto.</Task>
      {IMPROPER.map(([a, b], i) => (
        <g key={a}>
          <Frac x={36 + i * 151} y={172} top={a} bottom={b} />
          <Sign x={64 + i * 151} y={172}>=</Sign>
          <Cell x={80 + i * 151} y={160} w={24} h={24} r={3} />
          <Frac x={124 + i * 151} y={172} />
        </g>
      ))}
      {MIXED.map(([whole, [a, b]], i) => (
        <g key={whole}>
          <Sign x={326 + i * 151} y={172}>{whole}</Sign>
          <Frac x={349 + i * 151} y={172} top={a} bottom={b} />
          <Sign x={379 + i * 151} y={172}>=</Sign>
          <Frac x={410 + i * 151} y={172} />
        </g>
      ))}
      <Task y={234} n={3}>Izračunaj. Ako nazivnici nisu isti, prvo ih svedi na zajednički.</Task>
      {FRACTION_SUMS.map(([[a, b], op, [c, d]], i) => {
        const x = (i % 2) * 306;
        const y = 286 + Math.floor(i / 2) * 78;
        return (
          <g key={i}>
            <Frac x={x + 26} y={y} top={a} bottom={b} />
            <Sign x={x + 54} y={y}>{op}</Sign>
            <Frac x={x + 82} y={y} top={c} bottom={d} />
            <Sign x={x + 110} y={y}>=</Sign>
            <Rule x1={x + 128} x2={x + 290} y={y + 12} />
          </g>
        );
      })}
      <Task y={506} n={4}>Riješi zadatak. Može ti pomoći crtež torte.</Task>
      <Txt x={0} y={534}>Ana je pojela 1/4 torte, a Luka 3/8 iste torte.</Txt>
      <Txt x={0} y={556}>Koliki dio torte su pojeli zajedno, a koliki je ostao?</Txt>
      <Txt x={0} y={596}>Zajedno:</Txt>
      <Rule x1={70} x2={440} y={604} />
      <Txt x={0} y={630}>Ostalo je:</Txt>
      <Rule x1={78} x2={440} y={638} />
      <circle cx={530} cy={584} r={56} fill="#fff" stroke={INK} strokeWidth="2" />
      <path d={[0, 1, 2, 3].map((k) => { const a = (k * Math.PI) / 4; return `M${530 - 56 * Math.cos(a)} ${584 - 56 * Math.sin(a)}L${530 + 56 * Math.cos(a)} ${584 + 56 * Math.sin(a)}`; }).join('')} stroke={INK} strokeWidth="1.4" strokeDasharray="5 4" />
    </Page>
  );
}

// ---------- decimalni brojevi ----------

export const LINE_POINTS: [string, number][] = [['A', 3], ['B', 8], ['C', 14], ['D', 19]]; // desetine
export const DECIMAL_ORDER = ['2,5', '2,05', '2,54', '2,45'];
export const DECIMAL_TASKS: [string, string][] = [['12,45 + 3,8', '16,25'], ['20 − 7,35', '12,65'], ['2,4 · 3', '7,2'], ['4,6 · 10', '46'], ['3,75 · 100', '375'], ['58,4 : 10', '5,84']];

function Decimals() {
  return (
    <Page height={650}>
      <Task y={12} n={1}>Zapiši razlomak kao decimalni broj ili decimalni broj kao razlomak.</Task>
      {([[7, 10], [23, 100]] as Fraction[]).map(([a, b], i) => (
        <g key={a}>
          <Frac x={28 + i * 151} y={62} top={a} bottom={b} />
          <Sign x={58 + i * 151} y={62}>=</Sign>
          <Rule x1={72 + i * 151} x2={134 + i * 151} y={71} />
        </g>
      ))}
      {['0,9', '0,05'].map((s, i) => (
        <g key={s}>
          <Txt x={318 + i * 151} y={62} size={18} weight={600}>{s}</Txt>
          <Sign x={378 + i * 151} y={62}>=</Sign>
          <Frac x={410 + i * 151} y={62} />
        </g>
      ))}
      <Task y={124} n={2}>Koji decimalni brojevi su označeni slovima?</Task>
      <line x1={20} x2={580} y1={188} y2={188} stroke={INK} strokeWidth="2" />
      {Array.from({ length: 21 }, (_, i) => (
        <g key={i}>
          <line x1={30 + i * 27} x2={30 + i * 27} y1={i % 10 ? 183 : 177} y2={i % 10 ? 193 : 199} stroke={INK} strokeWidth={i % 10 ? 1.4 : 2.4} />
          {i % 10 === 0 && <Txt x={30 + i * 27} y={212} anchor="middle" size={16} weight={700}>{i / 10}</Txt>}
        </g>
      ))}
      {LINE_POINTS.map(([name, tenths], i) => (
        <g key={name}>
          <circle cx={30 + tenths * 27} cy={188} r="5" fill={INK} />
          <Txt x={30 + tenths * 27} y={166} anchor="middle" size={16} weight={700}>{name}</Txt>
          <Txt x={6 + i * 151} y={244} size={15}>{name} = _________</Txt>
        </g>
      ))}
      <Task y={284} n={3}>Poredaj od najmanjeg do najvećeg:  {DECIMAL_ORDER.join(';  ')}</Task>
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <Cell x={40 + i * 140} y={304} w={90} h={36} />
          {i < 3 && <Sign x={155 + i * 140} y={322}>&lt;</Sign>}
        </g>
      ))}
      <Txt x={0} y={368}>Zaokruži na cijeli broj:</Txt>
      {['3,7', '6,2', '9,51'].map((s, i) => <Txt key={s} x={190 + i * 140} y={368}>{s} ≈ _______</Txt>)}
      <Task y={406} n={4}>Izračunaj. Kod sabiranja i oduzimanja potpiši zapetu ispod zapete.</Task>
      {DECIMAL_TASKS.map(([s], i) => (
        <g key={s}>
          <Txt x={6 + (i % 3) * 202} y={440 + Math.floor(i / 3) * 52} size={16} weight={600}>{s} =</Txt>
          <Rule x1={(i % 3) * 202 + 122} x2={(i % 3) * 202 + 192} y={449 + Math.floor(i / 3) * 52} />
        </g>
      ))}
      <Task y={536} n={5}>Riješi zadatak.</Task>
      <Txt x={0} y={562}>Sveska košta 1,35 KM, a olovka 0,80 KM. Koliko koštaju 3 sveske i 2 olovke?</Txt>
      <Txt x={0} y={584}>Koliko ti novca vrate od 10 KM?</Txt>
      <Rule y={612} />
      <Rule y={640} />
    </Page>
  );
}

// ---------- kvadar i kocka ----------

export const CUBOIDS: [number, number, number][] = [[3, 2, 2], [4, 1, 2], [2, 2, 3], [3, 3, 3]];
export const BOXES: [string, number, number, number][] = [['kvadar', 5, 3, 2], ['kvadar', 10, 4, 6], ['kocka', 4, 4, 4]];
export const NETS: { cells: [number, number][]; cube: boolean }[] = [
  { cells: [[1, 0], [0, 1], [1, 1], [2, 1], [3, 1], [1, 2]], cube: true },
  { cells: [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]], cube: false },
  { cells: [[0, 0], [1, 0], [1, 1], [2, 1], [2, 2], [3, 2]], cube: true },
];

// Kvadar od kockica u kosoj projekciji; (x, y) je donji lijevi ugao prednje strane.
function Cuboid({ x, y, a, b, c }: { x: number; y: number; a: number; b: number; c: number }) {
  const s = 24;
  const k = 11;
  const pt = (i: number, j: number, h: number) => `${x + i * s + j * k} ${y - h * s - j * k}`;
  let d = '';
  for (let i = 0; i <= a; i++) d += `M${pt(i, 0, 0)}L${pt(i, 0, c)}L${pt(i, b, c)}`;
  for (let h = 0; h <= c; h++) d += `M${pt(0, 0, h)}L${pt(a, 0, h)}L${pt(a, b, h)}`;
  for (let j = 0; j <= b; j++) d += `M${pt(0, j, c)}L${pt(a, j, c)}L${pt(a, j, 0)}`;
  return (
    <>
      <path d={`M${pt(0, 0, 0)}L${pt(a, 0, 0)}L${pt(a, b, 0)}L${pt(a, b, c)}L${pt(0, b, c)}L${pt(0, 0, c)}z`} fill="#f1f5f9" />
      <path d={d} {...line} strokeWidth={1.6} />
    </>
  );
}

function Volume() {
  return (
    <Page height={650}>
      <Task y={12} n={1}>Svaka kockica ima ivicu 1 cm. Upiši dužinu, širinu, visinu i zapreminu.</Task>
      {CUBOIDS.map(([a, b, c], i) => (
        <g key={i}>
          <Cell x={1 + i * 151} y={30} w={143} h={206} r={10} />
          <Cuboid x={1 + i * 151 + (143 - a * 24 - b * 11) / 2} y={150} a={a} b={b} c={c} />
          <Txt x={72 + i * 151} y={174} anchor="middle" size={13.5}>___ · ___ · ___</Txt>
          <Txt x={72 + i * 151} y={208} anchor="middle" size={14.5} weight={600}>V = ____ cm³</Txt>
        </g>
      ))}
      <Task y={268} n={2}>Dopuni: kvadar i kocka imaju isti broj strana, ivica i tjemena.</Task>
      {['strana', 'ivica', 'tjemena'].map((s, i) => <Txt key={s} x={6 + i * 202} y={298} size={15}>{s}: ________</Txt>)}
      <Task y={338} n={3}>Izračunaj površinu (P) i zapreminu (V).</Task>
      <Table x={2} y={356} cols={[100, 176, 160, 160]} rows={4} h={34} />
      {['tijelo', 'ivice', 'P (cm²)', 'V (cm³)'].map((s, i) => <Txt key={s} x={[52, 190, 358, 518][i]} y={373.5} anchor="middle" weight={700}>{s}</Txt>)}
      {BOXES.map(([name, a, b, c], i) => (
        <g key={i}>
          <Txt x={52} y={407.5 + i * 34} anchor="middle" weight={600}>{name}</Txt>
          <Txt x={190} y={407.5 + i * 34} anchor="middle">{name === 'kocka' ? `a = ${a} cm` : `${a} cm, ${b} cm, ${c} cm`}</Txt>
        </g>
      ))}
      <Task y={524} n={4}>Koja mreža se može saviti u kocku? Zaokruži slova (može i više).</Task>
      {NETS.map(({ cells }, i) => (
        <g key={i}>
          <Txt x={24 + i * 202} y={592} size={18} weight={700}>{'ABC'[i]}</Txt>
          {cells.map(([cx, cy]) => <rect key={`${cx}-${cy}`} x={56 + i * 202 + cx * 28} y={550 + cy * 28} width="28" height="28" fill="#fff" stroke={INK} strokeWidth="1.8" />)}
        </g>
      ))}
    </Page>
  );
}

// ---------- članovi rečenice ----------

// Rečenica, subjekat, predikat.
export const SUBJECTS: [string, string, string][] = [
  ['Dječak crta brod.', 'dječak', 'crta'], ['Ptice su odletjele na jug.', 'ptice', 'su odletjele'], ['Moja baka peče hljeb.', 'baka', 'peče'],
  ['U dvorištu rastu lipe.', 'lipe', 'rastu'], ['Ivan je učenik.', 'Ivan', 'je učenik'],
];
export const MEMBERS: [string, string, string][] = [
  ['Ko?', 'Mira', 'subjekat'], ['Šta je radila?', 'crtala je', 'predikat'], ['Šta je crtala?', 'cvijet', 'objekat'],
  ['Gdje?', 'u parku', 'odredba za mjesto'], ['Kada?', 'jutros', 'odredba za vrijeme'], ['Kako?', 'pažljivo', 'odredba za način'],
];

function SentenceParts({ tr }: TrProps) {
  return (
    <Page height={650}>
      <Task y={12} n={1}>{tr('Podvuci subjekat jednom, a predikat dvjema linijama.')}</Task>
      {SUBJECTS.map(([s], i) => <Txt key={s} x={10 + (i % 2) * 306} y={46 + Math.floor(i / 2) * 42} size={17} weight={600}>{tr(s)}</Txt>)}
      <Task y={176} n={2}>{tr('Rastavi rečenicu na članove pomoću pitanja.')}</Task>
      <Cell x={1} y={194} w={598} h={36} r={10} />
      <Txt x={300} y={212.5} anchor="middle" size={17} weight={700}>{tr('Jutros je Mira u parku pažljivo crtala cvijet.')}</Txt>
      <Table y={240} cols={[150, 210, 238]} rows={7} h={29} />
      {['pitanje', 'riječ iz rečenice', 'član rečenice'].map((s, i) => <Txt key={s} x={[76, 256, 480][i]} y={255} anchor="middle" size={13} weight={700}>{tr(s)}</Txt>)}
      {MEMBERS.map(([q], i) => <Txt key={q} x={12} y={284 + i * 29} size={14.5}>{tr(q)}</Txt>)}
      <Txt x={0} y={464} size={12}>{tr('Članovi: subjekat, predikat, objekat, odredba za mjesto, odredba za vrijeme, odredba za način.')}</Txt>
      <Task y={498} n={3}>{tr('Uz svaku imenicu dopiši atribut (kakav? čiji? koji?).')}</Task>
      <Txt x={6} y={530} size={16}>{tr('____________ pas čuva ____________ dvorište.')}</Txt>
      <Task y={568} n={4}>{tr('Proširi rečenicu objektom i odredbama za mjesto i vrijeme.')}</Task>
      <Txt x={6} y={595} size={16} weight={600}>{tr('Djevojčica pjeva.')}</Txt>
      <Rule x1={170} y={604} />
      <Rule y={640} />
    </Page>
  );
}

// ---------- padeži ----------

// Padež, pitanje, „učenik“, „škola“.
export const CASES: [string, string, string, string][] = [
  ['nominativ', 'ko? šta?', 'učenik', 'škola'], ['genitiv', 'koga? čega?', 'učenika', 'škole'], ['dativ', 'kome? čemu?', 'učeniku', 'školi'],
  ['akuzativ', 'koga? šta?', 'učenika', 'školu'], ['vokativ', 'dozivanje: hej!', 'učeniče', 'školo'], ['instrumental', 's kim? čim?', 'učenikom', 'školom'],
  ['lokativ', 'o kome? o čemu?', 'učeniku', 'školi'],
];
export const CASE_TASKS: [string, string][] = [
  ['Pišem PISMO.', 'akuzativ'], ['Idem sa DRUGOM.', 'instrumental'], ['U korpi nema HLJEBA.', 'genitiv'],
  ['Pričamo o FILMU.', 'lokativ'], ['Pomažem BAKI.', 'dativ'], ['MILICE, dođi!', 'vokativ'],
];
export const CASE_FORMS: [string, string, string][] = [
  ['Radujem se', '(ljeto)', 'ljetu'], ['Putujemo', '(autobus)', 'autobusom'], ['Sjedim u', '(učionica)', 'učionici'], ['Gledam', '(planina)', 'planinu'],
];

function Cases({ tr }: TrProps) {
  return (
    <Page height={650}>
      <Task y={12} n={1}>{tr('Promijeni imenice po padežima u jednini.')}</Task>
      <Table y={30} cols={[128, 146, 162, 162]} rows={8} h={32} />
      {['padež', 'pitanje', 'učenik', 'škola'].map((s, i) => <Txt key={s} x={[65, 202, 356, 518][i]} y={46.5} anchor="middle" weight={700}>{tr(s)}</Txt>)}
      {CASES.map(([name, q, a, b], i) => (
        <g key={name}>
          <Txt x={12} y={78.5 + i * 32} size={14.5} weight={600}>{tr(name)}</Txt>
          <Txt x={140} y={78.5 + i * 32} size={13.5}>{tr(q)}</Txt>
          {i === 0 && [a, b].map((w, k) => <Txt key={w} x={290 + k * 162} y={78.5} size={15}>{tr(w)}</Txt>)}
        </g>
      ))}
      <Task y={318} n={2}>{tr('U kom padežu je riječ napisana velikim slovima?')}</Task>
      {CASE_TASKS.map(([s], i) => {
        const y = 350 + i * 31;
        return (
          <g key={s}>
            <Txt x={6} y={y} size={16}>{tr(s)}</Txt>
            <Rule x1={250} x2={480} y={y + 9} />
          </g>
        );
      })}
      <Task y={552} n={3}>{tr('Napiši riječ iz zagrade u pravom obliku.')}</Task>
      {CASE_FORMS.map(([start, word], i) => {
        const x = (i % 2) * 306;
        const y = 586 + Math.floor(i / 2) * 38;
        return (
          <g key={start}>
            <Txt x={x + 6} y={y} size={15}>{tr(start)}</Txt>
            <Rule x1={x + 94} x2={x + 208} y={y + 9} />
            <Txt x={x + 214} y={y} size={13.5}>{tr(word)}</Txt>
          </g>
        );
      })}
    </Page>
  );
}

// ---------- glagolska vremena ----------

export const TENSES: [string, string[]][] = [
  ['PROŠLO', ['pisala je', 'pjevali smo', 'otišli su']], ['SADAŠNJE', ['čitamo', 'trčiš', 'skaču']], ['BUDUĆE', ['ja ću crtati', 'on će doći', 'vi ćete vidjeti']],
];
const TENSE_BANK = ['čitamo', 'pisala je', 'ja ću crtati', 'trčiš', 'pjevali smo', 'on će doći', 'skaču', 'otišli su', 'vi ćete vidjeti'];
// Sadašnje, prošlo i buduće vrijeme.
export const TENSE_CHANGES: [string, string, string][] = [
  ['Mi idemo u muzej.', 'Mi smo išli u muzej.', 'Mi ćemo ići u muzej.'], ['Djeca trče.', 'Djeca su trčala.', 'Djeca će trčati.'], ['Ana uči pjesmu.', 'Ana je učila pjesmu.', 'Ana će učiti pjesmu.'],
];
export const PERSONS: [string, string][] = [
  ['pišemo', '1. lice množine'], ['crtaš', '2. lice jednine'], ['spavaju', '3. lice množine'], ['čitate', '2. lice množine'], ['pjevam', '1. lice jednine'], ['skače', '3. lice jednine'],
];
export const INFINITIVES: [string, string][] = [['čitam', 'čitati'], ['pišem', 'pisati'], ['idem', 'ići'], ['pečem', 'peći']];

function VerbTenses({ tr }: TrProps) {
  return (
    <Page height={650}>
      <Task y={12} n={1}>{tr('Kada se radnja događa? Razvrstaj glagole.')}</Task>
      <Bank words={TENSE_BANK.map(tr)} y={30} perRow={5} h={28} />
      {TENSES.map(([name], i) => (
        <g key={name}>
          <Cell x={1 + i * 202} y={110} w={194} h={118} r={10} />
          <Txt x={98 + i * 202} y={128} anchor="middle" weight={700}>{tr(name)}</Txt>
          {[0, 1, 2].map((k) => <Rule key={k} x1={14 + i * 202} x2={182 + i * 202} y={160 + k * 28} />)}
        </g>
      ))}
      <Task y={258} n={2}>{tr('Napiši istu rečenicu u prošlom i u budućem vremenu.')}</Task>
      {TENSE_CHANGES.map(([s], i) => (
        <g key={s}>
          <Txt x={6} y={290 + i * 58} size={15.5} weight={700}>{tr(s)}</Txt>
          <Txt x={176} y={290 + i * 58} size={13}>{tr('prošlo:')}</Txt>
          <Rule x1={234} y={298 + i * 58} />
          <Txt x={176} y={316 + i * 58} size={13}>{tr('buduće:')}</Txt>
          <Rule x1={234} y={324 + i * 58} />
        </g>
      ))}
      <Task y={470} n={3}>{tr('Odredi lice i broj, npr. čitaš – 2. lice jednine.')}</Task>
      {PERSONS.map(([w], i) => {
        const x = (i % 2) * 306;
        const y = 500 + Math.floor(i / 2) * 30;
        return (
          <g key={w}>
            <Txt x={x + 6} y={y} size={15} weight={600}>{tr(w)} –</Txt>
            <Rule x1={x + 88} x2={x + 288} y={y + 8} />
          </g>
        );
      })}
      <Task y={596} n={4}>{tr('Napiši osnovni oblik (infinitiv), na -ti ili -ći.')}</Task>
      {INFINITIVES.map(([w], i) => (
        <g key={w}>
          <Txt x={6 + i * 151} y={630} size={14.5} weight={600}>{tr(w)} –</Txt>
          <Rule x1={76 + i * 151} x2={142 + i * 151} y={638} />
        </g>
      ))}
    </Page>
  );
}

// ---------- rijeke ----------

export const BASINS: [string, string[]][] = [['CRNOMORSKI SLIV', ['Vrbas', 'Una', 'Bosna', 'Drina', 'Sana', 'Sava']], ['JADRANSKI SLIV', ['Neretva', 'Trebišnjica']]];
const RIVER_BANK = ['Vrbas', 'Neretva', 'Una', 'Bosna', 'Trebišnjica', 'Drina', 'Sana', 'Sava'];
export const TOWNS: [string, string][] = [['Banja Luka', 'Vrbas'], ['Mostar', 'Neretva'], ['Bihać', 'Una'], ['Zenica', 'Bosna'], ['Višegrad', 'Drina'], ['Trebinje', 'Trebišnjica'], ['Prijedor', 'Sana']];
const TOWN_ORDER = [3, 6, 0, 5, 1, 4, 2];

function Rivers() {
  return (
    <Page height={650}>
      <Task y={12} n={1}>Kojem slivu pripada rijeka? Upiši rijeke u pravo polje.</Task>
      <Bank words={RIVER_BANK} y={30} perRow={8} h={28} />
      {BASINS.map(([name], i) => (
        <g key={name}>
          <Cell x={1 + i * 306} y={70} w={292} h={104} r={10} />
          <Txt x={147 + i * 306} y={88} anchor="middle" weight={700}>{name}</Txt>
          <Rule x1={16 + i * 306} x2={278 + i * 306} y={126} />
          <Rule x1={16 + i * 306} x2={278 + i * 306} y={158} />
        </g>
      ))}
      <Task y={204} n={2}>Spoji grad sa rijekom koja kroz njega protiče.</Task>
      <Match left={TOWNS.map(([t]) => t)} right={TOWN_ORDER.map((i) => TOWNS[i][1])} y={234} gap={27} />
      <Task y={432} n={3}>Upiši nazive dijelova rijeke: izvor, ušće, pritoka.</Task>
      <path d="M20 474L44 455L66 476M50 474L78 451L108 478" {...line} />
      <path d="M78 474C120 480 130 510 180 506S260 540 330 528M196 454C200 480 210 500 236 514" {...line} strokeWidth={5} stroke="#94a3b8" />
      <path d="M326 484C350 500 318 520 336 532S320 560 332 574M350 500q10 -7 20 0t20 0M352 528q10 -7 20 0t20 0M346 556q10 -7 20 0t20 0" {...line} />
      {([[1, 62, 492], [2, 178, 462], [3, 302, 552]] as const).map(([n, x, y]) => (
        <g key={n}>
          <circle cx={x} cy={y} r="11" fill="#fff" stroke={INK} strokeWidth="1.8" />
          <Txt x={x} y={y} anchor="middle" size={13} weight={700}>{n}</Txt>
          <Txt x={420} y={470 + (n - 1) * 34} size={15} weight={700}>{n}.</Txt>
          <Rule x1={442} y={478 + (n - 1) * 34} />
        </g>
      ))}
      <Task y={592} n={4}>Dopuni.</Task>
      <Txt x={0} y={616} size={13.5}>Vrbas se ulijeva u rijeku __________ , a ona u rijeku __________ , koji teče u __________ more.</Txt>
      <Txt x={0} y={641} size={13.5}>Neretva se ulijeva u ________________ more.</Txt>
    </Page>
  );
}

// ---------- Sunčev sistem ----------

export const PLANETS = ['Merkur', 'Venera', 'Zemlja', 'Mars', 'Jupiter', 'Saturn', 'Uran', 'Neptun'];
const PLANET_BANK = ['Saturn', 'Zemlja', 'Neptun', 'Merkur', 'Jupiter', 'Venera', 'Uran', 'Mars'];
const PLANET_SIZES = [7, 11, 12, 9, 30, 25, 18, 17];
const PLANET_X = [82, 122, 166, 208, 272, 362, 446, 530];

function SolarSystem() {
  return (
    <Page height={650}>
      <Task y={12} n={1}>Poredaj planete od Sunca i upiši njihova imena.</Task>
      <Bank words={PLANET_BANK} y={30} perRow={8} h={28} />
      <path d="M0 80A110 110 0 0 1 0 190" {...line} fill="#fef9c3" />
      <Txt x={21} y={135} size={12} weight={700}>Sunce</Txt>
      <line x1={64} x2={596} y1={135} y2={135} stroke={TRACE_GRAY} strokeWidth="1.4" strokeDasharray="4 5" />
      {PLANETS.map((name, i) => (
        <g key={name}>
          {name === 'Saturn' && <ellipse cx={PLANET_X[i]} cy={135} rx={42} ry={9} transform={`rotate(-14 ${PLANET_X[i]} 135)`} {...line} />}
          <circle cx={PLANET_X[i]} cy={135} r={PLANET_SIZES[i]} fill="#fff" stroke={INK} strokeWidth="2" />
          <Txt x={PLANET_X[i]} y={187} anchor="middle" size={13} weight={700}>{i + 1}</Txt>
          <Txt x={6 + (i % 4) * 151} y={222 + Math.floor(i / 4) * 32} size={15} weight={700}>{i + 1}.</Txt>
          <Rule x1={24 + (i % 4) * 151} x2={138 + (i % 4) * 151} y={230 + Math.floor(i / 4) * 32} />
        </g>
      ))}
      <Txt x={300} y={282} anchor="middle" size={11.5} fill={MUTED}>Veličine i udaljenosti na crtežu nisu stvarne.</Txt>
      <Task y={312} n={2}>Koja je to planeta?</Task>
      {['Najveća je u Sunčevom sistemu.', 'Najbliža je Suncu.', 'Zovu je crvena planeta.', 'Na njoj živimo.'].map((s, i) => (
        <g key={s}>
          <Txt x={6} y={342 + i * 29}>{s}</Txt>
          <Rule x1={240} x2={440} y={350 + i * 29} />
        </g>
      ))}
      <Task y={470} n={3}>Osjenči dio Zemlje na kojem je noć.</Task>
      <circle cx={50} cy={538} r={26} fill="#fef9c3" stroke={INK} strokeWidth="2" />
      <path d="M92 518h70M92 538h70M92 558h70M154 512l8 6l-8 6M154 532l8 6l-8 6M154 552l8 6l-8 6" {...line} strokeWidth={1.8} />
      <circle cx={218} cy={538} r={40} fill="#fff" stroke={INK} strokeWidth="2.2" />
      <path d="M227 488L209 588" stroke={INK} strokeWidth="1.8" strokeDasharray="5 4" />
      <Txt x={290} y={470} size={15} weight={700}>4. Dopuni.</Txt>
      {['Zemlja se okrene oko svoje ose za ______ sata.', 'Zato se smjenjuju ____________ i ____________ .', 'Zemlja obiđe oko Sunca za ______ dana.', 'Zato se smjenjuju godišnja ____________ .', 'Mjesec je Zemljin prirodni ____________ .', 'Sunce nije planeta, nego ____________ .'].map((s, i) => (
        <Txt key={s} x={290} y={500 + i * 28} size={13}>{s}</Txt>
      ))}
    </Page>
  );
}

// ---------- lanci ishrane ----------

export const CHAINS = [['trava', 'zec', 'lisica'], ['žito', 'miš', 'sova'], ['trava', 'skakavac', 'žaba', 'roda']];
const CHAIN_BANK = ['zec, lisica, trava', 'sova, žito, miš', 'žaba, trava, roda, skakavac'];
export const FEEDERS: [string, string[]][] = [['PROIZVOĐAČI', ['hrast', 'djetelina']], ['BILJOJEDI', ['srna', 'zec']], ['MESOJEDI', ['vuk', 'ris']], ['SVAŠTOJEDI', ['medvjed', 'divlja svinja']]];
const FEEDER_BANK = ['vuk', 'hrast', 'medvjed', 'srna', 'djetelina', 'divlja svinja', 'zec', 'ris'];
export const HABITAT_PAIRS: [string, string][] = [['šuma', 'vjeverica'], ['livada', 'skakavac'], ['bara', 'žaba'], ['njiva', 'hrčak'], ['more', 'delfin']];
const HABITAT_ORDER = [2, 4, 0, 1, 3];

function FoodChain() {
  return (
    <Page height={650}>
      <Task y={12} n={1}>Složi lanac ishrane. Strelica znači „hrana je za“. Kreni od biljke.</Task>
      {CHAINS.map((chain, r) => (
        <g key={r}>
          <Txt x={2} y={42 + r * 64} size={13.5}>{CHAIN_BANK[r]}:</Txt>
          {chain.map((_, i) => (
            <g key={i}>
              <Cell x={2 + i * 154} y={54 + r * 64} w={116} h={32} />
              {i > 0 && <path d={`M${-32 + i * 154} ${70 + r * 64}h26m-8 -6l8 6l-8 6`} {...line} />}
            </g>
          ))}
        </g>
      ))}
      <Task y={246} n={2}>Ko se čime hrani? Razvrstaj živa bića.</Task>
      <Bank words={FEEDER_BANK} y={264} perRow={8} h={28} />
      {FEEDERS.map(([name], i) => (
        <g key={name}>
          <Cell x={1 + i * 151} y={304} w={143} h={96} r={10} />
          <Txt x={72 + i * 151} y={321} anchor="middle" size={12.5} weight={700}>{name}</Txt>
          <Rule x1={12 + i * 151} x2={132 + i * 151} y={354} />
          <Rule x1={12 + i * 151} x2={132 + i * 151} y={386} />
        </g>
      ))}
      <Task y={430} n={3}>Spoji životnu zajednicu sa njenim stanovnikom.</Task>
      <Match left={HABITAT_PAIRS.map(([h]) => h)} right={HABITAT_ORDER.map((i) => HABITAT_PAIRS[i][1])} y={456} gap={24} />
      <Task y={580} n={4}>Razmisli i odgovori: šta bi bilo sa lisicom kad bi nestalo trave? Zašto?</Task>
      <Rule y={612} />
      <Rule y={642} />
    </Page>
  );
}

const inBothScripts = (Sheet: (props: TrProps) => ReactNode) => (): ReactNode[] => [<Sheet key="lat" tr={(s) => s} />, <Sheet key="cyr" tr={toCyrillic} />];

export const grades45Sheets = {
  mathBigNumbers: () => [<BigNumbers key="s" />],
  mathLongMultiply: () => [<LongMultiply key="s" />],
  mathEquations: () => [<Equations key="s" />],
  mathDivisibility: () => [<Divisibility key="s" />],
  mathFractionOps: () => [<FractionOps key="s" />],
  mathDecimals: () => [<Decimals key="s" />],
  mathVolume: () => [<Volume key="s" />],
  langSentenceParts: inBothScripts(SentenceParts),
  langCases: inBothScripts(Cases),
  langVerbTenses: inBothScripts(VerbTenses),
  worldRivers: () => [<Rivers key="s" />],
  worldSolarSystem: () => [<SolarSystem key="s" />],
  worldFoodChain: () => [<FoodChain key="s" />],
} satisfies Record<string, () => ReactNode[]>;
