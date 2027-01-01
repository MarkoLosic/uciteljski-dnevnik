// Veze priprema i radnih listova, u oba smjera, iz jednog spiska pravila:
//   priprema → listovi: statična stranica pripreme i prozor pripreme u biblioteci (/pripreme/veze.js)
//   list → pripreme:    stranica radnog lista (/pripreme/listovi/<id>.json i statični HTML)
// Pravilo važi za naziv časa (ne za cjelinu, jer je ona preširoka) i samo za razrede kojima je list namijenjen.
import { worksheetTextsSr } from '../src/i18n/worksheetTexts/sr';
import { SPORT_IDS, SPORT_GRADES, type SportId, MUSIC_LAB_IDS, MUSIC_LAB_GRADES, type MusicLabId, ART_STUDIO_IDS, ART_STUDIO_GRADES, type ArtStudioId, WORKSHEET_IDS, type WorksheetId } from '../src/games/ids';
import type { SheetLessons } from '../src/lib/sheetLessons';
import type { Priprema } from './pripremeStranice';

export interface Veza {
  naslov: string;
  url: string;
}

export interface VezeCasa {
  tema: Veza[]; // listovi baš za temu časa
  opste: Veza[]; // korisno uz predmet i razred, bez obzira na temu
}

type Listovi = WorksheetId[] | ((j: Priprema) => WorksheetId[]);
type Pravilo = [razredi: number[], naziv: RegExp, listovi: Listovi];

// Republika Srpska počinje ćirilicom, Federacija latinicom, pa taj list ide prvi.
const poPismu =
  (parovi: [cir: WorksheetId, lat: WorksheetId][]) =>
  (j: Priprema): WorksheetId[] => {
    const cir = parovi.map(([c]) => c);
    const lat = parovi.map(([, l]) => l);
    return j.sistem[0] === 'RS' ? [...cir, ...lat] : [...lat, ...cir];
  };

// Posebni predlošci idu uz stvarni razred časa. Ista tema može biti u drugom razredu u drugom programu.
const SPORTSKE_TEME: Record<SportId, string> = {
  sportCatch: "Bacanje lopte uvis i hvatanje obema rukama te dodavanje lopte u paru",
  sportSignals: "Elementarne pokretne i štafetne igre („Dan – noć“, „Lisica i pilići“, „Između dvije vatre“)",
  sportShapes: "Gimnastika na tlu – Povaljka na leđima, elementi „svijeće“ i mosta, vaga",
  sportAnimals: "Hodanje na prstima, petama i u polučučnju (imitiranje kretanja životinja)",
  sportLine: "Hodanje po liniji i niskoj gredi / prevrnutoj švedskoj klupi (održavanje ravnoteže)",
  sportYard: "Igre na otvorenom – Hvatalice, školica i staza u školskom dvorištu",
  sportGrow: "Koliko sam porastao – Mjerenje visine i mase i prvi motorički testovi",
  sportMat: "Kolut naprijed niz kosu ravan na strunjači i poligon prirodnih oblika kretanja",
  sportRoll: "Kotrljanje lopte po tlu u paru i gađanje postavljenog cilja (čunjeva)",
  sportLineUp: "Postrojavanje u vrstu i kolonu po visini i pravilno hodanje u koloni po jedan",
  sportRope: "Preskakanje niske prepreke i kratke/duge vijače",
  sportTunnel: "Puzanje i provlačenje ispod prepreke i kroz okvir švedskog sanduka",
  sportRibbon: "Ritmika i ples – Kretanje uz muziku, igra sa trakama i jednostavno kolo",
  sportJump: "Skok udalj iz mjesta sa sunožnim odrazom i mekim doskokom na strunjaču",
  sportHoops: "Sunožni i jednonožni poskoci u mjestu i kretanju (skakanje iz obruča u obruč)",
  sportStop: "Trčanje umjerenim tempom sa promjenom pravca i zaustavljanjem na zvučni znak",
  sportAim: "Bacanje, hvatanje i gađanje – Bacanje loptice u daljinu i u cilj; dodavanje i hvatanje lopte u paru",
  sportDribble: "Elementarne igre sa loptom – Vođenje lopte rukom i nogom i igra „Između dvije vatre“",
  sportRock: "Gimnastika na tlu (parter) – Povaljka na leđima („kolijevka“), kolut naprijed i „svijeća“",
  sportStar: "Gimnastika na tlu – Most, vaga i premet strance („zvijezda“)",
  sportCross: "Godišnja sistematizacija – Proljetni kros i sportske igre na školskom igralištu",
  sportTempo: "Hodanje i trčanje različitim tempom sa promjenom pravca i zaobilaženjem prepreka",
  sportPark: "Igre na otvorenom – Hvatalice i prirodni poligon u parku ili na livadi",
  sportProps: "Kompleks vježbi oblikovanja sa rekvizitima (obruči, palice, loptice) i vježbe za pravilno držanje",
  sportTests: "Mjerenje visine i mase i osam motoričkih testova",
  sportFootball: "Osnove fudbala – Udarac, primanje i vođenje lopte",
  sportHandball: "Osnove rukometa – Držanje, dodavanje, hvatanje i vođenje lopte",
  sportLadder: "Penjanje, puzanje i provlačenje – Penjanje uz švedske ljestve (ripstol) i provlačenje kroz okvir sanduka",
  sportFolk: "Ritmičke i plesne strukture – Poskoci uz muziku i koraci dječijeg narodnog kola",
  sportCourse: "Savladavanje poligona prepreka – puzanje, provlačenje, preskakanje i održavanje ravnoteže",
  sportLeap: "Skakanje – Skok udalj iz mjesta i kratkog zaleta; preskakanje kratke i duge vijače",
  sportBalance: "Vježbe ravnoteže – Hodanje po prevrnutoj švedskoj klupi i niskoj gredi sa zadacima",
  sportRelay: "Štafetne i takmičarske igre – Štafete brzine, okretnosti i prenošenja rekvizita",
  sportTarget: "Atletika – Bacanja: Bacanje loptice od 150 g u daljinu i cilj; bacanje medicinke (1–2 kg)",
  sportThrow: "Atletika – Bacanja: Bacanje loptice od 150 g u daljinu i cilj; bacanje medicinke (do 1 kg)",
  sportTwoJumps: "Atletika – Skokovi: Skok udalj iz zaleta (zgrčna tehnika) i skok uvis („makazice“)",
  sportStart: "Atletika – Trčanje: Niski i visoki start, sprintersko trčanje na 30 m i istrajno trčanje",
  sportTeams: "Godišnja sistematizacija – Štafetne igre i odjeljenjski turnir u igri „Između dvije vatre“",
  sportWheels: "Igre na otvorenom – Badminton, bicikl i trotinet: bezbjedna vožnja i igra",
  sportStations: "Kombinovani poligon prepreka – brzina, okretnost, puzanje, preskakanje i ravnoteža",
  sportChess: "Osnove šaha – Tabla, figure i prvi potezi (čas za loše vrijeme)",
  sportSupport: "Penjanje, višenje i upori – Penjanje uz švedske ljestve (ripstol) i koso postavljenu klupu",
  sportProgress: "Praćenje rasta i razvoja – Mjerenje i motorički testovi, lični karton napretka",
  sportDance: "Ritmika i narodni ples – Ritmičke vježbe sa vijačom/obručem i narodno kolo iz zavičaja",
  sportRolls: "Sportska gimnastika (parter) – Kolut naprijed, kolut nazad, „svijeća“ i čeona vaga",
  sportBeam: "Sportska gimnastika (sprave) – Hodanje po niskoj gredi sa okretom i naskok u čučanj na švedski sanduk",
  sportBasket: "Sportske igre (Osnove košarke) – Držanje, dodavanje i vođenje lopte i šut na koš sa dvije ruke",
  sportVolley: "Sportske igre (Osnove odbojke) – Odbijanje lopte prstima i podlakticama, donji servis i igra 1 na 1",
  sportTwoSports: "Sportske igre (Osnovi minifudbala i odbojke) – Vođenje lopte nogom, udarac na gol i odbijanje lopte prstima",
  sportTwoGoals: "Sportske igre (Osnovi minirukometa i košarke) – Vođenje lopte, dodavanje, hvatanje i šut na gol/koš",
  sportPosture: "Vježbe oblikovanja sa rekvizitima (palice, obruči, vijače) i korektivne vježbe za kičmu i stopala",
  sportRecord: "Antropometrijska mjerenja, praćenje rasta i kompleks vježbi snage, gibljivosti i pravilnog držanja",
  sportRange: "Atletika – Bacanja: Bacanje loptice (150 g) u daljinu iz zaleta i bacanje medicinke (2 kg)",
  sportZone: "Atletika – Bacanja: Bacanje loptice (150 g) u daljinu iz zaleta i bacanje medicinke (do 1 kg)",
  sportBar: "Atletika – Skokovi: Skok udalj iz zaleta zgrčnom tehnikom i skok uvis prekoračnom tehnikom („makazice“)",
  sportSprint: "Atletika – Trčanje: Niski start, sprint na 40 m, štafetno trčanje sa predajom palice i kros (200–250 m)",
  sportLap: "Atletika – Trčanje: Niski start, sprint na 40 m, štafetno trčanje sa predajom palice i kros (400 m)",
  sportAssist: "Gimnastika na tlu – Kolut naprijed iz raskoračnog stava, most i stav na šakama uz pomoć",
  sportMeet: "Godišnja sistematizacija – Odjeljenjski sportski višeboj i turnir u sportskim igrama 4. razreda",
  sportHike: "Igre na otvorenom – Izlet, pješačenje i orijentaciona igra u prirodi",
  sportPattern: "Ritmička gimnastika i narodni ples – Vježba sa vijačom i loptom uz muziku; narodna kola",
  sportAgility: "Složeni atletsko-gimnastički poligon spretnosti, brzine i koordinacije",
  sportRoutine: "Sportska gimnastika (greda) – Sastav na niskoj gredi i sunožni naskok na švedski sanduk",
  sportFloor: "Sportska gimnastika (parter) – Sastav na tlu: kolut naprijed, kolut nazad, „svijeća“, vaga i premet strance (uvod)",
  sportVault: "Sportska gimnastika (preskok i greda) – Naskok u čučanj i raznoška preko kozlića/sanduka; vježba na niskoj gredi",
  sportHang: "Sportska gimnastika (vis i upor) – Penjanje uz konopac/motku i švedske ljestve; upori i zgibovi u visu ležećem",
  sportZigzag: "Sportske igre (Fudbal) – Udarci, primanje i vođenje lopte cik-cak",
  sportBounce: "Sportske igre (Košarka) – Vođenje lopte sa promjenom pravca, dodavanje sa grudi i od tlo i šut na koš sa dvije ruke",
  sportSteps: "Sportske igre (Košarka) – Vođenje lopte sa promjenom pravca, dodavanje sa grudi i od tlo, dvokorak i šut na koš",
  sportService: "Sportske igre (Odbojka) – Odbijanje prstima i čekićem, donji servis i mini-odbojka",
  sportPass: "Sportske igre (Rukomet) – Držanje, dodavanje, hvatanje i vođenje lopte i šut na gol",
  sportMix: "Sportske igre (Rukomet, fudbal i odbojka) – Šut sa skokom, vođenje lopte nogom i odbijanje lopte prstima i čekićem",
  sportDay: "Zdravstveno vaspitanje – Pravilno držanje tijela, lična higijena i ritam dana",
  sportResults: "Atletika – Bacanja: Bacanje loptice (200 g) u daljinu iz zaleta i bacanje medicinke (2–3 kg) – uvod u bacanje kugle",
  sportBall: "Atletika – Bacanja: Bacanje loptice (200 g) u daljinu iz zaleta i bacanje medicinke (do 1 kg) – uvod u bacanje kugle",
  sportHeight: "Atletika – Skokovi: Skok udalj iz zaleta (zgrčna tehnika) i skok uvis („makazice“ i leđna tehnika – uvod)",
  sportLength: "Atletika – Skokovi: Skok udalj iz zaleta (zgrčna tehnika) i skok uvis („makazice“ i opkoračna tehnika – uvod)",
  sportLongRelay: "Atletika – Trčanje: Niski start i sprint na 50–60 m, štafetno trčanje 4 x 50 m i istrajno trčanje (kros 500–600 m)",
  sportShortRelay: "Atletika – Trčanje: Niski start i sprint na 50–60 m, štafetno trčanje 4 x 50 m i kros (250–300 m)",
  sportFinal: "Godišnja sistematizacija – Završni sportski dan i turnir učenika 5. razreda",
  sportGrass: "Igre na otvorenom – Sportske igre na travi i poligon u prirodi",
  sportCompare: "Praćenje rasta i razvoja (testiranje motoričkih sposobnosti) i korektivne vježbe za pravilno držanje u pubertetu",
  sportChoreo: "Ritmička gimnastika, aerobik i narodni plesovi – Sastav sa rekvizitom uz muziku i narodna kola",
  sportSequence: "Sportska gimnastika (parter) – Sastav na tlu: kolut naprijed i nazad, „svijeća“, stoj na rukama uz pomoć i premet strance („zvijezda“)",
  sportCompareVault: "Sportska gimnastika (preskok i greda) – Raznoška i zgrčka preko kozlića/sanduka; vježba ravnoteže na gredi",
  sportObserve: "Sportska gimnastika (preskok i tlo) – Raznoška preko kozlića i kolut naprijed preko lopte",
  sportApparatus: "Sportska gimnastika (vis i upor) – Penjanje uz konopac/motku do 3 m i vježbe u visu i uporu na vratilu, razboju i karikama",
  sportAttack: "Sportske igre (Košarka i rukomet) – Vođenje, dodavanje i hvatanje lopte u kretanju, dvokorak, skok-šut i igra na dva koša/gola",
  sportCompareGames: "Sportske igre (Odbojka i fudbal) – Odbijanje lopte prstima i podlakticama (čekić), donji servis; vođenje i udarac na gol u fudbalu",
  sportTiming: "Takmičarski atletsko-gimnastički poligon svestrane fizičke pripremljenosti",
  sportHelp: "Zdravstveno vaspitanje – Ishrana i vježbanje, postupak kod povrede i štetnost duvana, alkohola i droge",
  sportBreath: "Zdravstveno vaspitanje – Rad srca i pluća pri vježbanju; kada ne treba vježbati",
};

const MUZICKE_TEME: Record<MusicLabId, string> = {
  musicLabPercussion: "Brojalica „En, ten, tini“ i upoznavanje dječijih ritmičkih udaraljki (štapići, triangl, zvečke)",
  musicLabConcert: "Mali razredni koncert – pjevanje naučenih pjesama i izvođenje brojalica uz udaraljke",
  musicLabCircle: "Muzička igra u krugu sa pjevanjem „Ide maca oko tebe“ i „U šumici zeko spava“",
  musicLabShaker: "Muzičko stvaralaštvo – Sviranje tijelom i izrada zvečke",
  musicLabStars: "Obrada pjesme po sluhu „Blistaj, blistaj, zvijezdo mala“",
  musicLabSchoolSong: "Obrada pjesmice po sluhu „Đačko kolo“ / „Au, što je škola zgodna“",
  musicLabCounting: "Obrada ritmičke brojalice „Eci, peci, pec“ uz kucanje pulsa (dobe)",
  musicLabTimbre: "Prepoznavanje muzičkih instrumenata po zvuku (klavir, violina, gitara, truba, bubanj)",
  musicLabAutumn: "Slušanje i pjevanje pjesme „Jesenja pjesma“ („Jesen u šumi“)",
  musicLabCharacters: "Slušanje kompozicije „Razbole se lisica“ i „Zeko i potočić“ – karakter i tempo",
  musicLabHappy: "Usvajanje pjesmice sa pokretom „Kad si sretan“",
  musicLabWinter: "Zimske pjesme – „Zvončići“ i „Zima, zima, e pa šta je“",
  musicLabSounds: "Zvukovi u prirodi i oko nas – visoko i nisko, tiho i glasno, dugo i kratko",
  musicLabQuizTwo: "Godišnja sistematizacija – Muzički kviz i završni koncert odjeljenja 2. razreda",
  musicLabPulse: "Govorne i pjevane brojalice – Kucanje pulsa (dobe) i ritma riječi („Iš'o medo u dućan“ / „Eci, peci, pec“)",
  musicLabWorkshop: "Izrada dječijih instrumenata – Zvečke i muzički štapići",
  musicLabForte: "Muzički izražajni elementi – Tempo (brzo, umjereno, sporo) i dinamika (glasno – forte, tiho – piano)",
  musicLabTempo: "Muzički izražajni elementi – Tempo (brzo, umjereno, sporo) i dinamika (glasno, tiho)",
  musicLabCups: "Muzičko pitanje i odgovor – Sviranje tijelom i čašama",
  musicLabStory: "Muzičko stvaralaštvo – Ritmička i melodijska improvizacija i ozvučavanje kratke priče",
  musicLabDance: "Narodna muzička tradicija – Dječije narodne pjesme i muzičke igre u kolu („Paun pase“ / „Ersko kolo“)",
  musicLabFolk: "Narodni instrumenti – Frula, gusle i tambura: „Frulaški razgovor“ (B. Dugić)",
  musicLabBell: "Pjevanje i muzičke igre – Obrada pjesme o školi („Đačko doba“ / „Školsko zvono“)",
  musicLabFruit: "Pjevanje i pokret – Obrada jesenje pjesme po sluhu („Jesen u šumi“ / „Kruška, jabuka, šljiva“)",
  musicLabFlower: "Pjevanje – Obrada pjesme posvećene majci i proljeću („Najljepša mama na svijetu“ / „Visibaba mala“)",
  musicLabSnow: "Pjevanje – Obrada zimske i novogodišnje pjesme („Zima, zima, e pa šta je“ / „Zvončići“)",
  musicLabChoir: "Slušanje muzike – Glasovi u horu (dječiji, ženski, muški) i solista; karakter kompozicije",
  musicLabAnimals: "Slušanje muzike – Upoznavanje instrumenata (klavir, violina, flauta, truba): K. Sen-Sans „Karneval životinja“",
  musicLabOrff: "Sviranje na Orfovom instrumentariju – Ritmičke i melodijske udaraljke (štapići, triangl, bubanj, zvečke, metalofon)",
  musicLabPoem: "Dječije muzičko stvaralaštvo – Smišljanje melodije na zadate stihove i ritmička dopunjalka",
  musicLabQuizThree: "Godišnja sistematizacija – Muzički kviz i završni koncert 3. razreda",
  musicLabPuzzle: "Godišnja sistematizacija – Muzički kviz, notna slagalica i završni koncert 3. razreda",
  musicLabDrum: "Izrada dječijih instrumenata – Mali bubanj i daire",
  musicLabDynamics: "Muzički izražajni elementi – Dinamika (p, mf, f, crescendo, decrescendo) i tempo: E. Grig „U pećini gorskog kralja“",
  musicLabHeritage: "Narodna muzička tradicija zavičaja – Narodne pjesme, tradicionalni instrumenti i narodno kolo",
  musicLabStaff: "Osnove muzičke pismenosti – Linijski sistem (5 linija i 4 praznine) i violinski (G) ključ",
  musicLabAccent: "Pjevane brojalice – Naglašen i nenaglašen dio takta: „Pliva patka preko Save“",
  musicLabMetal: "Pjevanje i sviranje – Obrada zimske pjesme („Padaj, padaj snježiću“ / „Zvončići“) uz pratnju na metalofonu",
  musicLabFive: "Pjevanje po notnom tekstu (solmizacija) – Tonovi DO1, RE1, MI1, FA1, SOL1 („Na kraj sela žuta kuća“)",
  musicLabLandscape: "Pjevanje po sluhu – Obrada pjesme o jeseni i zavičaju („Jesenja pjesma“ / „U našemu lijepom kraju“)",
  musicLabSpring: "Pjevanje – Obrada proljetne pjesme i pjesme za Dan žena („Proljeće u šumi“ / „Majka“)",
  musicLabLayers: "Ritam i brojalice – Izvođenje brojalice uz kucanje pulsa i ritma na Orfovom instrumentariju",
  musicLabAnthems: "Slušanje himni – Himna Republike Srpske, himna Bosne i Hercegovine i himna Svetom Savi",
  musicLabSeasons: "Slušanje muzike – Gudački i duvački instrumenti: A. Vivaldi „Četiri godišnja doba“ (Jesen i Zima)",
  musicLabConductor: "Slušanje muzike – Solista, hor i orkestar; uloga dirigenta",
  musicLabRest: "Trajanje tonova i nota – Polovina, četvrtina i osmina note i odgovarajuće pauze",
  musicLabStorm: "Zvučna priča i pozorište sjenki – „Oluja u šumi“",
  musicLabQuizFour: "Godišnja sistematizacija – Veliki muzički kviz, prepoznavanje kompozicija i završni koncert 4. razreda",
  musicLabScale: "Muzička pismenost – C-dur ljestvica od DO1 do DO2 (solmizacija)",
  musicLabLetters: "Muzička pismenost – C-dur ljestvica u obimu od DO1 (c1) do DO2 (c2) – solmizacija i abeceda",
  musicLabMarch: "Muzički oblici – Marš, valcer i poloneza (V. A. Mocart, F. Šopen)",
  musicLabVerse: "Muzičko stvaralaštvo – Komponovanje osmotaktne melodije u C-duru na zadate stihove",
  musicLabSevdah: "Narodna muzička tradicija Bosne i Hercegovine i Republike Srpske – Sevdalinka, zavičajne pjesme i kola",
  musicLabClef: "Osnove muzičke pismenosti – Linijski sistem (5 linija i 4 praznine) i violinski (G) ključ",
  musicLabDottedBeat: "Pjevanje i sviranje – Obrada pjesme sa punktiranim ritmom uz pratnju na metalofonu i Orfovom instrumentariju",
  musicLabReadFive: "Pjevanje po notnom tekstu (solmizacija) – Tonovi DO1, RE1, MI1, FA1, SOL1 („Na kraj sela žuta kuća“)",
  musicLabDuet: "Pjevanje po notnom tekstu – „Oda radosti“ (L. van Betoven) i „Na kraj sela žuta kuća“",
  musicLabHomeland: "Pjevanje – Obrada rodoljubive i umjetničke pjesme o zavičaju i domovini",
  musicLabLength: "Produžena nota – Tačka pored note, luk i korona",
  musicLabOrchestra: "Slušanje muzike – Instrumenti simfonijskog orkestra: S. Prokofjev „Peća i vuk“ / B. Britn „Vodič kroz orkestar“",
  musicLabReturn: "Slušanje muzike – Muzički oblici (dvodijelni A-B i trodijelni oblik A-B-A): V. A. Mocart „Turski marš“ / „Mala noćna muzika“",
  musicLabVocal: "Slušanje muzike – Vrste vokalnih ansambala (dječiji, ženski, muški i mješoviti hor) i solo pjesma",
  musicLabBee: "Tonsko slikanje – „Bumbarov let“ (N. Rimski-Korsakov)",
  musicLabBars: "Trajanje nota, pauze i vrste taktova (dvodijelni 2/4, trodijelni 3/4 i četvorodijelni 4/4 takt)",
  musicLabRestPairs: "Trajanje tonova i nota – Polovina, četvrtina i osmina note i odgovarajuće pauze",
  musicLabCanon: "Višeglasno pjevanje – Pjevanje dvoglasnog kanona („Brate Jakove“ / „Proljeće se budi“)",
  musicLabEndings: "Znak za ponavljanje, prima volta i sekunda volta",
  musicLabConduct: "Brojanje i taktiranje u taktu 2/4, 3/4 i 4/4 – nota sa tačkom, korona, luk i znak za ponavljanje",
  musicLabScene: "Filmska, pozorišna i popularna muzika za djecu i mlade",
  musicLabFarewell: "Godišnja sistematizacija – Svečani oproštajni koncert 5. razreda na prelasku u predmetnu nastavu",
  musicLabDialogue: "Muzička improvizacija – Dijalog dječijih instrumenata i pokret uz muziku",
  musicLabMinor: "Muzička pismenost – Ponavljanje C-dur ljestvice i upoznavanje prirodne i harmonske a-mol ljestvice (dur i mol)",
  musicLabChange: "Muzički izražajni elementi – Dinamika (p, mf, f, crescendo, decrescendo) i tempo: E. Grig „U pećini gorskog kralja“",
  musicLabMinuet: "Muzički oblici – Menuet i simfonija: „Mala noćna muzika“ (V. A. Mocart) i „Dječija simfonija“",
  musicLabCompose: "Muzičko stvaralaštvo – Komponovanje osmotaktne melodije u C-duru i ritmička improvizacija",
  musicLabChooseMode: "Muzičko stvaralaštvo – Komponovanje osmotaktne melodije u C-duru ili a-molu i ritmička improvizacija",
  musicLabTradition: "Narodna muzička tradicija BiH, RS i susjednih zemalja – Sevdalinka, starogradske i zavičajne pjesme i kola",
  musicLabTwoModes: "Pjevanje po notnom tekstu – Jednoglasne i dvoglasne pjesme u C-duru i a-molu uz taktiranje",
  musicLabTwoParts: "Pjevanje po notnom tekstu – Jednoglasne i dvoglasne pjesme u C-duru uz taktiranje",
  musicLabBreath: "Pjevanje – Svečane, rodoljubive i umjetničke pjesme; kultura horskog pjevanja",
  musicLabAlphabet: "Predstavljanje tonova abecedom – C1, D1, E1, F1, G1, A1, H1, C2",
  musicLabSix: "Ritam i takt – Punktirana polovina i punktirana četvrtina note sa osminom; šesnaestina note; taktovi 2/4, 3/4, 4/4 i 6/8",
  musicLabMedley: "Rukovet – S. St. Mokranjac: Deveta rukovet i „Pjesme sa Zmijanja“ (V. Milošević)",
  musicLabRondo: "Slušanje muzike – Muzički oblici (Tema sa varijacijama i Rondo A-B-A-C-A): V. A. Mocart i J. Hajdn",
  musicLabStage: "Slušanje muzike – Muzičko-scenska djela (opera i balet): P. I. Čajkovski „Krcko Oraščić / Labudovo jezero“ i Ž. Bize „Karmen“",
  musicLabSymphony: "Slušanje muzike – Simfonijski orkestar i instrumenti: L. van Betoven „Peta simfonija“ i „Deveta simfonija (Oda radosti)“",
  musicLabEnsemble: "Višeglasno pjevanje i sviranje – Dvoglasno pjevanje i kanon uz pratnju na metalofonu, blok-flauti i Orfovom instrumentariju",
};

const LIKOVNE_TEME: Record<ArtStudioId, string> = {
  artFamily: 'Crtanje grafitnom',
  artRain: 'Igra tačaka',
  artFairy: 'Ilustrovanje omiljene',
  artAutumnTree: 'Miješanje boja',
  artSnail: 'Modelovanje figura',
  artBasket: 'Modelovanje plastelinom',
  artBalloons: 'Osnovne boje',
  artLeafPrint: 'Otiskivanje obojenog',
  artFirstCard: 'Rad sa',
  artMeadow: 'Slikanje i crtanje',
  artSnow: 'Slikanje temperom',
  artFireworks: 'Slikanje – Igra',
  artRug: 'Tok i karakter',
  artNight: 'Crtanje i slikanje',
  artBareTree: 'Crtanje – Kreda',
  artWindowCat: 'Crtanje – Tuš',
  artWeb: 'Crtanje – Vrste',
  artGallery2: 'Godišnja sistematizacija',
  artWinterPrint: 'Grafika i otiskivanje',
  artPictureCover: 'Ilustracija književnog',
  artVillage: 'Maketa i građenje',
  artBouquet: 'Primijenjena umjetnost i dizajn',
  artPencilCup: 'Primijenjena umjetnost – Predmet',
  artClayAnimal: 'Prostorno oblikovanje',
  artMittens: 'Ritam i ponavljanje',
  artStreet: 'Slikanje – Kolaž',
  artForest: 'Slikanje – Kontrast',
  artRainbow: 'Slikanje – Osnovne',
  artAquarium: 'Slikanje – Voštani',
  artHedgehog: 'Tekstura i površina',
  artShield: 'Crtanje – Izmišljeni',
  artBark: 'Crtanje – Konturne',
  artClock: 'Crtanje – Tuš',
  artGallery3: 'Godišnja sistematizacija',
  artHouses: 'Grafika – Karton-štampa',
  artRiverPoster: 'Grafički dizajn',
  artOldBridge: 'Kompozicija – Horizontalna,',
  artInvite: 'Primijenjena grafika',
  artPuppet: 'Primijenjena umjetnost',
  artFort: 'Prostorno oblikovanje',
  artApron: 'Slikanje gvašem',
  artMosaicBird: 'Slikanje i kolaž',
  artGreyAutumn: 'Slikanje – Hromatske',
  artFlowerPair: 'Slikanje – Komplementarni',
  artFog: 'Slikanje – Ton',
  artComic4: 'Strip i ilustracija',
  artEcoTown: 'Arhitektura i urbanizam',
  artInitial: 'Crtanje i slikanje',
  artAvenue: 'Crtanje – Linearna',
  artStone: 'Crtanje – Linija,',
  artHill: 'Crtanje – Vertikalna',
  artGallery4: 'Godišnja sistematizacija',
  artTower: 'Grafika – Visoka',
  artSign: 'Grafički dizajn',
  artPostcard: 'Kolaž i mozaik',
  artReflection: 'Kompozicija – Simetrija,',
  artJump: 'Pokret u',
  artRosette: 'Površina, ornament',
  artBook: 'Primijenjena umjetnost',
  artRoom: 'Slikanje – Eksterijer',
  artGrapes: 'Slikanje – Hromatska',
  artDream: 'Slikanje – Nestvarni',
  artAirMountains: 'Slikanje – Vazdušna',
  artAdventure: 'Strip i vizuelna',
  artDancer: 'Vajarstvo (3D)',
  artSeal: 'Znakovi i simboli – Grb',
  artLetters: 'Znakovi i simboli – Slovni',
  artCentre: 'Arhitektura, urbanizam',
  artMachine: 'Asamblaž – Slika',
  artFace: 'Crtanje i slikanje',
  artStreetDepth: 'Crtanje – Linearna',
  artGallery5: 'Godišnja sistematizacija',
  artTwoPrints: 'Grafika – Visoka',
  artBrand: 'Grafički dizajn',
  artCosmos: 'Kolaž i kombinovana',
  artRhythm: 'Oblikovanje – Apstraktni',
  artWeave: 'Površina, ornament',
  artStageMask: 'Primijenjena umjetnost',
  artStage: 'Scenski prostor',
  artWater: 'Slikanje – Akvarel,',
  artMill: 'Slikanje – Harmonija',
  artFruitPair: 'Slikanje – Komplementarni',
  artIceFire: 'Slikanje – Kontrast',
  artWheel12: 'Slikanje – Osnovne,',
  artSunset: 'Slikanje – Suvi',
  artStillLife: 'Slikanje – Valerska',
  artNovel: 'Strip i ilustracija',
  artBirdMobile: 'Vajarstvo (3D)',
};

const PRAVILA: Record<string, Pravilo[]> = {
  'Digitalni svijet': [
    [[2], /^šta je digitalno/, ['digitalDevices']],
    [[2], /^digitalni uređaji u različitim/, ['digitalJobs']],
    [[2], /^pametni uređaji|^štampani i/, ['digitalBooks']],
    [[2], /^komunikacija/, ['digitalMessage']],
    [[2], /^digitalni uređaji i zdravlje/, ['digitalTime']],
    [[2], /^moji lični podaci|^lijepo ponašanje/, ['digitalPrivacy']],
    [[2], /^algoritam –/, ['digitalMaze']],
    [[2], /^pronađi grešku/, ['digitalCheck2']],
    [[3], /^učenje uz pomoć/, ['digitalClass']],
    [[3], /^digitalna slika/, ['digitalDrawing']],
    [[3], /^pokretna slika/, ['digitalFrames']],
    [[3], /^povezivanje digitalnih/, ['digitalConnect']],
    [[3], /^lozinka/, ['digitalPasswords']],
    [[3], /^elektronski otpad/, ['digitalWaste']],
    [[3], /^algoritmi sa koracima/, ['digitalLoops']],
    [[3], /^prvi program/, ['digitalScratch']],
    [[3], /^digitalna komunikacija/, ['digitalCheck3']],
    [[4], /^program za uređivanje|^uređivanje i čuvanje/, ['digitalText']],
    [[4], /^dodavanje teksta/, ['digitalCaption']],
    [[4], /^ključne riječi/, ['digitalSearch']],
    [[4], /^digitalni tragovi/, ['digitalFootprint']],
    [[4], /^primjereni digitalni/, ['digitalRatings']],
    [[4], /^digitalno nasilje/, ['digitalSupport']],
    [[4], /^ponavljanje u vizuelnom/, ['digitalSquare']],
    [[4], /^algoritmi koji se granaju/, ['digitalBranch']],
    [[4], /^moj plan korišćenja/, ['digitalCheck4']],
    [[5], /^program za izradu/, ['digitalSlides']],
    [[5], /^rad na zajedničkom/, ['digitalTeam']],
    [[5], /^projekat/, ['digitalPlan']],
    [[5], /^istraživanje za projekat/, ['digitalSources']],
    [[5], /^izrada i predstavljanje/, ['digitalPresent']],
    [[5], /^operatori/, ['digitalOperators']],
    [[5], /^promjenljive/, ['digitalScore']],
    [[5], /^pravim svoj kviz/, ['digitalQuiz']],
    [[5], /^pravim svoj kviz|^istraživanje za projekat/, ['digitalCheck5']],
    [[2], /^pronađi grešku/, ['digitalMaze']],
    [[3], /^plan dana/, ['digitalTime']],
    [[3], /^digitalna komunikacija/, ['digitalPrivacy']],
    [[4], /^moj plan korišćenja/, ['digitalTime']],
    [[5], /^slika u tekstualnom/, ['digitalCaption']],
  ],
  Matematika: [
    [[2], /^smjerovi kretanja na mreži/, ['mathDirections']],
    [[2], /^razvrstavanje predmeta po dvije/, ['mathTwoTraits']],
    [[3], /^stalnost zbira/, ['mathSameSum']],
    [[3], /^stalnost razlike/, ['mathSameDifference']],
    [[3], /^oduzimanje broja od zbira/, ['mathSubtractSum']],
    [[3], /^dužina izlomljene linije/, ['mathPathLength']],
    [[3], /^stalnost proizvoda/, ['mathSameProduct']],
    [[3], /^množenje dvocifrenog broja jednocifrenim do 100/, ['mathTimes100']],
    [[3], /^dijeljenje dvocifrenog broja jednocifrenim do 100/, ['mathShare100']],
    [[1], /^odnosi u prostoru|^odnosi: u,|na papiru: lijevo/, ['mathPosition']],
    [[1], /^tačka, prava|^otvorene i zatvorene linije/, ['mathLinePaths']],
    [[1], /^(sabiranje|oduzimanje).*do 5\b/, ['mathFive']],
    [[1], /^tekstualni .*do 10/, ['mathStories10']],
    [[1], /^godišnja sistematizacija/, ['mathStories10', 'mathAdd10', 'mathSub10']],
    [[2], /^tačka i duž/, ['mathSegments']],
    [[2], /^podskup i brojnost/, ['mathSubsets']],
    [[2], /^tekstualni zadaci do 20/, ['mathStories20']],
    [[2], /^sabiranje i oduzimanje višestrukih desetica/, ['mathWholeTens']],
    [[2], /^mjerenje pedljem/, ['mathSteps']],
    [[2], /^godišnja sistematizacija: brojevi do 100/, ['testMathRS2', 'mathTensOnes', 'mathStories20', 'mathSteps']],
    [[2], /^godišnja sistematizacija gradiva iz matematike/, j =>
      j.razred === '3' ? ['mathReview100'] : ['mathAddSub100', 'mathWordProblems']],
    [[3], /^redni brojevi do 100/, ['mathOrdinals']],
    [[1], /na papiru: lijevo/, ['copy', 'maze']],
    [[1], /po veličini, dužini/, ['sizes']],
    [[1], /geometrijsk/, ['mathGeometry']],
    [[1], /geometrijski likovi/, ['outlines', 'colors']],
    [[1], /linija$|zatvorene linije/, ['lines', 'waves', 'artLineKinds']],
    [[1], /elementi skupa|pripadnost/, ['odd', 'match']],
    [[1], /upoređivanje skupova|upoređivanje brojeva/, ['compareNumbers']],
    [[1], /obrada broja/, ['numbers', 'count', 'quantity']],
    [[1], /obrada broja i cifre/, ['coloringNumbers']],
    [[1], /sastav broja/, ['mathHouses']],
    [[1], /^sabiranje .*do 10/, ['adding', 'mathAdd10']],
    [[1], /^oduzimanje .*do 10|^sabiranje i oduzimanje tri/, ['subtraction', 'mathSub10']],
    [[1], /brojevni niz/, ['missingNumbers', 'mathNumberLine']],
    [[1], /nepoznatog broja/, ['mathMissing', 'mathHouses']],
    [[1], /od 11 do 20/, ['mathNumberLine']],
    [[2], /gradiva iz 1\. razreda|^utvrđivanje – brojevi do 20/, ['mathAddSub20', 'mathColorResult', 'mathNumberLine']],
    // Računanje do 20 (2. razred RS).
    [[2], /^sabirci i zbir/, ['mathAdd10', 'mathHouses']],
    [[2], /^umanjenik, umanjilac/, ['mathSub10']],
    [[2], /^desetica i jedinica|^brojevi do 100 na brojevnoj/, ['mathTensOnes']],
    [[2], /^(sabiranje|oduzimanje) do 20|^sabiranje jednocifrenih|^dopuna do 10|^vježbanje sabiranja|^veza sabiranja i oduzimanja do 20/, ['mathAddSub20']],
    [[2], /^nepoznati (sabirak|umanjenik)/, ['mathMissing']],
    [[2], /^podaci u tabelama/, ['mathBarChart']],
    [[2], /^naš novac/, ['mathMoney']],
    [[3], /^vrijeme i novac/, ['timeClockMath', 'timeCalendar']],
    [[2], /prve stotine|od 21 do 100|upoređivanje brojeva do 100/, ['mathTensOnes']],
    [[2], /parni i neparni/, ['mathEvenOdd', 'mathNumberPatterns']],
    [[2], /časovnik/, ['timeClockRead']],
    [[2], /(sabiranje|oduzimanje).*(desetic|dvocifren)/, ['mathAddSub100', 'mathPyramids']],
    [[2], /veza između sabiranja|nepoznatog sabirka/, ['mathPyramids', 'mathAddSub100']],
    [[2, 3], /združivanje sabiraka|svojstva sabiranja/, ['mathMagicSquares']],
    [[2], /prava, poluprava|mjerenje dužine/, ['mathMeasuring']],
    [[2, 3], /mnogougao|pravougaonik i kvadrat – osobine/, ['mathGeometry']],
    [[2], /pojam množenja/, ['mathMultiplicationGrid', 'mathMultiply']],
    [[2], /pojam dijeljenja/, ['mathDivide']],
    [[2, 3], /množenje i dijeljenje brojem|tablic/, ['mathMultiply', 'mathDivide', 'testMultiplicationDivision']],
    [[2], /množenje i dijeljenje brojem/, ['mathMultiplicationGrid']],
    [[2], /za toliko veći/, ['mathWordProblems']],
    [[2, 3], /redoslijed računskih|nepoznatog činioca/, ['testMultiplicationDivision', 'mathDivide']],
    [[2], /novca/, ['mathMoney', 'timeClock', 'timeCalendar']],
    [[3], /gradiva iz 2\. razreda|^ponavljanje gradiva – .* do 100$/, ['mathMultiply', 'mathDivide', 'mathWordProblems']],
    // Gradivo do 1000. Premještene pripreme četvrtog razreda RS imaju razredBanke = 3.
    [[3], /^ponavljanje gradiva.*računske operacije.*do 100$|^množenje i dijeljenje u skupu brojeva do 100 /, ['mathReview100']],
    [[3], /^(stotine prve hiljade|višekratnici broja 10 u prvoj hiljadi|čitanje i pisanje trocifrenih|rastavljanje trocifrenih|upoređivanje trocifrenih)/, ['mathPlace1000']],
    [[3], /^usmeno sabiranje i oduzimanje/, ['mathMental1000']],
    [[3], /^množenje i dijeljenje brojevima 10 i 100|^(množenje|dijeljenje) višestrukih desetica/, ['mathScale1000']],
    [[3], /^(množenje zbira i razlike|usmeno množenje dvocifrenog|dijeljenje zbira)/, ['mathDistribute1000']],
    [[3], /^pismeno množenje dvocifrenog/, ['mathMultiply1000']],
    [[3], /^pismeno dijeljenje (dvocifrenog|trocifrenog)/, ['mathDivide1000']],
    [[3], /^redoslijed računskih operacija i jednačine sa množenjem/, ['mathOrder1000']],
    [[3, 4], /^tačka, prava, poluprava|^međusobni položaj pravih/, ['mathLinesAngles']],
    [[3, 4], /^krug i kružnica/, ['mathCircles']],
    [[3, 4], /^trougao|^pravougaonik i kvadrat – osobine|^obim (trougla|pravougaonika)/, ['mathPolygons']],
    [[3, 4], /^jedinice za dužinu .*masu|^sistem mjernih jedinica za dužinu/, ['mathMeasures']],
    [[3], /^godišnja sistematizacija gradiva iz matematike/, j =>
      j.sistem.includes('RS') ? ['testMathRS4', 'mathReview1000'] : ['mathReview1000']],
    [[3], /rimski/, ['mathRomanNumerals']],
    [[3, 4], /pismeno (sabiranje|oduzimanje)|gradiva iz 3\. razreda|^ponavljanje gradiva – .* do 1000$/, ['mathColumn']],
    [[3], /dijeljenje sa ostatkom/, ['mathRemainders']],
    [[4], /i sa ostatkom|gradiva iz 3\. razreda/, ['mathRemainders']],
    [[3, 4, 5], /^razlomci|upoređivanje razlomaka/, ['mathFractions']],
    [[3], /jedinice za dužinu/, ['mathMeasuring']],
    [[3, 4, 5], /^obim|obima trougla|pojam površine|površina pravougaonika|površine pravougaonika|površine složenih/, ['mathPerimeterArea']],
    [[4], /^ponavljanje gradiva – .* do 1000$/, ['mathReview1000']],
    [[4], /^(usmeno sabiranje i oduzimanje|pismeno (sabiranje|oduzimanje)) višecifrenih/, ['mathLargeSums']],
    [[4, 5], /^veza između sabiranja i oduzimanja|^svojstva sabiranja i oduzimanja|^sabiranje i oduzimanje u skupu n0/, ['mathSumRules']],
    [[4], /^svojstva (množenja|dijeljenja)/, ['mathFactorRules']],
    [[4, 5], /^složeni tekstualni/, ['mathMultiStep']],
    [[4], /^godišnja sistematizacija gradiva iz matematike/, ['mathReviewLarge']],
    [[5], /^izrazi sa promjenljivom/, ['mathVariables']],
    [[5], /^skupovi /, ['mathSetOps']],
    [[5], /^kružnica i krug/, ['mathChords']],
    [[5], /^ugao – vrste/, ['mathAnglePairs']],
    [[5], /^mjerenje uglova/, ['mathProtractor']],
    [[5], /osna simetrija/, ['mathMirror', 'artMask']],
    [[5], /^trougao – vrste/, ['mathTriangleAngles']],
    [[5], /^četvorougao, pravougaonik/, ['mathQuads']],
    [[5], /^sistematizacija dodatnog|^godišnja sistematizacija .*predmetnu nastavu/, ['mathBridge']],
    [[4], /1 000 000|mjesna vrijednost|zaokruživanje brojeva/, ['mathBigNumbers']],
    [[5], /^skup prirodnih/, ['mathBigNumbers']],
    [[4], /(množenje|dijeljenje) višecifren|^usmeno množenje/, ['mathLongMultiply']],
    [[5], /^množenje i dijeljenje u skupu/, ['mathLongMultiply']],
    [[4, 5], /^jednačine (i nejednačine|sa sve)|^nejednačine|^redoslijed računskih/, ['mathEquations']],
    [[5], /djeljivost|prosti i složeni|zajednički (djelilac|sadržalac)/, ['mathDivisibility']],
    [[5], /nepravog razlomka|skraćivanje razlomaka|oduzimanje razlomaka|sa razlomcima/, ['mathFractionOps']],
    [[5], /decimaln/, ['mathDecimals']],
    [[4, 5], /kvadar i kocka|zapremina|površina kvadra/, ['mathVolume']],
  ],
  'Maternji jezik i književnost': [
    [
      [1],
      /štampanog slova/,
      poPismu([
        ['cyrillic', 'latin'],
        ['initialLetterCyrillic', 'initialLetterLatin'],
        ['letterMatchCyrillic', 'letterMatchLatin'],
      ]),
    ],
    [[1], /upoznavanje|polasku u školu/, ['langWordSteps', 'coloringClassroom', 'coloringFamily']],
    [[1], /^rečenica i riječ|rečenica kao misao|opisivanje/, ['langWordSteps']],
    [[1], /grafomotoričke/, ['langPenPaths']],
    [[1], /pjesm/, ['langListenRhyme']],
    [[2], /^riječi koje imenuju|^ko vrši radnju/, ['langNamingActions']],
    [[2], /nazivu moje škole|^dvotačka i zapeta/, ['langSchoolSigns']],
    [[1, 2, 3], /nizu slika|^narodna priča „golub|sveti sava u narodnom/, ['langPictureOrder']],
    [[3], /^prenošenje dijela riječi/, ['langLineBreaks']],
    [[3], /^narodne umotvorine/, ['langFolkForms']],
    [[3, 4], /pisanje (čestitke|razglednice)/, ['langMessages']],
    [[3, 4], /^opisni pridjevi|^pridjevi – opisni|^rod i broj pridjeva/, ['langDescribingWords']],
    [[3, 4], /sinonimi|^porodica riječi/, ['langWordFamilies']],
    [[3, 4, 5], /hronološko|pričanje (stvarnog|doživljaja)|pismena (vježba|zadaća)/, ['langTimeOrder']],
    [[4, 5], /veliko početno slovo u (višečlanim|složenim)|pisanje prisvojnih pridjeva/, ['langProperNames']],
    [[3], /pisanje prisvojnih pridjeva/, j => j.razred === '5' ? ['langProperNames'] : []],
    [[4, 5], /izvještavanje o događaju|vijest, izvještaj/, ['langReports']],
    [[3, 4, 5], /^imenice – zajedničke|^rod i broj imenica/, j => j.razred === '3' ? [] : ['langNounGroups']],
    [[4, 5], /^zamjenice/, ['langPronouns']],
    [[4, 5], /^brojevi (kao vrsta|– glavni)/, ['langNumerals']],
    [[4, 5], /sistematizacija gradiva iz .*jezika|sistematizacija gramatike i pravopisa/, ['langReview']],
    [[5], /^(promjenljive i nepromjenljive|nepromjenljive vrste)/, ['langWordClasses']],
    [[5], /glagolski vid/, ['langVerbAspect']],
    [[1], /uspravn/, ['lines']],
    [[1], /cik-cak|zakrivljen|lukovi/, ['waves', 'artLineKinds']],
    [[1], /slog/, ['langSyllables']],
    [[1], /slog|početnog i završnog/, poPismu([['syllablesCyrillic', 'syllablesLatin'], ['initialLetterCyrillic', 'initialLetterLatin']])],
    [[1], /niz[u]? slika/, ['timeSequence']],
    [[1], /ljubimca|drage životinje/, ['coloringPets']],
    [[1], /sistematizacij/, ['langSentenceOrder', 'langCrossword']],
    [[2], /slogov/, ['langSyllables']],
    [[2, 3], /uzvične|upitnim rečenicama|veliko početno slovo|vlastite/, ['langCapitalMarks']],
    [[2, 3], /^rečenica|vrste rečenica/, ['langSentenceOrder']],
    [[2, 3, 4, 5], /ije ?\/ ?je/, ['langIjeJe']],
    [[2, 3], /glasov[ai]a? č, ć/, ['langCrossword']],
    [[2, 3], /drugog pisma|kraćih tekstova|preslovljavanje|ponavljanje štampanih slova|^abeceda|^azbuka/, ['scriptBridge']],
    [[3], /^vrste riječi/, ['langWordTypes']],
    [[4], /^imenice/, ['langWordTypes']],
    [[3, 4], /^glagoli|^pridjevi/, ['langWordTypes']],
    [[3, 4], /rod i broj/, ['langGenderNumber']],
    [[3, 4], /sinonimi/, ['langOpposites']],
    [[3], /subjekat/, ['langWordTypes']],
    [[2, 3, 4], /prepričavanje|doživljaj[a;]|pismena (vježba|zadaća)/, ['langStoryPlan']],
    [[3], /prepričavanje teksta/, ['langReading']],
    [[2], /prepričavanje/, ['langReading']],
    [[3, 4, 5], /doživljaja|pismena (vježba|zadaća)|sa promjenom/, poPismu([['writingHandbookCyrillic', 'writingHandbookLatin']])],
    [[2, 3], /sistematizacij/, ['testLanguageGrammar', 'testReadingComprehension']],
    [[4, 5], /subjekat|objekat|priloške odredbe|atribut|proširena/, ['langSentenceParts']],
    [[5], /padeži imenica|deklinacija|sedam padeža/, ['langCases']],
    [[3], /^glagolska vremena/, ['langVerbTenses']],
    [[4], /^glagoli/, ['langVerbTenses']],
    [[5], /^glagolski oblici/, ['langVerbTenses']],
    // Pisana slova: ono pismo koje se na tom času uči.
    [[2, 3], /pisan(og|a) slov.*latinic|pisanim slovima latinice/, ['langWrittenLatin']],
    [[2, 3], /pisan(og|a) slov.*ćirilic|pisanim slovima ćirilice/, ['langWrittenCyrillic']],
    [[2, 3], /pisan(og|a) slov|pisanim slovima/, ['langLetterLab']],
    // Obrada teksta: listovi vode kroz bilo koje djelo te vrste, a vrsta se čita iz naziva časa.
    [[1], /interpretacija (basne|narodne|priče)|obrada (basne|narodne|priče|lektire)|^lektira/, ['langPictureStory', 'langPictureOrder']],
    [[2, 3], /basne|^basna /, ['langFable']],
    [[2, 3, 4], /bajka|braća grim/, ['langFairyTale']],
    [[2, 3, 4, 5], /pjesm|poezij|poema|sevdalink|lirika/, ['langPoem']],
    [[3, 4, 5], /^lektira|pripovijetk|sistematizacija književnosti/, ['langBookReport', 'langCharacterClues']],
    // Nazivi u kojima piše samo pisac i djelo.
    [[2, 3, 4, 5], /dohvati mi, tata|ciganin hvali|domovina se brani|voćka poslije|pokošena livada|vrbaska uspavanka|zimsko jutro|modra rijeka|đački rastanak|ostajte ovdje|opomena|plava zvezda/, ['langPoem']],
    [[4, 5], /pohod na mjesec|bašta sljezove|magareće godine|velmar-janković|selimović|kroz mećavu/, ['langBookReport', 'langCharacterClues']],
    [[2], /^lektira|patuljak iz zaboravljene/, ['langPictureStory', 'langPictureOrder']],
    [[2, 3, 4, 5], /sveti sava u narodnom|^narodna priča „golub|^basna |patuljak iz zaboravljene/, ['langCharacterClues']],
    [[3, 4, 5], /mjesec i njegova baka|samo još kosovi/, ['langBookReport', 'langCharacterClues']],
    [[2, 3, 4, 5], /dramski tekst/, ['langDrama']],
    [[2, 3, 4, 5], /opisivanje|portret/, ['langDescription', 'langDetails']],
    [[2, 3, 4, 5], /medijska kultura/, ['langMedia']],
    [[2], /samoglasnici/, ['langVowels']],
    [[2, 3, 4], /riječc[ea] ne /, ['langNegation']],
    [[3, 4], /dvotačka|upravn(i|og) govor/, ['langDirectSpeech']],
    [[3], /umanjenice/, ['langDiminutives']],
    [[4, 5], /komparacij|komparativa/, ['langComparison']],
  ],
  'Moja okolina / Priroda i društvo': [
    // Vježbe, ogledi i kratke provjere. Kod premještenih časova prvo se gleda razred banke.
    [[1, 2], /đak prvak|zaposleni u školi|^škola – zajednica/, ['worldClassroom']],
    [[1, 2], /^moj dom|moja porodica/, ['worldFamily']],
    [[1], /^kućni aparati/, ['worldHome']],
    [[1, 2, 3], /saobraćaj|^raskrsnica/, ['worldStreet']],
    [[1, 2], /higijena|ishrana/, ['worldHabits']],
    [[1, 2], /^(jesen|zima|proljeće|ljeto)/, ['worldSeasons']],
    [[1, 2], /voćnjaku|^jesen u zavičaju/, ['worldOrchard']],
    [[1, 2, 3], /životinje pred zimu|divlje životinje|^ptice naše/, ['worldWild']],
    [[1, 2, 3], /ekolozi|reciklaža|zagađivanje vode|zaštita i unapređivanje/, ['worldClean']],
    [[1, 2], /sistematizacija/, ['worldFirstCheck']],
    [[2, 3], /^naše mjesto|^moje mjesto|^naselja u našem|^zanimanja/, ['worldTown']],
    [[2, 3, 4], /^moj zavičaj|^reljef|^planinski reljef/, ['worldHills']],
    [[2, 3, 4, 5], /^vazduh i|^atmosfera|^klima i/, ['worldAir']],
    [[2, 3], /sunčeva svjetlost|izvori svjetlosti|^kretanje, sila/, ['worldShadow']],
    [[2, 3], /^naelektrisanje|^električna energija/, ['worldPower']],
    [[3, 4, 5], /^zemljište|^stijene|^prirodna bogatstva/, ['worldFields']],
    [[3, 4, 5], /^kretanje i brzina|^oblici kretanja|^kretanje i sile/, ['worldSpeed']],
    [[3], /^domaće životinje|^ptice naše/, ['worldFarm']],
    [[3, 4, 5], /^životn[ae] zajednic|^divlje životinje šuma/, ['worldHabitats']],
    [[3, 4, 5], /^organi za disanje|^čovjek (kao|–)|^unutrašnji organi/, ['worldOrgans']],
    [[3, 4, 5], /^zdravstvena zaštita|^čuvanje zdravlja|^očuvanje fizičkog/, ['worldBalance']],
    [[3], /^geografska karta|^moj zavičaj/, ['worldMapKey']],
    [[3, 4], /^kulturno-istorijski spomenici|^stanovništvo, običaji|^stanovništvo i naselja/, ['worldHeritage']],
    [[3, 4, 5], /^stanovništvo, običaji|^demokratija|^stanovništvo i naselja/, ['worldRights']],
    [[3, 4], /^privreda/, ['worldEconomy']],
    [[3], /sistematizacija/, ['worldLocalCheck']],
    [[4], /^republika srpska|^stanovništvo i gradovi|^reljef republike/, ['worldRegion']],
    [[4, 5], /^geografski položaj|^savremena bosna|^susjedne države|^reljef –|^planinski reljef|^klima i/, ['worldLandmarks']],
    [[4, 5], /^park i|^zaštita prirode|^biljni i životinjski/, ['worldPark']],
    [[4], /^komunikacija|^vrste medija|^sigurno korišćenje/, ['worldMedia']],
    [[4, 5], /^energija|^prirodna bogatstva|^privreda – rudarstvo/, ['worldResources']],
    [[3, 4, 5], /^prošlost|^kulturno-istorijski razvoj/, ['worldPast']],
    [[4, 5], /^naši preci|^prve srpske|^srednjovjekovna/, ['worldEarly']],
    [[4, 5], /^osmanska|^bune i ustanci|^bosna i hercegovina pod|^prošlost u novijem/, ['worldRule']],
    [[5], /^(prvi svjetski|stvaranje kraljevine|drugi svjetski)/, ['worldCentury']],
    [[5], /^(kultura sjećanja|stvaranje sfr|raspad sfr)/, ['worldMemory']],
    [[5], /^unutrašnja građa zemlje/, ['worldPlanet']],
    [[5], /^smjese/, ['worldMixtures']],
    [[5], /^materija|^kretanje i sile|^energija, toplota/, ['worldForces']],
    [[5], /^ćelijska|^klasifikacija/, ['worldCells']],
    [[5], /^životni procesi biljaka|^park i cvjetnjak/, ['worldBotany']],
    [[5], /^kontinent evropa|^globus|^susjedne države/, ['worldEurope']],
    [[4, 5], /sistematizacija/, ['worldReview']],
    [[5], /^zapaljivi/, ['worldFire']],
    [[1], /đak prvak/, ['coloringClassroom']],
    [[1], /pravila ponašanja|kultura ponašanja/, ['coloringManners']],
    [[1, 2], /saobraćaj/, ['coloringTraffic', 'coloringVehicles']],
    [[2], /saobraćaj/, ['coloringBicycle']],
    [[1, 2], /moja porodica/, ['coloringFamily']],
    [[1, 2], /^jesen/, ['coloringAutumn', 'coloringLeaves']],
    [[1], /voćnjaku/, ['coloringFruitVeg']],
    [[1], /životinje pred zimu/, ['coloringForestAnimals']],
    [[1, 2], /čula/, ['worldSenses', 'worldBody']],
    [[1, 2], /higijena/, ['coloringHandWash']],
    [[1, 2], /ishrana (–|i odijevanje)/, ['coloringFood', 'coloringFruitVeg']],
    [[1], /dijelovi dana/, ['timeDayParts', 'timeRoutine', 'timeSequence']],
    [[1], /dani u sedmici/, ['timeWeek', 'timeDaysOrder', 'timeYear', 'coloringSeasons']],
    [[1, 2], /^zima/, ['coloringWinter']],
    [[1], /^zima/, ['winterBreakPack']],
    [[1, 2], /živa bića|živa i neživa/, ['worldLivingNature']],
    [[1], /osnovni uslovi za život/, ['worldPlantGrowth', 'worldFloatSink']],
    [[1, 2], /^proljeće/, ['coloringSpring', 'coloringFlowers']],
    [[1, 2], /dijelovi biljke/, ['worldPlantParts', 'worldPlantGrowth']],
    [[2], /raznovrsnost biljaka/, ['worldPlantParts', 'coloringLeaves']],
    [[1, 2], /domaće (životinje|i divlje)/, ['worldAnimalYoung', 'coloringAnimals']],
    [[1, 2], /divlje životinje/, ['coloringWildAnimals', 'coloringForestAnimals']],
    [[1], /ljubimcima/, ['coloringPets']],
    [[1, 2], /^ljeto/, ['coloringSummerDays', 'coloringSummer']],
    [[1, 2], /ekolozi|reciklaža/, ['coloringRecycle']],
    [[2], /materijali/, ['worldFloatSink']],
    [[2, 3], /strane svijeta/, ['worldCompass']],
    [[2, 3], /plan učionice|orijentacija u prirodi/, ['worldCompass']],
    [[3], /od skice do plana/, ['mathCoordinates']],
    [[2], /snalaženje u vremenu/, ['timeCalendar', 'timeDaysOrder', 'timeYear']],
    [[2], /časovnik/, ['timeClock', 'timeClockRead', 'timeClockMath']],
    [[2, 3, 4], /^voda u prirodi|^vode u našem|agregatna|osobine tečnosti/, ['worldWaterCycle']],
    [[2, 3, 4], /vremenske prilike/, ['worldWeatherDiary']],
    [[2], /vremenske prilike/, ['coloringWeather']],
    [[3], /vremenske prilike/, ['mathBarChart', 'worldWaterCycle']],
    [[2], /zanimanja/, ['coloringProfessions', 'coloringTools']],
    [[3], /životne zajednice/, ['worldLivingNature']],
    [[3], /neživa priroda i ogledi/, ['worldFloatSink']],
    [[3], /čovjek kao živo biće/, ['worldBody']],
    [[3], /zaštita i unapređivanje/, ['coloringRecycle', 'coloringEarth']],
    [[4], /geografska karta|geografskoj karti/, ['worldCompass', 'mathCoordinates']],
    [[5], /globus/, ['mathCoordinates']],
    [[4], /osobine živih bića/, ['worldPlantGrowth', 'worldPlantParts']],
    [[1, 2, 3], /sistematizacija/, ['testNatureSociety']],
    [[4], /sliva|geografskoj karti/, ['worldRivers']],
    [[5], /sunčev sistem|kretanje zemlje/, ['worldSolarSystem']],
    [[4, 5], /lanci ishrane|životna zajednica/, ['worldFoodChain']],
    [[2], /mjesto se izgrađuje/, ['coloringTools']],
    [[2], /koristi od biljaka/, ['worldPlantParts', 'worldPlantGrowth', 'coloringFlowers']],
    [[2], /zagađivanje vode/, ['coloringRecycle', 'coloringEarth']],
    [[2], /kako se čovjek kreće/, ['worldBody']],
    [[3], /^kalendar/, ['timeCalendar']],
    [[3], /gajenje biljaka/, ['worldPlantGrowth', 'worldPlantParts']],
    [[3], /divlje životinje/, ['coloringWildAnimals', 'coloringForestAnimals']],
    [[4], /^vode republike srpske/, ['worldRivers']],
  ],
  'Likovna kultura': [
    [[1, 2, 3], /linij/, ['artLineKinds']],
    [[1], /moja porodica/, ['artSelfPortrait', 'coloringFamily']],
    [[1, 2, 3, 4], /osnovne (boje|\(|i izvedene)|miješanje boja|komplementarni/, ['artColorWheel']],
    [[2], /toplih i hladnih/, ['artWarmCool']],
    [[3, 5], /valer/, ['artLightDark']],
    [[2, 3, 4], /tekstur/, ['artTextures']],
    [[2, 3, 4, 5], /ornament/, ['artKilim', 'artMandala']],
    [[4], /simetrija/, ['artMask', 'artMandala']],
    [[3], /maske/, ['artMask']],
    [[5], /autoportret/, ['artSelfPortrait']],
    [[1], /lišća/, ['coloringLeaves']],
    [[1], /livada/, ['coloringSpring', 'coloringFlowers']],
    [[1], /korpa sa voćem/, ['coloringFruitVeg']],
    [[3, 4], /^strip/, ['langStoryPlan']],
  ],
  'Muzička kultura': [
    [[1], /tiho i glasno/, ['musicLoudSoft']],
    [[1, 2, 3, 4], /brojalic|puls|ritmičk/, ['musicRhythm']],
    [[1, 2, 3, 4], /instrumen|udaraljk/, ['musicInstruments']],
    [[1, 2], /instrumen|udaraljk/, ['coloringMusic']],
    [[1], /zvijezdo mala/, ['musicKeyboard']],
    [[1, 2, 3, 4, 5], /^slušanje/, ['musicListening']],
    [[2, 3], /dinamika/, ['musicLoudSoft']],
    [[3], /linijski sistem/, ['musicTrebleClef', 'musicNotes']],
    [[3, 4, 5], /trajanje (nota|tonova)|^ritam i takt|^produžena nota|^brojanje i taktiranje/, ['musicNoteValues']],
    [[3, 4, 5], /notnom tekstu|ljestvic|melodije|tonova abecedom/, ['musicNotes', 'musicKeyboard']],
    [[3, 4], /notnom tekstu|melodije/, ['musicHighLow']],
    [[2, 3, 4], /muzički kviz/, ['musicWords']],
  ],
  'Tjelesni i zdravstveni odgoj': [
    [[1, 2], /^(?!osnove (fudbala|rukometa)).*(lopt|sportske)/, ['coloringSports', 'coloringBasketball']],
    [[3], /košarke/, ['coloringBasketball']],
  ],
};

// Ide uz svaki čas predmeta (ako već nije među listovima za temu).
const OPSTE: Record<string, [razredi: number[], listovi: WorksheetId[]][]> = {
  Matematika: [
    [[1, 2], ['testMathOperations']],
    [[2], ['homeWorkbookMath2']],
    [[4, 5], ['mathMagicSquares', 'mathNumberPatterns']],
  ],
  'Maternji jezik i književnost': [
    [[2], ['letterMatchCyrillic']],
    [[2, 3], ['testLanguageGrammar']],
    [[2, 3, 4], ['testReadingComprehension']],
    [[5], ['writingHandbookLatin']],
  ],
  'Moja okolina / Priroda i društvo': [[[1, 2, 3], ['testNatureSociety']]],
  'Likovna kultura': [
    [[1, 2, 3, 4, 5], ['artFinishDrawing']],
    [[2, 3, 4, 5], ['artMandala']],
  ],
  'Muzička kultura': [
    [[1, 2, 3, 4, 5], ['musicListening']],
    [[2, 3, 4, 5], ['musicWords']],
  ],
  'Tjelesni i zdravstveni odgoj': [[[1, 2], ['coloringSports']]],
};

// Predmeti koje pokriva „Diferencirani test za N. razred“.
const SA_TESTOM = ['Matematika', 'Maternji jezik i književnost', 'Moja okolina / Priroda i društvo'];
const TESTOVI_RS: Partial<Record<string, WorksheetId>> = { '2': 'testMathRS2', '4': 'testMathRS4' };
// Računaju do 100 (2. razred) ili preko 1000 (4. razred), a u programu RS to je gradivo narednog razreda.
const IZNAD_PROGRAMA_RS: WorksheetId[] = ['testMathOperations', 'homeWorkbookMath2', 'testGrade1', 'testGrade2', 'testGrade4'];
// 2. razred RS računa do 20, pa ovi listovi nisu ni uz temu časa.
const IZNAD_2_RAZREDA_RS: WorksheetId[] = ['mathAddSub100', 'mathWordProblems', 'mathNumberPatterns', 'mathMagicSquares', 'mathPyramids'];
const NAJVISE_ZA_TEMU = 6;
const NAJVISE_CASOVA = 8;

const TESTOVI: Record<string, WorksheetId> = {
  '1': 'testGrade1',
  '2': 'testGrade2',
  '3': 'testGrade3',
  '4': 'testGrade4',
  '5': 'testGrade5',
};

const { sheets, about } = worksheetTextsSr;
const veza = (id: WorksheetId): Veza => ({ naslov: sheets[id].title, url: `/radni-listovi/${id}` });

// „2–4. razred“ → da li je list za taj razred; uzrast u godinama se ne provjerava.
function zaRazred(id: WorksheetId, razred: number): boolean {
  const m = /^(\d)(?:–(\d))?\. razred/.exec(about[id]?.age ?? '');
  return !m || (razred >= Number(m[1]) && razred <= Number(m[2] ?? m[1]));
}

function listoviZaTemu(j: Priprema, koristena?: Set<Pravilo>): WorksheetId[] {
  const naziv = j.naziv.toLowerCase();
  const nadjeni = new Set<WorksheetId>();
  if (j.predmet === 'Tjelesni i zdravstveni odgoj') {
    for (const id of SPORT_IDS) {
      if (SPORT_GRADES[id][0] === Number(j.razred) && j.naziv === SPORTSKE_TEME[id]) nadjeni.add(id);
    }
  }
  if (j.predmet === 'Muzička kultura') {
    for (const id of MUSIC_LAB_IDS) {
      if (MUSIC_LAB_GRADES[id][0] === Number(j.razred) && j.naziv === MUZICKE_TEME[id]) nadjeni.add(id);
    }
  }
  if (j.predmet === 'Likovna kultura') {
    for (const id of ART_STUDIO_IDS) {
      if (ART_STUDIO_GRADES[id][0] === Number(j.razred) && j.naziv.startsWith(LIKOVNE_TEME[id])) nadjeni.add(id);
    }
  }
  for (const pravilo of PRAVILA[j.predmet] ?? []) {
    const [razredi, uslov, listovi] = pravilo;
    if (!razredi.includes(Number(j.razredBanke ?? j.razred)) || !uslov.test(naziv)) continue;
    koristena?.add(pravilo);
    for (const id of typeof listovi === 'function' ? listovi(j) : listovi) {
      if (!zaRazred(id, Number(j.razred))) {
        if (j.razredBanke) continue; // premješten čas: list je za mlađi razred
        throw new Error(`vezeListova: list "${id}" (${about[id]?.age}) nije za ${j.razred}. razred — pravilo ${uslov}`);
      }
      if (j.predmet === 'Matematika' && j.sistem[0] === 'RS' && j.razred === '2' && IZNAD_2_RAZREDA_RS.includes(id)) continue;
      nadjeni.add(id);
    }
  }
  return [...nadjeni].slice(0, NAJVISE_ZA_TEMU);
}

export function vezeCasa(j: Priprema): VezeCasa {
  const tema = listoviZaTemu(j);
  const razred = Number(j.razred);
  const rsTest = j.sistem.includes('RS') && j.predmet === 'Matematika' ? TESTOVI_RS[j.razred] : undefined;
  const opsti = [
    ...(rsTest ? [rsTest] : []),
    ...(SA_TESTOM.includes(j.predmet) ? [TESTOVI[j.razred]] : []),
    ...(OPSTE[j.predmet] ?? []).filter(([r]) => r.includes(razred)).flatMap(([, ids]) => ids),
  ].filter((id) => !(j.predmet === 'Matematika' && j.sistem[0] === 'RS' && IZNAD_PROGRAMA_RS.includes(id)));
  const opste = opsti.filter((id) => !tema.includes(id)).map(veza);
  if (j.predmet === 'Maternji jezik i književnost') {
    opste.push({ naslov: `Lektire za ${j.razred}. razred (RS i FBiH)`, url: `/lektire#razred-${j.razred}` });
  }
  return { tema: tema.map(veza), opste };
}

// Obrnuti smjer: časovi kojima je list baš za temu. `predmetPutanja` daje adresu „sve pripreme predmeta“.
export function pripremeZaListove(
  jedinice: Priprema[],
  putanje: { priprema: (j: Priprema) => string; predmet: (razred: string, predmet: string) => string },
): Record<WorksheetId, SheetLessons> {
  const koristena = new Set<Pravilo>();
  const poListu = new Map<WorksheetId, Priprema[]>();
  for (const j of jedinice) {
    for (const id of listoviZaTemu(j, koristena)) poListu.set(id, [...(poListu.get(id) ?? []), j]);
  }
  // Pravilo koje ništa ne nalazi je greška u kucanju ili je čas preimenovan.
  for (const [predmet, pravila] of Object.entries(PRAVILA)) {
    const mrtvo = pravila.find((p) => !koristena.has(p));
    if (mrtvo) throw new Error(`vezeListova: pravilo ${mrtvo[1]} (${predmet}) ne odgovara nijednoj pripremi`);
  }

  const rezultat = {} as Record<WorksheetId, SheetLessons>;
  for (const id of WORKSHEET_IDS) {
    const casovi = poListu.get(id) ?? [];
    // Isti čas u planu RS i FBiH = jedna stavka sa dva linka.
    const poNazivu = new Map<string, SheetLessons['lessons'][number]>();
    const sve = new Map<string, SheetLessons['all'][number]>();
    for (const j of casovi) {
      const kljuc = `${j.razred}|${j.predmet}|${j.naziv}`;
      const stavka = poNazivu.get(kljuc) ?? { title: j.naziv, grade: j.razred, links: [] };
      stavka.links.push({ system: j.sistem[0], url: putanje.priprema(j) });
      poNazivu.set(kljuc, stavka);
      const url = putanje.predmet(j.razred, j.predmet);
      sve.set(url, { title: `${j.predmet}, ${j.razred}. razred`, url });
    }
    rezultat[id] = {
      lessons: rasporedi([...poNazivu.values()]),
      all: [...sve.values()].sort((a, b) => a.title.localeCompare(b.title, 'sr-Latn')),
    };
  }
  return rezultat;
}

// Najviše NAJVISE_CASOVA, naizmjenično po razredima, da jedan razred ne istisne ostale.
function rasporedi(stavke: SheetLessons['lessons']): SheetLessons['lessons'] {
  const razredi = [...new Set(stavke.map((s) => s.grade))].sort();
  const poRazredu = razredi.map((r) => stavke.filter((s) => s.grade === r));
  const izabrane: SheetLessons['lessons'] = [];
  for (let i = 0; izabrane.length < Math.min(NAJVISE_CASOVA, stavke.length); i++) {
    for (const lista of poRazredu) if (lista[i] && izabrane.length < NAJVISE_CASOVA) izabrane.push(lista[i]);
  }
  return izabrane.sort((a, b) => a.grade.localeCompare(b.grade));
}

// Skripta za biblioteku: naslovi listova jednom, a uz svaku pripremu samo redni brojevi.
export function vezeSkripta(jedinice: Priprema[]): string {
  const listovi: Veza[] = [];
  const redni = new Map<string, number>();
  const broj = (v: Veza) => {
    const n = redni.get(v.url) ?? listovi.push(v) - 1;
    redni.set(v.url, n);
    return n;
  };
  const casovi = Object.fromEntries(
    jedinice.map((j) => {
      const { tema, opste } = vezeCasa(j);
      return [j.id, [tema.map(broj), opste.map(broj)]];
    }),
  );
  return `// Pravi ga plugins/vezeListova.ts\nwindow.VezeListova=${JSON.stringify({ listovi, casovi })};\n`;
}
