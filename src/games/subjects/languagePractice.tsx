// Tekst i rješenja koriste isti redoslijed zadataka. Otvorena pitanja imaju primjer ili kriterij provjere.
import type { ReactNode } from 'react';
import { Apple, CloudSnow, Moon, Pencil, Sun } from 'lucide-react';
import { LANGUAGE_PRACTICE_IDS, type LanguagePracticeId } from '../ids';
import type { AnswerGroup } from '../answers/types';
import { Cell, Divider, INK, MUTED, Page, Pic, Rule, Rules, Task, Txt } from '../sheetParts';
import { inBothScripts, LATIN_ORDER, LETTER_WORDS, type Tr } from './languageLessons';

type Exercise = {
  heading: string;
  draw: (tr: Tr) => ReactNode;
  items: string[];
};

function write(heading: string, lines: string[], items: string[], space: 'lines' | 'drawing' | 'postcard' = 'lines'): Exercise {
  const height = 16 + lines.length * 25;
  const count = lines.length === 1 ? 4 : 3;
  const gap = lines.length === 3 ? 27 : 31;
  return {
    heading, items,
    draw: tr => <>
      <rect x={1} y={3} width={598} height={height} rx={8} fill="#f1f4f7" />
      {lines.map((line, i) => <Txt key={i} x={13} y={24 + i * 25} size={15}>{tr(line)}</Txt>)}
      {space === 'drawing' ? <Cell x={2} y={height + 10} w={596} h={163 - height} dash />
        : space === 'postcard' ? <>
          <Rules x1={4} x2={292} y={height + gap + 3} n={count} gap={gap} />
          <Rules x1={308} x2={596} y={height + gap + 3} n={count} gap={gap} />
        </> : <Rules x1={4} x2={596} y={height + gap + 3} n={count} gap={gap} />}
    </>,
  };
}

const stroke = { fill: 'none', stroke: INK, strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

function trails(heading: string, paths: string[], items: string[]): Exercise {
  return {
    heading, items,
    draw: () => paths.map((d, i) => <g key={i} transform={`translate(15 ${42 + i * 85})`}>
      <circle r={4} fill={INK} />
      <path d={d} {...stroke} />
      <path d={d} transform="translate(190 0)" {...stroke} stroke={MUTED} strokeDasharray="4 5" />
      <circle cx={380} r={4} fill={INK} />
      <Rule x1={4} x2={564} y={39} />
    </g>),
  };
}

// Čitamo slike slijeva nadesno. Redom su prikazani cvijet, sjeme i izdanak.
const garden = [2, 0, 1].map((phase, i) => (
  <g key={i} transform={`translate(${100 + 200 * i} 0)`}>
    <rect x={-90} y={5} width={180} height={128} rx={10} {...stroke} />
    <path d="M-88 100H88" {...stroke} />
    <ellipse cx={0} cy={115} rx={10} ry={5} {...stroke} />
    {phase > 0 && <path d="M0 110V68 M0 86Q-32 91 -37 63Q-9 60 0 86 M0 78Q10 48 36 55Q28 81 0 78" {...stroke} />}
    {phase === 2 && <>
      <path d="M0 68V48" {...stroke} />
      {[0, 60, 120, 180, 240, 300].map(a => <ellipse key={a} cx={0} cy={21} rx={6} ry={10} transform={`rotate(${a} 0 36)`} {...stroke} />)}
      <circle cx={0} cy={36} r={7} fill="white" stroke={INK} strokeWidth={2} />
    </>}
    <Cell x={-15} y={141} w={30} h={30} />
  </g>
));

function initials(offset: number, heading: string): Exercise {
  const letters = LATIN_ORDER.slice(offset, offset + 10);
  return {
    heading, items: [letters.map(l => LETTER_WORDS[l]).join(', ')],
    draw: tr => letters.map((letter, i) => {
      const rest = LETTER_WORDS[letter].slice(letter.length);
      return <g key={letter} transform={`translate(${120 * (i % 5)} ${Math.floor(i / 5) * 85})`}>
        <Txt x={5} y={17} weight={700} size={16}>{tr(letter)}</Txt>
        <Txt x={5} y={42} size={15}>{tr('___' + rest)}</Txt>
        <Rule x1={4} x2={113} y={76} />
      </g>;
    }),
  };
}

const lessons: Record<LanguagePracticeId, [Exercise, Exercise, Exercise]> = {
  langWordSteps: [
    {
      heading: 'Poslušaj. Oboji po jedan krug za svaku riječ.',
      items: ['3, 2, 4 kružića. Ime je jedna riječ.'],
      draw: tr => ['Ja sam Ana.', 'Luka čita.', 'Mila ima plavu torbu.'].map((s, i) => <g key={s}>
        <Txt x={6} y={30 + i * 54} size={17}>{tr(s)}</Txt>
        {[0, 1, 2, 3, 4].map(k => <circle key={k} cx={340 + 48 * k} cy={30 + i * 54} r={14} {...stroke} />)}
      </g>),
    },
    {
      heading: 'Poslušaj opis i zaokruži predmet. Opiši drugi predmet.',
      items: ['Olovka. Primjer drugog opisa je „Okrugla je i raste na stablu.“'],
      draw: tr => <>
        <Txt x={6} y={24} size={17}>{tr('Duga je, ima vrh i njome pišem.')}</Txt>
        <Pic Icon={Apple} x={168} y={101} size={78} /><Pic Icon={Pencil} x={423} y={101} size={78} />
      </>,
    },
    write('Predstavi se. Nacrtaj nešto što voliš.', ['Ja sam …', 'Volim …'], ['Primjer za dvije rečenice je „Ja sam Luka. Volim igru.“'], 'drawing'),
  ],
  langPenPaths: [
    trails('Prati trag pa ponovi uspravne i vodoravne linije od tačke.', [
      'M0 0V30 M40 0V30 M80 0V30 M120 0V30', 'M0 0H65 M95 0H160',
    ], ['Četiri uspravne linije. Zatim dvije vodoravne linije s razmakom.']),
    trails('Nastavi kose linije i ponovi izlomljenu liniju.', [
      'M0 0L30 -29M40 0L70 -29M80 0L110 -29M120 0L150 -29', 'M0 0l25 -29 25 29 25 -29 25 29 25 -29 25 29',
    ], ['Četiri kose linije istog smjera. Izlomljena linija ima tri vrha.']),
    trails('Prati lukove i talase pa ih ponovi u praznom prostoru.', [
      'M0 0q25 -54 50 0t50 0t50 0', 'M0 0q25 -55 50 0q25 -55 50 0q25 -55 50 0',
    ], ['Talas ide gore, dolje pa gore. U drugom redu su tri luka.']),
  ],
  langListenRhyme: [
    {
      heading: 'Poslušaj dva stiha i zaokruži sliku koja im pripada.',
      items: ['Oblak sa snijegom. U stihovima pada snijeg.'],
      draw: tr => <>
        <Txt x={5} y={29} size={18}>{tr('Dok pahulje tiho padaju s neba,')}</Txt>
        <Txt x={5} y={59} size={18}>{tr('vrapcu malo zaklona treba.')}</Txt>
        {[Sun, CloudSnow, Moon].map((icon, i) => <Pic key={i} Icon={icon} x={100 + i * 200} y={121} size={62} />)}
      </>,
    },
    write('Koje dvije riječi na kraju stihova zvuče slično?', [
      'Kad zazvoni školsko zvono,', 'srce kuca, pjeva i ono.',
    ], ['zvono i ono']),
    write('Prisjeti se pjesme koju ste slušali. Nacrtaj jedan prizor.', [
      'Ispričaj šta vidiš i koji si zvuk zamislio.',
    ], ['Primjer za školske stihove je crtež zvona i opis njegovog zvuka.'], 'drawing'),
  ],
  langPictureOrder: [
    { heading: 'Upiši brojeve od 1 do 3 prema redoslijedu događaja.', draw: () => garden, items: ['Slijeva nadesno upiši 3, 1, 2.'] },
    write('Pogledaj slike i ispričaj priču u tri rečenice.', [
      'Prvo …', 'Zatim …', 'Na kraju …',
    ], ['Npr. Sjeme je u zemlji. Iz njega raste biljka. Na kraju se otvara cvijet.']),
    write('Sada ispričaj priču koju ste čitali ili slušali.', [
      'Ko je glavni lik? Šta radi na početku?', 'Šta se promijenilo do kraja priče?',
    ], ['Imenuj lik i poveži početak s krajem. U basni lav pušta miša, a kasnije miš pomaže lavu.']),
  ],
  langNamingActions: [
    write('Izdvoji imena bića, predmeta i pojava u tri reda.', [
      'mačka   ·   klupa   ·   magla   ·   ruža', 'snijeg   ·   lampa   ·   leptir   ·   kiša   ·   lopta',
    ], ['Bića su mačka, ruža i leptir.', 'Predmeti su klupa, lampa i lopta.', 'Pojave su magla, snijeg i kiša.']),
    write('Ko vrši radnju? Napiši samo tu riječ iz svake rečenice.', [
      'Vrabac skače.', 'Mira pjeva.', 'Pliva patka.',
    ], ['Vrabac, Mira, patka.']),
    write('Šta radi svako biće? Dopuni rečenice ponuđenim riječima.', [
      'laje   ·   zuji   ·   prede', 'Pas ___.    Pčela ___.    Mačka ___.',
    ], ['Pas laje. Pčela zuji. Mačka prede.']),
  ],
  langSchoolSigns: [
    write('Prepiši naziv škole. Dodaj velika slova i navodnike.', [
      'osnovna škola petar kočić',
    ], ['Osnovna škola „Petar Kočić“']),
    write('Nabroj predmete iz torbe. Dodaj dvotačku i zapete.', [
      'U torbi su ove stvari knjiga olovka gumica i pernica.',
    ], ['U torbi su ove stvari: knjiga, olovka, gumica i pernica.']),
    write('Ispravi naziv škole i nabrajanje u pozivu.', [
      'osnovna škola vesna parun poziva vas na priredbu.', 'Nastupaju tri grupe plesači pjevači i glumci.',
    ], ['Osnovna škola „Vesna Parun“ poziva vas na priredbu.', 'Nastupaju tri grupe: plesači, pjevači i glumci.']),
  ],
  langCharacterClues: [
    write('Pročitaj priču. Zašto je Una zastala?', [
      'Svi su potrčali prema autobusu. Una je zastala.', 'Na stepenicama je sjedio dječak s otvorenom torbom.', 'Olovke su mu se rasule. Una mu je pružila svoju kutiju.',
    ], ['Vidjela je dječaka kojem su se rasule olovke.']),
    write('Koju osobinu Una pokazuje? Navedi dokaz iz priče.', [
      'Izaberi riječ ili predloži svoju.', 'pažljiva   ·   nestrpljiva   ·   sebična',
    ], ['Npr. Una je pažljiva jer je primijetila problem i ponudila kutiju.']),
    write('Izaberi lik iz djela koje čitate. Objasni njegov postupak.', [
      'Zapiši naslov i ime lika. Šta je učinio i zašto?', 'Šta iz tog postupka možeš naučiti?',
    ], ['Mogući su različiti odgovori. Provjeri odgovara li postupak tekstu i objasni kako je povezan s poukom.']),
  ],
  langDetails: [
    write('Pročitaj opis sobe. Izdvoji boju, zvuk i miris.', [
      'Na stolu je plava šolja. Iz nje miriše čaj od mente.', 'Uz prozor tiho kuca sat.',
    ], ['Plava boja, kucanje sata i miris čaja od mente.']),
    write('Prepiši samo rečenice koje opisuju osjećanje dječaka.', [
      'Dječak nosi kapu. Brine ga nastup.', 'Ruke su mu u džepovima. Raduje se pjesmi.',
    ], ['Brine ga nastup. Raduje se pjesmi.']),
    write('Opiši osobu, predmet, prostor ili prizor iz prirode.', [
      'Izaberi dvije pojedinosti. Dodaj kako se osjećaš.',
    ], ['Npr. Uz rijeku raste visoka vrba. Lišće šušti. Tu se osjećam mirno.']),
  ],
  langLineBreaks: [
    write('Označi gdje riječ možeš prenijeti u novi red.', [
      'voda   ·   ruka   ·   kuća   ·   trava',
    ], ['vo-da, ru-ka, ku-ća, tra-va']),
    write('Prepiši riječi s pravilno označenom podjelom.', [
      'knji-ga ili kn-jiga', 'po-lje ili pol-je', 'dže-povi ili d-žepovi',
    ], ['knji-ga, po-lje, dže-povi']),
    write('Napiši svaku riječ u dva reda. Crticu ostavi na kraju prvog.', [
      'Nastavi nakon prvog sloga.', 'mama   ·   ljeto   ·   torba',
    ], ['U prvom redu stoji ma-, lje-, tor-. U drugom redu stoji ma, to, ba.']),
  ],
  langFolkForms: [
    write('Objasni poslovicu svojim riječima.', [
      'Bez alata nema zanata.', 'Navedi primjer iz škole.',
    ], ['Npr. Za rad nam je potreban pravi pribor. Za crtanje kruga koristim šestar.']),
    write('Riješi zagonetku i napiši koji ti je trag pomogao.', [
      'Imam zube, a ne jedem. Prolazim kroz kosu.', 'Šta sam?',
    ], ['Češalj. Na njega upućuju zupci i kosa.']),
    write('Pronađi pitalicu i brzalicu. Izgovori brzalicu tri puta.', [
      'Šta je uvijek ispred tebe, a ne vidiš ga? Budućnost.', 'Četiri čvorka čuvaju četiri čamca.',
    ], ['Prvi primjer je pitalica s odgovorom, a drugi brzalica. U brzalici se ponavlja glas č.']),
  ],
  langMessages: [
    write('Iz pozivnice izdvoji događaj, dan, vrijeme i mjesto.', [
      'Dođi na izložbu crteža u petak u 12 sati.', 'Čekamo te u školskoj sali. Tvoj razred',
    ], ['Izložba crteža, petak, 12 sati, školska sala.']),
    write('Napiši kratku čestitku drugarici za osvojenu nagradu.', [
      'Oslovi je, čestitaj joj i potpiši se.',
    ], ['Npr. Draga Mia, čestitam ti na nagradi za crtež! Tvoja Ena']),
    write('Napiši razglednicu s izleta. Dodaj adresu primaoca.', [
      'Piši Lani Marić, Ulica lipa 8, 71000 Sarajevo.', 'Napiši gdje si i šta ti se dopalo. Potpiši se.',
    ], ['Npr. Draga Lana, na jezeru sam. Najviše mi se sviđaju patke. Tvoj Ivan', 'Adresa u tri reda. Lana Marić / Ulica lipa 8 / 71000 Sarajevo'], 'postcard'),
  ],
  langDescribingWords: [
    write('Izdvoji opisne pridjeve uz svaku imenicu.', [
      'Tih vjetar nosi žuti list.', 'Mala ptica slijeće na visoko stablo.',
    ], ['tih, žuti, mala, visoko']),
    write('Prilagodi pridjev imenici. Zapiši sve parove.', [
      'zelen   ·   šal, jakna, polje', 'zelen   ·   šalovi, jakne, polja',
    ], ['zelen šal, zelena jakna, zeleno polje', 'zeleni šalovi, zelene jakne, zelena polja']),
    write('Odredi vrstu svakog pridjeva prema značenju.', [
      'mekan jastuk   ·   vuneni šal   ·   Anina kapa', 'jutarnji voz   ·   gornji sprat',
    ], ['mekan – opisni, vuneni – gradivni, Anina – prisvojni, jutarnji – vremenski, gornji – mjesni']),
  ],
  langWordFamilies: [
    write('Iz svake porodice izdvoji riječ koja ne pripada grupi.', [
      'šuma   ·   šumar   ·   šumica   ·   šešir', 'zid   ·   zidar   ·   zidati   ·   zima',
    ], ['šešir i zima']),
    write('Nađi parove sličnog značenja. Svakom dodaj suprotnost.', [
      'brz   ·   veseo   ·   hitar   ·   radostan', 'Suprotnosti biraj između riječi spor i tužan.',
    ], ['brz i hitar – spor, veseo i radostan – tužan']),
    write('Poredaj riječi od najmanjeg do najvećeg.', [
      'kućetina   ·   kućica   ·   kuća', 'riba   ·   ribetina   ·   ribica',
    ], ['kućica, kuća, kućetina', 'ribica, riba, ribetina']),
  ],
  langTimeOrder: [
    write('Prepiši događaje redom kojim su se dogodili.', [
      'Na cilju sam dobila medalju.', 'Ujutro sam vezala patike.', 'Na znak sam potrčala.',
    ], ['Ujutro sam vezala patike. Na znak sam potrčala. Na cilju sam dobila medalju.']),
    write('Počni od kraja i vrati se na jutro. Dodaj jednu misao.', [
      'Na dlanu mi je blistala medalja. Sjetila sam se …',
    ], ['Npr. Na dlanu mi je blistala medalja. Sjetila sam se jutra kad sam vezala patike i pitala se hoću li stići do cilja.']),
    write('Napiši svoj doživljaj u tri rečenice.', [
      'Izaberi odakle priča kreće. Dodaj detalj koji pamtiš.', 'Provjeri može li čitalac otkriti šta se dogodilo prvo.',
    ], ['Npr. Vratila sam se kući mokra. Jutros sam zaboravila kišobran. Na povratku me zatekao pljusak.']),
  ],
  langProperNames: [
    write('Ispravi velika slova u nazivima države, grada i ulice.', [
      'bosna i hercegovina   ·   banja luka   ·   ulica lipa',
    ], ['Bosna i Hercegovina, Banja Luka, Ulica lipa']),
    write('Napiši pravilno naziv ustanove, praznika i nebeskog tijela.', [
      'zemaljski muzej bosne i hercegovine', 'nova godina   ·   planeta mars',
    ], ['Zemaljski muzej Bosne i Hercegovine, Nova godina, planeta Mars']),
    write('Izvedi pridjeve i upotrijebi ih uz ponuđene imenice.', [
      'Ana – torba   ·   Marko – šal   ·   Miloš – crtež', 'Sarajevo – most   ·   Prag – trg   ·   Zenica – park',
    ], ['Anina torba, Markov šal, Milošev crtež', 'sarajevski most, praški trg, zenički park']),
  ],
  langReports: [
    write('Pronađi odgovore na pet novinarskih pitanja.', [
      'U petak su učenici u školskom vrtu posadili deset lipa.', 'Žele napraviti hlad za ljetne dane.', 'Ko? Šta? Gdje? Kada? Zašto?',
    ], ['Učenici su posadili deset lipa u školskom vrtu u petak da bi napravili hlad.']),
    write('Napiši naslov i kratak izvještaj. Dodaj ove podatke.', [
      'Prvo su označili mjesta. Poslije sadnje zalili su sadnice.',
    ], ['Primjer naslova je „Deset lipa za hlad“. Izvještaj treba povezati označavanje mjesta, sadnju i zalijevanje s podacima iz vijesti.']),
    write('Pripremi intervju s učenikom koji je učestvovao u sadnji.', [
      'Napiši dva pitanja na koja može odgovoriti opširnije.',
    ], ['Npr. Kako ste birali mjesta za lipe? Kako ćete brinuti o sadnicama?']),
  ],
  langNounGroups: [
    write('Razvrstaj imenice prema značenju.', [
      'Tara   ·   rijeka   ·   lišće   ·   brašno   ·   radost', 'Koja imenuje građu, a koja osjećanje?',
    ], ['Tara – vlastita, rijeka – zajednička, lišće – zbirna, brašno – gradivna, radost – misaona']),
    write('Odredi rod i broj imenica u ovim rečenicama.', [
      'Mali brod miruje. Visoke vrbe šume.', 'Zeleno lišće pada. Bijelo brašno se prosulo.',
    ], ['brod – muški rod, jednina', 'vrbe – ženski rod, množina', 'lišće i brašno – srednji rod, jednina']),
    write('Zamijeni množinu zbirnom imenicom i prilagodi glagol.', [
      'Listovi padaju. Cvjetovi mirišu.', 'Upotrijebi riječi lišće i cvijeće.',
    ], ['Lišće pada. Cvijeće miriše.']),
  ],
  langPronouns: [
    write('Zamijeni imena ličnom zamjenicom. Zapiši cijelu rečenicu.', [
      'Ana čita. Ivan crta.', 'Mia i Ana pjevaju. Luka i Ivan plešu.',
    ], ['Ona čita. On crta. One pjevaju. Oni plešu.']),
    write('Zamijeni duži oblik zamjenice kraćim. Pazi na red riječi.', [
      'Ana je meni dala knjigu.', 'Dječak je njega pozvao.',
    ], ['Ana mi je dala knjigu. Dječak ga je pozvao.']),
    write('Pronađi upitnu, pokaznu i prisvojnu zamjenicu.', [
      'Čija je ova torba? Moja je.',
    ], ['Čija – upitna, ova – pokazna, moja – prisvojna.']),
  ],
  langNumerals: [
    write('Ispiši glavni, redni i zbirni broj iz rečenica.', [
      'Pet ptica sjedi na grani. Druga ptica pjeva.', 'Dvoje djece sluša.',
    ], ['pet – glavni, druga – redni, dvoje – zbirni']),
    write('Napiši brojeve riječima uz imenice.', [
      '12 knjiga   ·   12. stranica   ·   3. mjesto   ·   21 učenik',
    ], ['dvanaest knjiga, dvanaesta stranica, treće mjesto, dvadeset jedan učenik']),
    write('Dopuni odgovarajućim oblikom broja iz zagrade.', [
      'Uzimam ___ jabuku. (jedan)   Vidim ___ psa. (dva)', 'Na grani su ___ ptice. (tri)   Tu su ___ sela. (četiri)',
    ], ['jednu jabuku, dva psa, tri ptice, četiri sela']),
  ],
  langReview: [
    write('Prepiši rečenicu pravilno. Dodaj znak na kraju.', [
      'u subotu je sara posjetila novi sad',
    ], ['U subotu je Sara posjetila Novi Sad.']),
    write('Izdvoji imenice, pridjeve i glagole.', [
      'Mali pas veselo trči. Bijela mačka spava.',
    ], ['Imenice su pas i mačka. Pridjevi su mali i bijela. Glagoli su trči i spava. Riječ veselo opisuje kako pas trči.']),
    write('Odredi subjekat i predikat pa prepričaj riječi lika.', [
      'Dina čita priču.', 'Dina kaže: „Volim knjige.“',
    ], ['Subjekat je Dina, a predikat čita.', 'Dina kaže da voli knjige.']),
  ],
  langWordClasses: [
    write('Razvrstaj riječi na promjenljive i nepromjenljive.', [
      'Ana   ·   brzo   ·   na   ·   piše   ·   i   ·   ona   ·   lijep', 'Riječ brzo uzmi iz rečenice „Ana brzo piše.“',
    ], ['Promjenljive su Ana, piše, ona i lijep. Nepromjenljive su „brzo“, „na“ i „i“.']),
    write('Odredi vrstu svake izdvojene riječi iz rečenice.', [
      'Ah, danas idem u park i baš se radujem!', 'Ah   ·   danas   ·   u   ·   i   ·   baš',
    ], ['Ah – uzvik, danas – prilog, u – prijedlog, i – veznik, baš – riječca']),
    write('Izdvoji priloge i napiši na koje pitanje odgovaraju.', [
      'Jučer smo ovdje dugo čekali.', 'Danas mirno sjedimo.',
    ], ['jučer – kada, ovdje – gdje, dugo – koliko dugo, danas – kada, mirno – kako']),
  ],
  langVerbAspect: [
    write('Spoji glagole u parove prema značenju.', [
      'pisati   ·   pročitati   ·   otvarati', 'čitati   ·   napisati   ·   otvoriti',
    ], ['pisati – napisati, čitati – pročitati, otvarati – otvoriti']),
    write('Odredi glagolski vid svakog glagola u parovima.', [
      'Razvrstaj ih na svršene i nesvršene.',
    ], ['Svršeni su napisati, pročitati i otvoriti. Nesvršeni su pisati, čitati i otvarati.']),
    write('Odredi glagolski rod. Izdvoji primjer s objektom.', [
      'Sara čita priču. Dino spava. Lana se smije.',
    ], ['čitati – prelazni, spavati – neprelazni, smijati se – povratni', 'Objekat uz glagol čitati je riječ priču.']),
  ],
  langLetterLab: [
    initials(0, 'Dopuni riječ i prepiši je pisanim slovima.'),
    initials(10, 'Dopuni pa napiši cijelu riječ na liniji ispod nje.'),
    initials(20, 'Dopuni i prepiši riječi. Provjeri spojeve slova.'),
  ],
};

export const languagePracticeSheets = Object.fromEntries(
  LANGUAGE_PRACTICE_IDS.map(id => [id, inBothScripts(({ tr }) => (
    <Page height={648}>
      {lessons[id].map(({ heading, draw }, i) => (
        <g key={i} transform={`translate(0 ${216 * i})`}>
          <Task n={i + 1} y={12}>{tr(heading)}</Task>
          <g transform="translate(0 30)">{draw(tr)}</g>
          {i < 2 && <Divider y={208} />}
        </g>
      ))}
    </Page>
  ))]),
) as Record<LanguagePracticeId, () => ReactNode[]>;

export function languagePracticeAnswers(id: LanguagePracticeId): AnswerGroup[] {
  return lessons[id].map(({ items }, i) => ({ task: i + 1, items }));
}
