// Srpski jezik, 1–4. razred: deset listova, svaki ima stranu latinicom i istu stranu ćirilicom.
// Tekst je pisan latinicom (ijekavica) i preslovljava se funkcijom `toCyrillic`.
import type { ReactNode } from 'react';
import { Apple, Car, Cat, Dog, Fish, Pencil, Rabbit, Sun, Turtle, Umbrella, type LucideIcon } from 'lucide-react';
import { Cell, Divider, INK, Page, Pic, Rule, Rules, Task, TRACE_GRAY, Txt } from '../sheetParts';
import { toCyrillic } from '../writingHandbook';

type Tr = (s: string) => string;
interface TrProps {
  tr: Tr;
}

// ---------- slogovi ----------

const SYLLABLE_WORDS: [LucideIcon, string][] = [
  [Fish, 'riba'], [Dog, 'pas'], [Apple, 'jabuka'], [Sun, 'sunce'], [Umbrella, 'kišobran'],
  [Car, 'auto'], [Turtle, 'kornjača'], [Rabbit, 'zec'], [Pencil, 'olovka'], [Cat, 'mačka'],
];
const MIXED_SYLLABLES = ['la – ško', 'ca – pti', 'ga – knji', 'ko – mlije', 'ta – vra', 'ka – ru'];

function SyllableSheet({ tr }: TrProps) {
  return (
    <Page height={645}>
      <Task y={12} n={1}>{tr('Pljesni za svaki slog, oboji toliko kružića i razdvoji riječ.')}</Task>
      {SYLLABLE_WORDS.map(([Icon, word], i) => {
        const x = (i % 2) * 306;
        const y = 56 + Math.floor(i / 2) * 62;
        return (
          <g key={word}>
            <Pic Icon={Icon} x={x + 18} y={y} size={32} />
            <Txt x={x + 44} y={y - 11} size={16} weight={700}>{tr(word)}</Txt>
            {[0, 1, 2, 3].map((k) => <circle key={k} cx={x + 52 + k * 20} cy={y + 13} r="7" fill="#fff" stroke={INK} strokeWidth="1.6" />)}
            <Rule x1={x + 140} x2={x + 288} y={y + 18} />
          </g>
        );
      })}
      <Task y={376} n={2}>{tr('Slogovi su se izmiješali. Koje su to riječi?')}</Task>
      {MIXED_SYLLABLES.map((s, i) => {
        const x = (i % 2) * 306;
        const y = 412 + Math.floor(i / 2) * 36;
        return (
          <g key={s}>
            <Txt x={x + 6} y={y} size={16} weight={600}>{tr(s)}</Txt>
            <Rule x1={x + 120} x2={x + 288} y={y + 9} />
          </g>
        );
      })}
      <Task y={532} n={3}>{tr('Napiši po jednu riječ koja ima:')}</Task>
      {['jedan slog', 'dva sloga', 'tri sloga', 'četiri sloga'].map((s, i) => {
        const x = (i % 2) * 306;
        const y = 570 + Math.floor(i / 2) * 42;
        return (
          <g key={s}>
            <Txt x={x + 6} y={y}>{tr(s)}:</Txt>
            <Rule x1={x + 110} x2={x + 288} y={y + 9} />
          </g>
        );
      })}
    </Page>
  );
}

// ---------- vrste riječi ----------

const WORD_BANK = ['livada', 'trči', 'visok', 'sat', 'piše', 'zelena', 'drvo', 'spava', 'tužan', 'sestra', 'pjeva', 'brz', 'kiša', 'crta', 'topla', 'knjiga', 'skače', 'slatko'];

function WordTypes({ tr }: TrProps) {
  return (
    <Page height={645}>
      <Task y={12} n={1}>{tr('Oboji: imenice plavo, glagole crveno, a pridjeve zeleno.')}</Task>
      {WORD_BANK.map((w, i) => (
        <g key={w}>
          <Cell x={1 + (i % 6) * 100.5} y={32 + Math.floor(i / 6) * 46} w={94} h={36} r={18} />
          <Txt x={48 + (i % 6) * 100.5} y={50 + Math.floor(i / 6) * 46} anchor="middle" size={15} weight={600}>{tr(w)}</Txt>
        </g>
      ))}
      <Task y={194} n={2}>{tr('Prepiši riječi u pravu kolonu.')}</Task>
      {[['IMENICE', 'ko? šta?'], ['GLAGOLI', 'šta radi?'], ['PRIDJEVI', 'kakav? kakva? kakvo?']].map(([name, q], i) => (
        <g key={name}>
          <Cell x={1 + i * 202} y={212} w={194} h={222} r={10} />
          <Txt x={98 + i * 202} y={230} anchor="middle" size={15} weight={700}>{tr(name)}</Txt>
          <Txt x={98 + i * 202} y={249} anchor="middle" size={12}>{tr(q)}</Txt>
          <Rules x1={16 + i * 202} x2={180 + i * 202} y={284} n={6} gap={27} />
        </g>
      ))}
      <Task y={466} n={3}>{tr('Dopuni rečenice. U zagradi piše koja vrsta riječi nedostaje.')}</Task>
      {['Moja ________________ voli da čita. (imenica)', 'Mali zec brzo ________________ preko livade. (glagol)', 'Na stolu je ________________ jabuka. (pridjev)'].map((s, i) => (
        <Txt key={s} x={6} y={500 + i * 34} size={15}>{tr(s)}</Txt>
      ))}
      <Txt x={0} y={608} weight={700}>{tr('Tvoja rečenica sa sve tri vrste riječi:')}</Txt>
      <Rule y={638} />
    </Page>
  );
}

// ---------- složi rečenicu ----------

const SCRAMBLED = [['park', 'Danas', 'u', 'idemo'], ['knjigu', 'čita', 'Moja', 'sestra'], ['jug', 'Ptice', 'na', 'lete'], ['peče', 'Baka', 'kolač', 'ukusan'], ['pada', 'dvorištu', 'snijeg', 'U']];

function SentenceOrder({ tr }: TrProps) {
  return (
    <Page height={650}>
      <Task y={12} n={1}>{tr('Složi riječi u rečenicu i napiši je. Ne zaboravi tačku na kraju.')}</Task>
      {SCRAMBLED.map((words, r) => (
        <g key={words.join()}>
          {words.map((w, i) => (
            <g key={w}>
              <Cell x={2 + i * 122} y={32 + r * 78} w={112} h={32} dash />
              <Txt x={58 + i * 122} y={48.5 + r * 78} anchor="middle" size={15.5} weight={600}>{tr(w)}</Txt>
            </g>
          ))}
          <Rule y={94 + r * 78} />
        </g>
      ))}
      <Task y={440} n={2}>{tr('Proširi rečenicu odgovorima na pitanja:  Dječak trči.')}</Task>
      {['Kakav dječak?', 'Gdje trči?', 'Kada trči?'].map((q, i) => (
        <g key={q}>
          <Txt x={6 + i * 202} y={472}>{tr(q)}</Txt>
          <Rule x1={6 + i * 202} x2={186 + i * 202} y={504} />
        </g>
      ))}
      <Txt x={0} y={530} weight={700}>{tr('Cijela proširena rečenica:')}</Txt>
      <Rule y={562} />
      <Task y={590} n={3}>{tr('Napiši rečenicu od pet riječi o svojoj školi.')}</Task>
      <Rule y={632} />
    </Page>
  );
}

// ---------- veliko slovo i znakovi ----------

const LOWERCASE = ['moj drug petar živi u banjoj luci', 'da li ana ima psa', 'rijeka drina je zelena', 'u nedjelju idemo na jahorinu'];
const NO_MARKS = ['Kako se zoveš', 'Zovem se Iva', 'Pazi, auto', 'Gdje je moja lopta', 'Danas pada kiša', 'Ura, pobijedili smo'];

function CapitalMarks({ tr }: TrProps) {
  return (
    <Page height={650}>
      <Task y={12} n={1}>{tr('Prepiši rečenice pravilno: veliko slovo i znak na kraju.')}</Task>
      {LOWERCASE.map((s, i) => (
        <g key={s}>
          <Txt x={6} y={42 + i * 66} size={16}>{tr(s)}</Txt>
          <Rule y={80 + i * 66} />
        </g>
      ))}
      <Task y={312} n={2}>{tr('Upiši tačku, upitnik ili uzvičnik.')}</Task>
      {NO_MARKS.map((s, i) => {
        const x = (i % 2) * 306;
        const y = 348 + Math.floor(i / 2) * 42;
        return (
          <g key={s}>
            <Txt x={x + 6} y={y} size={16}>{tr(s)}</Txt>
            <Cell x={x + 238} y={y - 14} w={28} h={28} />
          </g>
        );
      })}
      <Task y={482} n={3}>{tr('Napiši tri rečenice o svojoj omiljenoj životinji.')}</Task>
      {['Obavještenje  ( . )', 'Pitanje  ( ? )', 'Uzvik  ( ! )'].map((s, i) => (
        <g key={s}>
          <Txt x={6} y={524 + i * 44}>{tr(s)}</Txt>
          <Rule x1={140} y={532 + i * 44} />
        </g>
      ))}
    </Page>
  );
}

// ---------- suprotne i srodne riječi ----------

export const OPPOSITES = [['veliko', 'malo'], ['toplo', 'hladno'], ['dan', 'noć'], ['visoko', 'nisko'], ['brzo', 'sporo'], ['otvoreno', 'zatvoreno'], ['puno', 'prazno']];
const RIGHT_ORDER = [3, 5, 0, 6, 1, 4, 2];
const SYNONYMS = ['kuća', 'brzo', 'lijep', 'hrabar', 'doktor', 'put'];
const SYNONYM_BANK = ['krasan', 'dom', 'ljekar', 'hitro', 'cesta', 'odvažan'];

function Opposites({ tr }: TrProps) {
  return (
    <Page height={650}>
      <Task y={12} n={1}>{tr('Spoji linijom riječi suprotnog značenja.')}</Task>
      {OPPOSITES.map(([left], i) => {
        const y = 48 + i * 36;
        return (
          <g key={left}>
            <Txt x={170} y={y} anchor="end" size={17} weight={600}>{tr(left)}</Txt>
            <circle cx={188} cy={y} r="4.5" fill={INK} />
            <circle cx={412} cy={y} r="4.5" fill={INK} />
            <Txt x={430} y={y} size={17} weight={600}>{tr(OPPOSITES[RIGHT_ORDER[i]][1])}</Txt>
          </g>
        );
      })}
      <Task y={312} n={2}>{tr('Pronađi riječ istog ili sličnog značenja i upiši je.')}</Task>
      {SYNONYM_BANK.map((w, i) => (
        <g key={w}>
          <Cell x={1 + i * 100.5} y={332} w={94} h={32} r={16} dash />
          <Txt x={48 + i * 100.5} y={348.5} anchor="middle" size={14.5}>{tr(w)}</Txt>
        </g>
      ))}
      {SYNONYMS.map((w, i) => {
        const x = (i % 2) * 306;
        const y = 394 + Math.floor(i / 2) * 36;
        return (
          <g key={w}>
            <Txt x={x + 6} y={y} size={16} weight={600}>{tr(w)} –</Txt>
            <Rule x1={x + 96} x2={x + 280} y={y + 9} />
          </g>
        );
      })}
      <Task y={514} n={3}>{tr('Napiši rečenicu tako da istaknute riječi zamijeniš suprotnim.')}</Task>
      {[['STARA kuća je MALA.', 552], ['Zimi su dani KRATKI i HLADNI.', 602]].map(([s, y]) => (
        <g key={s}>
          <Txt x={6} y={Number(y)} size={15}>{tr(String(s))}</Txt>
          <Rule x1={262} y={Number(y) + 9} />
        </g>
      ))}
    </Page>
  );
}

// ---------- rod i broj imenica ----------

const NOUNS = ['zec', 'knjiga', 'selo', 'olovka', 'drug', 'jezero', 'lopta', 'prozor'];
const PLURALS = ['ptice', 'djeca', 'cvjetovi', 'ljudi', 'psi', 'jabuke'];

function GenderNumber({ tr }: TrProps) {
  const cols = [0, 150, 220, 290, 360];
  return (
    <Page height={645}>
      <Task y={12} n={1}>{tr('Označi rod imenice (taj, ta ili to), pa napiši množinu.')}</Task>
      {['JEDAN', 'TAJ', 'TA', 'TO', 'MNOGO'].map((h, i) => (
        <Txt key={h} x={cols[i] + (i === 0 ? 75 : i === 4 ? 120 : 35)} y={44} anchor="middle" size={13} weight={700}>{tr(h)}</Txt>
      ))}
      {NOUNS.map((w, r) => {
        const y = 60 + r * 38;
        return (
          <g key={w}>
            <rect x={1} y={y} width={598} height={38} fill="none" stroke={TRACE_GRAY} strokeWidth="1.2" />
            <Txt x={14} y={y + 19} size={17} weight={600}>{tr(w)}</Txt>
            {[185, 255, 325].map((x) => <circle key={x} cx={x} cy={y + 19} r="9" fill="#fff" stroke={INK} strokeWidth="1.6" />)}
            <Rule x1={374} x2={586} y={y + 29} />
          </g>
        );
      })}
      <Task y={396} n={2}>{tr('Sada obrnuto: napiši jedninu.')}</Task>
      {PLURALS.map((w, i) => {
        const x = (i % 2) * 306;
        const y = 432 + Math.floor(i / 2) * 38;
        return (
          <g key={w}>
            <Txt x={x + 6} y={y} size={16} weight={600}>{tr(w)} –</Txt>
            <Rule x1={x + 104} x2={x + 288} y={y + 9} />
          </g>
        );
      })}
      <Task y={556} n={3}>{tr('Napiši rečenicu u množini:  Učenik čita knjigu.')}</Task>
      <Rule y={594} />
      <Txt x={0} y={622}>{tr('Šta se u rečenici promijenilo?')}</Txt>
      <Rule x1={240} y={630} />
    </Page>
  );
}

// ---------- ije ili je ----------

const GAPS = ['ml__ko', 'm__sto', 'sn__g', 'p__sma', 'zv__zda', 'v__tar', 'cv__t', 'dv__', 'b__lo', 'm__sec', 'r__č', 'd__te'];
const DERIVED = [['cvijet', 'mali cvijet je'], ['zvijezda', 'mala zvijezda je'], ['riječ', 'knjiga sa riječima je'], ['mlijeko', 'čovjek koji prodaje mlijeko je'], ['dijete', 'jedno je dijete, a više ih je'], ['lijep', 'više nego lijep je']];

function IjeJe({ tr }: TrProps) {
  return (
    <Page height={650}>
      <Task y={12} n={1}>{tr('Izgovori riječ polako i upiši IJE ili JE.')}</Task>
      {GAPS.map((w, i) => {
        const [a, b] = w.split('__');
        const x = 6 + (i % 3) * 202;
        const y = 52 + Math.floor(i / 3) * 44;
        return <Txt key={w} x={x} y={y} size={21} weight={600}>{`${tr(a)} _____ ${tr(b)}`}</Txt>;
      })}
      <Divider y={218} />
      <Task y={242} n={2}>{tr('Dugo ije se u srodnoj riječi često skrati u je. Napiši srodnu riječ.')}</Task>
      {DERIVED.map(([w, hint], i) => (
        <g key={w}>
          <Txt x={6} y={278 + i * 36} size={16} weight={700}>{tr(w)}</Txt>
          <Txt x={110} y={278 + i * 36}>{tr(hint)}</Txt>
          <Rule x1={352} y={287 + i * 36} />
        </g>
      ))}
      <Task y={504} n={3}>{tr('U rečenici su tri greške. Pronađi ih i prepiši rečenicu tačno.')}</Task>
      <Cell x={1} y={524} w={598} h={38} r={10} />
      <Txt x={300} y={543.5} anchor="middle" size={17} weight={600}>{tr('Dijeca piju mljeko i gledaju snjeg.')}</Txt>
      <Rule y={600} />
      <Txt x={0} y={630}>{tr('Koja riječ sa ije ti je najteža?')}</Txt>
      <Rule x1={230} y={638} />
    </Page>
  );
}

// ---------- čitanje s razumijevanjem ----------

const STORY = [
  'Jutro je bilo bijelo i tiho. Mila je krenula u školu i na stazi',
  'ugledala crvenu rukavicu. Bila je mala, sa ušivenom zvijezdom.',
  '„Nekome je sada hladno“, pomislila je i ponijela je sa sobom.',
  'U hodniku je srela dječaka iz prvog razreda. Jednu ruku je držao',
  'u džepu, a oči su mu bile pune suza. „Da li je ovo tvoja?“, pitala',
  'je Mila. Dječak je klimnuo glavom i nasmiješio se. Sutradan je na',
  'Milinoj klupi stajao crtež: dvije rukavice koje se drže za ruke.',
];
const STORY_QUESTIONS = ['U koje godišnje doba se priča događa? Kako znaš?', 'Gdje je Mila našla rukavicu?', 'Zašto je dječak držao ruku u džepu?', 'Šta nam dječak govori svojim crtežom?'];
const TRUE_FALSE = ['Rukavica je bila plava.', 'Na rukavici je bila zvijezda.', 'Dječak ide u prvi razred.'];

function Reading({ tr }: TrProps) {
  return (
    <Page height={655}>
      <Cell x={1} y={1} w={598} h={218} r={12} />
      <Txt x={300} y={24} anchor="middle" size={18} weight={700}>{tr('Crvena rukavica')}</Txt>
      {STORY.map((s, i) => <Txt key={s} x={18} y={54 + i * 24} size={16}>{tr(s)}</Txt>)}
      <Task y={244} n={1}>{tr('Odgovori punom rečenicom.')}</Task>
      {STORY_QUESTIONS.map((q, i) => (
        <g key={q}>
          <Txt x={6} y={272 + i * 54}>{tr(q)}</Txt>
          <Rule y={306 + i * 54} />
        </g>
      ))}
      <Task y={496} n={2}>{tr('Tačno ili netačno? Zaokruži.')}</Task>
      {TRUE_FALSE.map((s, i) => (
        <g key={s}>
          <Txt x={6} y={526 + i * 30}>{tr(s)}</Txt>
          <Txt x={236} y={526 + i * 30} weight={700}>{tr('DA')}</Txt>
          <Txt x={286} y={526 + i * 30} weight={700}>{tr('NE')}</Txt>
        </g>
      ))}
      <Txt x={0} y={624} weight={700}>{tr('Moj naslov za ovu priču:')}</Txt>
      <Rule x1={0} x2={330} y={651} />
      <Cell x={350} y={490} w={249} h={162} r={12} dash />
      <Txt x={474} y={506} anchor="middle" size={12}>{tr('Nacrtaj svoj omiljeni dio')}</Txt>
    </Page>
  );
}

// ---------- plan priče ----------

const PARTS = [
  ['POČETAK', 'Ko je glavni lik? Gdje je i kada se priča događa?'],
  ['SREDINA', 'Šta se neobično dogodilo? Koji problem lik ima?'],
  ['KRAJ', 'Kako je lik riješio problem? Kako se osjeća?'],
];
const STORY_CHECK = ['Priča ima početak, sredinu i kraj.', 'Rečenice počinju velikim slovom.', 'Na kraju rečenice je znak.', 'U priči su bar tri pridjeva.'];

function StoryPlan({ tr }: TrProps) {
  return (
    <Page height={655}>
      <Txt x={0} y={14} size={15} weight={700}>{tr('Naslov priče:')}</Txt>
      <Rule x1={120} y={22} />
      <Txt x={0} y={50} size={13}>{tr('Riječi koje mogu pomoći:')}</Txt>
      {['šuma', 'ključ', 'iznenada', 'tajna', 'prijatelj'].map((w, i) => (
        <g key={w}>
          <Cell x={174 + i * 86} y={37} w={80} h={26} r={13} dash />
          <Txt x={214 + i * 86} y={50.5} anchor="middle" size={13}>{tr(w)}</Txt>
        </g>
      ))}
      {PARTS.map(([name, hint], i) => {
        const y = 78 + i * 158;
        return (
          <g key={name}>
            <Cell x={1} y={y} w={598} h={148} r={12} />
            <Txt x={16} y={y + 20} size={15} weight={700}>{tr(name)}</Txt>
            <Txt x={108} y={y + 20} size={13}>{tr(hint)}</Txt>
            <Rules x1={16} x2={424} y={y + 54} n={4} gap={26} />
            <Cell x={440} y={y + 38} w={146} h={98} r={8} dash />
            <Txt x={513} y={y + 50} anchor="middle" size={11}>{tr('crtež')}</Txt>
          </g>
        );
      })}
      <Txt x={0} y={570} size={15} weight={700}>{tr('Provjeri svoju priču:')}</Txt>
      {STORY_CHECK.map((s, i) => {
        const x = (i % 2) * 306;
        const y = 598 + Math.floor(i / 2) * 30;
        return (
          <g key={s}>
            <Cell x={x + 2} y={y - 9} w={18} h={18} r={4} />
            <Txt x={x + 30} y={y}>{tr(s)}</Txt>
          </g>
        );
      })}
    </Page>
  );
}

// ---------- ukrštenica ----------

// Redoslijed: sličica ili opis, riječ i položaj slova koje ide u osjenčenu kolonu. Nema lj, nj i dž, pa je broj polja isti na oba pisma.
interface Entry {
  Icon?: LucideIcon;
  hint?: string;
  word: string;
  at: number;
}
export const CROSS_PICTURES: Entry[] = [
  { Icon: Umbrella, word: 'KIŠOBRAN', at: 2 },
  { Icon: Cat, word: 'MAČKA', at: 3 },
  { Icon: Car, word: 'AUTO', at: 3 },
  { Icon: Pencil, word: 'OLOVKA', at: 1 },
  { Icon: Apple, word: 'JABUKA', at: 1 },
];
export const CROSS_HINTS: Entry[] = [
  { hint: 'Okrugla je i šutiramo je na gol.', word: 'LOPTA', at: 2 },
  { hint: 'Djevojčica koja ima iste roditelje kao ti.', word: 'SESTRA', at: 4 },
  { hint: 'Najhladnije godišnje doba.', word: 'ZIMA', at: 1 },
  { hint: 'Živi u kući, prede i lovi miševe.', word: 'MAČKA', at: 2 },
  { hint: 'Pliva u vodi i ima peraja.', word: 'RIBA', at: 3 },
];

function CrossRows({ entries, x, y, cell }: { entries: Entry[]; x: number; y: number; cell: number }) {
  return (
    <>
      {entries.map(({ word, at }, r) =>
        [...word].map((_, i) => (
          <rect key={`${r}-${i}`} x={x + (i - at) * cell} y={y + r * cell} width={cell} height={cell} fill={i === at ? '#fde68a' : '#fff'} stroke={INK} strokeWidth="1.6" />
        )),
      )}
    </>
  );
}

function Crossword({ tr }: TrProps) {
  const cell = 40;
  return (
    <Page height={650}>
      <Task y={12} n={1}>{tr('Upiši nazive sličica velikim slovima. Šta piše u osjenčenoj koloni?')}</Task>
      <CrossRows entries={CROSS_PICTURES} x={210} y={34} cell={cell} />
      {CROSS_PICTURES.map(({ Icon, word }, r) => Icon && (
        <g key={word}>
          <Txt x={14} y={54 + r * cell} anchor="middle" size={14} weight={700}>{r + 1}</Txt>
          <Pic Icon={Icon} x={46} y={54 + r * cell} size={30} />
        </g>
      ))}
      <Txt x={0} y={262}>{tr('Skrivena riječ:')}</Txt>
      <Rule x1={120} x2={340} y={270} />
      <Divider y={292} />
      <Task y={316} n={2}>{tr('Sada pogodi riječi prema opisu.')}</Task>
      <CrossRows entries={CROSS_HINTS} x={468} y={336} cell={34} />
      {CROSS_HINTS.map(({ hint, word }, r) => (
        <Txt key={word} x={4} y={353 + r * 34} size={14}>{r + 1}. {tr(hint ?? '')}</Txt>
      ))}
      <Txt x={0} y={534}>{tr('Skrivena riječ:')}</Txt>
      <Rule x1={120} x2={340} y={542} />
      <Task y={576} n={3}>{tr('Napiši rečenicu u kojoj su obje skrivene riječi.')}</Task>
      <Rules y={610} n={2} gap={32} />
    </Page>
  );
}

const inBothScripts = (Sheet: (props: TrProps) => ReactNode) => (): ReactNode[] => [
  <Sheet key="lat" tr={(s) => s} />,
  <Sheet key="cyr" tr={toCyrillic} />,
];

export const languageSheets = {
  langSyllables: inBothScripts(SyllableSheet),
  langWordTypes: inBothScripts(WordTypes),
  langSentenceOrder: inBothScripts(SentenceOrder),
  langCapitalMarks: inBothScripts(CapitalMarks),
  langOpposites: inBothScripts(Opposites),
  langGenderNumber: inBothScripts(GenderNumber),
  langIjeJe: inBothScripts(IjeJe),
  langReading: inBothScripts(Reading),
  langStoryPlan: inBothScripts(StoryPlan),
  langCrossword: inBothScripts(Crossword),
} satisfies Record<string, () => ReactNode[]>;
