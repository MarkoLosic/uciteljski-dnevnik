// Listovi za česte časove maternjeg jezika: pisana slova, obrada književnog teksta i gramatika 2–5. razreda.
// Kao i language.tsx: tekst je na latinici (ijekavica), a ćirilična strana nastaje funkcijom `toCyrillic`.
// Priče, pjesma i scena na listovima su naš tekst — odlomke iz tuđih knjiga ne prepisivati.
import type { ReactNode } from 'react';
import { Star } from 'lucide-react';
import { Cell, Divider, GUIDE, INK, MUTED, Page, Pic, Rule, Rules, Task, TRACE_GRAY, Txt, W } from '../sheetParts';
import { toCyrillic } from '../writingHandbook';

export type Tr = (s: string) => string;
export interface TrProps {
  tr: Tr;
}

export const inBothScripts = (Sheet: (props: TrProps) => ReactNode) => (): ReactNode[] => [
  <Sheet key="lat" tr={(s) => s} />,
  <Sheet key="cyr" tr={toCyrillic} />,
];

// ---------- zajednički dijelovi ----------

// Oznaka i linija do kraja: „Naslov: ________“. `label` je širina oznake na latinici; ćirilični tekst je širi.
function Field({ tr, x = 0, y, w = W, label, children }: TrProps & { x?: number; y: number; w?: number; label: number; children: string }) {
  const text = tr(children);
  return (
    <>
      <Txt x={x} y={y} weight={600}>{text}</Txt>
      <Rule x1={x + (text === children ? label + 6 : label * 1.12 + 6)} x2={x + w} y={y + 9} />
    </>
  );
}

// Okvir sa naslovom i linijama za pisanje.
function NoteBox({ tr, x, y, w, h, title, lines }: TrProps & { x: number; y: number; w: number; h: number; title: string; lines: number }) {
  return (
    <g>
      <Cell x={x} y={y} w={w} h={h} r={10} />
      <Txt x={x + 12} y={y + 18} size={title === title.toUpperCase() && title.length > 20 ? 11 : 13} weight={700}>{tr(title)}</Txt>
      <Rules x1={x + 12} x2={x + w - 12} y={y + 48} n={lines} gap={26} />
    </g>
  );
}

function Chips({ tr, words, y, w, h = 30 }: TrProps & { words: string[]; y: number; w: number; h?: number }) {
  const step = W / words.length;
  return (
    <>
      {words.map((word, i) => (
        <g key={word}>
          <Cell x={i * step + (step - w) / 2} y={y} w={w} h={h} r={h / 2} dash />
          <Txt x={i * step + step / 2} y={y + h / 2 + 0.5} anchor="middle" size={14}>{tr(word)}</Txt>
        </g>
      ))}
    </>
  );
}

// Spajanje: lijevo pojmovi, desno objašnjenja drugim redom.
export type Match = readonly (readonly [term: string, meaning: string])[];
function MatchRows({ tr, pairs, order, y, gap = 29 }: TrProps & { pairs: Match; order: number[]; y: number; gap?: number }) {
  return (
    <>
      {pairs.map(([term], i) => (
        <g key={term}>
          <Txt x={132} y={y + i * gap} anchor="end" size={15} weight={600}>{tr(term)}</Txt>
          <circle cx={148} cy={y + i * gap} r="4.5" fill={INK} />
          <circle cx={292} cy={y + i * gap} r="4.5" fill={INK} />
          <Txt x={308} y={y + i * gap}>{tr(pairs[order[i]][1])}</Txt>
        </g>
      ))}
    </>
  );
}

const Stars = ({ x, y }: { x: number; y: number }) => <>{[0, 1, 2, 3, 4].map((i) => <Pic key={i} Icon={Star} x={x + i * 32} y={y} size={26} />)}</>;

// ---------- pisana slova ----------

// Uz svako slovo riječ koja počinje njime; list nema uzorak pisanog slova (pokazuje ga učitelj), pa radi uz svaki udžbenik.
export const LETTER_WORDS: Readonly<Record<string, string>> = {
  A: 'avion', B: 'brod', C: 'cvijet', Č: 'čamac', Ć: 'ćup', D: 'drvo', Dž: 'džemper', Đ: 'đak', E: 'ekran', F: 'fenjer', G: 'grad', H: 'haljina', I: 'igla', J: 'jabuka',
  K: 'kuća', L: 'lopta', Lj: 'ljeto', M: 'more', N: 'noć', Nj: 'njiva', O: 'oblak', P: 'ptica', R: 'riba', S: 'sunce', Š: 'škola', T: 'torba', U: 'ulica', V: 'voda', Z: 'zima', Ž: 'žaba',
};
export const LATIN_ORDER = Object.keys(LETTER_WORDS);
export const CYRILLIC_ORDER = 'A B V G D Đ E Ž Z I J K L Lj M N Nj O P R S T Ć U F H C Č Dž Š'.split(' ');
// Rečenica u kojoj su sva slova.
export const ALL_LETTERS = 'Ljubazni fenjerdžija čađavog lica hoće da mi pokaže štos.';

// Red za pisana slova: gornja linija, dvije srednje (visina malih slova) i donja.
function Staff({ x1, x2 = W, y }: { x1: number; x2?: number; y: number }) {
  return (
    <>
      {[0, 14, 28, 42].map((dy) => (
        <line key={dy} x1={x1} x2={x2} y1={y + dy} y2={y + dy} stroke={dy === 28 ? INK : TRACE_GRAY} strokeWidth={dy === 28 ? 1.4 : 1.1} />
      ))}
    </>
  );
}

function WrittenLetters({ tr, letters }: TrProps & { letters: string[] }) {
  return (
    <Page height={650}>
      <Txt x={4} y={10} size={12} weight={700}>{tr('SLOVO')}</Txt>
      <Txt x={100} y={10} size={12} weight={700}>{tr('PIŠEM SLOVO')}</Txt>
      <Txt x={350} y={10} size={12} weight={700}>{tr('PIŠEM RIJEČ')}</Txt>
      {letters.map((l, i) => {
        const y = 28 + i * 62;
        return (
          <g key={l}>
            <Txt x={4} y={y + 13} size={23} weight={700}>{`${tr(l)} ${tr(l.toLowerCase())}`}</Txt>
            <Txt x={4} y={y + 38} size={14}>{tr(LETTER_WORDS[l])}</Txt>
            <Staff x1={100} x2={334} y={y} />
            <Staff x1={350} y={y} />
          </g>
        );
      })}
    </Page>
  );
}

function WrittenSentences({ tr }: TrProps) {
  return (
    <Page height={640}>
      <Task y={12} n={1}>{tr('U ovoj rečenici su sva slova. Prepiši je pisanim slovima.')}</Task>
      <Txt x={6} y={42} size={18} weight={600}>{tr(ALL_LETTERS)}</Txt>
      {[70, 130].map((y) => <Staff key={y} x1={0} y={y} />)}
      <Task y={206} n={2}>{tr('Učitelj diktira, a ti pišeš pisanim slovima.')}</Task>
      {[230, 290, 350].map((y) => <Staff key={y} x1={0} y={y} />)}
      <Task y={426} n={3}>{tr('Napiši pisanim slovima svoje ime i rečenicu o sebi.')}</Task>
      {[450, 510].map((y) => <Staff key={y} x1={0} y={y} />)}
      <Txt x={0} y={590} weight={700}>{tr('Moje najljepše slovo je:')}</Txt>
      <Rule x1={180} x2={270} y={599} />
      <Txt x={300} y={590} weight={700}>{tr('Još vježbam slovo:')}</Txt>
      <Rule x1={440} y={599} />
    </Page>
  );
}

const writtenPages = (tr: Tr, order: string[]): ReactNode[] => [
  ...[0, 10, 20].map((from) => <WrittenLetters key={from} tr={tr} letters={order.slice(from, from + 10)} />),
  <WrittenSentences key="sentences" tr={tr} />,
];

// ---------- samoglasnici i suglasnici ----------

export const VOWEL_WORDS = ['škola', 'jabuka', 'učiteljica', 'sunce', 'ormar', 'avion'];
export const R_WORDS = [['prst', true], ['riba', false], ['vrt', true], ['mrav', false], ['srce', true], ['ruka', false], ['drvo', true], ['torba', false], ['krv', true], ['trn', true]] as const;
const CHANGE_VOWEL = ['luk – l__k', 'rak – r__k', 'san – s__n', 'bor – b__r'];

function Vowels({ tr }: TrProps) {
  const order = tr('B') === 'B' ? LATIN_ORDER : CYRILLIC_ORDER;
  return (
    <Page height={640}>
      <Task y={12} n={1}>{tr('Oboji samoglasnike crveno, a suglasnike ostavi bijele.')}</Task>
      {order.map((l, i) => (
        <g key={l}>
          <Cell x={2 + (i % 10) * 60} y={32 + Math.floor(i / 10) * 50} w={52} h={42} />
          <Txt x={28 + (i % 10) * 60} y={54 + Math.floor(i / 10) * 50} anchor="middle" size={20} weight={700}>{tr(l)}</Txt>
        </g>
      ))}
      <Txt x={6} y={202}>{tr('Samoglasnika ima _____, a suglasnika _____.')}</Txt>
      <Task y={238} n={2}>{tr('Podvuci samoglasnike i upiši koliko ih je.')}</Task>
      {VOWEL_WORDS.map((w, i) => {
        const x = (i % 3) * 204;
        const y = 276 + Math.floor(i / 3) * 44;
        return (
          <g key={w}>
            <Txt x={x + 6} y={y} size={19} weight={600}>{tr(w)}</Txt>
            <Cell x={x + 134} y={y - 15} w={34} h={30} />
          </g>
        );
      })}
      <Task y={370} n={3}>{tr('Nekad R gradi slog kao da je samoglasnik. Zaokruži takve riječi.')}</Task>
      {R_WORDS.map(([w], i) => (
        <Txt key={w} x={60 + (i % 5) * 120} y={408 + Math.floor(i / 5) * 40} anchor="middle" size={19} weight={600}>{tr(w)}</Txt>
      ))}
      <Task y={492} n={4}>{tr('Upiši drugi samoglasnik i napravi novu riječ.')}</Task>
      {CHANGE_VOWEL.map((s, i) => (
        <Txt key={s} x={6 + i * 152} y={528} size={18} weight={600}>{tr(s)}</Txt>
      ))}
      <Task y={570} n={5}>{tr('Napiši riječ koja ima isti broj samoglasnika i suglasnika.')}</Task>
      <Rule y={614} />
    </Page>
  );
}

// ---------- riječca NE ----------

const AFFIRMATIVE = ['Idem u školu.', 'Imam psa.', 'Hoću sok od jabuke.', 'Ja sam umoran.'];
export const NE_PAIRS = [['ne radim', 'neradim'], ['neznam', 'ne znam'], ['neću', 'ne ću'], ['nemogu', 'ne mogu'], ['ne mam', 'nemam'], ['ne volim', 'nevolim'], ['nisam', 'ni sam'], ['ne moj', 'nemoj']];
const NE_NOUNS = ['sreća', 'red', 'strpljiv', 'poznat'];
const LI_SENTENCES = ['Znaš ovu igru.', 'Voliš čokoladu.', 'Ideš na more.'];

function Negation({ tr }: TrProps) {
  return (
    <Page height={650}>
      <Task y={12} n={1}>{tr('Napiši odričnu rečenicu.')}</Task>
      {AFFIRMATIVE.map((s, i) => (
        <g key={s}>
          <Txt x={6} y={44 + i * 36} size={16}>{tr(s)}</Txt>
          <Rule x1={210} y={53 + i * 36} />
        </g>
      ))}
      <Task y={206} n={2}>{tr('Zaokruži pravilno napisano.')}</Task>
      {NE_PAIRS.map((pair, i) => {
        const x = (i % 2) * 306;
        const y = 242 + Math.floor(i / 2) * 40;
        return pair.map((w, k) => (
          <g key={w}>
            <Cell x={x + 6 + k * 142} y={y - 16} w={132} h={32} r={16} />
            <Txt x={x + 72 + k * 142} y={y} anchor="middle" size={16} weight={600}>{tr(w)}</Txt>
          </g>
        ));
      })}
      <Task y={416} n={3}>{tr('Uz imenice i pridjeve NE se piše zajedno. Napravi suprotnu riječ.')}</Task>
      {NE_NOUNS.map((w, i) => {
        const x = (i % 2) * 306;
        const y = 452 + Math.floor(i / 2) * 36;
        return (
          <g key={w}>
            <Txt x={x + 6} y={y} size={16} weight={600}>{tr(w)} –</Txt>
            <Rule x1={x + 100} x2={x + 288} y={y + 9} />
          </g>
        );
      })}
      <Task y={530} n={4}>{tr('Napravi pitanje sa riječcom LI. Ona se uvijek piše odvojeno.')}</Task>
      {LI_SENTENCES.map((s, i) => (
        <g key={s}>
          <Txt x={6} y={564 + i * 34} size={16}>{tr(s)}</Txt>
          <Rule x1={210} y={573 + i * 34} />
        </g>
      ))}
    </Page>
  );
}

// ---------- upravni govor, dvotačka, navodnici ----------

const LISTING = ['Na pijaci smo kupili jabuke kruške šljive i grožđe.', 'U torbi imam ove stvari knjigu svesku pernicu i užinu.', 'Čitam knjigu Ježeva kućica.'];
const MODELS = ['Ana reče: „Idem kući.“', '„Idem kući“, reče Ana.', '„Idem kući“, reče Ana, „jer pada kiša.“'];
const UNMARKED = ['Mama pita Jesi li gladan', 'Dolazim odmah viknu Luka', 'Sutra reče baka idemo u šumu'];
const TO_INDIRECT = ['Marko kaže: „Učim pjesmu.“', 'Sestra reče: „Gledam film.“', 'Učitelj pita: „Ko čita?“'];

function DirectSpeech({ tr }: TrProps) {
  return (
    <Page height={655}>
      <Task y={12} n={1}>{tr('Prepiši i dodaj zareze, dvotačku ili navodnike.')}</Task>
      {LISTING.map((s, i) => (
        <g key={s}>
          <Txt x={6} y={40 + i * 56} size={16}>{tr(s)}</Txt>
          <Rule y={76 + i * 56} />
        </g>
      ))}
      <Cell x={1} y={204} w={598} h={104} r={12} fill="#f9fafb" />
      <Txt x={16} y={222} size={13} weight={700}>{tr('Upravni govor: tuđe riječi prenosimo tačno i pišemo ih pod navodnicima.')}</Txt>
      {MODELS.map((s, i) => <Txt key={s} x={16} y={246 + i * 23} size={15}>{`${i + 1})  ${tr(s)}`}</Txt>)}
      <Task y={332} n={2}>{tr('Prepiši rečenice i stavi sve znakove.')}</Task>
      {UNMARKED.map((s, i) => (
        <g key={s}>
          <Txt x={6} y={362 + i * 42} size={16}>{tr(s)}</Txt>
          <Rule x1={262} y={371 + i * 42} />
        </g>
      ))}
      <Task y={490} n={3}>{tr('Neupravni govor: prepričaj svojim riječima, bez navodnika.')}</Task>
      {TO_INDIRECT.map((s, i) => (
        <g key={s}>
          <Txt x={6} y={522 + i * 42} size={16}>{tr(s)}</Txt>
          <Rule x1={262} y={531 + i * 42} />
        </g>
      ))}
      <Txt x={300} y={644} anchor="middle" size={12} fill={MUTED}>{tr('Pomoć: Ana reče da ide kući.')}</Txt>
    </Page>
  );
}

// ---------- umanjenice i uvećanice ----------

export const SMALL_BIG = [['kuća', 'kućica', 'kućerina'], ['nos', 'nosić', 'nosina'], ['ruka', 'ručica', 'ručetina'], ['brod', 'brodić', 'brodina'], ['knjiga', 'knjižica', 'knjižurina']];
export const FROM_SMALL = [['gradić', 'grad'], ['cvjetić', 'cvijet'], ['zvjezdica', 'zvijezda'], ['ključić', 'ključ'], ['ptičica', 'ptica'], ['oblačić', 'oblak']];
export const IC_CIC = [['kamen', 'kamenčić'], ['list', 'listić'], ['prozor', 'prozorčić'], ['nož', 'nožić'], ['balkon', 'balkončić'], ['crv', 'crvić']];
const ICA = ['nožica', 'stolica', 'vodica', 'ulica', 'glavica'];

function Diminutives({ tr }: TrProps) {
  const col = [1, 201, 401];
  return (
    <Page height={650}>
      <Task y={12} n={1}>{tr('Popuni tabelu. Prvi red je primjer.')}</Task>
      {['RIJEČ', 'NEŠTO MALO', 'NEŠTO VELIKO'].map((h, i) => <Txt key={h} x={col[i] + 99} y={42} anchor="middle" size={13} weight={700}>{tr(h)}</Txt>)}
      {SMALL_BIG.map((row, r) => row.map((w, c) => (
        <g key={w}>
          <rect x={col[c]} y={56 + r * 34} width="198" height="34" fill="#fff" stroke={TRACE_GRAY} strokeWidth="1.2" />
          {(c === 0 || r === 0) && <Txt x={col[c] + 99} y={73 + r * 34} anchor="middle" size={17} weight={c === 0 ? 700 : 500}>{tr(w)}</Txt>}
        </g>
      )))}
      <Task y={256} n={2}>{tr('Od koje riječi je nastala umanjenica?')}</Task>
      {FROM_SMALL.map(([w], i) => {
        const x = (i % 2) * 306;
        const y = 292 + Math.floor(i / 2) * 36;
        return (
          <g key={w}>
            <Txt x={x + 6} y={y} size={16} weight={600}>{tr(w)} –</Txt>
            <Rule x1={x + 110} x2={x + 288} y={y + 9} />
          </g>
        );
      })}
      <Task y={408} n={3}>{tr('Dodaj -ić ili -čić i napiši cijelu riječ.')}</Task>
      {IC_CIC.map(([w], i) => {
        const x = (i % 2) * 306;
        const y = 444 + Math.floor(i / 2) * 36;
        return (
          <g key={w}>
            <Txt x={x + 6} y={y} size={16} weight={600}>{tr(w)} –</Txt>
            <Rule x1={x + 110} x2={x + 288} y={y + 9} />
          </g>
        );
      })}
      <Task y={560} n={4}>{tr('Dvije riječi nisu umanjenice, iako se završavaju na -ica. Precrtaj ih.')}</Task>
      <Chips tr={tr} words={ICA} y={580} w={104} />
      <Txt x={0} y={634} weight={700}>{tr('Moja omiljena umanjenica:')}</Txt>
      <Rule x1={194} y={643} />
    </Page>
  );
}

// ---------- poređenje pridjeva ----------

// `shown` je kolona koja je upisana; ostale dijete popunjava.
export const DEGREES: [forms: string[], shown: number][] = [
  [['visok', 'viši', 'najviši'], 0], [['lijep', 'ljepši', 'najljepši'], 0], [['jak', 'jači', 'najjači'], 1], [['bijel', 'bjelji', 'najbjelji'], 0],
  [['dobar', 'bolji', 'najbolji'], 1], [['jasan', 'jasniji', 'najjasniji'], 0], [['mlad', 'mlađi', 'najmlađi'], 2], [['dug', 'duži', 'najduži'], 0],
];
export const DEGREE_PAIRS = [['najači', 'najjači'], ['najljepši', 'naj ljepši'], ['visočiji', 'viši'], ['najjasniji', 'najasniji']];
const COMPARE = ['Igman je visok, a Maglić je još ______________ .', 'Drina je duga, a Sava je još ______________ .', 'Moj ranac je težak, a tvoj je još ______________ .'];

function Comparison({ tr }: TrProps) {
  const col = [1, 201, 401];
  return (
    <Page height={650}>
      <Task y={12} n={1}>{tr('Popuni tabelu.')}</Task>
      {[['POZITIV', 'kakav je?'], ['KOMPARATIV', 'ima više te osobine'], ['SUPERLATIV', 'ima je najviše']].map(([h, q], i) => (
        <g key={h}>
          <Txt x={col[i] + 99} y={38} anchor="middle" size={13} weight={700}>{tr(h)}</Txt>
          <Txt x={col[i] + 99} y={54} anchor="middle" size={11.5}>{tr(q)}</Txt>
        </g>
      ))}
      {DEGREES.map(([forms, shown], r) => forms.map((w, c) => (
        <g key={w}>
          <rect x={col[c]} y={66 + r * 35} width="198" height="35" fill="#fff" stroke={TRACE_GRAY} strokeWidth="1.2" />
          {c === shown && <Txt x={col[c] + 99} y={84 + r * 35} anchor="middle" size={17} weight={600}>{tr(w)}</Txt>}
        </g>
      )))}
      <Task y={374} n={2}>{tr('Zaokruži pravilno napisano.')}</Task>
      {DEGREE_PAIRS.map((pair, i) => {
        const x = (i % 2) * 306;
        const y = 410 + Math.floor(i / 2) * 40;
        return pair.map((w, k) => (
          <g key={w}>
            <Cell x={x + 6 + k * 142} y={y - 16} w={132} h={32} r={16} />
            <Txt x={x + 72 + k * 142} y={y} anchor="middle" size={16} weight={600}>{tr(w)}</Txt>
          </g>
        ));
      })}
      <Task y={490} n={3}>{tr('Dopuni rečenice komparativom.')}</Task>
      {COMPARE.map((s, i) => <Txt key={s} x={6} y={522 + i * 32} size={16}>{tr(s)}</Txt>)}
      <Task y={618} n={4}>{tr('Napiši rečenicu sa superlativom:')}</Task>
      <Rule x1={296} y={627} />
    </Page>
  );
}

// ---------- priča u slikama (1. razred) ----------

function Face({ cx, cy, mouth }: { cx: number; cy: number; mouth: string }) {
  return (
    <g fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round">
      <circle cx={cx} cy={cy} r="28" fill="#fff" />
      <circle cx={cx - 10} cy={cy - 7} r="2.4" fill={INK} />
      <circle cx={cx + 10} cy={cy - 7} r="2.4" fill={INK} />
      <path d={mouth} transform={`translate(${cx} ${cy})`} />
    </g>
  );
}

function PictureStory({ tr }: TrProps) {
  return (
    <Page height={650}>
      <Field tr={tr} y={12} label={98}>Naslov priče:</Field>
      <Task y={50} n={1}>{tr('Nacrtaj šta se dogodilo.')}</Task>
      {['POČETAK', 'SREDINA', 'KRAJ'].map((s, i) => (
        <g key={s}>
          <Cell x={1 + i * 203} y={68} w={192} h={190} r={12} />
          <Txt x={97 + i * 203} y={84} anchor="middle" size={13} weight={700}>{tr(s)}</Txt>
        </g>
      ))}
      <Task y={290} n={2}>{tr('Ko je u priči? Nacrtaj likove i oboji okvir oko najvažnijeg.')}</Task>
      {[0, 1, 2, 3].map((i) => <Cell key={i} x={1 + i * 152} y={308} w={142} h={122} r={12} dash />)}
      <Task y={462} n={3}>{tr('Kako se završila priča? Oboji lice.')}</Task>
      {[['veselo', 'M-12 7Q0 20 12 7'], ['tužno', 'M-11 14Q0 3 11 14'], ['neobično', 'M-5 11a5 6 0 1 0 10 0a5 6 0 1 0 -10 0']].map(([name, d], i) => (
        <g key={name}>
          <Face cx={100 + i * 200} cy={510} mouth={d} />
          <Txt x={100 + i * 200} y={554} anchor="middle">{tr(name)}</Txt>
        </g>
      ))}
      <Task y={588} n={4}>{tr('Šta smo naučili iz priče? Reci ili napiši.')}</Task>
      <Rule y={634} />
    </Page>
  );
}

// ---------- basna ----------

const FABLE = [
  'Skakavac se smijao pužu: „Ti ni do jezera nećeš stići prije zime!“',
  'Puž je samo klimnuo i krenuo. Skakavac je skakao čas lijevo, čas',
  'desno, zastajao kod svakog cvijeta i na kraju zaspao u hladu.',
  'Uveče je žedan stigao do jezera. Puž je već sjedio na obali.',
  '„Sačuvao sam ti mjesto“, reče. „Voda je ukusnija u društvu.“',
];
const TRAITS = ['strpljiv', 'hvalisav', 'uporan', 'podrugljiv', 'dobar', 'nepažljiv'];
const MORALS = ['A)  Ko je brži, uvijek stiže prvi.', 'B)  Upornost vrijedi više od hvalisanja.', 'C)  Na put ne treba kretati ljeti.'];

function Fable({ tr }: TrProps) {
  return (
    <Page height={655}>
      <Cell x={1} y={1} w={598} h={160} r={12} />
      <Txt x={300} y={21} anchor="middle" size={17} weight={700}>{tr('Puž i skakavac')}</Txt>
      {FABLE.map((s, i) => <Txt key={s} x={18} y={48 + i * 23} size={15.5}>{tr(s)}</Txt>)}
      <Task y={184} n={1}>{tr('Koja osobina kome pripada? Upiši je na pravo mjesto.')}</Task>
      <Chips tr={tr} words={TRAITS} y={202} w={92} />
      {['PUŽ', 'SKAKAVAC'].map((s, i) => (
        <g key={s}>
          <Txt x={6} y={254 + i * 32} weight={700}>{tr(s)}</Txt>
          <Rule x1={100} y={262 + i * 32} />
        </g>
      ))}
      <Task y={322} n={2}>{tr('Zaokruži pouku basne.')}</Task>
      {MORALS.map((s, i) => <Txt key={s} x={6} y={348 + i * 24} size={15}>{tr(s).replace(/^Ц\)/, 'В)')}</Txt>)}
      <Divider y={418} />
      <Task y={438} n={3}>{tr('Basna sa časa')}</Task>
      <Field tr={tr} y={466} w={350} label={54}>Naslov:</Field>
      <Field tr={tr} x={366} y={466} w={234} label={46}>Pisac:</Field>
      <Field tr={tr} y={500} label={164}>Životinje i kakve su:</Field>
      <Rule y={541} />
      <Field tr={tr} y={568} label={176}>Pouka mojim riječima:</Field>
      <Rule y={609} />
      <Field tr={tr} y={636} label={226}>Kada ta pouka vrijedi i za ljude?</Field>
    </Page>
  );
}

// ---------- bajka ----------

export const REAL_MAGIC = [['Djevojčica bere jagode u šumi.', false], ['Vuk govori ljudskim glasom.', true], ['Ogledalo odgovara na pitanja.', true], ['Otac odlazi na dug put.', false], ['Čizme jednim korakom prelaze brdo.', true], ['Baka priča priču unuci.', false]] as const;

function FairyTale({ tr }: TrProps) {
  return (
    <Page height={650}>
      <Task y={12} n={1}>{tr('Upiši S ako se to može stvarno dogoditi, a Č ako je čudesno.')}</Task>
      {REAL_MAGIC.map(([s], i) => {
        const x = (i % 2) * 306;
        const y = 48 + Math.floor(i / 2) * 36;
        return (
          <g key={s}>
            <Cell x={x + 2} y={y - 14} w={28} h={28} />
            <Txt x={x + 38} y={y}>{tr(s)}</Txt>
          </g>
        );
      })}
      <Divider y={152} />
      <Task y={174} n={2}>{tr('Bajka sa časa')}</Task>
      <Field tr={tr} y={202} w={330} label={54}>Naslov:</Field>
      <Field tr={tr} x={346} y={202} w={254} label={122}>Pisac ili narodna:</Field>
      {['DOBRI LIKOVI', 'ZLI LIKOVI', 'ČUDESNI PREDMETI I BIĆA'].map((s, i) => <NoteBox key={s} tr={tr} x={1 + i * 203} y={226} w={192} h={114} title={s} lines={3} />)}
      <Task y={366} n={3}>{tr('Prati put junaka od početka do kraja bajke.')}</Task>
      {['1.  Kako bajka počinje?', '2.  Koja nevolja ili zadatak čeka junaka?', '3.  Ko ili šta mu pomaže?', '4.  Kako se bajka završava?'].map((s, i) => (
        <NoteBox key={s} tr={tr} x={1 + (i % 2) * 304} y={384 + Math.floor(i / 2) * 100} w={294} h={90} title={s} lines={2} />
      ))}
      <Task y={606} n={4}>{tr('U bajkama se neki broj često ponavlja. Koji je u ovoj i gdje?')}</Task>
      <Rule y={642} />
    </Page>
  );
}

// ---------- pjesma ----------

export const POEM = [
  ['Oblak nosi torbu punu kiše,', 'po krovu polako pjesmu piše.', 'Bara u dvorištu sva se smije,', 'žabac u njoj kišobran krije.'],
  ['Kad sunce proviri iza grana,', 'duga se digne, sva išarana,', 'a oblak, prazan i sasvim lak,', 'ode da spava u prvi mrak.'],
];
export const RHYMES = [['kiše', 'piše'], ['smije', 'krije'], ['grana', 'išarana'], ['lak', 'mrak']];

function Poem({ tr }: TrProps) {
  return (
    <Page height={655}>
      <Cell x={1} y={1} w={598} h={136} r={12} />
      <Txt x={300} y={20} anchor="middle" size={17} weight={700}>{tr('Oblak piše pjesmu')}</Txt>
      {POEM.map((strofa, s) => strofa.map((v, i) => <Txt key={v} x={26 + s * 290} y={48 + i * 23} size={16}>{tr(v)}</Txt>))}
      <Task y={162} n={1}>{tr('Prebroj i upiši.')}</Task>
      <Txt x={6} y={190} size={15}>{tr('Pjesma ima _____ strofe i _____ stihova. Jedna strofa ima _____ stiha.')}</Txt>
      <Task y={222} n={2}>{tr('Pronađi riječ koja se rimuje.')}</Task>
      {RHYMES.map(([w], i) => (
        <g key={w}>
          <Txt x={6 + i * 152} y={250} size={16} weight={600}>{tr(w)} –</Txt>
          <Rule x1={76 + i * 152} x2={142 + i * 152} y={259} />
        </g>
      ))}
      <Task y={286} n={3}>{tr('U pjesmi se oblak ponaša kao čovjek. Podvuci dva takva stiha.')}</Task>
      <Divider y={308} />
      <Task y={330} n={4}>{tr('Pjesma sa časa')}</Task>
      <Field tr={tr} y={360} w={330} label={54}>Naslov:</Field>
      <Field tr={tr} x={346} y={360} w={254} label={62}>Pjesnik:</Field>
      <Field tr={tr} y={394} w={140} label={76}>Strofa ima:</Field>
      <Field tr={tr} x={160} y={394} w={170} label={86}>Stihova ima:</Field>
      <Field tr={tr} x={346} y={394} w={254} label={78}>Rimuju se:</Field>
      <Field tr={tr} y={428} label={214}>O čemu pjesnik pjeva (motivi):</Field>
      <Field tr={tr} y={462} label={214}>Dok je slušam, osjećam se:</Field>
      <Txt x={0} y={496} weight={600}>{tr('Stih koji mi se najviše sviđa:')}</Txt>
      <Rules x2={330} y={534} n={4} gap={32} />
      <Cell x={350} y={486} w={249} h={166} r={12} dash />
      <Txt x={474} y={502} anchor="middle" size={12}>{tr('Nacrtaj pjesničku sliku')}</Txt>
    </Page>
  );
}

// ---------- lektira ----------

function BookReport({ tr }: TrProps) {
  return (
    <Page height={655}>
      <Field tr={tr} y={12} w={350} label={54}>Naslov:</Field>
      <Field tr={tr} x={366} y={12} w={234} label={46}>Pisac:</Field>
      <Field tr={tr} y={46} w={290} label={104}>Gdje se događa:</Field>
      <Field tr={tr} x={306} y={46} w={294} label={108}>Kada se događa:</Field>
      <Task y={82} n={1}>{tr('Glavni lik: napiši osobinu i događaj koji je pokazuje.')}</Task>
      <Field tr={tr} y={112} w={290} label={34}>Lik:</Field>
      {[0, 1].map((i) => (
        <g key={i}>
          <Field tr={tr} y={146 + i * 32} w={196} label={64}>Osobina:</Field>
          <Field tr={tr} x={206} y={146 + i * 32} w={394} label={112}>Vidi se kada…</Field>
        </g>
      ))}
      <Field tr={tr} x={306} y={112} w={294} label={98}>Ostali likovi:</Field>
      <Task y={214} n={2}>{tr('Pet najvažnijih događaja, po redu')}</Task>
      {[1, 2, 3, 4, 5].map((n) => (
        <g key={n}>
          <Txt x={6} y={242 + (n - 1) * 30} weight={700}>{n}.</Txt>
          <Rule x1={28} y={250 + (n - 1) * 30} />
        </g>
      ))}
      <Task y={396} n={3}>{tr('Šta nam pisac poručuje?')}</Task>
      <Rules y={428} n={2} gap={28} />
      <Task y={482} n={4}>{tr('Nove riječi i njihovo značenje')}</Task>
      {[0, 1].map((i) => (
        <g key={i}>
          <Rule x2={150} y={514 + i * 30} />
          <Txt x={160} y={506 + i * 30}>–</Txt>
          <Rule x1={176} x2={390} y={514 + i * 30} />
        </g>
      ))}
      <Task y={572} n={5}>{tr('Moja ocjena (oboji zvjezdice)')}</Task>
      <Stars x={24} y={600} />
      <Field tr={tr} y={638} w={390} label={130}>Preporučujem je:</Field>
      <Cell x={410} y={470} w={189} h={182} r={12} dash />
      <Txt x={504} y={486} anchor="middle" size={12}>{tr('Moja korica knjige')}</Txt>
    </Page>
  );
}

// ---------- dramski tekst ----------

const SCENE: [who: string, note: string, line: string][] = [
  ['MAJA', '(traži po torbi)', 'Nema je! Nestala mi je olovka!'],
  ['LUKA', '(šapatom)', 'Možda je otišla na odmor.'],
  ['MAJA', '', 'Luka, ovo nije smiješno!'],
  ['LUKA', '(pokazuje prstom)', 'A šta ti je to iza uha?'],
  ['MAJA', '(opipa uho)', 'Eto! I ona voli da sluša.'],
];
export const DRAMA_TERMS: Match = [
  ['dijalog', 'razgovor dva ili više lica'], ['monolog', 'jedno lice govori samo'], ['didaskalije', 'uputstva glumcima, u zagradi'], ['pozornica', 'mjesto na kojem se glumi'], ['kostim', 'odjeća koju glumac nosi u predstavi'],
];

function Drama({ tr }: TrProps) {
  return (
    <Page height={655}>
      <Cell x={1} y={1} w={598} h={156} r={12} />
      <Txt x={300} y={21} anchor="middle" size={17} weight={700}>{tr('Izgubljena olovka')}</Txt>
      {SCENE.map(([who, note, line], i) => (
        <g key={line}>
          <Txt x={18} y={48 + i * 23} size={15} weight={700}>{tr(who)}</Txt>
          <Txt x={76} y={48 + i * 23} size={14} fill="#4b5563">{tr(note)}</Txt>
          <Txt x={212} y={48 + i * 23} size={15.5}>{tr(line)}</Txt>
        </g>
      ))}
      <Task y={180} n={1}>{tr('Odgovori.')}</Task>
      <Field tr={tr} y={208} label={166}>Lica u ovoj sceni su:</Field>
      <Field tr={tr} y={240} w={290} label={206}>Koliko puta govori Maja?</Field>
      <Txt x={306} y={240} weight={600}>{tr('Podvuci uputstva za glumce.')}</Txt>
      <Task y={274} n={2}>{tr('Spoji pojam sa objašnjenjem.')}</Task>
      <MatchRows tr={tr} pairs={DRAMA_TERMS} order={[3, 0, 4, 1, 2]} y={304} />
      <Task y={456} n={3}>{tr('Nastavi scenu. Upiši ko govori, a u zagradu kako to govori.')}</Task>
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <Rule x2={90} y={492 + i * 33} />
          <Txt x={98} y={484 + i * 33}>(</Txt>
          <Rule x1={106} x2={198} y={492 + i * 33} />
          <Txt x={201} y={484 + i * 33}>):</Txt>
          <Rule x1={218} y={492 + i * 33} />
        </g>
      ))}
      <Task y={618} n={4}>{tr('Odigrajte scenu. Koju ulogu biraš i zašto?')}</Task>
      <Rule y={648} />
    </Page>
  );
}

// ---------- opis ----------

function Description({ tr }: TrProps) {
  return (
    <Page height={655}>
      <Task y={12} n={1}>{tr('Šta opisuješ? Oboji i upiši.')}</Task>
      <Chips tr={tr} words={['osobu', 'lik iz priče', 'životinju', 'predmet', 'prostoriju', 'prirodu']} y={30} w={94} />
      <Field tr={tr} y={82} label={72}>Opisujem:</Field>
      <Task y={118} n={2}>{tr('Zapiši šta primjećuješ.')}</Task>
      {['Vidim (oblik, veličina, boje):', 'Čujem:', 'Mirišem ili dodirujem:', 'Kakav je (osobine):', 'Kako se osjećam:'].map((s, i) => (
        <Field key={s} tr={tr} y={146 + i * 31} label={208}>{s}</Field>
      ))}
      <Task y={314} n={3}>{tr('Poređenje pomaže čitaocu da vidi ono što ti vidiš. Dopuni.')}</Task>
      {['mekan kao', 'tih kao', 'visok kao', 'sjajan kao'].map((s, i) => (
        <Field key={s} tr={tr} x={(i % 2) * 306} y={344 + Math.floor(i / 2) * 32} w={290} label={84}>{s}</Field>
      ))}
      <Task y={414} n={4}>{tr('Napiši opis: prvo cjelinu, zatim pojedinosti, a na kraju svoj utisak.')}</Task>
      <Rules y={448} n={6} gap={29} />
      {['Koristio sam bar pet pridjeva.', 'Imam jedno poređenje.'].map((s, i) => (
        <g key={s}>
          <Cell x={2 + i * 306} y={627} w={18} h={18} r={4} />
          <Txt x={30 + i * 306} y={636}>{tr(s)}</Txt>
        </g>
      ))}
    </Page>
  );
}

// ---------- film, predstava i mediji ----------

export const MEDIA_JOBS: Match = [
  ['režiser', 'vodi snimanje ili probe'], ['glumac', 'igra ulogu'], ['scenarista', 'piše tekst po kojem se snima'], ['snimatelj', 'radi sa kamerom'], ['novinar', 'prikuplja i piše vijesti'],
];
export const NET_RULES = [['Svoju lozinku kažem samo roditeljima.', true], ['Vjerujem svemu što pročitam na internetu.', false], ['Prije nego što objavim tuđu sliku, pitam tu osobu.', true]] as const;

function Media({ tr }: TrProps) {
  return (
    <Page height={655}>
      <Task y={12} n={1}>{tr('Šta si gledao, slušao ili čitao? Oboji i upiši.')}</Task>
      <Chips tr={tr} words={['film', 'crtani film', 'predstava', 'emisija', 'časopis']} y={30} w={108} />
      <Field tr={tr} y={82} label={54}>Naslov:</Field>
      <Field tr={tr} y={114} label={180}>O čemu govori (ukratko):</Field>
      <Rule y={153} />
      <Field tr={tr} y={180} w={330} label={150}>Najzanimljiviji lik:</Field>
      <Field tr={tr} y={212} w={330} label={150}>Dopalo mi se:</Field>
      <Field tr={tr} y={244} w={330} label={150}>Promijenio bih:</Field>
      <Txt x={0} y={280} weight={600}>{tr('Moja ocjena:')}</Txt>
      <Stars x={124} y={280} />
      <rect x={350} y={170} width="249" height="136" rx="8" fill="#fff" stroke={INK} strokeWidth="1.6" />
      {Array.from({ length: 12 }, (_, i) => [175, 293].map((y) => <rect key={`${i}-${y}`} x={357 + i * 20.2} y={y} width="12" height="8" rx="2" fill={GUIDE} stroke={INK} strokeWidth="1" />))}
      <Txt x={474} y={198} anchor="middle" size={12}>{tr('Nacrtaj najbolji prizor')}</Txt>
      <Task y={338} n={2}>{tr('Ko šta radi? Spoji.')}</Task>
      <MatchRows tr={tr} pairs={MEDIA_JOBS} order={[2, 4, 0, 1, 3]} y={368} gap={30} />
      <Task y={528} n={3}>{tr('Pametno na internetu: zaokruži DA ili NE.')}</Task>
      {NET_RULES.map(([s], i) => (
        <g key={s}>
          <Txt x={6} y={558 + i * 30} size={15}>{tr(s)}</Txt>
          <Txt x={480} y={558 + i * 30} weight={700}>{tr('DA')}</Txt>
          <Txt x={540} y={558 + i * 30} weight={700}>{tr('NE')}</Txt>
        </g>
      ))}
      <Txt x={300} y={646} anchor="middle" size={12.5} fill={MUTED}>{tr('Kad nisi siguran da li je nešto tačno, provjeri na još jednom mjestu ili pitaj odraslog.')}</Txt>
    </Page>
  );
}

export const languageLessonSheets = {
  langWrittenLatin: () => writtenPages((s) => s, LATIN_ORDER),
  langWrittenCyrillic: () => writtenPages(toCyrillic, CYRILLIC_ORDER),
  langPictureStory: inBothScripts(PictureStory),
  langFable: inBothScripts(Fable),
  langFairyTale: inBothScripts(FairyTale),
  langPoem: inBothScripts(Poem),
  langBookReport: inBothScripts(BookReport),
  langDrama: inBothScripts(Drama),
  langDescription: inBothScripts(Description),
  langMedia: inBothScripts(Media),
  langVowels: inBothScripts(Vowels),
  langNegation: inBothScripts(Negation),
  langDirectSpeech: inBothScripts(DirectSpeech),
  langDiminutives: inBothScripts(Diminutives),
  langComparison: inBothScripts(Comparison),
} satisfies Record<string, () => ReactNode[]>;
