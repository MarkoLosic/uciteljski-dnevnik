// Likovna kultura, 1–5. razred: deset listova za bojenje i crtanje. Svi crteži su naši (SVG u kodu).
import type { ReactNode } from 'react';
import { Cell, Grid, INK, MUTED, Page, Rule, Task, TRACE_GRAY, Txt, polar, randInt, seeded } from '../sheetParts';

const line = { fill: 'none', stroke: INK, strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;
const shape = { fill: '#fff', stroke: INK, strokeWidth: 2.2, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

// ---------- krug boja ----------

const WHEEL = ['crvena', '', 'žuta', '', 'plava', ''];
const MIXES = [['crvena', 'žuta'], ['žuta', 'plava'], ['plava', 'crvena']];

function ColorWheel() {
  return (
    <Page height={650}>
      <Task y={12} n={1}>Oboji tri osnovne boje. Između njih upiši i oboji boju koja nastaje miješanjem.</Task>
      {WHEEL.map((name, i) => {
        const [x1, y1] = polar(300, 190, 150, i * 60 - 30);
        const [x2, y2] = polar(300, 190, 150, i * 60 + 30);
        const [tx, ty] = polar(300, 190, 118, i * 60);
        return (
          <g key={i}>
            <path d={`M300 190L${x1} ${y1}A150 150 0 0 1 ${x2} ${y2}Z`} {...shape} />
            {name ? <Txt x={tx} y={ty} anchor="middle" weight={700}>{name}</Txt> : <Rule x1={tx - 36} x2={tx + 36} y={ty + 8} />}
          </g>
        );
      })}
      <circle cx={300} cy={190} r={34} {...shape} />
      <Task y={368} n={2}>Pomiješaj dvije boje i oboji rezultat.</Task>
      {MIXES.map(([a, b], i) => (
        <g key={a}>
          {[60, 210, 360].map((x, k) => (
            <g key={x}>
              <circle cx={x} cy={408 + i * 52} r={20} {...shape} strokeDasharray={k === 2 ? '5 5' : undefined} />
              {k < 2 && <Txt x={x + 28} y={408 + i * 52}>{k ? b : a}</Txt>}
            </g>
          ))}
          <Txt x={160} y={408 + i * 52} anchor="middle" size={22} weight={700}>+</Txt>
          <Txt x={308} y={408 + i * 52} anchor="middle" size={22} weight={700}>=</Txt>
          <Rule x1={392} y={418 + i * 52} />
        </g>
      ))}
      <Task y={562} n={3}>Izaberi jednu boju. Dodaj joj sve više bijele, pa sve više crne.</Task>
      {Array.from({ length: 7 }, (_, i) => <Cell key={i} x={2 + i * 85.5} y={582} w={80} h={42} r={4} />)}
      <Txt x={2} y={638} size={12}>← više bijele</Txt>
      <Txt x={300} y={638} size={12} anchor="middle">čista boja</Txt>
      <Txt x={598} y={638} size={12} anchor="end">više crne →</Txt>
    </Page>
  );
}

// ---------- tople i hladne boje ----------

function Landscape({ y }: { y: number }) {
  return (
    <g transform={`translate(0 ${y})`}>
      <rect x="1" y="1" width="598" height="252" rx="10" {...shape} />
      <circle cx="480" cy="58" r="30" {...shape} />
      {Array.from({ length: 12 }, (_, i) => {
        const [x1, y1] = polar(480, 58, 37, i * 30);
        const [x2, y2] = polar(480, 58, 49, i * 30);
        return <path key={i} d={`M${x1} ${y1}L${x2} ${y2}`} {...line} />;
      })}
      <path d="M1 150L95 62L165 128L240 44L380 192" {...shape} />
      <path d="M210 78l30 -34l32 34l-16 -5l-14 10l-16 -9z" {...shape} />
      <path d="M1 170Q120 118 260 158T599 138V243a10 10 0 0 1 -10 10H11a10 10 0 0 1 -10 -10z" {...shape} />
      <path d="M330 253C350 215 430 215 420 197C414 184 384 186 388 173L402 172C402 182 452 184 456 198C462 224 400 222 398 253z" {...shape} />
      <path d="M92 156h84v62h-84zM82 156l52 -40l52 40zM122 218v-34h24v34M102 166h14v14h-14zM153 166h14v14h-14z" {...shape} />
      <path d="M540 226v-46h-14v46z" {...shape} />
      <path d="M533 186c-34 0 -38 -34 -18 -42c-4 -28 40 -28 36 0c22 8 16 42 -18 42z" {...shape} />
      <path d="M250 60c-8 -16 14 -22 20 -12c8 -12 28 -4 22 10c10 2 8 14 -2 14h-36c-12 0 -12 -12 -4 -12z" transform="translate(70 -10)" {...shape} />
      {[230, 270, 306].map((x) => (
        <g key={x}>
          <path d={`M${x} 236v-18`} {...line} />
          {[0, 72, 144, 216, 288].map((a) => {
            const [px, py] = polar(x, 211, 6.5, a);
            return <circle key={a} cx={px} cy={py} r="4.6" {...shape} strokeWidth="1.6" />;
          })}
        </g>
      ))}
    </g>
  );
}

function WarmCool() {
  return (
    <Page height={650}>
      <Txt x={0} y={12} size={15} weight={700}>TOPLE BOJE: crvena, narandžasta, žuta</Txt>
      <Landscape y={26} />
      <Txt x={0} y={304} size={15} weight={700}>HLADNE BOJE: plava, zelena, ljubičasta</Txt>
      <Landscape y={318} />
      <Txt x={0} y={596}>Kakvo je raspoloženje na prvoj slici?</Txt>
      <Rule x1={262} y={604} />
      <Txt x={0} y={630}>A na drugoj?</Txt>
      <Rule x1={262} y={638} />
    </Page>
  );
}

// ---------- vrste linija ----------

const LINE_KINDS: [string, (y: number) => string][] = [
  ['ravna', (y) => `M150 ${y}H590`],
  ['isprekidana', (y) => Array.from({ length: 15 }, (_, i) => `M${150 + i * 30} ${y}h18`).join('')],
  ['cik-cak', (y) => `M150 ${y + 9}` + Array.from({ length: 22 }, (_, i) => `L${170 + i * 20} ${y + (i % 2 ? 9 : -9)}`).join('')],
  ['talasasta', (y) => `M150 ${y}` + 'q10 -16 20 0t20 0'.repeat(11)],
  ['spiralna', (y) => `M150 ${y + 8}` + 'c22 0 26 -18 14 -18s-10 18 14 18'.repeat(15)],
];
const FISH = 'M60 105C130 10 330 0 430 95L540 30Q515 105 540 180L430 115C330 210 130 200 60 105z';

function LineKinds() {
  return (
    <Page height={650}>
      <Task y={12} n={1}>Prati uzorak prstom, pa ispod njega nacrtaj istu liniju.</Task>
      {LINE_KINDS.map(([name, d], i) => (
        <g key={name}>
          <Txt x={6} y={46 + i * 62} weight={600}>{name}</Txt>
          <path d={d(46 + i * 62)} {...line} strokeWidth={2.4} />
          <line x1={150} x2={590} y1={76 + i * 62} y2={76 + i * 62} stroke={TRACE_GRAY} strokeWidth="1.2" strokeDasharray="3 6" />
        </g>
      ))}
      <Task y={360} n={2}>Ukrasi ribu: u svako polje nacrtaj drugu vrstu linija.</Task>
      <g transform="translate(-14 392) scale(1.04 1.02)">
        <path d={FISH} {...shape} strokeWidth={3} />
        <path d="M138 52Q172 105 138 158M205 37Q240 105 205 175M275 29Q310 105 275 181M345 45Q378 105 345 165M430 95Q440 105 430 115M223 105H292M362 105H434" {...line} />
        <circle cx="104" cy="90" r="9" {...shape} />
        <circle cx="104" cy="90" r="3" fill={INK} />
        <path d="M74 116q18 12 34 4" {...line} />
        <path d="M40 78a6 6 0 1 0 .1 0M54 50a9 9 0 1 0 .1 0M34 20a11 11 0 1 0 .1 0" {...line} strokeWidth={1.6} />
      </g>
      <Txt x={0} y={632}>Koja linija ti djeluje mirno, a koja nemirno?</Txt>
      <Rule x1={312} y={640} />
    </Page>
  );
}

// ---------- autoportret ----------

function SelfPortrait() {
  return (
    <Page height={650}>
      <rect x="6" y="6" width="408" height="530" rx="6" {...shape} strokeWidth={5} />
      <rect x="20" y="20" width="380" height="502" rx="3" {...shape} strokeWidth={1.4} />
      <ellipse cx="210" cy="250" rx="118" ry="160" fill="none" stroke={MUTED} strokeWidth="2" strokeDasharray="7 7" />
      <path d="M170 402v44M250 402v44M170 446Q80 456 52 522M250 446Q340 456 368 522" fill="none" stroke={MUTED} strokeWidth="2" strokeDasharray="7 7" />
      {[[250, 'oči'], [318, 'vrh nosa'], [356, 'usta']].map(([y, name]) => (
        <g key={name}>
          <line x1="84" x2="416" y1={y} y2={y} stroke={TRACE_GRAY} strokeWidth="1.4" strokeDasharray="4 5" />
          <Txt x={426} y={Number(y)} size={13} weight={600}>← {name}</Txt>
        </g>
      ))}
      <line x1="210" x2="210" y1="90" y2="410" stroke={TRACE_GRAY} strokeWidth="1.4" strokeDasharray="4 5" />
      {['Pogledaj se u ogledalo.', 'Kakvog je oblika', 'tvoje lice?', 'Oči su na sredini', 'glave, a ne na vrhu!'].map((s, i) => (
        <Txt key={s} x={426} y={36 + i * 24} size={13}>{s}</Txt>
      ))}
      {['Dodaj ono po čemu si', 'poseban: kosu, naočare,', 'pjegice, osmijeh…'].map((s, i) => (
        <Txt key={s} x={426} y={440 + i * 24} size={13}>{s}</Txt>
      ))}
      <Txt x={0} y={566}>Boja mojih očiju:</Txt>
      <Rule x1={122} x2={280} y={574} />
      <Txt x={306} y={566}>Boja moje kose:</Txt>
      <Rule x1={420} y={574} />
      <Txt x={0} y={602}>Na slici se osjećam:</Txt>
      <Rule x1={140} y={610} />
      <Txt x={0} y={638}>Umjetnik:</Txt>
      <Rule x1={70} x2={280} y={646} />
    </Page>
  );
}

// ---------- mandala ----------

function Petals({ n, from, to, width, turn = 0 }: { n: number; from: number; to: number; width: number; turn?: number }) {
  return (
    <>
      {Array.from({ length: n }, (_, i) => {
        const a = turn + (i * 360) / n;
        const [x0, y0] = polar(300, 300, from, a);
        const [x1, y1] = polar(300, 300, to, a);
        const mid = from + (to - from) * 0.55;
        const [l0, l1] = polar(300, 300, mid, a - width);
        const [r0, r1] = polar(300, 300, mid, a + width);
        return <path key={i} d={`M${x0} ${y0}Q${l0} ${l1} ${x1} ${y1}Q${r0} ${r1} ${x0} ${y0}z`} {...shape} />;
      })}
    </>
  );
}

function Dots({ n, at, r, turn = 0 }: { n: number; at: number; r: number; turn?: number }) {
  return (
    <>
      {Array.from({ length: n }, (_, i) => {
        const [x, y] = polar(300, 300, at, turn + (i * 360) / n);
        return <circle key={i} cx={x} cy={y} r={r} {...shape} />;
      })}
    </>
  );
}

function Mandala() {
  return (
    <Page height={650}>
      <circle cx="300" cy="300" r="294" {...shape} strokeWidth={3} />
      <Dots n={32} at={279} r={11} />
      <circle cx="300" cy="300" r="264" {...shape} />
      <Petals n={16} from={176} to={262} width={11} />
      <Petals n={16} from={190} to={240} width={5} />
      <Dots n={16} at={246} r={8} turn={11.25} />
      <circle cx="300" cy="300" r="176" {...shape} />
      <Dots n={16} at={158} r={13} turn={11.25} />
      <circle cx="300" cy="300" r="140" {...shape} />
      <Petals n={8} from={40} to={139} width={30} turn={22.5} />
      <Petals n={8} from={40} to={139} width={24} />
      <Petals n={8} from={52} to={112} width={11} />
      <circle cx="300" cy="300" r="44" {...shape} />
      <Petals n={8} from={12} to={43} width={26} />
      <circle cx="300" cy="300" r="13" {...shape} />
      <Txt x={0} y={630}>Boje koje sam izabrao:</Txt>
      {Array.from({ length: 6 }, (_, i) => <circle key={i} cx={190 + i * 44} cy={630} r={15} {...shape} />)}
    </Page>
  );
}

// ---------- ćilim ----------

const KILIMS: [string, (x: number, y: number) => boolean][] = [
  ['Rombovi', (x, y) => { const d = Math.abs((x % 8) - 3.5) + Math.abs(y - 3.5); return d === 4 || d === 1; }],
  ['Cik-cak', (x, y) => { const z = Math.abs((x % 8) - 3.5) - 0.5; return y - z === 1 || y - z === 2 || y - z === 4; }],
  ['Stepenice', (x, y) => { const k = x % 8; const s = Math.min(k, 7 - k); return y >= 7 - s * 2 && y < 7 - s * 2 + 2; }],
];

function Kilim() {
  return (
    <Page height={650}>
      {KILIMS.map(([name, on], k) => {
        const y0 = 28 + k * 192;
        return (
          <g key={name}>
            <Txt x={0} y={y0 - 14} size={14} weight={700}>{name}</Txt>
            {Array.from({ length: 64 }, (_, i) => {
              const x = i % 8;
              const y = Math.floor(i / 8);
              return on(x, y) && <rect key={i} x={x * 20 + 20} y={y0 + y * 20} width="20" height="20" fill="#9ca3af" />;
            })}
            <Grid x={20} y={y0} cols={28} rows={8} cell={20} stroke={MUTED} />
            <path d={`M180 ${y0 - 4}v168`} stroke={INK} strokeWidth="2.5" />
            {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M20 ${y0 + 10 + i * 20}h-16M580 ${y0 + 10 + i * 20}h16`} {...line} strokeWidth={1.4} />)}
          </g>
        );
      })}
      <Txt x={0} y={602}>Koje boje si koristio i zašto baš njih?</Txt>
      <Rule x1={260} y={610} />
      <Txt x={0} y={634}>Gdje si vidio ćilim ili sličnu šaru?</Txt>
      <Rule x1={260} y={642} />
    </Page>
  );
}

// ---------- dovrši crtež ----------

const STARTS = ['M145 96m-34 0a34 34 0 1 0 68 0a34 34 0 1 0 -68 0', 'M60 120L95 70L130 120L165 70L200 120L235 70', 'M70 130Q145 20 220 130', 'M95 80h.1M190 80h.1', 'M145 95c6 -8 18 0 12 12c-8 16 -34 10 -36 -10c-2 -28 34 -42 56 -22c20 20 14 48 -4 60', 'M40 100q26 -34 52 0t52 0t52 0t52 0'];

function FinishDrawing() {
  return (
    <Page height={650}>
      {STARTS.map((d, i) => {
        const x = (i % 2) * 304;
        const y = Math.floor(i / 2) * 217;
        return (
          <g key={d} transform={`translate(${x + 1} ${y + 1})`}>
            <rect width="292" height="178" rx="10" {...shape} />
            <path d={d} {...line} strokeWidth={i === 3 ? 11 : 3.2} />
            <Txt x={2} y={196} size={13}>Naziv:</Txt>
            <Rule x1={46} x2={292} y={203} />
          </g>
        );
      })}
    </Page>
  );
}

// ---------- svijetlo i tamno ----------

const hatch = (x: number, y: number, w: number, h: number, gap: number, cross = false) => {
  let d = '';
  for (let k = gap; k < w + h; k += gap) {
    d += `M${x + Math.max(0, k - h)} ${y + Math.min(k, h)}L${x + Math.min(k, w)} ${y + Math.max(0, k - w)}`;
    if (cross) d += `M${x + w - Math.max(0, k - h)} ${y + Math.min(k, h)}L${x + w - Math.min(k, w)} ${y + Math.max(0, k - w)}`;
  }
  return d;
};

function LightDark() {
  return (
    <Page height={650}>
      <Task y={12} n={1}>Osjenči polja običnom olovkom: od bijelog do najtamnijeg.</Task>
      {Array.from({ length: 7 }, (_, i) => (
        <g key={i}>
          <Cell x={2 + i * 85.5} y={30} w={80} h={56} r={3} />
          <Txt x={42 + i * 85.5} y={98} anchor="middle" size={12}>{i === 0 ? 'bijelo' : i === 6 ? 'najtamnije' : i + 1}</Txt>
        </g>
      ))}
      <Task y={134} n={2}>Isprobaj sjenčenje linijama. Gore je uzorak, a dolje crtaš ti.</Task>
      {[['rijetko', 16, false], ['gusto', 7, false], ['ukršteno', 13, true], ['gusto ukršteno', 7, true]].map(([name, gap, cross], i) => (
        <g key={String(name)}>
          <Cell x={2 + i * 151} y={152} w={142} h={60} r={3} />
          <path d={hatch(2 + i * 151, 152, 142, 60, Number(gap), Boolean(cross))} stroke={INK} strokeWidth="1.1" fill="none" />
          <Cell x={2 + i * 151} y={220} w={142} h={60} r={3} />
          <Txt x={73 + i * 151} y={293} anchor="middle" size={12}>{name}</Txt>
        </g>
      ))}
      <Task y={330} n={3}>Svjetlo dolazi iz lampe. Osjenči strane koje su okrenute od nje.</Task>
      <path d="M22 352l40 -8l10 34l-54 12z" {...shape} />
      <path d="M46 392l44 44M66 384l54 36M28 396l18 54" {...line} strokeDasharray="5 7" strokeWidth={1.6} />
      <circle cx="190" cy="495" r="66" {...shape} />
      <path d="M186 561q70 10 130 -4q-20 -18 -66 -16" {...line} strokeDasharray="5 5" strokeWidth={1.4} />
      <path d="M322 452h86v96h-86zM322 452l30 -28h86l-30 28M438 424v96l-30 28" {...shape} />
      <path d="M486 440v100a38 13 0 0 0 76 0v-100" {...shape} />
      <ellipse cx="524" cy="440" rx="38" ry="13" {...shape} />
      {[['lopta', 190], ['kutija', 372], ['čaša', 524]].map(([name, x]) => <Txt key={name} x={Number(x)} y={584} anchor="middle" size={13}>{name}</Txt>)}
      <Txt x={0} y={626}>Gdje pada sjenka lopte? Nacrtaj sjenku i kod kutije i čaše.</Txt>
    </Page>
  );
}

// ---------- teksture ----------

type Texture = (rnd: () => number) => string;
const TEXTURES: [string, Texture][] = [
  ['zid od cigle', () => { let d = ''; for (let r = 0; r <= 8; r++) { d += `M0 ${r * 16.25}h130`; if (r < 8) for (let x = r % 2 ? 16 : 32; x < 130; x += 32) d += `M${x} ${r * 16.25}v16.25`; } return d; }],
  ['trava', (rnd) => Array.from({ length: 70 }, (_, i) => `M${4 + (i % 14) * 9} ${26 + Math.floor(i / 14) * 25}q${randInt(rnd, -4, 4)} -10 ${randInt(rnd, -6, 6)} -${randInt(rnd, 14, 22)}`).join('')],
  ['drvo', () => Array.from({ length: 7 }, (_, i) => `M0 ${10 + i * 18}q32 ${i % 2 ? 12 : -10} 65 0t65 0`).join('') + 'M66 62a16 7 0 1 0 .1 0M66 66a8 3 0 1 0 .1 0'],
  ['voda', () => Array.from({ length: 8 }, (_, i) => `M${i % 2 ? -8 : 0} ${12 + i * 15}q8 -9 16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0`).join('')],
  ['krzno', (rnd) => Array.from({ length: 96 }, (_, i) => `M${6 + (i % 12) * 10.5} ${6 + Math.floor(i / 12) * 15}l${randInt(rnd, -4, 5)} ${randInt(rnd, 9, 13)}`).join('')],
  ['krljušt', () => { let d = ''; for (let r = 0; r < 7; r++) for (let c = 0; c < 6; c++) { const x = c * 21.6 + (r % 2 ? 10.8 : 0); if (x + 21.6 <= 130.1) d += `M${x} ${r * 18}a10.8 15 0 0 0 21.6 0`; } return d; }],
];

function Textures() {
  const rnd = seeded(5);
  return (
    <Page height={650}>
      <clipPath id="tekstura"><rect width="130" height="130" /></clipPath>
      <Task y={12} n={1}>Lijevo je uzorak površine. Nacrtaj isti uzorak u praznom polju.</Task>
      {TEXTURES.map(([name, make], i) => {
        const x = 2 + (i % 2) * 306;
        const y = 32 + Math.floor(i / 2) * 160;
        return (
          <g key={name} transform={`translate(${x} ${y})`}>
            <path d={make(rnd)} {...line} strokeWidth={1.4} clipPath="url(#tekstura)" />
            <rect width="130" height="130" fill="none" stroke={INK} strokeWidth="2" />
            <rect x="140" width="146" height="130" fill="none" stroke={INK} strokeWidth="2" />
            <Txt x={65} y={144} anchor="middle" size={13} weight={600}>{name}</Txt>
          </g>
        );
      })}
      <Task y={522} n={2}>Otisak površine: stavi papir na list, novčić ili koru i prelazi olovkom.</Task>
      {[0, 1, 2].map((i) => <Cell key={i} x={2 + i * 202} y={540} w={192} h={80} r={4} dash />)}
      {[0, 1, 2].map((i) => <Txt key={i} x={98 + i * 202} y={636} anchor="middle" size={12}>Ovo je: ______________</Txt>)}
    </Page>
  );
}

// ---------- maska ----------

function MaskSheet() {
  return (
    <Page height={650}>
      <Task y={12} n={1}>Nacrtaj drugu polovinu maske kao u ogledalu, pa je oboji.</Task>
      <Grid x={20} y={40} cols={28} rows={24} cell={20} stroke={TRACE_GRAY} />
      <path d="M300 32V528" stroke={INK} strokeWidth="2" strokeDasharray="9 7" />
      <path d="M300 120L240 120L200 60L160 60L160 140L100 180L80 260L120 360L200 440L260 480L300 480" {...line} strokeWidth={3} />
      <path d="M200 60L200 120L160 140" {...line} />
      <path d="M140 240L200 200L260 240L200 280z" {...line} strokeWidth={2.6} />
      <circle cx="200" cy="240" r="20" {...line} />
      <path d="M140 180L200 160L260 180" {...line} />
      <path d="M300 160L280 200L300 240" {...line} />
      <path d="M300 260L280 320L260 340L300 340" {...line} />
      <path d="M300 380L240 380L200 360L220 400L260 420L300 420M260 380V400M280 380V400" {...line} />
      <path d="M100 280L140 300L120 340M140 300L180 320L160 360" {...line} />
      <Task y={550} n={2}>Smisli ko je tvoja maska.</Task>
      <Txt x={0} y={584}>Zove se:</Txt>
      <Rule x1={62} x2={290} y={592} />
      <Txt x={310} y={584}>Njena moć je:</Txt>
      <Rule x1={404} y={592} />
      <Txt x={0} y={622}>Nosi se kada:</Txt>
      <Rule x1={94} y={630} />
    </Page>
  );
}

export const artSheets = {
  artColorWheel: () => [<ColorWheel key="s" />],
  artWarmCool: () => [<WarmCool key="s" />],
  artLineKinds: () => [<LineKinds key="s" />],
  artSelfPortrait: () => [<SelfPortrait key="s" />],
  artMandala: () => [<Mandala key="s" />],
  artKilim: () => [<Kilim key="s" />],
  artFinishDrawing: () => [<FinishDrawing key="s" />],
  artLightDark: () => [<LightDark key="s" />],
  artTextures: () => [<Textures key="s" />],
  artMask: () => [<MaskSheet key="s" />],
} satisfies Record<string, () => ReactNode[]>;
