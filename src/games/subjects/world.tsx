// Svijet oko nas (Moja okolina / Priroda i društvo), 1–4. razred: deset listova.
import { worldPracticeSheets } from './worldPractice';
import type { ReactNode } from 'react';
import {
  Apple, Bell, Bird, Bug, Cat, Cloud, CloudRain, CloudSun, Droplets, Ear, Eye, Fish, Flower2, Hand, House, IceCreamCone, Library, Moon, Mountain,
  Rabbit, School, Snowflake, Store, Sun, Thermometer, TreePine, Trees, Wind, type LucideIcon,
} from 'lucide-react';
import { Cell, Divider, Grid, INK, MUTED, Page, Pic, Rule, Rules, Task, Txt, polar } from '../sheetParts';

const line = { fill: 'none', stroke: INK, strokeWidth: 2.2, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;
const shape = { ...line, fill: '#fff' } as const;

// Kružić sa brojem, za obilježavanje dijelova crteža.
function Num({ x, y, n }: { x: number; y: number; n: number }) {
  return (
    <>
      <circle cx={x} cy={y} r="11" fill="#fff" stroke={INK} strokeWidth="1.8" />
      <Txt x={x} y={y} anchor="middle" size={13} weight={700}>{n}</Txt>
    </>
  );
}

function Table({ x, y, cols, rows, h }: { x: number; y: number; cols: number[]; rows: number; h: number }) {
  const w = cols.reduce((a, b) => a + b, 0);
  let d = '';
  for (let r = 0; r <= rows; r++) d += `M${x} ${y + r * h}h${w}`;
  let cx = x;
  for (const c of [0, ...cols]) {
    cx += c;
    d += `M${cx} ${y}v${rows * h}`;
  }
  return <path d={d} fill="none" stroke={INK} strokeWidth="1.4" />;
}

// ---------- čula ----------

const nose = <path d="M3 -20C3 -6 -14 6 -12 14C-10 21 -3 18 0 16C6 22 14 18 14 11C14 6 10 4 9 0" {...line} />;
const tongue = <path d="M-20 -8Q0 -22 20 -8Q0 2 -20 -8zM-10 -4V10Q0 26 10 10V-4M0 0V12" {...shape} />;
const icon = (Icon: LucideIcon) => <Icon x={-20} y={-20} width={40} height={40} color={INK} strokeWidth={1.8} />;
const SENSES: [ReactNode, string][] = [[icon(Eye), 'DODIR'], [icon(Ear), 'UKUS'], [nose, 'VID'], [tongue, 'SLUH'], [icon(Hand), 'MIRIS']];
const SENSE_ITEMS: [LucideIcon, string][] = [[Apple, 'jabuka'], [Bell, 'zvono'], [Flower2, 'cvijet'], [IceCreamCone, 'sladoled'], [Cat, 'mačka']];

function Senses() {
  return (
    <Page height={650}>
      <Task y={12} n={1}>Spoji dio tijela sa čulom.</Task>
      {SENSES.map(([pic, name], i) => {
        const y = 54 + i * 48;
        return (
          <g key={name}>
            <g transform={`translate(110 ${y}) scale(.95)`}>{pic}</g>
            <circle cx={160} cy={y} r="4.5" fill={INK} />
            <circle cx={420} cy={y} r="4.5" fill={INK} />
            <Txt x={438} y={y} size={17} weight={700}>{name}</Txt>
          </g>
        );
      })}
      <Task y={300} n={2}>Kojim čulima ga upoznaješ? Stavi znak × (može i više).</Task>
      <Table x={2} y={318} cols={[156, 88, 88, 88, 88, 88]} rows={6} h={32} />
      {['vid', 'sluh', 'miris', 'ukus', 'dodir'].map((s, i) => <Txt key={s} x={202 + i * 88} y={334} anchor="middle" weight={700}>{s}</Txt>)}
      {SENSE_ITEMS.map(([Icon, name], i) => (
        <g key={name}>
          <Pic Icon={Icon} x={24} y={366 + i * 32} size={22} />
          <Txt x={46} y={366 + i * 32}>{name}</Txt>
        </g>
      ))}
      <Task y={544} n={3}>Zatvori oči na jedan minut, pa zapiši šta si primijetio.</Task>
      {[['Čuo sam:', 6], ['Mirisalo je na:', 306]].map(([s, x]) => (
        <g key={s}>
          <Txt x={Number(x)} y={574}>{s}</Txt>
          <Rules x1={Number(x)} x2={Number(x) + 286} y={606} n={2} gap={32} />
        </g>
      ))}
    </Page>
  );
}

// ---------- moje tijelo ----------

// Broj dijela, tačka na tijelu, strana na kojoj je linija za upis.
const BODY: [number, number, number, 'l' | 'r'][] = [[1, 272, 52, 'l'], [2, 306, 106, 'r'], [3, 262, 128, 'l'], [4, 372, 172, 'r'], [5, 300, 200, 'l'], [6, 396, 206, 'r'], [7, 280, 306, 'l'], [8, 334, 370, 'r']];
const BODY_WORDS = ['glava', 'vrat', 'rame', 'lakat', 'stomak', 'šaka', 'koljeno', 'stopalo'];

function Body() {
  return (
    <Page height={650}>
      <Task y={12} n={1}>Upiši nazive dijelova tijela na linije.</Task>
      <g>
        <path d="M268 120Q300 108 332 120L382 172L404 200Q412 210 404 216Q394 220 388 210L362 188L330 160V250H270V160L238 188L212 210Q206 220 196 216Q188 210 196 200L218 172z" {...shape} />
        <path d="M270 250H330L326 306V360H342Q350 370 340 374H306V310L300 280L294 310V374H260Q250 370 258 360H274V306z" {...shape} />
        <path d="M290 96V114Q300 120 310 114V96" {...shape} />
        <ellipse cx="300" cy="66" rx="34" ry="38" {...shape} />
        <path d="M266 62Q262 24 300 24Q338 24 334 62Q322 40 300 44Q278 40 266 62z" fill={INK} />
        <path d="M288 66h.1M312 66h.1" {...line} strokeWidth={6} />
        <path d="M288 84q12 10 24 0M300 70v6" {...line} />
        <path d="M270 250H330M300 250V282M222 176L240 190M378 176L360 190" {...line} strokeWidth={1.6} />
      </g>
      {BODY.map(([n, x, y, side]) => (
        <g key={n}>
          <path d={side === 'l' ? `M176 ${y}H${x}` : `M${x} ${y}H424`} stroke={MUTED} strokeWidth="1.4" />
          <circle cx={x} cy={y} r="3.5" fill={INK} />
          <Num x={side === 'l' ? 166 : 434} y={y} n={n} />
          <Rule x1={side === 'l' ? 6 : 452} x2={side === 'l' ? 148 : 596} y={y + 9} />
        </g>
      ))}
      {BODY_WORDS.map((w, i) => (
        <g key={w}>
          <Cell x={2 + i * 75} y={396} w={70} h={28} r={14} dash />
          <Txt x={37 + i * 75} y={410.5} anchor="middle" size={13}>{w}</Txt>
        </g>
      ))}
      <Task y={452} n={2}>Koji dio tijela ti pomaže u tome?</Task>
      {['Hodam i skačem pomoću', 'Pišem i crtam pomoću', 'Dišem pomoću', 'Hranu žvaćem pomoću'].map((s, i) => {
        const x = (i % 2) * 306;
        const y = 484 + Math.floor(i / 2) * 34;
        return (
          <g key={s}>
            <Txt x={x + 4} y={y} size={13.5}>{s}</Txt>
            <Rule x1={x + 170} x2={x + 290} y={y + 8} />
          </g>
        );
      })}
      <Task y={556} n={3}>Kako čuvam svoje zdravlje? Napiši tri stvari koje radiš svakog dana.</Task>
      <Rules y={586} n={3} gap={28} />
    </Page>
  );
}

// ---------- dijelovi biljke ----------

const PLANT_ROLES = [['korijen', 'privlači pčele i leptire'], ['stabljika', 'upija vodu i drži biljku u zemlji'], ['list', 'iz njega raste nova biljka'], ['cvijet', 'nosi vodu do listova i cvijeta'], ['sjeme', 'uz pomoć svjetlosti pravi hranu']];

function PlantParts() {
  return (
    <Page height={650}>
      <Task y={12} n={1}>Upiši nazive dijelova biljke, pa oboji crtež.</Task>
      <path d="M294 130C300 190 292 230 297 276H309C306 230 312 190 306 130z" {...shape} />
      <path d="M298 216C262 226 226 210 212 178C252 172 288 184 298 216zM212 178Q258 190 298 216" {...shape} />
      <path d="M306 190C336 196 372 178 384 148C346 144 314 158 306 190zM384 148Q340 162 306 190" {...shape} />
      {Array.from({ length: 10 }, (_, i) => {
        const [x, y] = polar(300, 92, 40, i * 36);
        return <ellipse key={i} cx={x} cy={y} rx="12" ry="24" transform={`rotate(${i * 36} ${x} ${y})`} {...shape} />;
      })}
      <circle cx="300" cy="92" r="24" {...shape} />
      <path d="M288 84h.1M300 80h.1M312 84h.1M286 96h.1M300 94h.1M314 96h.1M294 106h.1M306 106h.1" {...line} strokeWidth={4} />
      <path d="M160 276Q230 268 300 276T440 276" {...line} strokeWidth={2.8} />
      <path d="M303 276C304 300 302 326 303 350M303 288Q280 300 264 326M303 300Q326 308 342 334M303 314Q290 326 286 344M303 318Q314 330 318 346M280 304Q268 306 256 304M328 314Q342 314 352 310" {...line} />
      {([[1, 336, 78, 'r'], [2, 300, 156, 'l'], [3, 352, 162, 'r'], [4, 284, 318, 'l']] as const).map(([n, x, y, side]) => (
        <g key={n}>
          <path d={side === 'l' ? `M172 ${y}H${x}` : `M${x} ${y}H434`} stroke={MUTED} strokeWidth="1.4" />
          <Num x={side === 'l' ? 162 : 444} y={y} n={n} />
          <Rule x1={side === 'l' ? 4 : 462} x2={side === 'l' ? 144 : 598} y={y + 9} />
        </g>
      ))}
      <Task y={384} n={2}>Spoji dio biljke sa njegovim zadatkom.</Task>
      {PLANT_ROLES.map(([part, role], i) => (
        <g key={part}>
          <Txt x={6} y={416 + i * 30} size={15} weight={700}>{part}</Txt>
          <circle cx={104} cy={416 + i * 30} r="4" fill={INK} />
          <circle cx={318} cy={416 + i * 30} r="4" fill={INK} />
          <Txt x={332} y={416 + i * 30}>{role}</Txt>
        </g>
      ))}
      <Task y={574} n={3}>Koje dijelove biljaka jedemo? Upiši po jedan primjer.</Task>
      {['korijen', 'list', 'plod', 'sjeme'].map((s, i) => (
        <g key={s}>
          <Txt x={4 + i * 151} y={604}>{s}:</Txt>
          <Rule x1={4 + i * 151} x2={140 + i * 151} y={638} />
        </g>
      ))}
    </Page>
  );
}

// ---------- od sjemena do biljke ----------

const soil = <path d="M10 84H132" {...line} strokeWidth={2.6} />;
// Slike su namjerno izmiješane: 3, 1, 4, 2.
const GROWTH: ReactNode[] = [
  <g key="a">{soil}<path d="M71 84V52M71 58C58 58 50 50 48 40C62 40 70 46 71 58C72 46 82 40 94 40C92 50 84 58 71 58zM71 84V108M71 94l-12 14M71 94l12 14" {...shape} /></g>,
  <g key="b">{soil}<path d="M60 102C56 92 68 88 76 92C88 90 90 104 80 108C72 112 62 110 60 102z" {...shape} /></g>,
  <g key="c">{soil}<path d="M71 84V22M71 70C56 70 46 62 44 50C60 50 70 58 71 70C72 58 84 50 98 50C96 62 86 70 71 70zM71 44C60 44 52 38 50 28C62 28 70 34 71 44C72 34 82 28 92 28C90 38 82 44 71 44zM71 84V112M71 92l-18 18M71 92l18 18M71 100l-8 14M71 100l8 14" {...shape} /></g>,
  <g key="d">{soil}<path d="M60 102C56 92 68 88 76 92C88 90 90 104 80 108C72 112 62 110 60 102zM68 90Q62 76 72 74M74 109q2 6 -2 10" {...shape} /></g>,
];

function PlantGrowth() {
  return (
    <Page height={650}>
      <Task y={12} n={1}>Poredaj slike brojevima od 1 do 4: kako raste pasulj?</Task>
      {GROWTH.map((pic, i) => (
        <g key={i} transform={`translate(${2 + i * 151} 30)`}>
          <Cell x={0} y={0} w={142} h={128} r={10} />
          {pic}
          <circle cx="71" cy="148" r="14" {...shape} strokeWidth={1.8} />
        </g>
      ))}
      <Task y={222} n={2}>Ogled: stavi zrno pasulja na vlažnu vatu u čašu i prati ga dvije sedmice.</Task>
      <Table x={2} y={240} cols={[80, 90, 210, 216]} rows={6} h={42} />
      {['Dan', 'Visina', 'Šta vidim', 'Crtež'].map((s, i) => <Txt key={s} x={[42, 127, 277, 490][i]} y={261} anchor="middle" weight={700}>{s}</Txt>)}
      {[1, 4, 7, 10, 14].map((d, i) => (
        <g key={d}>
          <Txt x={42} y={303 + i * 42} anchor="middle" size={15} weight={600}>{d}.</Txt>
          <Txt x={160} y={303 + i * 42} anchor="end" size={13}>cm</Txt>
        </g>
      ))}
      <Task y={522} n={3}>Zaključi iz svog ogleda.</Task>
      {['Biljci za rast treba:', 'Prvo je izrastao:', 'Iznenadilo me je:'].map((s, i) => (
        <g key={s}>
          <Txt x={4} y={554 + i * 36}>{s}</Txt>
          <Rule x1={150} y={562 + i * 36} />
        </g>
      ))}
    </Page>
  );
}

// ---------- životinje i mladunci ----------

export const YOUNG = [['krava', 'tele'], ['ovca', 'jagnje'], ['kokoš', 'pile'], ['konj', 'ždrijebe'], ['koza', 'jare'], ['pas', 'štene'], ['svinja', 'prase']];
const YOUNG_ORDER = [2, 5, 0, 6, 4, 1, 3];
const HABITATS = ['vuk', 'kokoš', 'lisica', 'krava', 'jež', 'medvjed', 'koza', 'vjeverica', 'ovca', 'sova'];

function AnimalYoung() {
  return (
    <Page height={650}>
      <Task y={12} n={1}>Spoji životinju sa njenim mladunčetom.</Task>
      {YOUNG.map(([name], i) => (
        <g key={name}>
          <Txt x={180} y={44 + i * 34} anchor="end" size={17} weight={600}>{name}</Txt>
          <circle cx={198} cy={44 + i * 34} r="4.5" fill={INK} />
          <circle cx={402} cy={44 + i * 34} r="4.5" fill={INK} />
          <Txt x={420} y={44 + i * 34} size={17} weight={600}>{YOUNG[YOUNG_ORDER[i]][1]}</Txt>
        </g>
      ))}
      <Task y={290} n={2}>Domaća ili divlja? Upiši životinje u pravu kolonu.</Task>
      {[0, 1].map((r) => <Txt key={r} x={300} y={316 + r * 22} anchor="middle" size={15}>{HABITATS.slice(r * 5, r * 5 + 5).join('  ·  ')}</Txt>)}
      {([['DOMAĆE', House], ['DIVLJE', Trees]] as const).map(([s, Icon], i) => (
        <g key={s}>
          <Cell x={2 + i * 304} y={356} w={292} h={186} r={10} />
          <Pic Icon={Icon} x={30 + i * 304} y={376} size={26} />
          <Txt x={148 + i * 304} y={376} anchor="middle" size={15} weight={700}>{s}</Txt>
          <Rules x1={20 + i * 304} x2={278 + i * 304} y={414} n={i ? 6 : 4} gap={i ? 23 : 32} />
        </g>
      ))}
      <Task y={570} n={3}>Šta nam daju domaće životinje? Izaberi dvije i napiši.</Task>
      <Rules y={604} n={2} gap={34} />
    </Page>
  );
}

// ---------- živa i neživa priroda ----------

const NATURE: [LucideIcon, string][] = [[Cat, 'mačka'], [Sun, 'sunce'], [Flower2, 'cvijet'], [Mountain, 'stijena'], [Bird, 'ptica'], [Cloud, 'oblak'], [TreePine, 'jela'], [Droplets, 'voda'], [Fish, 'riba'], [Moon, 'Mjesec'], [Bug, 'bubamara'], [Snowflake, 'snijeg']];

function LivingNature() {
  return (
    <Page height={650}>
      <Task y={12} n={1}>Oboji okvir: živa bića zeleno, a neživu prirodu plavo.</Task>
      {NATURE.map(([Icon, name], i) => {
        const x = 2 + (i % 4) * 151;
        const y = 32 + Math.floor(i / 4) * 106;
        return (
          <g key={name}>
            <rect x={x} y={y} width="142" height="98" rx="12" fill="#fff" stroke={INK} strokeWidth="1.6" />
            <rect x={x + 8} y={y + 8} width="126" height="82" rx="7" fill="#fff" stroke={INK} strokeWidth="1.3" />
            <Pic Icon={Icon} x={x + 71} y={y + 38} size={42} />
            <Txt x={x + 71} y={y + 76} anchor="middle" size={13} weight={600}>{name}</Txt>
          </g>
        );
      })}
      <Task y={370} n={2}>Šta je zajedničko svim živim bićima? Zaokruži tačne odgovore.</Task>
      {['rastu', 'imaju četiri noge', 'hrane se', 'dišu', 'lete', 'razmnožavaju se'].map((s, i) => (
        <g key={s}>
          <Cell x={2 + (i % 3) * 202} y={388 + Math.floor(i / 3) * 42} w={192} h={34} r={17} dash />
          <Txt x={98 + (i % 3) * 202} y={405.5 + Math.floor(i / 3) * 42} anchor="middle" weight={600}>{s}</Txt>
        </g>
      ))}
      <Task y={498} n={3}>Izađi u dvorište ili pogledaj kroz prozor i zapiši.</Task>
      {['Živo biće koje vidim:', 'Neživo koje vidim:', 'Živom biću treba od nežive prirode:'].map((s, i) => (
        <g key={s}>
          <Txt x={4} y={532 + i * 36}>{s}</Txt>
          <Rule x1={i === 2 ? 254 : 160} y={540 + i * 36} />
        </g>
      ))}
    </Page>
  );
}

// ---------- kruženje vode ----------

const WATER_WORDS = ['kiša i snijeg', 'isparavanje', 'rijeka vraća vodu', 'nastaju oblaci'];

function WaterCycle() {
  return (
    <Page height={650}>
      <Task y={12} n={1}>Prati strelice. Uz svaki broj upiši šta se događa, pa oboji crtež.</Task>
      <rect x="1" y="30" width="598" height="290" rx="12" {...shape} />
      <path d="M1 250L96 122L150 186L206 104L330 262V308H13Q1 308 1 296z" {...shape} />
      <path d="M70 157L96 122L122 153L108 150L96 162L84 150zM180 142L206 104L232 138L216 134L204 148L194 134z" {...shape} />
      <path d="M206 170C196 200 232 208 226 232C222 254 290 258 330 280L340 262C300 252 262 246 262 230C262 206 222 196 218 170z" {...shape} />
      <path d="M300 262Q312 252 324 262T350 262T376 262T402 262T428 262T454 262T480 262T506 262T532 262T558 262T599 258V308Q599 320 587 320H13Q1 320 1 308Q180 316 300 262z" {...shape} />
      <path d="M380 288q10 -8 20 0t20 0M470 300q10 -8 20 0t20 0M300 304q10 -8 20 0t20 0" {...line} strokeWidth={1.6} />
      <circle cx="540" cy="84" r="26" {...shape} />
      {Array.from({ length: 10 }, (_, i) => {
        const [x1, y1] = polar(540, 84, 32, i * 36);
        const [x2, y2] = polar(540, 84, 42, i * 36);
        return <path key={i} d={`M${x1} ${y1}L${x2} ${y2}`} {...line} />;
      })}
      <path d="M340 100c-14 -26 22 -40 36 -20c12 -24 52 -14 46 10c22 0 22 28 0 28h-76c-22 0 -24 -18 -6 -18z" {...shape} />
      <path d="M150 74c-10 -20 18 -30 28 -14c10 -18 40 -10 36 8c16 0 16 22 0 22h-60c-18 0 -18 -14 -4 -16z" {...shape} />
      <path d="M150 104l-5 12M170 104l-5 12M190 100l-5 12" {...line} />
      <path d="M470 244q-10 -18 0 -36t0 -36M498 244q-10 -18 0 -36t0 -36M463 180l7 -10l8 9M491 180l7 -10l8 9" {...line} strokeWidth={2.4} />
      <path d="M328 82Q280 62 232 74M242 65l-11 9l13 7" {...line} strokeWidth={2.4} />
      <Num x={526} y={206} n={1} />
      <Num x={382} y={140} n={2} />
      <Num x={128} y={104} n={3} />
      <Num x={286} y={226} n={4} />
      {WATER_WORDS.map((w, i) => (
        <g key={w}>
          <Cell x={2 + i * 151} y={334} w={142} h={30} r={15} dash />
          <Txt x={73 + i * 151} y={349.5} anchor="middle" size={13}>{w}</Txt>
        </g>
      ))}
      {[1, 2, 3, 4].map((n, i) => {
        const x = (i % 2) * 306;
        const y = 392 + Math.floor(i / 2) * 36;
        return (
          <g key={n}>
            <Num x={x + 14} y={y} n={n} />
            <Rule x1={x + 34} x2={x + 290} y={y + 9} />
          </g>
        );
      })}
      <Task y={464} n={2}>U kom stanju je voda: tečno, čvrsto ili gasovito?</Task>
      {['kiša', 'led', 'vodena para', 'rijeka', 'snijeg', 'rosa'].map((s, i) => {
        const x = (i % 3) * 202;
        const y = 494 + Math.floor(i / 3) * 34;
        return (
          <g key={s}>
            <Txt x={x + 4} y={y}>{s} –</Txt>
            <Rule x1={x + 106} x2={x + 194} y={y + 8} />
          </g>
        );
      })}
      <Task y={564} n={3}>Kako ti možeš da štediš vodu? Napiši dva načina.</Task>
      <Rules y={600} n={2} gap={34} />
    </Page>
  );
}

// ---------- dnevnik vremena ----------

const WEATHER: [LucideIcon, string][] = [[Sun, 'sunčano'], [CloudSun, 'djelimično'], [Cloud, 'oblačno'], [CloudRain, 'kiša'], [Snowflake, 'snijeg'], [Wind, 'vjetar']];
const WEEK = ['ponedjeljak', 'utorak', 'srijeda', 'četvrtak', 'petak', 'subota', 'nedjelja'];

function WeatherDiary() {
  return (
    <Page height={650}>
      <Txt x={0} y={10} weight={700}>Znakovi za vrijeme:</Txt>
      {WEATHER.map(([Icon, name], i) => (
        <g key={name}>
          <Pic Icon={Icon} x={50 + i * 100} y={42} size={32} />
          <Txt x={50 + i * 100} y={70} anchor="middle" size={12.5}>{name}</Txt>
        </g>
      ))}
      <Task y={102} n={1}>Svakog dana u isto vrijeme pogledaj napolje i popuni jedan red.</Task>
      <Table x={2} y={120} cols={[116, 130, 120, 230]} rows={8} h={40} />
      {['Dan', 'Vrijeme (crtež)', 'Temperatura', 'Šta sam obukao'].map((s, i) => <Txt key={s} x={[60, 183, 308, 483][i]} y={140} anchor="middle" size={13} weight={700}>{s}</Txt>)}
      {WEEK.map((d, i) => (
        <g key={d}>
          <Txt x={12} y={180 + i * 40}>{d}</Txt>
          <Txt x={350} y={180 + i * 40} anchor="end" size={14}>°C</Txt>
        </g>
      ))}
      <Task y={468} n={2}>Pogledaj tabelu i zaključi.</Task>
      {['Najtopliji dan bio je', 'Najhladniji dan bio je', 'Koliko dana je padala kiša ili snijeg?', 'Vrijeme koje se najčešće ponavljalo:'].map((s, i) => (
        <g key={s}>
          <Txt x={4} y={498 + i * 32}>{s}</Txt>
          <Rule x1={264} x2={490} y={506 + i * 32} />
        </g>
      ))}
      <Pic Icon={Thermometer} x={548} y={546} size={86} />
      <Txt x={0} y={632} weight={700}>Moja prognoza za sutra:</Txt>
      <Rule x1={180} y={640} />
    </Page>
  );
}

// ---------- strane svijeta ----------

const TOWN: [LucideIcon, string, number, number][] = [[School, 'škola', 2, 2], [Trees, 'park', 2, 0], [Store, 'prodavnica', 4, 2], [House, 'Lukina kuća', 2, 4], [Library, 'biblioteka', 0, 2], [Mountain, 'brdo', 4, 0], [Fish, 'jezero', 0, 4], [Rabbit, 'farma', 4, 4]];
const COMPASS_ROWS = ['Sjeverno od škole je', 'Istočno od škole je', 'Južno od škole je', 'Zapadno od škole je', 'Sjeveroistočno od škole je'];

function Compass() {
  const c = 62;
  return (
    <Page height={650}>
      <Task y={12} n={1}>Upiši strane svijeta: I (istok), J (jug) i Z (zapad).</Task>
      <circle cx="110" cy="136" r="66" {...shape} />
      <path d="M110 78L122 136L110 194L98 136z" {...shape} />
      <path d="M52 136L110 124L168 136L110 148z" {...shape} />
      <path d="M110 78L122 136H98z" fill={INK} />
      <Txt x={110} y={56} anchor="middle" size={18} weight={700}>S</Txt>
      <Cell x={184} y={122} w={28} h={28} />
      <Cell x={96} y={208} w={28} h={28} />
      <Cell x={8} y={122} w={28} h={28} />
      {['Ujutro se okreni prema Suncu:', 'ispred tebe je istok,', 'iza tebe je zapad,', 'lijevo je sjever, a desno jug.'].map((s, i) => <Txt key={s} x={0} y={262 + i * 22} size={13.5}>{s}</Txt>)}
      <Txt x={0} y={356} size={13.5}>Sunce izlazi na</Txt>
      <Rule x1={108} x2={222} y={363} />
      <Txt x={0} y={386} size={13.5}>Sunce zalazi na</Txt>
      <Rule x1={108} x2={222} y={393} />
      <Grid x={264} y={40} cols={5} rows={5} cell={c} stroke={MUTED} />
      {TOWN.map(([Icon, name, x, y]) => (
        <g key={name}>
          <Pic Icon={Icon} x={264 + (x + 0.5) * c} y={40 + y * c + 25} size={32} />
          <Txt x={264 + (x + 0.5) * c} y={40 + y * c + 52} anchor="middle" size={name.length > 8 ? 9.5 : 11} weight={600}>{name}</Txt>
        </g>
      ))}
      <path d="M586 392V360M579 370l7 -11l7 11" {...line} />
      <Txt x={572} y={384} anchor="middle" size={14} weight={700}>S</Txt>
      <Divider y={414} />
      <Task y={436} n={2}>Pogledaj plan mjesta i dopuni.</Task>
      {COMPASS_ROWS.map((s, i) => {
        const x = (i % 2) * 306;
        const y = 468 + Math.floor(i / 2) * 32;
        return (
          <g key={s}>
            <Txt x={x + 4} y={y}>{s}</Txt>
            <Rule x1={x + (i === 4 ? 186 : 150)} x2={x + 290} y={y + 8} />
          </g>
        );
      })}
      <Task y={570} n={3}>Kreni od Lukine kuće: 2 polja na istok, pa 2 polja na sjever.</Task>
      <Txt x={4} y={600}>Stigao si kod:</Txt>
      <Rule x1={102} x2={280} y={608} />
      <Txt x={0} y={634}>Opiši svoj put od biblioteke do parka:</Txt>
      <Rule x1={266} y={642} />
    </Page>
  );
}

// ---------- pliva ili tone ----------

const FLOAT_ITEMS = ['kamenčić', 'drvena olovka', 'metalna spajalica', 'plastični čep', 'jabuka', 'novčić', 'gumica za brisanje', 'moj predmet:'];

function FloatSink() {
  return (
    <Page height={650}>
      <path d="M20 26V110Q20 124 34 124H206Q220 124 220 110V26" {...shape} strokeWidth={3} />
      <path d="M20 48q12 -9 25 0t25 0t25 0t25 0t25 0t25 0t25 0t25 0" {...line} />
      <path d="M94 42a26 26 0 0 1 52 0q-26 10 -52 0z" {...shape} />
      <path d="M150 120c-8 -20 20 -24 28 -12c12 0 10 12 4 12z" {...shape} />
      {['Potrebno: posuda sa vodom i predmeti iz tabele.', '1. Prvo pogodi: hoće li predmet plivati ili potonuti?', '2. Spusti ga polako u vodu i posmatraj.', '3. Zapiši rezultat i uporedi ga sa pretpostavkom.'].map((s, i) => <Txt key={s} x={244} y={32 + i * 27} size={13.5} weight={i ? 500 : 700}>{s}</Txt>)}
      <Task y={156} n={1}>Označi × u tabeli: prvo pretpostavku, a poslije ogleda rezultat.</Task>
      <Table x={2} y={174} cols={[196, 100, 100, 100, 100]} rows={10} h={30} />
      <rect x={3} y={175} width={194} height={58} fill="#fff" />
      <Txt x={100} y={204} anchor="middle" weight={700}>Predmet</Txt>
      <rect x={199} y={175} width={198} height={28} fill="#fff" />
      <rect x={399} y={175} width={198} height={28} fill="#fff" />
      <Txt x={298} y={189} anchor="middle" weight={700}>Pretpostavka</Txt>
      <Txt x={498} y={189} anchor="middle" weight={700}>Rezultat</Txt>
      {['pliva', 'tone', 'pliva', 'tone'].map((s, i) => <Txt key={i} x={248 + i * 100} y={219} anchor="middle" size={13}>{s}</Txt>)}
      {FLOAT_ITEMS.map((s, i) => <Txt key={s} x={12} y={249 + i * 30}>{s}</Txt>)}
      <Task y={504} n={2}>Razmisli o rezultatu.</Task>
      {['Koliko puta si tačno pogodio?', 'Šta te je iznenadilo?', 'Od čega su predmeti koji plivaju?'].map((s, i) => (
        <g key={s}>
          <Txt x={4} y={536 + i * 32}>{s}</Txt>
          <Rule x1={236} y={544 + i * 32} />
        </g>
      ))}
      <Txt x={0} y={634} weight={700}>Da li veliki predmeti uvijek tonu?</Txt>
      <Rule x1={250} y={642} />
    </Page>
  );
}

export const worldSheets = {
  ...worldPracticeSheets,
  worldSenses: () => [<Senses key="s" />],
  worldBody: () => [<Body key="s" />],
  worldPlantParts: () => [<PlantParts key="s" />],
  worldPlantGrowth: () => [<PlantGrowth key="s" />],
  worldAnimalYoung: () => [<AnimalYoung key="s" />],
  worldLivingNature: () => [<LivingNature key="s" />],
  worldWaterCycle: () => [<WaterCycle key="s" />],
  worldWeatherDiary: () => [<WeatherDiary key="s" />],
  worldCompass: () => [<Compass key="s" />],
  worldFloatSink: () => [<FloatSink key="s" />],
} satisfies Record<string, () => ReactNode[]>;
