// Matematika, 1–5. razred: deset listova (mathTensOnes … mathCoordinates).
import type { ReactNode } from 'react';
import { Apple, Bird, Car, Cat, Fish, Flower2, House, Star, type LucideIcon } from 'lucide-react';
import { Cell, Grid, INK, MUTED, Page, Pic, Rule, Rules, Task, TRACE_GRAY, Txt, W, randInt, seeded } from '../sheetParts';

// ---------- desetice i jedinice ----------

export const TENS_CARDS = [34, 27, 52, 18, 45, 60];
const SPLIT_ROWS = ['47 = ___ + ___', '86 = ___ + ___', '93 = ___ + ___', '60 + 3 = ____', '20 + 9 = ____', '70 + 5 = ____', '5 D 8 J = ____', '9 D 0 J = ____', '1 D 6 J = ____'];

function Blocks({ n, x, y }: { n: number; x: number; y: number }) {
  const tens = Math.floor(n / 10);
  return (
    <>
      {Array.from({ length: tens }, (_, t) => (
        <Grid key={t} x={x + t * 13} y={y} cols={1} rows={10} cell={7} stroke={INK} />
      ))}
      {Array.from({ length: n % 10 }, (_, i) => (
        <rect key={i} x={x + tens * 13 + 8 + (i % 2) * 12} y={y + 61 - Math.floor(i / 2) * 12} width="8" height="8" fill="#fff" stroke={INK} strokeWidth="1.2" />
      ))}
    </>
  );
}

function TensOnes() {
  return (
    <Page height={650}>
      <Task y={12} n={1}>Prebroj desetice (štapiće) i jedinice (kockice) i napiši broj.</Task>
      {TENS_CARDS.map((n, i) => {
        const x = (i % 3) * 203;
        const y = 32 + Math.floor(i / 3) * 128;
        return (
          <g key={n}>
            <Cell x={x + 1} y={y} w={192} h={118} r={10} />
            <Blocks n={n} x={x + 28} y={y + 10} />
            <Txt x={x + 97} y={y + 101} anchor="middle" size={14.5}>___ D  ___ J  =  _____</Txt>
          </g>
        );
      })}
      <Task y={306} n={2}>Rastavi broj na desetice i jedinice ili sastavi broj.</Task>
      {SPLIT_ROWS.map((s, i) => (
        <Txt key={s} x={10 + Math.floor(i / 3) * 203} y={340 + (i % 3) * 34} size={17}>{s}</Txt>
      ))}
      <Task y={452} n={3}>Poredaj brojeve od najmanjeg do najvećeg:  58, 85, 38, 83, 53</Task>
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <Cell x={40 + i * 108} y={474} w={72} h={42} />
          {i < 4 && <Txt x={130 + i * 108} y={495} anchor="middle" size={20} weight={700}>&lt;</Txt>}
        </g>
      ))}
      <Task y={550} n={4}>Imaš cifre 3, 8 i 5. Napravi dvocifrene brojeve od dvije različite cifre.</Task>
      <Txt x={10} y={588}>Najveći broj:</Txt>
      <Rule x1={105} x2={190} y={596} />
      <Txt x={220} y={588}>Najmanji broj:</Txt>
      <Rule x1={325} x2={410} y={596} />
      <Txt x={10} y={626}>Svi brojevi koje možeš napraviti:</Txt>
      <Rule x1={245} y={634} />
    </Page>
  );
}

// ---------- oboji po rezultatu ----------

export const HOUSE_MAP = ['BBBBRRBBBB', 'BBBRRRRBBB', 'BBRRRRRRBB', 'BRRRRRRRRB', 'BBYYYYYYBB', 'BBYBYYBYBB', 'BBYYYYYYBB', 'BBYYRRYYBB', 'GGGGRRGGGG'];
export const RESULT_COLORS = { R: [10, 'crvena'], Y: [12, 'žuta'], B: [15, 'plava'], G: [18, 'zelena'] } as const;

function ColorResult() {
  const rnd = seeded(77);
  return (
    <Page height={620}>
      {Object.values(RESULT_COLORS).map(([value, name], i) => (
        <g key={name}>
          <circle cx={36 + i * 150} cy={22} r={17} fill="#fff" stroke={INK} strokeWidth="2" />
          <Txt x={36 + i * 150} y={22} anchor="middle" weight={700}>{value}</Txt>
          <Txt x={62 + i * 150} y={22} size={15}>{name}</Txt>
        </g>
      ))}
      {HOUSE_MAP.flatMap((row, r) =>
        [...row].map((key, c) => {
          const [value] = RESULT_COLORS[key as keyof typeof RESULT_COLORS];
          const a = randInt(rnd, 2, value - 2);
          const extra = randInt(rnd, 1, 20 - value);
          return (
            <g key={`${r}-${c}`}>
              <rect x={5 + c * 59} y={52 + r * 50} width="59" height="50" fill="#fff" stroke={INK} strokeWidth="1.4" />
              <Txt x={34.5 + c * 59} y={77 + r * 50} anchor="middle" size={15} weight={600}>
                {rnd() < 0.55 ? `${a} + ${value - a}` : `${value + extra} − ${extra}`}
              </Txt>
            </g>
          );
        }),
      )}
      <Txt x={0} y={532} size={15} weight={700}>Šta si dobio na slici?</Txt>
      <Rule x1={170} y={540} />
      <Txt x={0} y={574} size={15} weight={700}>Napiši još tri računa čiji je rezultat 15:</Txt>
      <Rule x1={310} y={582} />
    </Page>
  );
}

// ---------- magični kvadrati ----------

export const LO_SHU = [2, 7, 6, 9, 5, 1, 4, 3, 8];
// Svaki kvadrat nastaje iz osnovnog (zbir 15): množenje i dodavanje istog broja svakom polju čuvaju magiju.
export const MAGIC: { times: number; plus: number; show: number[] }[] = [
  { times: 1, plus: 0, show: [0, 1, 4, 8] },
  { times: 1, plus: 1, show: [2, 5, 4, 6] },
  { times: 1, plus: 3, show: [8, 7, 4, 0] },
  { times: 2, plus: 0, show: [6, 3, 4] },
  { times: 2, plus: 2, show: [0, 3, 4] },
  { times: 3, plus: 0, show: [2, 1, 4] },
];

function Square3({ x, y, cell, values }: { x: number; y: number; cell: number; values: (number | null)[] }) {
  return (
    <>
      <Grid x={x} y={y} cols={3} rows={3} cell={cell} stroke={INK} />
      {values.map((v, i) => v !== null && (
        <Txt key={i} x={x + ((i % 3) + 0.5) * cell} y={y + (Math.floor(i / 3) + 0.5) * cell} anchor="middle" size={20} weight={700}>{v}</Txt>
      ))}
    </>
  );
}

function MagicSquares() {
  return (
    <Page height={650}>
      <Task y={12} n={1}>Zbir u svakom redu, koloni i dijagonali je isti. Upiši brojeve koji nedostaju.</Task>
      {MAGIC.map(({ times, plus, show }, i) => {
        const values = LO_SHU.map((v) => v * times + plus);
        const x = 24 + (i % 3) * 205;
        const y = 62 + Math.floor(i / 3) * 192;
        return (
          <g key={i}>
            <Txt x={x + 72} y={y - 16} anchor="middle" size={15} weight={700}>Zbir: {values[0] + values[1] + values[2]}</Txt>
            <Square3 x={x} y={y} cell={48} values={values.map((v, k) => (show.includes(k) ? v : null))} />
          </g>
        );
      })}
      <Task y={432} n={2}>Dodaj 10 svakom broju iz lijevog kvadrata i upiši ga u desni.</Task>
      <Square3 x={24} y={454} cell={44} values={LO_SHU} />
      <Txt x={196} y={520} anchor="middle" size={26} weight={700}>→</Txt>
      <Square3 x={236} y={454} cell={44} values={LO_SHU.map(() => null)} />
      <Txt x={396} y={472}>Zbir lijevog: ______</Txt>
      <Txt x={396} y={504}>Zbir desnog: ______</Txt>
      <Txt x={396} y={536}>Da li je i desni magičan?</Txt>
      <Rule x1={396} y={578} />
      <Txt x={0} y={616} weight={700}>Kako si pronašao prvi broj? Objasni:</Txt>
      <Rule x1={270} y={624} />
    </Page>
  );
}

// ---------- obim i površina ----------

export const AREA_FIGURES = ['M1 1h5v3h-5z', 'M2 1h4v4h-4z', 'M1 1h2v2h3v2h-5z', 'M1 1h6v2h-2v2h-2v-2h-2z', 'M1 1h2v2h2v-2h2v4h-6z', 'M1 1h2v1h2v1h2v2h-6z'];

function PerimeterArea() {
  const cell = 22;
  return (
    <Page height={655}>
      <Task y={12} n={1}>Stranica kvadratića je 1 cm. Odredi obim (O) i površinu (P) svake figure.</Task>
      {AREA_FIGURES.map((d, i) => {
        const x = 7 + (i % 3) * 205;
        const y = 32 + Math.floor(i / 3) * 176;
        return (
          <g key={d}>
            <Grid x={x} y={y} cols={8} rows={6} cell={cell} />
            <path d={d} transform={`translate(${x} ${y}) scale(${cell})`} fill="#e0f2fe" stroke={INK} strokeWidth="2.4" vectorEffect="non-scaling-stroke" />
            <Txt x={x + 88} y={y + 150} anchor="middle">O = ____ cm   P = ____ cm²</Txt>
          </g>
        );
      })}
      <Task y={396} n={2}>Nacrtaj tri različita pravougaonika čiji je obim 12 cm.</Task>
      <Grid x={3} y={414} cols={27} rows={7} cell={cell} />
      <Txt x={0} y={594}>Njihove površine su:  ______ cm²,  ______ cm²  i  ______ cm².</Txt>
      <Txt x={0} y={628}>Najveću površinu ima:</Txt>
      <Rule x1={155} y={636} />
    </Page>
  );
}

// ---------- mjerenje ----------

const CM = 33;
export const STRIPS: [string, number, number][] = [['olovka', 0, 9], ['ključ', 0, 6], ['vrpca', 2, 13], ['gumica', 5, 9]];

function RulerRow({ y, name, from, to }: { y: number; name: string; from: number; to: number }) {
  const x0 = 30;
  const a = x0 + from * CM;
  const b = x0 + to * CM;
  return (
    <>
      <rect x={a} y={y} width={b - a} height={18} rx={5} fill="#fef3c7" stroke={INK} strokeWidth="1.6" />
      <Txt x={(a + b) / 2} y={y + 9.5} anchor="middle" size={12.5} weight={600}>{name}</Txt>
      <path d={`M${a} ${y + 18}V${y + 28}M${b} ${y + 18}V${y + 28}`} stroke={MUTED} strokeWidth="1.2" strokeDasharray="3 3" />
      <rect x={x0 - 12} y={y + 28} width={14 * CM + 24} height={32} rx={3} fill="#fff" stroke={INK} strokeWidth="1.6" />
      {Array.from({ length: 29 }, (_, i) => (
        <line key={i} x1={x0 + (i * CM) / 2} x2={x0 + (i * CM) / 2} y1={y + 28} y2={y + (i % 2 ? 33 : 38)} stroke={INK} strokeWidth="1.2" />
      ))}
      {Array.from({ length: 15 }, (_, i) => (
        <Txt key={i} x={x0 + i * CM} y={y + 49} anchor="middle" size={12}>{i}</Txt>
      ))}
      <Txt x={W} y={y + 44} anchor="end" size={15}>____ cm</Txt>
    </>
  );
}

const UNIT_TASKS = ['1 m = ____ dm', '1 dm = ____ cm', '1 cm = ____ mm', '3 m = ____ cm', '50 mm = ____ cm', '400 cm = ____ m', '2 dm 5 cm = ____ cm', '1 m 20 cm = ____ cm', '1 km = ______ m'];

function Measuring() {
  return (
    <Page height={645}>
      <Task y={12} n={1}>Pročitaj dužinu predmeta. Pazi: ne počinju svi od nule!</Task>
      {STRIPS.map(([name, from, to], i) => (
        <RulerRow key={name} y={30 + i * 72} name={name} from={from} to={to} />
      ))}
      <Txt x={0} y={336}>Najduža je ______________ , a najkraća je ______________ . Razlika je ____ cm.</Txt>
      <Task y={376} n={2}>Pretvori mjerne jedinice.</Task>
      {UNIT_TASKS.map((s, i) => (
        <Txt key={s} x={6 + Math.floor(i / 3) * 200} y={408 + (i % 3) * 32} size={15.5}>{s}</Txt>
      ))}
      <Task y={514} n={3}>Uzmi lenjir. Od svake tačke nacrtaj duž zadane dužine.</Task>
      {[[5, 548], [8, 582], [11, 616]].map(([cm, y]) => (
        <g key={cm}>
          <Txt x={6} y={y} size={15} weight={700}>{cm} cm</Txt>
          <circle cx={78} cy={y} r="3.5" fill={INK} />
        </g>
      ))}
    </Page>
  );
}

// ---------- grafikon ----------

export const FRUIT: [string, number][] = [['jabuka', 7], ['banana', 5], ['jagoda', 8], ['grožđe', 3], ['trešnja', 4]];
const TRAVEL: [string, number][] = [['pješke', 9], ['autobus', 6], ['auto', 7], ['bicikl', 2]];

function Axes({ x, y, w, max, step, names, values }: { x: number; y: number; w: number; max: number; step: number; names: string[]; values?: number[] }) {
  const slot = w / names.length;
  return (
    <>
      {Array.from({ length: max + 1 }, (_, i) => (
        <g key={i}>
          <line x1={x} x2={x + w} y1={y - i * step} y2={y - i * step} stroke={i ? TRACE_GRAY : INK} strokeWidth={i ? 1 : 2} />
          <Txt x={x - 8} y={y - i * step} anchor="end" size={11}>{i}</Txt>
        </g>
      ))}
      <line x1={x} x2={x} y1={y} y2={y - max * step} stroke={INK} strokeWidth="2" />
      {names.map((name, i) => (
        <g key={name}>
          {values && <rect x={x + (i + 0.22) * slot} y={y - values[i] * step} width={slot * 0.56} height={values[i] * step} fill="#bfdbfe" stroke={INK} strokeWidth="1.6" />}
          <Txt x={x + (i + 0.5) * slot} y={y + 14} anchor="middle" size={12.5}>{name}</Txt>
        </g>
      ))}
    </>
  );
}

const CHART_QUESTIONS = ['Koje voće je najomiljenije?', 'Koliko učenika voli bananu?', 'Koliko učenika više voli jabuku nego grožđe?', 'Koliko učenika je ukupno glasalo?'];

function BarChart() {
  return (
    <Page height={650}>
      <Task y={12} n={1}>Učenici su glasali za omiljeno voće. Pročitaj grafikon i odgovori.</Task>
      <Axes x={30} y={230} w={560} max={9} step={21} names={FRUIT.map(([n]) => n)} values={FRUIT.map(([, v]) => v)} />
      {CHART_QUESTIONS.map((q, i) => (
        <g key={q}>
          <Txt x={0} y={278 + i * 30}>{q}</Txt>
          <Rule x1={330} y={286 + i * 30} />
        </g>
      ))}
      <Task y={410} n={2}>Kako učenici dolaze u školu? Nacrtaj stupce prema tabeli.</Task>
      {TRAVEL.map(([name, v], i) => (
        <g key={name}>
          <rect x={1} y={432 + i * 32} width={110} height={32} fill="#fff" stroke={INK} />
          <rect x={111} y={432 + i * 32} width={50} height={32} fill="#fff" stroke={INK} />
          <Txt x={12} y={448 + i * 32}>{name}</Txt>
          <Txt x={136} y={448 + i * 32} anchor="middle" weight={700}>{v}</Txt>
        </g>
      ))}
      <Axes x={210} y={608} w={380} max={10} step={17.5} names={TRAVEL.map(([n]) => n)} />
      <Txt x={0} y={588} size={13}>Postavi drugu jedno</Txt>
      <Txt x={0} y={606} size={13}>pitanje o grafikonu.</Txt>
    </Page>
  );
}

// ---------- računanje u stupcu ----------

export const COLUMN_TASKS: [number, '+' | '−', number][] = [[345, '+', 232], [456, '+', 327], [278, '+', 154], [609, '+', 285], [587, '−', 243], [782, '−', 457], [634, '−', 278], [900, '−', 356]];
// Zvjezdica je cifra koja nedostaje.
export const COLUMN_PUZZLES: [string, '+' | '−', string, string][] = [['3*5', '+', '24*', '589'], ['47*', '+', '*16', '690'], ['8*4', '−', '35*', '512'], ['7*2', '−', '17*', '564']];

function Column({ x, y, top, op, bottom, result }: { x: number; y: number; top: string; op: string; bottom: string; result: string }) {
  const c = 30;
  return (
    <>
      {[top, bottom, result].map((num, r) =>
        [...num].map((d, i) => (
          <g key={`${r}-${i}`}>
            <rect x={x + i * c} y={y + r * c + (r === 2 ? 5 : 0)} width={c} height={c} fill="#fff" stroke={d === '*' ? INK : TRACE_GRAY} strokeWidth="1.3" />
            {d !== '*' && d !== ' ' && <Txt x={x + (i + 0.5) * c} y={y + (r + 0.5) * c + (r === 2 ? 5 : 0)} anchor="middle" size={18} weight={600}>{d}</Txt>}
          </g>
        )),
      )}
      <Txt x={x - 13} y={y + 1.5 * c} anchor="middle" size={19} weight={700}>{op}</Txt>
      <line x1={x - 20} x2={x + 3 * c + 3} y1={y + 2 * c + 2.5} y2={y + 2 * c + 2.5} stroke={INK} strokeWidth="2" />
    </>
  );
}

function ColumnMath() {
  return (
    <Page height={650}>
      <Task y={12} n={1}>Izračunaj. Potpiši jedinice ispod jedinica i pazi na prelaz.</Task>
      {COLUMN_TASKS.map(([a, op, b], i) => (
        <Column key={a} x={32 + (i % 4) * 150} y={36 + Math.floor(i / 4) * 128} top={`${a}`} op={op} bottom={`${b}`} result="   " />
      ))}
      <Task y={304} n={2}>Koje cifre nedostaju? Upiši ih u prazna polja.</Task>
      {COLUMN_PUZZLES.map(([top, op, bottom, result], i) => (
        <Column key={top} x={32 + i * 150} y={328} top={top} op={op} bottom={bottom} result={result} />
      ))}
      <Task y={458} n={3}>Riješi zadatak i provjeri ga suprotnom računskom operacijom.</Task>
      <Txt x={0} y={488}>U školskoj biblioteci je 648 knjiga. Učenici su posudili 175 knjiga, a vratili 89.</Txt>
      <Txt x={0} y={510}>Koliko knjiga je sada u biblioteci?</Txt>
      <Txt x={0} y={548}>Račun:</Txt>
      <Rule x1={60} y={556} />
      <Txt x={0} y={584}>Provjera:</Txt>
      <Rule x1={74} y={592} />
      <Txt x={0} y={620}>Odgovor:</Txt>
      <Rule x1={74} y={628} />
    </Page>
  );
}

// ---------- brojevni nizovi ----------

const SEQUENCES: number[][] = [[3, 6, 9, 12], [17, 27, 37, 47], [60, 55, 50, 45], [40, 36, 32, 28], [1, 2, 4, 8], [25, 50, 75, 100], [1, 2, 4, 7], [2, 4, 7, 9]];

function NumberPatterns() {
  return (
    <Page height={640}>
      <Task y={12} n={1}>Otkrij pravilo, nastavi niz i zapiši pravilo.</Task>
      {SEQUENCES.map((seq, r) => {
        const y = 52 + r * 50;
        return (
          <g key={seq.join()}>
            <line x1={20} x2={370} y1={y} y2={y} stroke={TRACE_GRAY} strokeWidth="2" />
            {Array.from({ length: 8 }, (_, i) => (
              <g key={i}>
                <circle cx={22 + i * 50} cy={y} r="19" fill="#fff" stroke={INK} strokeWidth="1.8" strokeDasharray={i < 4 ? undefined : '4 4'} />
                {i < 4 && <Txt x={22 + i * 50} y={y} anchor="middle" size={15} weight={700}>{seq[i]}</Txt>}
              </g>
            ))}
            <Txt x={406} y={y} size={13}>Pravilo:</Txt>
            <Rule x1={458} y={y + 8} />
          </g>
        );
      })}
      <Task y={462} n={2}>U svakom nizu jedan broj je pogrešan. Precrtaj ga i napiši tačan.</Task>
      {['4,  8,  12,  17,  20,  24', '90,  80,  70,  65,  50,  40'].map((s, i) => (
        <g key={s}>
          <Txt x={10} y={496 + i * 32} size={16}>{s}</Txt>
          <Txt x={330} y={496 + i * 32}>Tačan broj: _______</Txt>
        </g>
      ))}
      <Task y={570} n={3}>Smisli svoj niz i daj ga drugu da ga nastavi.</Task>
      {Array.from({ length: 8 }, (_, i) => (
        <Cell key={i} x={2 + i * 75} y={590} w={62} h={40} />
      ))}
    </Page>
  );
}

// ---------- dijeljenje sa ostatkom ----------

export const REMAINDERS: [number, number][] = [[14, 4], [17, 5], [11, 3], [13, 6], [19, 4], [16, 7]];
export const REMAINDER_DRILLS: [number, number][] = [[23, 5], [31, 4], [29, 3], [47, 6], [38, 7], [50, 8], [65, 9], [44, 5], [58, 7]];

function Remainders() {
  return (
    <Page height={650}>
      <Task y={12} n={1}>Zaokruži jednake grupe. Koliko je grupa i koliko tačkica ostaje?</Task>
      {REMAINDERS.map(([a, b], i) => {
        const x = 1 + (i % 3) * 203;
        const y = 32 + Math.floor(i / 3) * 140;
        return (
          <g key={a}>
            <Cell x={x} y={y} w={192} h={130} r={10} />
            <Txt x={x + 96} y={y + 17} anchor="middle" size={13} weight={700}>grupe po {b}</Txt>
            {Array.from({ length: a }, (_, k) => (
              <circle key={k} cx={x + 27 + (k % 7) * 23} cy={y + 43 + Math.floor(k / 7) * 22} r="6.5" fill={INK} />
            ))}
            <Txt x={x + 96} y={y + 113} anchor="middle" size={14}>{a} : {b} = ___  (ost. ___)</Txt>
          </g>
        );
      })}
      <Task y={334} n={2}>Izračunaj. Ostatak je uvijek manji od djelioca.</Task>
      {REMAINDER_DRILLS.map(([a, b], i) => (
        <Txt key={a} x={6 + (i % 3) * 203} y={366 + Math.floor(i / 3) * 34} size={15.5}>{a} : {b} = ___  (ost. ___)</Txt>
      ))}
      <Task y={478} n={3}>Razmisli šta znači ostatak u ovim zadacima.</Task>
      <Txt x={0} y={508}>a) 27 učenika ide na izlet čamcima. U jedan čamac staje 6 učenika.</Txt>
      <Txt x={16} y={530}>Koliko čamaca je potrebno da svi stignu?</Txt>
      <Rule x1={310} y={538} />
      <Txt x={0} y={564}>b) Baka ima 35 jaja. U jednu kutiju staje 10 jaja.</Txt>
      <Txt x={16} y={586}>Koliko punih kutija može napuniti?</Txt>
      <Rule x1={310} y={594} />
      <Txt x={0} y={622}>Zašto u prvom zadatku dodajemo još jedan?</Txt>
      <Rule x1={310} y={630} />
    </Page>
  );
}

// ---------- koordinatna mreža ----------

export const MAP_ITEMS: [LucideIcon, string, number, number][] = [[House, 'kuća', 2, 3], [Apple, 'jabuka', 5, 6], [Cat, 'mačka', 7, 1], [Fish, 'riba', 9, 4], [Star, 'zvijezda', 1, 6], [Flower2, 'cvijet', 4, 2], [Car, 'auto', 6, 4], [Bird, 'ptica', 8, 6]];
const PLOT = [[2, 1], [8, 1], [8, 5], [5, 8], [2, 5], [2, 1]];

function CoordinateGrid({ x, y, cols, rows, cell }: { x: number; y: number; cols: number; rows: number; cell: number }) {
  return (
    <>
      <Grid x={x} y={y - rows * cell} cols={cols} rows={rows} cell={cell} />
      <path d={`M${x} ${y - rows * cell}V${y}H${x + cols * cell}`} fill="none" stroke={INK} strokeWidth="2.2" />
      {Array.from({ length: cols + 1 }, (_, i) => <Txt key={`x${i}`} x={x + i * cell} y={y + 13} anchor="middle" size={12}>{i}</Txt>)}
      {Array.from({ length: rows }, (_, i) => <Txt key={`y${i}`} x={x - 11} y={y - (i + 1) * cell} anchor="middle" size={12}>{i + 1}</Txt>)}
    </>
  );
}

function Coordinates() {
  return (
    <Page height={650}>
      <Task y={12} n={1}>Gdje se nalazi? Prvo idi desno, pa gore. Kuća je na (2, 3).</Task>
      <CoordinateGrid x={24} y={282} cols={10} rows={7} cell={35} />
      {MAP_ITEMS.map(([Icon, name, x, y]) => (
        <g key={name}>
          <circle cx={24 + x * 35} cy={282 - y * 35} r="14" fill="#fff" />
          <Pic Icon={Icon} x={24 + x * 35} y={282 - y * 35} size={24} />
        </g>
      ))}
      {MAP_ITEMS.map(([Icon, name, x, y], i) => (
        <g key={name}>
          <Pic Icon={Icon} x={418} y={52 + i * 31} size={20} />
          <Txt x={438} y={52 + i * 31}>{name}</Txt>
          <Txt x={594} y={52 + i * 31} anchor="end" size={15}>{i === 0 ? `(  ${x} ,  ${y}  )` : '( ___ , ___ )'}</Txt>
        </g>
      ))}
      <Task y={330} n={2}>Označi tačke i spoji ih redom. Šta si nacrtao?</Task>
      <CoordinateGrid x={24} y={630} cols={10} rows={9} cell={31} />
      {PLOT.map(([x, y], i) => (
        <Txt key={i} x={390 + (i % 2) * 100} y={370 + Math.floor(i / 2) * 32} size={17} weight={600}>({x}, {y})</Txt>
      ))}
      <Txt x={390} y={478}>Nacrtao sam:</Txt>
      <Rule x1={390} y={510} />
      <Txt x={390} y={544}>Dodaj prozor i zapiši</Txt>
      <Txt x={390} y={564}>gdje su njegovi uglovi:</Txt>
      <Rules x1={390} y={596} n={2} />
    </Page>
  );
}

export const mathSheets = {
  mathTensOnes: () => [<TensOnes key="s" />],
  mathColorResult: () => [<ColorResult key="s" />],
  mathMagicSquares: () => [<MagicSquares key="s" />],
  mathPerimeterArea: () => [<PerimeterArea key="s" />],
  mathMeasuring: () => [<Measuring key="s" />],
  mathBarChart: () => [<BarChart key="s" />],
  mathColumn: () => [<ColumnMath key="s" />],
  mathNumberPatterns: () => [<NumberPatterns key="s" />],
  mathRemainders: () => [<Remainders key="s" />],
  mathCoordinates: () => [<Coordinates key="s" />],
} satisfies Record<string, () => ReactNode[]>;
