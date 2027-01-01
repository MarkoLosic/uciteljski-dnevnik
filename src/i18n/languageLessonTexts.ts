import type { WorksheetId } from '../games/ids';
import type { SheetAbout } from './worksheetAbout/sr';
import type { SheetGuide } from './worksheetGuides/sr';

// Naslov, uputstvo, „O ovom listu“ i prošireni tekst listova iz src/games/subjects/languageLessons.tsx.
// Zajedničko za srpski i bosanski; hrvatski je u languageLessonTextsHr.ts.
export type LanguageLessonId = Extract<
  WorksheetId,
  | 'langWrittenLatin' | 'langWrittenCyrillic' | 'langPictureStory' | 'langFable' | 'langFairyTale' | 'langPoem' | 'langBookReport' | 'langDrama'
  | 'langDescription' | 'langMedia' | 'langVowels' | 'langNegation' | 'langDirectSpeech' | 'langDiminutives' | 'langComparison'
>;
export type LanguageLessonSheets = Record<LanguageLessonId, { title: string; text: string }>;
export type LanguageLessonAbout = Record<LanguageLessonId, SheetAbout>;
export type LanguageLessonGuides = Record<LanguageLessonId, SheetGuide>;

export const languageLessonTitles: LanguageLessonSheets = {
  langWrittenLatin: { title: 'Pisana slova: latinica', text: 'Pogledaj kako učitelj piše slovo, pa ga vježbaj u redu. Zatim napiši riječ pisanim slovima.' },
  langWrittenCyrillic: { title: 'Pisana slova: ćirilica', text: 'Pogledaj kako učitelj piše slovo, pa ga vježbaj u redu. Zatim napiši riječ pisanim slovima.' },
  langPictureStory: { title: 'Priča u slikama', text: 'Poslušaj priču, pa je ispričaj crtežima: šta je bilo na početku, u sredini i na kraju.' },
  langFable: { title: 'Basna: likovi i pouka', text: 'Pročitaj basnu, pronađi osobine likova i pouku, a zatim isto uradi sa basnom sa časa.' },
  langFairyTale: { title: 'Bajka: stvarno i čudesno', text: 'Razdvoji stvarno od čudesnog i prati put junaka kroz bajku koju ste čitali.' },
  langPoem: { title: 'Pjesma: strofa, stih i rima', text: 'Pročitaj pjesmu naglas, prebroj strofe i stihove i pronađi rime. Zatim predstavi pjesmu sa časa.' },
  langBookReport: { title: 'Moja lektira', text: 'Kad pročitaš knjigu ili priču, zapiši ono najvažnije o likovima, događajima i poruci.' },
  langDrama: { title: 'Dramski tekst: uloge i dijalog', text: 'Pročitajte scenu po ulogama, objasni pojmove i napiši kako se razgovor nastavlja.' },
  langDescription: { title: 'Pišem opis', text: 'Izaberi šta opisuješ, zapiši šta primjećuješ i od toga napiši opis.' },
  langMedia: { title: 'Film, predstava i mediji', text: 'Predstavi film, predstavu, emisiju ili časopis i provjeri šta znaš o medijima i internetu.' },
  langVowels: { title: 'Samoglasnici i suglasnici', text: 'Pronađi samoglasnike i riječi u kojima glas R gradi slog.' },
  langNegation: { title: 'Riječca NE i riječca LI', text: 'Napiši odrične rečenice, izaberi pravilan oblik i postavi pitanja.' },
  langDirectSpeech: { title: 'Upravni govor i pravopisni znaci', text: 'Dodaj zareze, dvotačku i navodnike, a zatim tuđe riječi prepričaj svojim.' },
  langDiminutives: { title: 'Umanjenice i uvećanice', text: 'Od iste riječi napravi nešto malo i nešto veliko i pronađi riječi koje nisu umanjenice.' },
  langComparison: { title: 'Poređenje pridjeva', text: 'Popuni pozitiv, komparativ i superlativ i pazi kako se pišu.' },
};

export const languageLessonAbout: LanguageLessonAbout = {
  langWrittenLatin: {
    age: '2–3. razred',
    text: 'Red za vježbu za svih 30 pisanih slova latinice, uz po jednu riječ, i strana sa rečenicom u kojoj su sva slova. Na listu nema uzorka pisanog slova: oblik pokazuje učitelj, pa se slaže sa svakim udžbenikom.',
  },
  langWrittenCyrillic: {
    age: '2–3. razred',
    text: 'Red za vježbu za svih 30 pisanih slova ćirilice, redom po azbuci, uz po jednu riječ, i strana za rečenice i diktat. Oblik slova pokazuje učitelj na tabli, pa se list slaže sa svakim udžbenikom.',
  },
  langPictureStory: {
    age: '1–2. razred',
    text: 'Za obradu priče, basne ili slikovnice kad djeca još ne pišu tečno: tri okvira za tok događaja, okviri za likove i mjesto za pouku. Može se koristiti uz bilo koju priču. Latinica i ćirilica.',
  },
  langFable: {
    age: '2–3. razred',
    text: 'Kratka basna o pužu i skakavcu za zajednički rad, a u drugom dijelu prazna mjesta za basnu koju obrađujete. Isti list tako radi uz Ezopa, La Fontena ili Dositeja. Latinica i ćirilica.',
  },
  langFairyTale: {
    age: '2–4. razred',
    text: 'Dijete razlikuje stvarno od čudesnog, a zatim bajku sa časa rastavlja na likove, čudesne predmete i put junaka. Koristi se uz bilo koju narodnu ili autorsku bajku. Latinica i ćirilica.',
  },
  langPoem: {
    age: '2–5. razred',
    text: 'Pojmovi strofa, stih, rima i pjesnička slika vježbaju se na kratkoj pjesmi o oblaku, pa primjenjuju na pjesmu koju obrađujete na času. Latinica i ćirilica.',
  },
  langBookReport: {
    age: '3–5. razred',
    text: 'Jedna strana umjesto dugog prepričavanja: likovi, mjesto i vrijeme, pet događaja, poruka, nove riječi i ocjena. Koristi se uz roman, pripovijetku ili priču i lako se čuva u svesci. Latinica i ćirilica.',
  },
  langDrama: {
    age: '2–5. razred',
    text: 'Kratka scena o izgubljenoj olovci za čitanje po ulogama, pojmovi dijalog, monolog i didaskalije i prostor da djeca sama nastave razgovor. Latinica i ćirilica.',
  },
  langDescription: {
    age: '2–5. razred',
    text: 'Vodi dijete od posmatranja do gotovog opisa osobe, lika, životinje, predmeta, prostorije ili prirode. Prvo se skupljaju zapažanja, zatim poređenja, a tek onda se piše. Latinica i ćirilica.',
  },
  langMedia: {
    age: '2–5. razred',
    text: 'Kratak prikaz filma, predstave, emisije ili časopisa, zanimanja koja stoje iza njih i tri pravila za internet. Dobar je i poslije odlaska u bioskop ili pozorište. Latinica i ćirilica.',
  },
  langVowels: {
    age: '2–3. razred',
    text: 'Dijete boji samoglasnike među svih 30 slova, broji ih u riječima i otkriva da i R može da gradi slog. Strana latinicom i strana ćirilicom, redom po abecedi i azbuci.',
  },
  langNegation: {
    age: '2–4. razred',
    text: 'Pisanje riječce NE uz glagole, imenice i pridjeve i riječce LI u pitanjima, sa osam najčešćih grešaka. Prva dva zadatka su za 2. i 3. razred, a ostali za starije. Latinica i ćirilica.',
  },
  langDirectSpeech: {
    age: '3–5. razred',
    text: 'Zarez u nabrajanju, dvotačka, navodnici i sva tri modela upravnog govora, uz pretvaranje u neupravni. U 3. razredu dovoljna su prva dva zadatka. Latinica i ćirilica.',
  },
  langDiminutives: {
    age: '3–4. razred',
    text: 'Tabela sa umanjenicama i uvećanicama, vraćanje na osnovnu riječ, nastavci -ić i -čić i riječi koje samo liče na umanjenice, kao „stolica“. Latinica i ćirilica.',
  },
  langComparison: {
    age: '4–5. razred',
    text: 'Osam pridjeva u tri stepena, među njima i nepravilni, česte greške kao „najači“ i rečenice sa komparativom i superlativom. Latinica i ćirilica.',
  },
};

const writtenClassroom =
  'Na tabli polako napišite slovo i naglas opišite pokret: gdje počinje, kuda ide i gdje se veže. Prvo slovo u redu upišite djetetu vi, pa ono nastavlja. Dnevno su dovoljna jedno do dva slova, a ne cijela strana. Neka dijete na kraju zaokruži svoje najljepše slovo u redu. Riječ se piše tek kad je slovo sigurno, jer traži i vezivanje. Posljednja strana služi za diktat i provjeru kad su sva slova obrađena.';

export const languageLessonGuides: LanguageLessonGuides = {
  langWrittenLatin: {
    learn: 'Dijete vježba oblik, veličinu i nagib velikih i malih pisanih slova latinice i vezivanje slova u riječi. Četiri linije mu pokazuju dokle slovo ide.',
    classroom: writtenClassroom,
    talk: ['Koje slovo ti najlakše ide?', 'Po čemu se pisano slovo razlikuje od štampanog?', 'Gdje se slova u ovoj riječi vežu?'],
    links: 'Jezik, 2. razred (FBiH) i 3. razred (RS): pisana slova latinice.',
    related: ['langWrittenCyrillic', 'scriptBridge', 'latin'],
  },
  langWrittenCyrillic: {
    learn: 'Dijete vježba oblik, veličinu i nagib velikih i malih pisanih slova ćirilice i vezivanje slova u riječi. Slova idu redom po azbuci, pa se lako nađe ono koje se obrađuje.',
    classroom: writtenClassroom,
    talk: ['Koja pisana slova liče jedno na drugo?', 'Kako razlikuješ pisano „п“ od pisanog „т“?', 'Koje slovo treba još da vježbaš?'],
    links: 'Jezik, 2. razred (RS) i 3. razred (FBiH): pisana slova ćirilice.',
    related: ['langWrittenLatin', 'scriptBridge', 'cyrillic'],
  },
  langPictureStory: {
    learn: 'Dijete prati redoslijed događaja, izdvaja likove i najvažnijeg među njima i pokušava reći šta je iz priče naučilo. Sve to može i bez pisanja, crtežom i razgovorom.',
    classroom: 'Priču prvo ispričajte ili pročitajte dva puta. Prije crtanja djeca neka prstima pokažu: prvo, zatim, na kraju. Crteži ne moraju biti lijepi, dovoljno je da se vidi šta se dešava. Zatim u paru jedno dijete priča, a drugo prati po crtežima. Posljednji zadatak radite usmeno, a ko želi, neka zapiše riječ ili rečenicu. Kod kuće dijete po crtežima može ispričati priču roditeljima.',
    talk: ['Šta bi se desilo da priča ima drugačiji kraj?', 'Koji lik bi volio da ti bude drug?', 'Kad si se ti osjećao kao glavni lik?'],
    links: 'Jezik, 1. i 2. razred: obrada priče, basne i slikovnice.',
    related: ['timeSequence', 'langFable', 'coloringFeelings'],
  },
  langFable: {
    learn: 'Dijete uočava da životinje u basni imaju ljudske osobine i da priča nosi pouku. Osobinu dokazuje postupkom lika, a pouku na kraju prenosi na događaj iz života.',
    classroom: 'Basnu na listu pročitajte po ulogama: pripovjedač, puž i skakavac. Prva dva zadatka uradite zajedno, da svi razumiju šta se traži. Drugi dio djeca popunjavaju sama ili u paru, uz basnu iz čitanke. Kod pouke ne prihvatajte samo prepisanu rečenicu, nego tražite da je kažu svojim riječima. Za kraj neka svako smisli koje bi dvije životinje stavio u svoju basnu i zašto.',
    talk: ['Zašto je puž sačuvao mjesto skakavcu?', 'Da li je skakavac nešto naučio?', 'Koju životinju bi izabrao za lijenog, a koju za mudrog lika?'],
    links: 'Jezik, 2. i 3. razred: basna, osobine likova i pouka.',
    related: ['langPictureStory', 'langFairyTale', 'langReading'],
  },
  langFairyTale: {
    learn: 'Dijete razlikuje ono što se može dogoditi od onoga što postoji samo u bajci, dijeli likove na dobre i zle i vidi da bajka ima svoj put: nevolja, pomoć i kraj.',
    classroom: 'Prvi zadatak uradite kao igru: kod čudesnog svi podignu ruku. Zatim djeca u grupama od po četvoro podijele okvire sa putem junaka i svako popuni jedan, pa ih spoje u prepričavanje. Brojevi tri, sedam i devet su čest trag, pa ih potražite u tekstu. Ko ranije završi, neka smisli čudesni predmet i objasni kome bi ga dao. Isti list možete ponoviti uz drugu bajku i uporediti šta im je zajedničko.',
    talk: ['Šta u ovoj bajci nikako ne bi moglo da se dogodi?', 'Zašto junak nije odustao?', 'Koji čudesni predmet bi ti volio da imaš?'],
    links: 'Jezik, 2–4. razred: narodna i autorska bajka.',
    related: ['langFable', 'langStoryPlan', 'langBookReport'],
  },
  langPoem: {
    learn: 'Dijete broji strofe i stihove, sluša rimu i otkriva kad pjesnik predmetu ili pojavi daje ljudske osobine. Zatim iste pojmove koristi na pjesmi koju obrađujete.',
    classroom: 'Pjesmu prvo pročitajte vi, bez zadatka, da je djeca samo čuju. Pri drugom čitanju neka pljesnu kad čuju rimu. Broj stihova provjerite prstom, red po red. U drugom dijelu djeca rade sa pjesmom iz čitanke; ako nema rime, neka to slobodno napišu. Kod osjećanja nema tačnog odgovora, ali tražite stih koji ga je izazvao. Pjesničku sliku neka nacrtaju, a susjed u klupi pogađa koji je to stih.',
    talk: ['Koju sliku si vidio dok si slušao pjesmu?', 'Koja riječ ti je u pjesmi najljepša?', 'Kako bi se zvala tvoja pjesma o kiši?'],
    links: 'Jezik, 2–5. razred: lirska pjesma, strofa, stih, rima i pjesnička slika.',
    related: ['langDescription', 'langOpposites', 'writingHandbookLatin'],
  },
  langBookReport: {
    learn: 'Dijete izdvaja važno od nevažnog, osobinu lika potkrepljuje događajem i svojim riječima kaže šta mu je pisac poručio. Na kraju ima svoj stav: ocjenu i preporuku.',
    classroom: 'List podijelite prije čitanja, da djeca znaju šta da prate, ali neka ga popune kad završe knjigu. Pet događaja je granica: ko ima više, mora da bira. Na času uporedite koje su događaje izabrali i zašto. Pitanje ocjene iskoristite za raspravu i tražite razlog. Listove tokom godine čuvajte u fascikli, pa dijete na kraju ima svoj dnevnik čitanja. Uz kraću pripovijetku sa časa popunite ga zajedno na tabli.',
    talk: ['Šta bi pitao pisca kad bi mogao?', 'Koji postupak glavnog lika ne odobravaš?', 'Kome bi preporučio ovu knjigu?'],
    links: 'Jezik, 3–5. razred: lektira, pripovijetka i roman za djecu.',
    related: ['testReadingComprehension', 'langFairyTale', 'langDescription'],
  },
  langDrama: {
    learn: 'Dijete vidi kako je zapisan dramski tekst: ko govori, šta govori i kako to treba da odglumi. Uči pojmove dijalog, monolog, didaskalije, pozornica i kostim i samo piše nastavak.',
    classroom: 'Scenu neka prvo pročitaju dva para, svaki na svoj način, a ostali pogađaju raspoloženje. Didaskalije pročitajte naglas samo jednom, zatim ih djeca samo glume. Nastavak pišu u paru, najviše četiri replike, i odmah ga izvedu. Stidljivoj djeci ponudite ulogu šaptača ili reditelja. Ako obrađujete tekst iz čitanke, na njemu pronađite iste pojmove.',
    talk: ['Kako bi Maja govorila da je zaista ljuta?', 'Zašto su glumcima potrebne didaskalije?', 'Po čemu se drama razlikuje od priče?'],
    links: 'Jezik, 2–5. razred: dramski tekst, lutkarska predstava i scensko izražavanje.',
    related: ['langDirectSpeech', 'langMedia', 'coloringFeelings'],
  },
  langDescription: {
    learn: 'Dijete uči da se prije pisanja posmatra. Koristi više čula, traži precizne pridjeve i poređenja i piše redom: cjelina, pojedinosti, utisak.',
    classroom: 'Ponesite predmet ili pogledajte kroz prozor i zajedno uradite drugi zadatak. Riječ „lijep“ zabranite na jedan čas i vidjećete koliko se boljih riječi pojavi. Za opis lika tražite i izgled i osobinu, a za opis prostorije dogovorite smjer, na primjer slijeva nadesno. Ko teže piše, neka uradi prva tri zadatka, pa opis ispriča. Na kraju dijete samo provjerava dvije stavke na dnu.',
    talk: ['Šta si primijetio tek kad si pažljivije pogledao?', 'Bi li neko prepoznao tvoj opis bez naslova?', 'S čim bi uporedio prvi snijeg?'],
    links: 'Jezik, 2–5. razred: opisivanje predmeta, osobe, lika, prostora i pejzaža.',
    related: ['langWordTypes', 'langStoryPlan', 'langComparison'],
  },
  langMedia: {
    learn: 'Dijete ukratko predstavlja ono što je gledalo ili čitalo, kaže svoje mišljenje i uči ko radi na filmu, u predstavi i u novinama. Uz to ponavlja osnovna pravila za internet.',
    classroom: 'Odgledajte kratak crtani film ili odlomak predstave, da svi pišu o istom, pa uporedite ocjene. Kad neko kaže „dobar je“, pitajte šta je baš dobro: gluma, priča ili muzika. Treći zadatak je povod za razgovor o lozinkama i tuđim slikama, bez plašenja. Starija djeca neka uporede istu vijest na dva mjesta. Kod kuće list može popuniti cijela porodica, svako za svoj omiljeni film.',
    talk: ['Kako prepoznaješ reklamu?', 'Šta radiš kad na internetu vidiš nešto što te uplaši?', 'Koji posao na filmu bi izabrao?'],
    links: 'Jezik, 2–5. razred: medijska kultura, film, pozorište, štampa i internet.',
    related: ['langDrama', 'langBookReport', 'coloringFeelings'],
  },
  langVowels: {
    learn: 'Dijete razlikuje pet samoglasnika od suglasnika, uočava da riječ ima onoliko slogova koliko ima glasova koji grade slog i otkriva slogotvorno R, kao u riječi „prst“.',
    classroom: 'Samoglasnike prvo otpjevajte: mogu se dugo držati, a glas P ne može. Broj samoglasnika uporedite sa pljeskanjem slogova. Kod trećeg zadatka neka djeca izgovore „prst“ i potraže samoglasnik, pa će sama primijetiti da ga nema. Promjena jednog slova je zabavna igra i na tabli: ko napravi najduži niz riječi. Djeci kojoj je teško dovoljna su prva dva zadatka.',
    talk: ['Koliko samoglasnika ima tvoje ime?', 'Možeš li izgovoriti riječ bez ijednog samoglasnika?', 'Šta se desi sa riječju kad promijeniš samo jedno slovo?'],
    links: 'Jezik, 2–3. razred: glasovi, samoglasnici, suglasnici i slogotvorno R.',
    related: ['langSyllables', 'langCrossword', 'testLanguageGrammar'],
  },
  langNegation: {
    learn: 'Dijete pravi odrične rečenice i pamti da se NE uz glagole piše odvojeno, osim u oblicima neću, nemam, nisam i nemoj, a uz imenice i pridjeve zajedno. Riječca LI je uvijek odvojena.',
    classroom: 'Četiri izuzetka napišite na papir i ostavite na zidu. Kod drugog zadatka djeca neka prvo kažu pravilo, pa zaokruže. Pogrešne oblike poslije ne ponavljajte na tabli, da ne ostanu u pamćenju. Za kratku igru jedno dijete kaže rečenicu, a drugo je odmah pretvori u odričnu. U 2. razredu stanite poslije drugog zadatka, a treći i četvrti ostavite za 4. razred.',
    talk: ['Koje četiri riječi se pišu zajedno sa NE?', 'Kako bi pitao druga da li voli čitati?', 'Koju grešku najčešće viđaš u porukama?'],
    links: 'Jezik, 2–4. razred: potvrdne i odrične rečenice, pisanje riječca NE i LI.',
    related: ['langCapitalMarks', 'langOpposites', 'testLanguageGrammar'],
  },
  langDirectSpeech: {
    learn: 'Dijete stavlja zarez u nabrajanju, dvotačku ispred niza i navodnike uz naslov i tuđe riječi. Uočava da upravni govor može stajati na kraju, na početku ili prekinut u sredini.',
    classroom: 'Tri modela iz okvira neka troje djece odglumi: jedno govori, a drugo je pripovjedač. Znakove pokazujte rukama, dva prsta sa svake strane za navodnike. U drugom zadatku prvo podvucite ono što je neko izgovorio, pa tek onda stavljajte znakove. Neupravni govor vježbajte usmeno: „Šta je rekla Ana?“ Za domaći neka dijete zapiše jedan kratak razgovor iz kuće, sa bar tri replike.',
    talk: ['Kako u tekstu vidiš da neko govori?', 'Šta se promijeni kad tuđe riječi prepričaš?', 'Gdje si danas vidio navodnike?'],
    links: 'Jezik, 3–5. razred: pravopisni znaci, upravni i neupravni govor.',
    related: ['langCapitalMarks', 'langDrama', 'langSentenceOrder'],
  },
  langDiminutives: {
    learn: 'Dijete od iste riječi gradi umanjenicu i uvećanicu, vraća je na osnovni oblik i bira nastavak -ić ili -čić. Uči i da završetak -ica ne znači uvijek nešto malo.',
    classroom: 'Počnite glasom: umanjenice govorite tiho i sitno, uvećanice duboko i krupno. Kod uvećanica ima više mogućnosti, pa prihvatite i kućetina ili nosonja. U posljednjem zadatku pitajte da li je stolica mali sto. Uz tabelu djeca mogu nacrtati jednu riječ u sve tri veličine. Razgovarajte i o tome kako zvuči kad nekome kažemo umanjenicu, a kako kad kažemo uvećanicu.',
    talk: ['Kad umanjenicu koristimo iz nježnosti?', 'Kako bi nazvao ogromnu mačku?', 'Koja riječ te je prevarila?'],
    links: 'Jezik, 3–4. razred: umanjenice i uvećanice, građenje riječi.',
    related: ['langWordTypes', 'langGenderNumber', 'langOpposites'],
  },
  langComparison: {
    learn: 'Dijete gradi komparativ i superlativ, pamti nepravilne oblike kao dobar – bolji i zna da se naj- piše sastavljeno. Ako pridjev počinje slovom j, pišu se dva: najjači.',
    classroom: 'Izaberite troje djece i tri olovke različite dužine, pa oblike prvo izgovorite. Uz „najjači“ zapišite naj + jači, da se vidi odakle dva j. U trećem zadatku porazgovarajte i o planinama i rijekama iz rečenica. Brža djeca mogu dodati još tri pridjeva iz čitanke. U 5. razredu neka uz svaki primjer kažu i rod, broj i padež imenice uz koju pridjev stoji.',
    talk: ['Može li svaki pridjev da se poredi?', 'Šta u razredu možeš opisati superlativom?', 'Zašto „najjači“ ima dva slova j?'],
    links: 'Jezik, 4. i 5. razred: poređenje pridjeva i pravopis superlativa.',
    related: ['langWordTypes', 'langDescription', 'langIjeJe'],
  },
};
