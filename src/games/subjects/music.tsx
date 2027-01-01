// Muzička kultura, 1–5. razred: deset listova. Note, ključ i instrumenti su crtani u kodu, da ne zavise od fonta.
import { useContext, type ReactNode } from 'react';
import { Bell, Bird, Car, Cat, Clock, Drum, Guitar, Leaf, Piano, Plane, Snowflake, Volume2, type LucideIcon } from 'lucide-react';
import { Cell, Divider, Grid, INK, MUTED, Page, Pic, Rule, Rules, SheetTranslationContext, Task, TRACE_GRAY, Txt, randInt, seeded } from '../sheetParts';
import { translateText } from '../../i18n/subjectText/types';

const line = { fill: 'none', stroke: INK, strokeWidth: 2.2, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;
const shape = { ...line, fill: '#fff' } as const;

// Tonovi od C1 do C2: naziv slovom i solmizacijom.
export const TONES = [['C', 'do'], ['D', 're'], ['E', 'mi'], ['F', 'fa'], ['G', 'sol'], ['A', 'la'], ['H', 'si'], ['C', 'do']];

// `y` je gornja linija, `gap` razmak među linijama.
export function Staff({ x = 0, y, w = 600, gap = 12 }: { x?: number; y: number; w?: number; gap?: number }) {
  return <path d={[0, 1, 2, 3, 4].map((i) => `M${x} ${y + i * gap}h${w}`).join('')} stroke={INK} strokeWidth="1.3" />;
}

// Violinski ključ; spirala obavija drugu liniju odozdo (ton G). Mjere su za razmak 10.
const CLEF = 'M2 6C-5 6 -6 -5 3 -6C13 -7 15 9 2 11C-13 12 -17 -5 -7 -16C2 -26 10 -32 8 -43C6 -51 -1 -46 -2 -37C-3 -26 3 -6 6 18C7 29 -6 30 -7 22';

export function Clef({ x, y, gap = 12, stroke = INK, width = 2.6, dash }: { x: number; y: number; gap?: number; stroke?: string; width?: number; dash?: string }) {
  return <path d={CLEF} transform={`translate(${x} ${y + 3 * gap}) scale(${gap / 10})`} fill="none" stroke={stroke} strokeWidth={width} strokeDasharray={dash} strokeLinecap="round" vectorEffect="non-scaling-stroke" />;
}

type Value = 'whole' | 'half' | 'quarter' | 'eighth';

// Glava note je na (x, y); vrat ide gore, a od treće linije naviše dolje.
export function NoteAt({ x, y, value = 'quarter', gap = 12, down = false }: { x: number; y: number; value?: Value; gap?: number; down?: boolean }) {
  const rx = gap * 0.62;
  const sx = down ? x - rx + 1 : x + rx - 1;
  const end = y + (down ? 1 : -1) * gap * 3;
  return (
    <>
      <ellipse cx={x} cy={y} rx={rx} ry={gap * 0.43} transform={`rotate(-18 ${x} ${y})`} fill={value === 'whole' || value === 'half' ? '#fff' : INK} stroke={INK} strokeWidth="2.2" />
      {value !== 'whole' && <path d={`M${sx} ${y}V${end}`} {...line} strokeWidth={2} />}
      {value === 'eighth' && <path d={`M${sx} ${end}q2 ${down ? -9 : 9} 10 ${down ? -14 : 14}`} {...line} strokeWidth={3} />}
    </>
  );
}

// Nota na linijskom sistemu; tone 0 = C1 (ispod linija, sa pomoćnom crtom).
export function Note({ x, y, tone, gap = 12, value }: { x: number; y: number; tone: number; gap?: number; value?: Value }) {
  const ny = y + 5 * gap - (tone * gap) / 2;
  return (
    <>
      {tone === 0 && <path d={`M${x - gap} ${ny}h${gap * 2}`} stroke={INK} strokeWidth="1.3" />}
      <NoteAt x={x} y={ny} gap={gap} value={value} down={tone >= 6} />
    </>
  );
}

// ---------- note na linijama ----------

export const READ_NOTES = [[4, 2, 0, 1, 5, 3, 7], [6, 4, 2, 7, 3, 0, 5]];
const WRITE_NOTES = ['mi', 'sol', 'do', 'la', 'fa', 're', 'si'];

function Notes() {
  return (
    <Page height={645}>
      <Task y={12} n={1}>Pjevaj ljestvicu naviše i naniže. Oboji svaku notu drugom bojom.</Task>
      <Staff y={52} />
      <Clef x={26} y={52} />
      {TONES.map(([letter, name], i) => (
        <g key={i}>
          <Note x={90 + i * 66} y={52} tone={i} value="whole" />
          <Txt x={90 + i * 66} y={136} anchor="middle" size={16} weight={700}>{letter}</Txt>
          <Txt x={90 + i * 66} y={156} anchor="middle" size={14}>{name}</Txt>
        </g>
      ))}
      <Divider y={180} />
      <Task y={204} n={2}>Kako se zove nota? Upiši ime ispod nje.</Task>
      {READ_NOTES.map((notes, r) => (
        <g key={r}>
          <Staff y={246 + r * 132} />
          <Clef x={26} y={246 + r * 132} />
          {notes.map((tone, i) => (
            <g key={i}>
              <Note x={100 + i * 74} y={246 + r * 132} tone={tone} />
              <Rule x1={78 + i * 74} x2={122 + i * 74} y={344 + r * 132} />
            </g>
          ))}
        </g>
      ))}
      <Task y={512} n={3}>Nacrtaj notu iznad njenog imena.</Task>
      <Staff y={552} />
      <Clef x={26} y={552} />
      {WRITE_NOTES.map((n, i) => <Txt key={n} x={100 + i * 74} y={634} anchor="middle" size={15} weight={700}>{n}</Txt>)}
    </Page>
  );
}

// ---------- violinski ključ ----------

function TrebleClef() {
  return (
    <Page height={650}>
      <Task y={12} n={1}>Kreni od tačke i pređi veliki ključ prstom, pa olovkom.</Task>
      <Staff x={0} y={96} w={270} gap={40} />
      <Clef x={130} y={96} gap={40} stroke={TRACE_GRAY} width={16} />
      <Clef x={130} y={96} gap={40} stroke={MUTED} width={2} dash="6 7" />
      <circle cx={138} cy={240} r="8" fill={INK} />
      <Txt x={196} y={234} size={13} weight={700}>← kreni</Txt>
      {['Spirala obavija drugu liniju', 'odozdo. Na njoj je ton G (sol),', 'pa ga zovemo i G-ključ.', '', 'Linija ima pet, a praznina', 'između njih četiri. Broje se', 'odozdo naviše.'].map((s, i) => <Txt key={i} x={310} y={70 + i * 25} size={14.5}>{s}</Txt>)}
      <Txt x={310} y={262}>Upiši brojeve linija:</Txt>
      <Staff x={350} y={282} w={250} gap={18} />
      {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={334} cy={282 + i * 18} r="8" fill="#fff" stroke={INK} strokeWidth="1.3" />)}
      <Task y={398} n={2}>Pređi sive ključeve, pa nastavi sam do kraja reda.</Task>
      {[446, 556].map((y, r) => (
        <g key={y}>
          <Staff y={y} gap={14} />
          <Clef x={34} y={y} gap={14} />
          {Array.from({ length: r ? 2 : 4 }, (_, i) => <Clef key={i} x={104 + i * 70} y={y} gap={14} stroke={TRACE_GRAY} width={3.4} />)}
        </g>
      ))}
    </Page>
  );
}

// ---------- trajanje nota ----------

const VALUES: [Value, string, string][] = [['whole', 'cijela', '4 dobe'], ['half', 'polovina', '2 dobe'], ['quarter', 'četvrtina', '1 doba'], ['eighth', 'osmina', 'pola dobe']];
export const NOTE_SUMS: Value[][] = [['quarter', 'quarter'], ['half', 'quarter'], ['half', 'half'], ['eighth', 'eighth'], ['whole', 'half'], ['quarter', 'eighth', 'eighth']];
export const BARS: Value[][] = [['half', 'quarter'], ['quarter', 'quarter'], ['half', 'eighth', 'eighth'], ['quarter', 'quarter', 'quarter']];

function NoteValues() {
  return (
    <Page height={645}>
      <Task y={12} n={1}>Zapamti koliko traje svaka nota. Pljesni jednom i broji dobe.</Task>
      {VALUES.map(([value, name, beats], i) => (
        <g key={value}>
          <Cell x={2 + i * 151} y={30} w={142} h={124} r={10} />
          <NoteAt x={73 + i * 151} y={90} value={value} gap={16} />
          <Txt x={73 + i * 151} y={120} anchor="middle" size={14} weight={700}>{name}</Txt>
          <Txt x={73 + i * 151} y={139} anchor="middle" size={13}>{beats}</Txt>
        </g>
      ))}
      <Task y={186} n={2}>Muzička matematika: koliko doba je ukupno?</Task>
      {NOTE_SUMS.map((notes, i) => {
        const x = (i % 2) * 306;
        const y = 236 + Math.floor(i / 2) * 60;
        return (
          <g key={i}>
            {notes.map((v, k) => (
              <g key={k}>
                <NoteAt x={x + 20 + k * 62} y={y} value={v} />
                {k > 0 && <Txt x={x - 11 + k * 62} y={y - 6} anchor="middle" size={18} weight={700}>+</Txt>}
              </g>
            ))}
            <Txt x={x + 188} y={y - 6} size={17} weight={600}>=  _____</Txt>
          </g>
        );
      })}
      <Task y={404} n={3}>U svakom taktu treba da budu 4 dobe. Nacrtaj notu koja nedostaje.</Task>
      {BARS.map((notes, i) => {
        const x = (i % 2) * 300;
        const y = 464 + Math.floor(i / 2) * 74;
        return (
          <g key={i}>
            <path d={`M${x} ${y}h296M${x + 296} ${y - 24}v48M${x} ${y - 24}v48`} stroke={INK} strokeWidth="1.4" />
            {notes.map((v, k) => <NoteAt key={k} x={x + 32 + k * 54} y={y} value={v} />)}
            <Cell x={x + 206} y={y - 24} w={68} h={48} dash />
          </g>
        );
      })}
      <Txt x={0} y={598}>Koliko četvrtina stane u jednu cijelu notu?  ______</Txt>
      <Txt x={0} y={630}>Koliko osmina stane u jednu polovinu?  ______</Txt>
    </Page>
  );
}

// ---------- ritam ----------

type Beat = 'ta' | 'titi' | 'pause';
export const RHYTHMS: Beat[][] = [['ta', 'ta', 'titi', 'ta'], ['titi', 'titi', 'ta', 'pause'], ['ta', 'pause', 'titi', 'ta'], ['titi', 'ta', 'titi', 'pause']];

function BeatPic({ x, y, beat }: { x: number; y: number; beat: Beat }) {
  if (beat === 'ta') return <NoteAt x={x} y={y + 14} />;
  if (beat === 'titi') {
    return (
      <>
        <NoteAt x={x - 14} y={y + 14} />
        <NoteAt x={x + 14} y={y + 14} />
        <path d={`M${x - 8} ${y - 21}h28`} stroke={INK} strokeWidth="5" />
      </>
    );
  }
  return <path d={`M${x - 5} ${y - 18}l9 11q-9 8 1 18q-12 -3 -5 9`} {...line} strokeWidth={3} />;
}

function Rhythm() {
  return (
    <Page height={650}>
      {[['ta', 'TA', 'jedan pljesak'], ['titi', 'TI-TI', 'dva brza pljeska'], ['pause', 'ŠŠŠ', 'pauza, tišina']].map(([beat, say, text], i) => (
        <g key={beat}>
          <Cell x={2 + i * 202} y={2} w={192} h={70} r={10} />
          <BeatPic x={36 + i * 202} y={36} beat={beat as Beat} />
          <Txt x={72 + i * 202} y={27} size={16} weight={700}>{say}</Txt>
          <Txt x={72 + i * 202} y={49} size={12.5}>{text}</Txt>
        </g>
      ))}
      <Task y={98} n={1}>Izgovori i otpljeskaj svaki red. Ispod polja upiši TA, TI-TI ili ŠŠŠ.</Task>
      {RHYTHMS.map((row, r) =>
        row.map((beat, i) => (
          <g key={`${r}-${i}`}>
            <Cell x={2 + i * 151} y={116 + r * 88} w={142} h={56} r={8} />
            <BeatPic x={73 + i * 151} y={144 + r * 88} beat={beat} />
            <Rule x1={30 + i * 151} x2={116 + i * 151} y={194 + r * 88} />
          </g>
        )),
      )}
      <Task y={490} n={2}>Sastavi svoj ritam. Koristi sva tri znaka i nauči druga da ga otpljeska.</Task>
      {[0, 1, 2, 3].map((i) => <Cell key={i} x={2 + i * 151} y={510} w={142} h={62} r={8} dash />)}
      <Txt x={0} y={602}>Moj ritam zvuči kao:</Txt>
      <Rule x1={146} y={610} />
      <Txt x={0} y={634} size={13}>Probaj ga i stopalima, prstima po klupi i kašikom po kutiji.</Txt>
    </Page>
  );
}

// ---------- instrumenti ----------

const fromIcon = (Icon: LucideIcon) => <Icon x={-32} y={-32} width={64} height={64} color={INK} strokeWidth={1.6} />;
const INSTRUMENTS: [string, ReactNode][] = [
  ['gitara', fromIcon(Guitar)],
  ['bubanj', fromIcon(Drum)],
  ['klavir', fromIcon(Piano)],
  ['truba', <path key="p" d="M-36 -6H12Q26 -8 36 -22V20Q26 6 12 4H-36M-36 -9V7M-22 4Q-30 22 -14 22H4Q18 20 8 4M-12 -6V-18M-2 -6V-18M8 -6V-18M-15 -18h6M-5 -18h6M5 -18h6" {...shape} />],
  ['violina', <path key="p" d="M-9 34Q-24 32 -20 16Q-17 9 -12 6Q-18 0 -15 -8Q-10 -16 0 -15Q10 -16 15 -8Q18 0 12 6Q17 9 20 16Q24 32 9 34zM-3 14V-36H3V14M-7 14H7M-10 4q3 5 0 11M10 4q-3 5 0 11M26 34L38 -30" {...shape} />],
  ['triangl', <path key="p" d="M8 26H-30L0 -28L30 26H22M0 -28V-36M34 -14L18 8" {...line} strokeWidth={3.4} />],
  ['frula', <path key="p" d="M-38 14L30 -22L36 -11L-32 25zM22 -18L28 -7M-20 11h.1M-9 5h.1M2 -1h.1M12 -6h.1" {...shape} strokeWidth={2.6} />],
  ['harmonika', <path key="p" d="M-36 -24H-20V26H-36zM20 -24H36V26H20zM-20 -20L-14 -24L-8 -18L-2 -24L4 -18L10 -24L20 -18M-20 22L-14 26L-8 20L-2 26L4 20L10 26L20 20M-14 -24V26M-8 -18V20M-2 -24V26M4 -18V20M10 -24V26M-31 -14h6M-31 -4h6M-31 6h6M-31 16h6M28 -14h.1M28 -4h.1M28 6h.1M28 16h.1" {...line} />],
  ['zvečke', <path key="p" d="M-18 4L-8 34M18 4L8 34M-22 6a15 19 0 1 1 11 -3zM22 6a15 19 0 1 0 -11 -3zM-26 -14h.1M-18 -8h.1M-17 -20h.1M26 -14h.1M18 -8h.1M17 -20h.1" {...line} strokeWidth={2.6} />],
];
const FAMILIES = [['žičani', 'plavo'], ['duvački (puhački)', 'crveno'], ['udaraljke', 'zeleno'], ['sa dirkama', 'žuto']];

function Instruments() {
  return (
    <Page height={650}>
      <Task y={12} n={1}>Oboji okvir instrumenta bojom njegove porodice.</Task>
      {FAMILIES.map(([name, color], i) => (
        <g key={name}>
          <circle cx={10 + [0, 118, 308, 452][i]} cy={42} r="9" fill="#fff" stroke={INK} strokeWidth="1.6" />
          <Txt x={23 + [0, 118, 308, 452][i]} y={42} size={12}>{name} – {color}</Txt>
        </g>
      ))}
      {INSTRUMENTS.map(([name, pic], i) => {
        const x = 2 + (i % 3) * 202;
        const y = 64 + Math.floor(i / 3) * 128;
        return (
          <g key={name}>
            <rect x={x} y={y} width="192" height="118" rx="12" fill="#fff" stroke={INK} strokeWidth="1.6" />
            <rect x={x + 9} y={y + 9} width="174" height="100" rx="7" fill="#fff" stroke={INK} strokeWidth="1.4" />
            <g transform={`translate(${x + 96} ${y + 50})`}>{pic}</g>
            <Txt x={x + 96} y={y + 98} anchor="middle" size={14} weight={700}>{name}</Txt>
          </g>
        );
      })}
      <Task y={464} n={2}>Kako nastaje zvuk? Dopuni.</Task>
      {['Na gitari zvuk nastaje kada', 'U trubu sviramo tako što', 'Bubanj zazvuči kada'].map((s, i) => (
        <g key={s}>
          <Txt x={6} y={496 + i * 34}>{s}</Txt>
          <Rule x1={206} y={504 + i * 34} />
        </g>
      ))}
      <Txt x={0} y={608} weight={700}>Instrument koji bih volio da sviram i zašto:</Txt>
      <Rule y={640} />
    </Page>
  );
}

// ---------- glasno i tiho ----------

const SOUNDS: [LucideIcon, string][] = [[Plane, 'avion'], [Cat, 'mačka prede'], [Bell, 'školsko zvono'], [Snowflake, 'snijeg pada'], [Car, 'sirena auta'], [Leaf, 'lišće šušti'], [Clock, 'sat kuca'], [Drum, 'bubanj']];
const DYNAMICS = [['p', 'piano', 'tiho'], ['mf', 'mezzoforte', 'srednje glasno'], ['f', 'forte', 'glasno']];

function LoudSoft() {
  return (
    <Page height={650}>
      <Task y={12} n={1}>Koliko je glasno? Oboji jedan, dva ili tri zvučnika.</Task>
      {SOUNDS.map(([Icon, name], i) => {
        const x = 2 + (i % 2) * 304;
        const y = 32 + Math.floor(i / 2) * 58;
        return (
          <g key={name}>
            <Cell x={x} y={y} w={294} h={50} r={10} />
            <Pic Icon={Icon} x={x + 28} y={y + 25} size={30} />
            <Txt x={x + 54} y={y + 25} weight={600}>{name}</Txt>
            {[0, 1, 2].map((k) => <Pic key={k} Icon={Volume2} x={x + 192 + k * 36} y={y + 25} size={27} />)}
          </g>
        );
      })}
      <Task y={290} n={2}>Muzičari jačinu zapisuju slovima. Pročitaj riječ „muzika“ kako znak kaže.</Task>
      {DYNAMICS.map(([sign, name, meaning], i) => (
        <g key={sign}>
          <Cell x={2 + i * 202} y={308} w={192} h={76} r={10} />
          <text x={42 + i * 202} y={350} textAnchor="middle" dominantBaseline="central" fontSize="38" fontStyle="italic" fontWeight="700" fontFamily="Georgia, serif" fill={INK}>{sign}</text>
          <Txt x={84 + i * 202} y={334} size={13} weight={700}>{name}</Txt>
          <Txt x={84 + i * 202} y={356} size={13}>{meaning}</Txt>
        </g>
      ))}
      <Task y={416} n={3}>Pljeskaj: krug po krug. Što je krug veći, pljesak je glasniji.</Task>
      {[6, 10, 14, 19, 24, 19, 14, 10, 6].map((r, i) => <circle key={i} cx={40 + i * 65} cy={458} r={r} {...shape} />)}
      <path d="M20 500L290 490M20 500L290 510M580 500L310 490M580 500L310 510" {...line} />
      <Txt x={150} y={526} anchor="middle" size={13}>sve glasnije (crescendo)</Txt>
      <Txt x={450} y={526} anchor="middle" size={13}>sve tiše (decrescendo)</Txt>
      <Txt x={0} y={566}>Dva glasna zvuka iz moje kuće:</Txt>
      <Rule x1={222} y={574} />
      <Txt x={0} y={600}>Dva tiha zvuka iz moje kuće:</Txt>
      <Rule x1={222} y={608} />
      <Txt x={0} y={634}>Kada nam je potrebna tišina?</Txt>
      <Rule x1={222} y={642} />
    </Page>
  );
}

// ---------- visoko i duboko ----------

export const TONE_PAIRS = [[1, 5], [7, 3], [2, 4], [6, 0], [3, 5], [4, 1]];
export const MELODY = [0, 2, 4, 4, 5, 3, 1, 1, 0];

function HighLow() {
  return (
    <Page height={650}>
      <Task y={12} n={1}>Što je nota više na linijama, ton je viši. Zaokruži viši ton u paru.</Task>
      {TONE_PAIRS.map((pair, i) => {
        const x = 2 + (i % 3) * 202;
        const y = 48 + Math.floor(i / 3) * 104;
        return (
          <g key={i}>
            <Staff x={x} y={y} w={192} gap={11} />
            {pair.map((tone, k) => <Note key={k} x={x + 58 + k * 76} y={y} tone={tone} gap={11} />)}
          </g>
        );
      })}
      <Task y={250} n={2}>Prati melodiju. U kružić nacrtaj strelicu: ↑ naviše, ↓ naniže ili → isto.</Task>
      <Staff y={292} />
      <Clef x={26} y={292} />
      {MELODY.map((tone, i) => (
        <g key={i}>
          <Note x={84 + i * 60} y={292} tone={tone} />
          {i > 0 && <circle cx={54 + i * 60} cy={384} r="15" {...shape} strokeWidth={1.6} />}
        </g>
      ))}
      <Task y={432} n={3}>Ko ima visok, a ko dubok glas? Upiši životinje u pravu kolonu.</Task>
      <Txt x={300} y={460} anchor="middle" size={15}>miš  ·  medvjed  ·  ptica  ·  lav  ·  komarac  ·  krava</Txt>
      {['VISOK GLAS', 'DUBOK GLAS'].map((s, i) => (
        <g key={s}>
          <Cell x={2 + i * 304} y={480} w={292} h={122} r={10} />
          <Txt x={148 + i * 304} y={498} anchor="middle" weight={700}>{s}</Txt>
          <Pic Icon={i ? Drum : Bird} x={270 + i * 304} y={498} size={22} />
          <Rules x1={20 + i * 304} x2={278 + i * 304} y={532} n={3} gap={27} />
        </g>
      ))}
      <Txt x={0} y={632} size={13}>Izgovori svoje ime najvišim, pa najdubljim glasom. Koji ti je lakši?</Txt>
    </Page>
  );
}

// ---------- klavirske dirke ----------

// Početak narodne melodije „Ah! vous dirai-je, maman“ (18. vijek), poznate širom svijeta.
const TUNE = [[0, 0, 4, 4, 5, 5, 4], [3, 3, 2, 2, 1, 1, 0], [4, 4, 3, 3, 2, 2, 1], [4, 4, 3, 3, 2, 2, 1], [0, 0, 4, 4, 5, 5, 4], [3, 3, 2, 2, 1, 1, 0]];
const KEY_COLORS = ['crvena', 'narandžasta', 'žuta', 'zelena', 'plava', 'ljubičasta', 'roze', 'crvena'];

function Keyboard() {
  return (
    <Page height={650}>
      <Task y={12} n={1}>Oboji dirke po upisanim bojama i nauči njihova imena.</Task>
      {TONES.map(([letter, name], i) => (
        <g key={i}>
          <rect x={20 + i * 70} y={32} width="70" height="196" rx="5" {...shape} strokeWidth={2} />
          <Txt x={55 + i * 70} y={160} anchor="middle" size={24} weight={700}>{letter}</Txt>
          <Txt x={55 + i * 70} y={184} anchor="middle">{name}</Txt>
          <Txt x={55 + i * 70} y={210} anchor="middle" size={10}>{KEY_COLORS[i]}</Txt>
        </g>
      ))}
      {[1, 2, 4, 5, 6].map((i) => <rect key={i} x={i * 70} y={32} width="40" height="108" rx="4" fill={INK} />)}
      <Task y={260} n={2}>Oboji kružiće istim bojama i odsviraj melodiju. Prepoznaješ li je?</Task>
      {TUNE.map((row, r) =>
        row.map((tone, i) => (
          <g key={`${r}-${i}`}>
            <circle cx={(i === 6 ? 24 : 0) + 60 + i * 74} cy={302 + r * 47} r={i === 6 ? 21 : 18} {...shape} strokeWidth={1.8} />
            <Txt x={(i === 6 ? 24 : 0) + 60 + i * 74} y={302 + r * 47} anchor="middle" size={16} weight={700}>{TONES[tone][0]}</Txt>
          </g>
        )),
      )}
      <Txt x={0} y={584} size={13}>Veći kružić na kraju reda traje duže. Nemaš klavir? Sviraj na metalofonu ili u aplikaciji.</Txt>
      <Txt x={0} y={616}>Koja dva reda su ista kao prvi i drugi?</Txt>
      <Rule x1={274} y={624} />
    </Page>
  );
}

// ---------- slušam i crtam ----------

const MOODS = ['vesela', 'tužna', 'mirna', 'svečana', 'tajanstvena', 'razigrana'];

function Listening() {
  return (
    <Page height={650}>
      <Txt x={0} y={12} weight={700}>Naziv kompozicije:</Txt>
      <Rule x1={142} y={20} />
      <Txt x={0} y={44} weight={700}>Kompozitor ili izvođač:</Txt>
      <Rule x1={172} y={52} />
      <Task y={84} n={1}>Muzika je bila (zaokruži):</Task>
      {[['SPORA', 'UMJERENA', 'BRZA'], ['TIHA', 'SREDNJE GLASNA', 'GLASNA']].map((row, r) =>
        row.map((s, i) => (
          <g key={s}>
            <Cell x={2 + i * 202} y={102 + r * 42} w={192} h={34} r={17} />
            <Txt x={98 + i * 202} y={119.5 + r * 42} anchor="middle" size={13} weight={600}>{s}</Txt>
          </g>
        )),
      )}
      <Task y={208} n={2}>Kakvo raspoloženje nosi? Oboji kvadratić.</Task>
      {MOODS.map((m, i) => (
        <g key={m}>
          <Cell x={4 + (i % 3) * 202} y={226 + Math.floor(i / 3) * 32} w={20} h={20} r={4} />
          <Txt x={34 + (i % 3) * 202} y={236.5 + Math.floor(i / 3) * 32}>{m}</Txt>
        </g>
      ))}
      <Task y={306} n={3}>Koje instrumente si čuo?</Task>
      <Rule y={338} />
      <Task y={366} n={4}>Dok slušaš, crtaj linije, oblike i boje. Šta ti muzika priča?</Task>
      <Cell x={1} y={384} w={598} h={206} r={12} />
      <Txt x={0} y={618}>Moja ocjena:</Txt>
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d="M0 -14L4.1 -4.3L14 -4.3L6 2.2L9 12L0 6L-9 12L-6 2.2L-14 -4.3L-4.1 -4.3z" transform={`translate(${116 + i * 36} 618)`} {...shape} strokeWidth={1.8} />)}
      <Txt x={310} y={618}>jer</Txt>
      <Rule x1={336} y={626} />
    </Page>
  );
}

// ---------- potraga za riječima ----------

export const HIDDEN = ['MELODIJA', 'VIOLINA', 'GITARA', 'KLAVIR', 'PJESMA', 'BUBANJ', 'RITAM', 'TRUBA', 'TEMPO', 'NOTA', 'HOR'];
const LETTERS = 'ABCČDEGHIJKLMNOPRSŠTUVZŽ';

// Riječi idu vodoravno i uspravno; generator sa fiksnim semenom daje uvijek istu mrežu.
export const WORD_GRID = 12;

export function wordSearch(size: number, words: readonly string[] = HIDDEN): { grid: string[][]; found: { word: string; row: number; col: number; across: boolean }[] } {
  const rnd = seeded(2027);
  const grid: string[][] = Array.from({ length: size }, () => Array<string>(size).fill(''));
  const found: { word: string; row: number; col: number; across: boolean }[] = [];
  for (const word of words) {
    let placed = false;
    for (let tries = 0; !placed && tries < 5000; tries++) {
      const across = rnd() < 0.5;
      const r = randInt(rnd, 0, across ? size - 1 : size - word.length);
      const c = randInt(rnd, 0, across ? size - word.length : size - 1);
      const cells = [...word].map((ch, i) => ({ ch, r: across ? r : r + i, c: across ? c + i : c }));
      if (cells.some((p) => grid[p.r][p.c] !== '' && grid[p.r][p.c] !== p.ch)) continue;
      cells.forEach((p) => { grid[p.r][p.c] = p.ch; });
      found.push({ word, row: r + 1, col: c + 1, across });
      placed = true;
    }
    if (!placed) throw new Error(`Riječ „${word}“ ne staje u mrežu.`);
  }
  return { grid: grid.map((row) => row.map((ch) => ch || LETTERS[randInt(rnd, 0, LETTERS.length - 1)])), found };
}

function MusicWords() {
  const translation = useContext(SheetTranslationContext);
  const words = HIDDEN.map((w) => (translation ? translateText(w, translation) : w));
  const size = WORD_GRID;
  const cell = 34;
  return (
    <Page height={650}>
      <Task y={12} n={1}>Pronađi i zaokruži 11 riječi. Kriju se vodoravno (→) i uspravno (↓).</Task>
      <Grid x={2} y={34} cols={size} rows={size} cell={cell} />
      <rect x={2} y={34} width={size * cell} height={size * cell} fill="none" stroke={INK} strokeWidth="2" />
      {wordSearch(size, words).grid.flatMap((row, r) =>
        row.map((ch, c) => <Txt key={`${r}-${c}`} x={2 + (c + 0.5) * cell} y={34 + (r + 0.5) * cell} anchor="middle" size={17} weight={600}>{ch}</Txt>),
      )}
      {words.map((w, i) => (
        <g key={w}>
          <Cell x={440} y={44 + i * 36} w={18} h={18} r={4} />
          <Txt x={468} y={53.5 + i * 36} size={15} weight={600}>{w}</Txt>
        </g>
      ))}
      <Task y={474} n={2}>Dopuni rečenice riječima iz mreže.</Task>
      {['Grupa ljudi koji zajedno pjevaju zove se ______________ .', 'Brzina kojom se muzika izvodi zove se ______________ .', 'Znak kojim zapisujemo ton je ______________ .'].map((s, i) => (
        <Txt key={s} x={6} y={508 + i * 34} size={15}>{s}</Txt>
      ))}
      <Txt x={0} y={624}>Moja omiljena pjesma je</Txt>
      <Rule x1={168} y={632} />
    </Page>
  );
}

export const musicSheets = {
  musicNotes: () => [<Notes key="s" />],
  musicTrebleClef: () => [<TrebleClef key="s" />],
  musicNoteValues: () => [<NoteValues key="s" />],
  musicRhythm: () => [<Rhythm key="s" />],
  musicInstruments: () => [<Instruments key="s" />],
  musicLoudSoft: () => [<LoudSoft key="s" />],
  musicHighLow: () => [<HighLow key="s" />],
  musicKeyboard: () => [<Keyboard key="s" />],
  musicListening: () => [<Listening key="s" />],
  musicWords: () => [<MusicWords key="s" />],
} satisfies Record<string, () => ReactNode[]>;
