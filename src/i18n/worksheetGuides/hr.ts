import { sportHr } from '../sportTexts';
import { musicLabHr } from '../musicLabTexts';
import { artStudioHr } from '../artStudioTexts';
import { digitalHr } from '../digitalTexts';
import { worldPracticeHr } from '../worldPracticeTexts';
import { languagePracticeHr } from '../languagePracticeTexts';
import { mathPracticeHr } from '../mathPracticeTexts';
import { mathThousandHr } from '../mathThousandTexts';
import { languageLessonGuidesHr } from '../languageLessonTextsHr';
import type { WorksheetGuides } from './sr';

// Proširen tekst za najvažnije radne listove (vidi sr.ts).
export const worksheetGuidesHr: WorksheetGuides = {
  testGrade1: {
    learn:
      'Test ne uči novo gradivo, nego pokazuje što je dijete usvojilo iz računanja do 20, slova, slogova i prvih rečenica i koliko poznaje prirodu oko sebe. Dijete vježba i samostalan rad: pročitati uputu, riješiti zadatak do kraja i provjeriti ga.',
    classroom:
      'Podijelite isti list cijelom razredu i recite da svatko počne od I. razine i ide dokle može. Tako nitko nije izdvojen, a vi u jednom satu dobijete sliku cijelog razreda. Pregledajte rezultate po razinama: djeca koja su stala na I. razini dobivaju dopunsku vježbu, a ona koja su riješila III. razinu zadatke za dodatnu nastavu. Isti test možete ponoviti krajem godine i usporediti napredak.',
    talk: [
      'Koji ti je zadatak bio najlakši, a koji najteži?',
      'Kako si provjerio je li račun točan?',
      'Što bi još volio naučiti do kraja godine?',
    ],
    links: 'Matematika i hrvatski jezik za 1. razred, uz početno čitanje i pisanje.',
    related: ['syllablesLatin', 'mathAdd10', 'mathAddSub20', 'testMathOperations'],
  },
  testGrade2: {
    learn:
      'Dijete pokazuje koliko sigurno računa do 100, s prijelazom i bez prijelaza desetice, prepoznaje imenice i vrste rečenica, razlikuje domaće i divlje životinje i zna strane svijeta. Na III. razini rješava zadatak u dva koraka i ispravlja rečenicu u kojoj nedostaju velika slova.',
    classroom:
      'Test je dobar za provjeru na kraju teme ili polugodišta. Unaprijed objasnite djeci da razine idu od lakšeg prema težem i da je u redu ne završiti sve. Djeci koja sporije čitaju pročitajte upute naglas. Nakon pregleda složite skupine za ponavljanje prema razini do koje su djeca stigla, a rečenicu s III. razine ispravite zajedno na ploči i uz svako veliko slovo recite pravilo.',
    talk: [
      'Kako računaš kad prelaziš desetici?',
      'Po čemu znaš da je neka riječ imenica?',
      'Koje si riječi napisao velikim slovom i zašto?',
    ],
    links: 'Matematika (brojevi do 100), hrvatski jezik (imenice, vrste rečenica, veliko slovo) te priroda i društvo (životinje, strane svijeta) u 2. razredu.',
    related: ['testMathRS2', 'mathAddSub100', 'mathPyramids', 'testLanguageGrammar'],
  },
  testGrade3: {
    learn:
      'Provjerava tablicu množenja i dijeljenja, izraze sa zagradama, glagole, rod i broj imenica, oblike reljefa i vode u zavičaju. Na III. razini dijete rješava jednadžbu i tekstualni zadatak, gdje mora razumjeti odnos množenja i dijeljenja, i objašnjava kako se snalazi u prirodi bez kompasa.',
    classroom:
      'Iskoristite ga za ponavljanje na kraju polugodišta. Dobro je da djeca prije testa jednom zajedno riješe sličan zadatak sa zagradama, jer tu najčešće griješe. Nakon pregleda vratite list i zamolite svako dijete da samo ispravi jednu pogrešku drugom bojom. Rezultati III. razine pokazuju tko je spreman za zahtjevnije problemske zadatke.',
    talk: [
      'Zašto prvo računamo ono što je u zagradi?',
      'Kako množenjem možeš provjeriti dijeljenje?',
      'Koji oblik reljefa vidiš u svom zavičaju?',
    ],
    links: 'Matematika, hrvatski jezik te priroda i društvo u 3. razredu.',
    related: ['mathMultiply', 'mathDivide', 'mathWordProblems', 'testMultiplicationDivision'],
  },
  mathAdd10: {
    learn:
      'Dijete uvježbava zbrajanje do 10 dok račun ne postane automatski. Zadaci su uvijek jednako raspoređeni, pa dijete vidi koliko je napravilo i koliko mu je ostalo, a ponavljanjem primjećuje i da zamjena pribrojnika ne mijenja zbroj.',
    classroom:
      'Ne dajte obje stranice odjednom. Prva stranica može biti rad na satu, a druga domaća zadaća. Djeci koja još broje na prste dopustite prste ili sličice, pa list ponovite nakon nekoliko tjedana i usporedite brzinu. Dobra varijanta je rad u paru: jedno dijete računa, drugo provjerava, pa zamijene uloge. Brže učenike zamolite da u slobodnom retku sami smisle tri zadatka sa zbrojem 10.',
    talk: [
      'Koji parovi brojeva zajedno daju 10?',
      'Što je lakše: 2 + 7 ili 7 + 2? Zašto je rezultat isti?',
      'Kako možeš provjeriti zbroj bez prstiju?',
    ],
    links: 'Matematika, 1. razred: zbrajanje brojeva do 10.',
    related: ['mathSub10', 'mathHouses', 'mathAddSub20', 'adding'],
  },
  mathAddSub20: {
    learn:
      'Prva stranica uvježbava računanje do 20 bez prijelaza desetice, a druga uvodi najteži korak prvog razreda: prijelaz desetice, kao u zadacima 8 + 5 ili 14 − 6. Dijete uči nadopuniti do 10 pa dodati ostatak, odnosno prvo oduzeti do 10.',
    classroom:
      'Prije druge stranice pokažite na ploči ili žetonima kako 8 + 5 postaje 8 + 2 + 3. Zatim neka djeca prvih nekoliko zadataka riješe naglas, objašnjavajući korake. Prvu stranicu možete dati kao ponavljanje cijelom razredu, a drugu tek kad većina sigurno računa do 10. List je dobar i za dopunsku nastavu, jer se lako vidi u kojoj vrsti zadatka dijete griješi.',
    talk: [
      'Koliko broju 8 nedostaje do 10?',
      'Kako bi riješio 14 − 6 u dva koraka?',
      'Gdje u životu zbrajamo do 20?',
    ],
    links: 'Matematika, 1. razred: zbrajanje i oduzimanje do 20.',
    related: ['mathNumberLine', 'mathPyramids', 'mathMissing', 'mathAddSub100'],
  },
  mathAddSub100: {
    learn:
      'Dijete zbraja i oduzima dvoznamenkaste brojeve do 100, prvo bez prijelaza, a zatim s prijelazom desetice (37 + 25, 62 − 18). Uči strategiju napisanu na listu: prvo desetice, pa jedinice. Uz računanje dijete uvježbava i mjesnu vrijednost: zna da je u broju 37 trojka desetica, a sedmica jedinica, te da se pri prijelazu deset jedinica pretvara u jednu deseticu.',
    classroom:
      'Prije rada s djecom rastavite jedan broj na desetice i jedinice, uz štapiće ili crtež. Na satu list može poslužiti za samostalan rad nakon obrade, a kod kuće za uvježbavanje. Kod druge stranice tražite da djeca kod prva tri zadatka zapišu i međukorak (37 + 20 = 57, 57 + 5 = 62). Pogreške na drugoj stranici obično pokazuju da dijete još ne razumije mjesnu vrijednost.',
    talk: [
      'Koliko desetica i jedinica ima broj 62?',
      'Zašto je lakše prvo zbrojiti desetice?',
      'Kako oduzimanje možeš provjeriti zbrajanjem?',
    ],
    links: 'Matematika, 2. razred: zbrajanje i oduzimanje do 100.',
    related: ['mathPyramids', 'testGrade2', 'mathWordProblems'],
  },
  mathMultiply: {
    learn:
      'Prva stranica uvježbava množenje brojevima od 1 do 5, a druga od 6 do 10, ukupno 96 zadataka. Cilj je da dijete tablicu zna napamet i bez brojanja, jer na tome poslije počivaju dijeljenje i pisano množenje. Ponavljanjem dijete otkriva i pravilnosti: množenje s 10 dopisuje nulu, umnožak s 5 uvijek završava na 0 ili 5, a zamjena faktora ne mijenja umnožak.',
    classroom:
      'Ne tražite brzinu odmah. Neka dijete prvo riješi stranicu bez vremenskog ograničenja, a nakon nekoliko dana ponovno, uz bilježenje koliko mu je minuta trebalo. Napredak je najbolja motivacija. Zadatke koje dijete pogriješi zaokružite i od njih napravite karticu za vježbu kod kuće. Na satu list može poslužiti i kao zagrijavanje od pet minuta: samo jedan redak dnevno.',
    talk: [
      'Koji ti je dio tablice najteži?',
      'Kako možeš izračunati 6 · 7 ako znaš 5 · 7?',
      'Zašto je 3 · 4 isto što i 4 · 3?',
    ],
    links: 'Matematika, 2. i 3. razred: tablica množenja.',
    related: ['mathMultiplicationGrid', 'mathDivide', 'testMultiplicationDivision'],
  },
  mathWordProblems: {
    learn:
      'Dijete uči pročitati zadatak, izdvojiti važne brojeve, odabrati računsku operaciju i odgovoriti cijelom rečenicom. Zadaci su vezani uz užinu, sat, dane u tjednu, promet, skupljanje ambalaže i pranje ruku, pa matematika dobiva smisao u svakodnevnom životu.',
    classroom:
      'Prvi zadatak riješite zajedno: pročitajte ga dvaput, podcrtajte brojeve i pitanje, pa tek onda pišite račun. Djeci koja teže čitaju dobro je raditi u paru, gdje jedno čita, a drugo zapisuje. Zadaci se mogu povezati sa satima prirode i društva o zdravoj prehrani, vremenu i prometu. Na kraju neka djeca sama smisle jedan zadatak o svom razredu.',
    talk: [
      'Koje ti riječi u zadatku govore da treba zbrajati, a koje oduzimati?',
      'Zašto odgovaramo cijelom rečenicom?',
      'Smisli zadatak o svom putu do škole.',
    ],
    links: 'Matematika, 2. i 3. razred: problemski zadaci, uz teme prirode i društva (zdrava prehrana, vrijeme, promet, čuvanje prirode).',
    related: ['mathMoney', 'timeClockMath', 'coloringFood', 'coloringRecycle'],
  },
  mathMoney: {
    learn:
      'Dijete broji kovanice i novčanice u konvertibilnim markama, zbraja cijene kupljenog školskog pribora i računa ostatak novca. Uči da je novac praktična primjena zbrajanja i oduzimanja i da se ostatak može provjeriti zbrajanjem. Rad s cjenikom uči ga i čitati podatke iz tablice.',
    classroom:
      'Najbolje funkcionira uz malu „trgovinu“ u učionici: nekoliko predmeta s cijenama i papirnate kovanice. Djeca prvo kupuju i plaćaju u paru, a zatim rješavaju list. Kod računanja ostatka pokažite i način kakav koriste prodavači: nadopunjavanje od cijene do plaćenog iznosa. Djeci koja prije završe dodajte zadatak da s 10 KM kupe što više stvari s cjenika.',
    talk: [
      'Kojim kovanicama možeš platiti 3 KM?',
      'Koliko ti treba vratiti ako platiš 5 KM, a nešto stoji 3 KM i 50 pf?',
      'Zašto je dobro provjeriti ostatak novca?',
    ],
    links: 'Matematika, 1. i 2. razred: novac (KM i feninzi), zbrajanje i oduzimanje, uz temu kupovine iz prirode i društva.',
    related: ['mathAddSub20', 'mathAddSub100', 'mathWordProblems'],
  },
  timeClockRead: {
    learn:
      'Dijete čita sat s kazaljkama za pune sate i pola sata i povezuje ga s digitalnim zapisom (6:30). Uči razliku između male i velike kazaljke i da „pola“ znači da je velika kazaljka na šestici.',
    classroom:
      'Prije lista donesite pravi sat ili napravite sat od papirnatog tanjura s pomičnim kazaljkama. Neka djeca namjeste sat prema vremenu koje izgovorite, a tek onda rade prvu stranicu. Drugu stranicu, sa spajanjem, mogu raditi u paru. Povežite vrijeme s rasporedom dana: u koliko sati počinje nastava, kada je veliki odmor, kada se ide kući.',
    talk: [
      'Koliko je sati kada je velika kazaljka na 12, a mala na 7?',
      'U koliko sati ti ustaješ, a u koliko ideš spavati?',
      'Po čemu se razlikuju puni sat i pola sata?',
    ],
    links: 'Priroda i društvo i matematika u 1. i 2. razredu: snalaženje u vremenu.',
    related: ['timeClock', 'timeClockMath', 'timeDayParts', 'timeRoutine'],
  },
  timeCalendar: {
    learn:
      'Dijete čita kalendar jednog mjeseca: pronalazi dan u tjednu za neki datum, broji dane i nedjelje i računa datum za tjedan dana ili dva dana ranije. Tako povezuje dane u tjednu, brojeve i računanje.',
    classroom:
      'Počnite s kalendarom koji visi u učionici: koji je danas datum, koji je dan, koliko je ostalo do kraja mjeseca. Zatim neka djeca samostalno odgovore na pitanja ispod kalendara na listu. Djeci koja još sporo čitaju pitanja se mogu pročitati naglas. Kao nastavak, neka svako dijete na kalendaru zaokruži jedan važan datum iz svog mjeseca i ispriča zašto je važan.',
    talk: [
      'Koliko dana ima tjedan, a koliko ovaj mjesec?',
      'Koji je datum bio jučer, a koji će biti sutra?',
      'Koji ti je datum važan i zašto?',
    ],
    links: 'Priroda i društvo i matematika, 1. – 3. razred: dani u tjednu, mjeseci i kalendar.',
    related: ['timeWeek', 'timeDaysOrder', 'timeYear'],
  },
  latin: {
    learn:
      'Dijete uči pravilan oblik i veličinu slova latinice: prvo prati uzorak, zatim prelazi preko sivih slova i na kraju retka piše samostalno. Uči i raspored u crtovlju: velika slova dodiruju gornju crtu, a mala isprekidanu srednju.',
    classroom:
      'Slova se ne uče sva odjednom. Ispišite list i koristite ga redak po redak, uz slovo koje taj dan obrađujete. Prvo pokažite potez u zraku ili na ploči, zatim neka dijete napiše slovo prstom po klupi, pa tek onda olovkom. Pazite na hvat olovke i položaj papira, jer se loše navike poslije teško ispravljaju. Za kraj neka dijete zaokruži slovo koje mu je najljepše ispalo.',
    talk: [
      'Koje riječi počinju ovim slovom?',
      'Gdje počinje potez kod ovog slova?',
      'Koje ti je slovo najteže i zašto?',
    ],
    links: 'Hrvatski jezik, 1. razred: početno pisanje.',
    related: ['initialLetterLatin', 'letterMatchLatin', 'syllablesLatin', 'coloringLatin'],
  },
  cyrillic: {
    learn:
      'Dijete uči pravilan oblik i veličinu slova ćirilice: prati uzorak, prelazi preko sivih slova i na kraju retka piše samostalno. Posebna je pažnja na slovima kojih nema u latinici (љ, њ, ћ, ђ, џ, ж, ш, ч) i na onima koja nalikuju latiničnima, a znače nešto drugo (р, с, н, в).',
    classroom:
      'List je namijenjen djeci koja ćirilicu uče kao drugo pismo, pa je najkorisniji kada već sigurno pišu latinicom. Uvodite slovo po slovo: pokažite potez na ploči, neka djeca napišu slovo u zraku, pa na listu. Kod slova koja nalikuju latiničnima izgovorite glas i nekoliko riječi, da dijete ne zamijeni р i p. Na kraju neka svako dijete napiše svoje ime ćirilicom.',
    talk: [
      'Koje slovo ćirilice izgleda kao latinično, a čita se drukčije?',
      'Smisli riječ koja počinje sa ш.',
      'Kojim slovima ćirilice možeš napisati svoje ime?',
    ],
    links: 'Ćirilica kao drugo pismo, uz usporedbu s latinicom.',
    related: ['initialLetterCyrillic', 'letterMatchCyrillic', 'syllablesCyrillic', 'scriptBridge'],
  },
  syllablesLatin: {
    learn:
      'Dijete čita tablicu slogova i spaja slogove u riječi. To je most između poznavanja slova i tečnog čitanja: dijete koje zna slova, ali ih još sporo povezuje, ovdje vježba povezati glasove u slog, a slogove u riječ. Dijete usput uči da riječ ima slogove koji se mogu čuti i otpljeskati, što poslije pomaže i pri pisanju i rastavljanju riječi na kraju retka.',
    classroom:
      'Tablicu slogova čitajte naglas zajedno, zborno, pa pojedinačno. Zatim neka djeca spajaju slogove u riječi, izgovore ih i tek onda zapišu. Djetetu kojem je teško pokrijte dio tablice papirom da vidi samo jedan redak. Riječi s lista mogu se iskoristiti za kratak diktat ili za crtanje: dijete nacrta jednu riječ koju je pročitalo.',
    talk: [
      'Koliko slogova ima riječ „lopta“? Otpljeskaj!',
      'Smisli riječ koja počinje slogom „ma“.',
      'Koja ti je riječ s lista najsmješnija?',
    ],
    links: 'Hrvatski jezik, 1. razred: početno čitanje.',
    related: ['initialLetterLatin', 'latin', 'testReadingComprehension'],
  },
  coloringSeasons: {
    learn:
      'Na jednom listu dijete vidi sva četiri godišnja doba i uočava razlike: cvijeće, ptice i pčele u proljeće, sunce i more ljeti, lišće, žireve i bundeve u jesen, snijeg i snjegovića zimi. Bojanje traži da odabere boje koje odgovaraju svakom godišnjem dobu.',
    classroom:
      'Prije bojanja pitajte djecu koje boje vide vani u svakom godišnjem dobu. List je dobar uvod u temu godišnjih doba ili ponavljanje na kraju teme. Neka djeca imenuju sve što je na slici i kažu kojem godišnjem dobu pripada. Gotove listove možete izrezati na četiri dijela, a djeca ih poredaju redom, od proljeća do zime.',
    talk: [
      'Koje je godišnje doba sada?',
      'Što radi vjeverica u jesen?',
      'Koje ti je godišnje doba najdraže i zašto?',
    ],
    links: 'Priroda i društvo za predškolce i 1. razred: godišnja doba i promjene u prirodi.',
    related: ['coloringSpring', 'coloringSummer', 'coloringAutumn', 'coloringWinter', 'timeYear'],
    imageAlt:
      'Bojanka podijeljena na četiri polja: proljeće s pticom na grani, cvijećem, leptirima i pčelama, ljeto sa suncem s naočalama i dvorcem od pijeska, jesen s vjevericom, žirevima i bundevama te zima sa snjegovićem i pahuljama',
  },
  coloringForestAnimals: {
    learn:
      'Dijete upoznaje devet šumskih životinja: medu, lisicu, ježa, sovu, zeca, lane, vjevericu, rakuna i žabicu. Ispod svake slike je zanimljivost, na primjer da lisica čuje miša ispod snijega ili da žaba počinje život kao punoglavac, pa bojanje postaje i mala lekcija o prirodi.',
    classroom:
      'Svaka stranica može biti zaseban dan ili zadatak za dijete koje prije završi. Pročitajte zanimljivost naglas prije bojanja i pitajte što djeca već znaju o toj životinji. Od obojenih stranica napravite pano „Životinje naše šume“, uz koji djeca ispričaju po jednu zanimljivost. Crteži imaju debele obrise, pa ih mogu bojati i najmlađi.',
    talk: [
      'Koje od ovih životinja žive u šumi blizu nas?',
      'Što jede jež i zašto je prijatelj vrta?',
      'Koja se životinja zimi skriva i spava?',
    ],
    links: 'Priroda i društvo za predškolce i 1. – 2. razred: životinje u šumi i njihove navike.',
    related: ['coloringWildAnimals', 'coloringLeaves', 'coloringAutumn'],
    imageAlt:
      'Bojanka: nasmijana lisica sjedi na proplanku, iza nje su jele i zvijezde na nebu, a oko nje gljive, trava i žirevi',
  },
  coloringWildAnimals: {
    learn:
      'Dijete upoznaje dvanaest divljih životinja, od onih iz naših šuma (medvjed, vuk, sova, jež i vjeverica) do onih iz dalekih krajeva (žirafa, lav, zebra, krokodil, slon, pingvin i majmun). Ime svake životinje napisano je velikim slovima za bojanje, pa dijete usput prepoznaje slova i čita prve riječi.',
    classroom:
      'Bojanka je pogodna za temu o životinjama i staništima: djeca razvrstaju obojene stranice na „naše šume“ i „daleki krajevi“. Zanimljivost ispod slike pročitajte naglas ili je dajte djeci koja već čitaju. Posljednja stranica je prazna, za crtanje vlastite životinje, pa je dobar završetak teme: dijete nacrta životinju i kaže gdje živi i što jede.',
    talk: [
      'Koje od ovih životinja možeš sresti u našoj šumi?',
      'Gdje živi pingvin, a gdje žirafa?',
      'Kakvu bi ti životinju izmislio?',
    ],
    links: 'Priroda i društvo, 1. – 3. razred: divlje životinje i njihova staništa, uz početno čitanje (imena životinja).',
    related: ['coloringForestAnimals', 'coloringSafari', 'coloringJungle'],
  },
  coloringHandWash: {
    learn:
      'Dijete uči redoslijed pranja ruku u četiri koraka: smoči ruke, nasapunaj, trljaj ruke, isperi i obriši. Bojanjem i prepričavanjem korake pamti lakše nego kad ih samo čuje. Uči i kada se ruke peru: prije jela, nakon igre vani, nakon toaleta i kad dođe kući. Uz bojanje vježba i finu motoriku, jer slike imaju jasne, ali ne prevelike površine, te prepričavanje redom, što je važno i za kasnije pričanje prema slikama.',
    classroom:
      'List je dobar za početak školske godine ili nakon bolesti u razredu. Prvo zajedno pogledajte slike i redom izgovorite korake, pa neka djeca oboje. Nakon bojanja neka jedno dijete pokaže korake na umivaoniku, a ostali provjere redoslijed na listu. Obojeni list možete objesiti pored umivaonika u učionici ili kod kuće, kao podsjetnik.',
    talk: [
      'Kada sve trebaš oprati ruke?',
      'Zašto je sapun važan?',
      'Koliko dugo treba trljati ruke?',
    ],
    links: 'Priroda i društvo za predškolce i 1. razred: zdravlje i higijena.',
    related: ['coloringFood', 'coloringManners', 'timeRoutine'],
  },
  coloringFeelings: {
    learn:
      'Dijete prepoznaje i imenuje šest osjećaja: sreću, tugu, ljutnju, strah, iznenađenje i mir. U velikom krugu na dnu crta kako se samo osjeća, pa uči da su svi osjećaji u redu i da se o njima može razgovarati. Crtanje lica razvija i promatranje: dijete primjećuje kako izgledaju oči, obrve i usta kad smo ljuti, a kako kad smo iznenađeni.',
    classroom:
      'Najbolje funkcionira u jutarnjem krugu ili na satu razrednika. Prije bojanja neka djeca licem pokažu svaki osjećaj, pa pogode koji je prijatelj pokazao. Krug „Danas se osjećam“ ne mora se dijeliti s razredom: dijete samo bira želi li ispričati. List je koristan i kod kuće, kada dijete teško kaže što ga muči.',
    talk: [
      'Kada si se posljednji put osjećao sretno?',
      'Što ti pomaže kad si ljut?',
      'Kako znaš da je prijatelj tužan?',
    ],
    links: 'Sat razrednika te priroda i društvo, predškolci i 1. – 2. razred: osjećaji i odnosi s drugima.',
    related: ['coloringManners', 'coloringFamily'],
  },
  winterBreakPack: {
    learn:
      'Kroz dvanaest dana dijete ponavlja ono što je vježbalo u vrtiću ili prvom razredu: bojanje, labirint, brojanje, spajanje točaka, zbrajanje i oduzimanje sa sličicama, logiku, godišnja doba, pronalaženje razlika, simetriju i nizove. Bojeći pahuljice u planu, uči pratiti svoj napredak.',
    classroom:
      'Paket je napravljen za zimske praznike, pa ga učitelj može podijeliti posljednji dan prvog polugodišta, s kratkom porukom roditeljima. Dovoljno je 15 do 20 minuta dnevno, a dani se ne moraju raditi redom. Nakon praznika neka djeca donesu diplomu i ispričaju koji im je dan bio najzabavniji. Paket može poslužiti i u produženom boravku.',
    talk: [
      'Koji ti je list bio najlakši, a koji najteži?',
      'Što si radio za praznike osim listova?',
      'Koliko si pahuljica obojio?',
    ],
    links: 'Predškolci i 1. razred: matematika, grafomotorika, logika te priroda i društvo (godišnja doba). Svaki list iz paketa postoji i zasebno.',
    related: ['coloringWinter', 'coloringSeasons', 'maze', 'differences'],
  },
  testGrade4: {
    learn:
      'Test pokazuje koliko je dijete sigurno u gradivu četvrtog razreda: višeznamenkasti brojevi, pisano množenje i dijeljenje, opseg i površina pravokutnika, subjekt i predikat, organi čovjeka i fotosinteza. Na III. razini računa površinu i cijenu poda i objašnjava pouku basne, pa se vidi tko gradivo primjenjuje, a tko ga samo prepoznaje.',
    classroom:
      'Dajte isti list cijelom razredu i dovoljno vremena, jer pisano dijeljenje traži pažnju. Upute za III. razinu pročitajte naglas, da djeca znaju što se traži u pouci basne. Nakon pregleda vratite radove i neka svako dijete pronađe i ispravi jednu svoju pogrešku. Rezultati su dobra osnova za skupine na dopunskoj i dodatnoj nastavi u drugom polugodištu.',
    talk: [
      'Kako provjeravaš rezultat pisanog dijeljenja?',
      'Kako u rečenici pronalaziš subjekt i predikat?',
      'Što biljke daju ljudima i životinjama?',
    ],
    links: 'Matematika, hrvatski jezik te priroda i društvo u 4. razredu.',
    related: ['testMathRS4', 'testGrade3', 'testGrade5', 'testReadingComprehension', 'mathRomanNumerals'],
  },
  testGrade5: {
    learn:
      'Provjera gradiva petog razreda: razlomci i decimalni brojevi, kutovi, padeži, služba riječi u rečenici, stilska izražajna sredstva, mjerilo zemljovida i građa Zemlje. Pokazuje koliko je dijete spremno za predmetnu nastavu, gdje svaki predmet predaje drugi učitelj.',
    classroom:
      'Najbolje služi kao završna provjera razredne nastave, krajem svibnja ili u lipnju. Mjerilo zemljovida i stilska sredstva prije testa jednom zajedno ponovite. Rezultate po razinama možete prenijeti roditeljima kao kratku povratnu informaciju: što dijete sigurno zna, a što da ponovi preko ljeta, prije šestog razreda.',
    talk: [
      'Kako znaš koji je od dvaju razlomaka veći?',
      'Koje si stilsko sredstvo prepoznao i po čemu?',
      'Što te najviše veseli, a što brine u vezi sa šestim razredom?',
    ],
    links: 'Matematika, hrvatski jezik te priroda i društvo u 5. razredu, završetak razredne nastave.',
    related: ['testGrade4', 'mathFractions', 'mathGeometry', 'testReadingComprehension'],
  },
  testMathOperations: {
    learn:
      'Dijete pokazuje koliko sigurno zbraja i oduzima: na I. razini do 20, na II. razini do 100, sa zagradama i nepoznatim brojem, a na III. razini rješava složen problemski zadatak i pronalazi tri uzastopna broja sa zadanim zbrojem, gdje mora isprobavati i provjeravati.',
    classroom:
      'Test je dovoljno kratak za pola sata, pa ostatak sata možete iskoristiti za zajedničku provjeru. Zagonetka o tri uzastopna broja dobra je i kao izazov za cijeli razred nakon testa: tko nađe rješenje, objašnjava kako je razmišljao. List može poslužiti i kao domaća zadaća za ponavljanje prije provjere.',
    talk: [
      'Što prvo računaš kada u zadatku ima zagrada?',
      'Kako si pronašao nepoznati broj?',
      'Kako si pronašao tri uzastopna broja?',
    ],
    links: 'Matematika, 1. i 2. razred: zbrajanje i oduzimanje do 20 i do 100.',
    related: ['mathAddSub20', 'mathAddSub100', 'mathMissing', 'mathPyramids'],
  },
  testLanguageGrammar: {
    learn:
      'Provjerava gramatiku na tri razine: vrste rečenica i pisanje velikog slova, zatim imenice, glagole i pridjeve s rodom i brojem, i na kraju ispravljanje pogrešaka i kratak opis s pridjevima. Dijete pokazuje da pravila ne zna samo napamet, nego ih i koristi u svom pisanju.',
    classroom:
      'Prije testa ponovite s djecom po jedan primjer za svaku vrstu rečenice i znak na kraju. Na III. razini dijete piše kratak opis, pa ostavite dovoljno vremena. Opise nakon pregleda možete pročitati naglas, uz dopuštenje djece, i zajedno potražiti najljepše pridjeve. Pogreške iz ispravka dobra su osnova za kratko ponavljanje pravopisa.',
    talk: [
      'Po čemu znaš da je rečenica upitna?',
      'Kada pišemo veliko slovo?',
      'Kojim bi pridjevima opisao svoju učionicu?',
    ],
    links: 'Hrvatski jezik, 2. i 3. razred: rečenica, vrste riječi i pravopis.',
    related: ['testGrade2', 'testGrade3', 'testReadingComprehension'],
  },
  testNatureSociety: {
    learn:
      'Provjerava znanje o biljkama, životinjama i prirodi: dijelove biljke, staništa i korist domaćih životinja, godišnja doba, hranidbeni lanac i čuvanje vode i prirode od plastike. Na III. razini dijete objašnjava svojim riječima, pa se vidi razumije li veze u prirodi ili samo pamti pojmove.',
    classroom:
      'Test je dobar na kraju teme o živoj prirodi ili kao ponavljanje pred kraj godine. Mlađoj djeci pitanja pročitajte naglas. Odgovore s III. razine iskoristite za razgovor: što možemo učiniti da sačuvamo vodu i imamo manje otpada u svom mjestu. Dobar nastavak je kratka šetnja u kojoj djeca traže biljke i životinje s testa.',
    talk: [
      'Koji su dijelovi biljke i čemu služe?',
      'Kakvu korist imamo od krave, kokoši i ovce?',
      'Kako ti možeš pomoći da voda ostane čista?',
    ],
    links: 'Priroda i društvo, 1. – 3. razred: biljke, životinje i zaštita prirode.',
    related: ['coloringRecycle', 'coloringSeasons', 'coloringForestAnimals', 'coloringEarth'],
  },
  testReadingComprehension: {
    learn:
      'Uz kratku basnu dijete pokazuje koliko razumije pročitano: na I. razini pronalazi likove, godišnje doba i činjenice, na II. razini redoslijed događaja i uzroke, a na III. razini pouku basne i svoj stav. To je razlika između tečnog čitanja i čitanja s razumijevanjem.',
    classroom:
      'Neka djeca prvo samostalno pročitaju basnu dvaput, pa tek onda odgovaraju. Djeci koja sporo čitaju možete basnu pročitati naglas, ako želite provjeriti samo razumijevanje. Nakon testa razgovarajte o pouci: slažu li se svi i zašto. Ista vrsta pitanja može se koristiti i uz basne iz čitanke.',
    talk: [
      'Tko su glavni likovi u basni?',
      'Zašto se dogodilo ono što se dogodilo na kraju?',
      'Slažeš li se s poukom basne?',
    ],
    links: 'Hrvatski jezik, 2. – 4. razred: čitanje s razumijevanjem, basna.',
    related: ['testLanguageGrammar', 'syllablesLatin', 'testGrade2'],
  },
  testMultiplicationDivision: {
    learn:
      'Provjerava množenje i dijeljenje na tri razine: osnovne primjere iz tablice, zatim redoslijed računskih radnji, uspoređivanje i nepoznati broj, pa problemski zadatak u dva koraka i logički zadatak. Pokazuje razumije li dijete vezu između množenja i dijeljenja.',
    classroom:
      'Dajte test kada je tablica množenja obrađena i uvježbana, ne odmah nakon obrade. Djeca koja stanu na I. razini trebaju više vježbe s listovima za tablicu, a ona koja riješe III. razinu mogu dobiti zahtjevnije problemske zadatke. Redoslijed računskih radnji čest je izvor pogrešaka, pa ga prije testa jednom ponovite na ploči.',
    talk: [
      'Kako iz 4 · 6 = 24 dobiješ dva zadatka dijeljenja?',
      'Što računamo prvo: množenje ili zbrajanje?',
      'Kako si pronašao nepoznati faktor?',
    ],
    links: 'Matematika, 2. i 3. razred: množenje i dijeljenje.',
    related: ['mathMultiply', 'mathDivide', 'mathMultiplicationGrid', 'mathWordProblems'],
  },
  mathSub10: {
    learn:
      'Dijete uvježbava oduzimanje do 10 dok ga ne zna napamet. Ponavljanjem uočava vezu sa zbrajanjem: ako zna da je 6 + 4 = 10, zna i da je 10 − 4 = 6. To je osnova za kasnije oduzimanje do 20 s prijelazom.',
    classroom:
      'Dajte stranice jednu po jednu: prvu na satu, drugu kao domaću zadaću. Djeci kojoj je teško dopustite žetone ili precrtavanje sličica. Dobra vježba je i provjera zbrajanjem: dijete uz tri zadatka napiše i odgovarajući zadatak zbrajanja. Isti list možete ponoviti nakon nekoliko tjedana i usporediti koliko je dijete brže i sigurnije. Zadaci su uvijek na istom mjestu, pa roditelj ili učitelj lako vidi koje razlike dijete pogrešno računa i može ih posebno uvježbati.',
    talk: [
      'Koliko ostane kada od 10 oduzmeš 3?',
      'Kako zbrajanjem možeš provjeriti oduzimanje?',
      'Gdje kod kuće oduzimamo?',
    ],
    links: 'Matematika, 1. razred: oduzimanje do 10.',
    related: ['mathAdd10', 'subtraction', 'mathMissing', 'mathAddSub20'],
  },
  mathDivide: {
    learn:
      'Dijete uvježbava dijeljenje: na prvoj stranici brojevima do 5, na drugoj do 10, ukupno 96 zadataka. Uči da dijeljenje rješava uz pomoć tablice množenja, jer je svaki zadatak dijeljenja obrnut zadatak množenja.',
    classroom:
      'Prije lista pokažite dijeljenje predmetima: 12 bombona na troje djece. Zatim neka djeca uz svaki od prvih nekoliko zadataka zapišu i množenje kojim su si pomogla. List se ne mora završiti odjednom, dovoljno je nekoliko redaka dnevno. Djeci koja griješe u istom retku tablice dajte ponovno list s množenjem za taj broj. Ostatka nema, svi se zadaci dijele bez ostatka, pa se dijete može usredotočiti samo na vezu s tablicom množenja.',
    talk: [
      'Kako možeš 20 jabuka podijeliti na 4 tanjura?',
      'Koje ti množenje pomaže izračunati 35 : 5?',
      'Što znači podijeliti na jednake dijelove?',
    ],
    links: 'Matematika, 2. i 3. razred: dijeljenje i tablica množenja.',
    related: ['mathMultiply', 'mathMultiplicationGrid', 'testMultiplicationDivision'],
  },
  mathFractions: {
    learn:
      'Dijete upoznaje razlomke bojanjem dijelova lika: polovine, trećine, četvrtine i šestine. Zapisuje razlomak i uspoređuje razlomke istog nazivnika. Uči da razlomak znači jednake dijelove cjeline i da više dijelova znači manji svaki dio.',
    classroom:
      'Prije lista podijelite s djecom jabuku, palačinku ili list papira na polovine i četvrtine. Pitajte što je veće: polovina ili četvrtina iste jabuke. Na listu neka djeca prvo boje, pa tek onda zapisuju razlomak. Bržim učenicima dodajte zadatak da nacrtaju svoj lik i podijele ga na osmine. Kod uspoređivanja neka dijete gleda obojene dijelove, a ne samo brojeve: tako samo zaključi da je 3/8 manje od 5/8 jer je obojeno manje dijelova istog lika.',
    talk: [
      'Što je veće: 1/2 ili 1/4 iste pizze?',
      'Na koliko je jednakih dijelova podijeljen lik?',
      'Gdje u životu dijelimo nešto na polovine?',
    ],
    links: 'Matematika, 3. – 5. razred: razlomci, uvod i uspoređivanje.',
    related: ['mathGeometry', 'testGrade5', 'mathDivide'],
  },
  mathGeometry: {
    learn:
      'Dijete broji stranice i vrhove trokuta, kvadrata i pravokutnika, prepoznaje kocku, kvadar, valjak i kuglu i povezuje ih s predmetima iz okoline. Uči i razliku između dužine, pravca, polupravca i zakrivljene crte.',
    classroom:
      'Uz list donesite predmete: kutiju, limenku, loptu i kocku za igru. Djeca prvo opipaju i imenuju tijela, pa tek onda rješavaju list. Dobra igra je „potraga“ u učionici: tko pronađe najviše predmeta oblika kvadra ili valjka. Crte možete pokazati koncem: zategnut konac je dužina, a opušten zakrivljena crta. Djeci koja prije završe dajte papir s točkicama i zadatak da nacrtaju svoju kuću samo od trokuta, kvadrata i pravokutnika i prebroje vrhove.',
    talk: [
      'Koliko vrhova ima trokut?',
      'Koji predmet u učionici ima oblik kvadra?',
      'Po čemu se razlikuju kocka i kvadar?',
    ],
    links: 'Matematika, 1. – 3. razred: geometrijski likovi, tijela i crte.',
    related: ['shapes', 'mathFractions', 'symmetry'],
  },
  mathPyramids: {
    learn:
      'Svaka cigla u piramidi zbroj je dviju cigli ispod nje. Dijete zbraja, ali i oduzima kada nedostaje donja cigla, pa samo otkriva koji račun treba. Prva stranica je do 20, a druga do 100.',
    classroom:
      'Prvu piramidu riješite zajedno na ploči i pitajte kako se može naći cigla koja nedostaje dolje. Djeca brzo shvate da tada oduzimaju. Piramide su dobre za rad u paru, jer partneri mogu provjeriti jedan drugoga odozgo prema dolje. Brži učenici mogu napraviti svoju piramidu za prijatelja. Prvu stranicu, do 20, mogu raditi i učenici prvog razreda na kraju godine, a druga je stranica za drugi razred, nakon obrade računanja do 100.',
    talk: [
      'Kako si pronašao ciglu koja nedostaje na dnu?',
      'Koji broj mora biti na vrhu ako su dolje 5, 3 i 2?',
      'Kako možeš provjeriti cijelu piramidu?',
    ],
    links: 'Matematika, 1. i 2. razred: zbrajanje i oduzimanje do 20 i do 100.',
    related: ['mathAddSub20', 'mathAddSub100', 'mathHouses', 'testMathOperations'],
  },
  mathNumberLine: {
    learn:
      'Dijete nadopunjava brojevni pravac i računa skokove naprijed i natrag. Zbrajanje vidi kao kretanje udesno, a oduzimanje kao kretanje ulijevo, što mu pomaže razumjeti račun i redoslijed brojeva.',
    classroom:
      'Napravite brojevni pravac na podu, ljepljivom trakom, i neka djeca skaču: „stojiš na 7, skoči 3 naprijed“. Tek onda dajte list. Pravac na papiru dobar je i za djecu koja teško računaju napamet, jer mogu prstom pratiti skokove. Poslije ga mogu koristiti za računanje s prijelazom desetice. Djeci koja brzo računaju dajte zadatak da sama nacrtaju luk i napišu skok za prijatelja, a prijatelj izračuna gdje skok završava.',
    talk: [
      'Na kojem broju završiš ako s 8 skočiš 5 naprijed?',
      'Na koju stranu skačeš kada oduzimaš?',
      'Koji je broj između 14 i 16?',
    ],
    links: 'Matematika, 1. i 2. razred: brojevi i računanje do 20.',
    related: ['mathAddSub20', 'missingNumbers', 'compareNumbers'],
  },
  mathRomanNumerals: {
    learn:
      'Dijete upoznaje rimske brojke do XX: povezuje ih s arapskim znamenkama, zapisuje brojeve rimskim znakovima i rješava jednostavno zbrajanje i oduzimanje. Uči pravilo da manji znak ispred većeg znači oduzimanje (IV, IX).',
    classroom:
      'Počnite od mjesta gdje djeca vide rimske brojke: sat na zgradi, poglavlja u knjizi, oznake razreda. Na ploči napišite I, V i X i pustite djecu da pogađaju kako se pišu ostale. Na listu neka prvo povežu brojeve, pa tek onda zapisuju. Kao igra, djeca mogu napisati datum svog rođenja rimskim brojkama. Djeci kojoj je teško dopustite malu tablicu s I, V i X pored lista, dok ne zapamte vrijednost znakova. Kod kuće potražite rimske brojke na satu ili u knjizi.',
    talk: [
      'Zašto se 4 piše IV, a ne IIII?',
      'Gdje si vidio rimske brojke?',
      'Kako bi rimskim brojkama napisao svoj razred?',
    ],
    links: 'Matematika, 3. i 4. razred: rimske brojke.',
    related: ['testGrade4', 'mathGeometry', 'timeCalendar'],
  },
  mathEvenOdd: {
    learn:
      'Dijete razvrstava brojeve do 100 na parne i neparne: boji balone, spaja predmete u parove i nastavlja nizove. Uči da je broj paran kada se predmeti mogu složiti u parove bez ostatka i da parnost ovisi o znamenci jedinica.',
    classroom:
      'Prije lista neka djeca stanu u parove: ako jedno ostane samo, broj djece je neparan. Zatim pokažite žetonima nekoliko brojeva. Na listu neka prvo spajaju sličice u parove, pa tek onda boje balone. Za brže učenike: pronađi parne brojeve u svom datumu rođenja ili kućnom broju. Djeci kojoj je teško dopustite da prvo provjeravaju žetonima, a brže pitajte je li zbroj dvaju parnih brojeva uvijek paran.',
    talk: [
      'Kako znaš da je 38 paran broj?',
      'Ako nas je u razredu 23, može li svatko imati para?',
      'Koji broj dolazi nakon 46 u nizu parnih brojeva?',
    ],
    links: 'Matematika, 1. i 2. razred: brojevi do 100, nizovi.',
    related: ['mathAddSub100', 'pattern', 'mathMultiply'],
  },
  mathMultiplicationGrid: {
    learn:
      'Dijete uči što množenje znači prije nego što ga uči napamet: 3 · 4 isto je što i 4 + 4 + 4. Broji točkice po redcima i stupcima, nadopunjava skupine sa sličicama i popunjava malu tablicu množenja do 5.',
    classroom:
      'List je dobar na samom početku učenja množenja. Prije njega neka djeca slože kockice ili žetone u retke i stupce i zapišu zbroj i umnožak. Mrežu točkica možete okrenuti za 90 stupnjeva i pitati je li se broj točkica promijenio: tako djeca sama otkriju da zamjena faktora ne mijenja umnožak. Djeci kojoj je teško dopustite da točkice prebroje i olovkom, redak po redak, a brže zamolite da sami nacrtaju mrežu za 4 · 5.',
    talk: [
      'Kako se 5 + 5 + 5 može kraće zapisati?',
      'Koliko je točkica u 3 retka po 4?',
      'Gdje u životu vidiš stvari složene u retke?',
    ],
    links: 'Matematika, 2. i 3. razred: uvod u množenje.',
    related: ['mathMultiply', 'mathDivide', 'testMultiplicationDivision'],
  },
  timeClock: {
    learn:
      'Prvi susret sa satom: dijete razlikuje kratku kazaljku za sate i dugu za minute, upisuje koliko je sati i crta kazaljke. Uči da sat ima 12 brojeva i da se kazaljke uvijek kreću u istom smjeru.',
    classroom:
      'Prije lista napravite s djecom sat od papirnatog tanjura, s dvije kazaljke različite duljine. Neka namjeste sat na vrijeme kada idu u školu, kada ručaju i kada spavaju. Na listu prvo boje veliki sat, pa upisuju vrijeme. Drugu stranicu, s crtanjem kazaljki, ostavite za sljedeći dan, da dijete ne pomiješa korake.',
    talk: [
      'Koja kazaljka pokazuje sate?',
      'Koliko je sati kada je kratka kazaljka na 3, a duga na 12?',
      'Gdje kod kuće imate sat s kazaljkama?',
    ],
    links: 'Priroda i društvo i matematika, 1. i 2. razred: sat i mjerenje vremena.',
    related: ['timeClockRead', 'timeClockMath', 'timeDayParts'],
  },
  timeClockMath: {
    learn:
      'Dijete računa s vremenom: koliko će biti sati nakon nekoliko sati i koliko je bilo prije. Na drugom satu crta kazaljke i upisuje novo vrijeme, pa povezuje sat sa zbrajanjem i oduzimanjem.',
    classroom:
      'Počnite od rasporeda dana: nastava počinje u 8, traje 4 sata, kada završava? Neka djeca pokazuju odgovor na satu od papira. Prijelaz preko 12 najteži je dio, pa ga posebno pokažite. List je dobra priprema za problemske zadatke o vremenu, poput pitanja koliko je dijete spavalo. Djeci kojoj je teško dajte pravi sat ili sat od papira, da kazaljku pomiču rukom i broje sate na prste.',
    talk: [
      'Koliko će biti sati za 3 sata ako je sada 10?',
      'Koliko je trajao tvoj put do škole?',
      'Što se dogodi s kazaljkom kada prođe 12?',
    ],
    links: 'Matematika te priroda i društvo, 2. i 3. razred: računanje s vremenom.',
    related: ['timeClockRead', 'timeClock', 'mathWordProblems'],
  },
  timeDayParts: {
    learn:
      'Dijete povezuje jutro, podne, večer i noć s onim što tada radi i uči riječi kojima govorimo o vremenu. Promatra gdje je sunce ujutro, a gdje u podne, i što se događa kada izađe mjesec.',
    classroom:
      'Prije bojanja neka djeca ispričaju što su radila jutros, a što će raditi navečer. Na listu boje sliku za svaki dio dana. Možete napraviti i lanac aktivnosti: djeca izrežu ili nacrtaju svoje aktivnosti i poredaju ih od jutra do noći. List je dobar uvod prije učenja sata. Djeca koja još ne govore dobro jezik mogu na listu pokazivati prstom, a vi izgovarate riječi jutro, podne, večer i noć i ponavljate ih zajedno.',
    talk: [
      'Što radiš ujutro prije škole ili vrtića?',
      'Gdje je sunce u podne?',
      'Što rade životinje noću?',
    ],
    links: 'Priroda i društvo za predškolce i 1. razred: dijelovi dana.',
    related: ['timeRoutine', 'timeSequence', 'timeClock', 'timeWeek'],
  },
  timeWeek: {
    learn:
      'Dijete uči dane u tjednu redom, uz gusjenicu na kojoj boji školske dane jednom bojom, a vikend drugom. Nadopunjava jučer, danas i sutra i uz svaki dan crta ili piše što tada radi.',
    classroom:
      'Svako jutro u razredu recite koji je dan danas, a koji je bio jučer. List je dobar na početku teme o vremenu, a gusjenicu možete objesiti na zid i svaki dan pomicati štipaljku. Djeca koja još ne pišu mogu nacrtati aktivnosti. Kao igru, izgovarajte dane redom i zastanite: tko zna koji dan dolazi sljedeći? Djeca koja već čitaju mogu pročitati dane s gusjenice naglas, a ona koja ne čitaju ponavljaju za vama, dok ne zapamte redoslijed.',
    talk: [
      'Koji je dan danas, a koji će biti sutra?',
      'Koji ti je dan najdraži i zašto?',
      'Koliko dana u tjednu ideš u školu?',
    ],
    links: 'Priroda i društvo, predškolci i 1. razred: dani u tjednu.',
    related: ['timeDaysOrder', 'timeCalendar', 'timeDayParts'],
  },
  timeYear: {
    learn:
      'Dijete boji mjesece po godišnjim dobima: zimske plavo, proljetne zeleno, ljetne žuto, a jesenske narančasto. Pronalazi mjesec svog rođendana i nadopunjava rečenicu, pa uči redoslijed mjeseci i vezu mjeseci i godišnjih doba.',
    classroom:
      'Prije bojanja izgovorite mjesece redom i pitajte u kojem je godišnjem dobu svaki. Nakon bojanja napravite rođendanski grafikon razreda: tko je rođen u kojem mjesecu. List je dobar uz bojanku četiri godišnja doba i kao ponavljanje na kraju teme o vremenu. Djeci koja prije završe postavite pitanja: koliko mjeseci traje jedno godišnje doba, koliko ih je do tvog rođendana i u kojem mjesecu počinje škola. Djeca koja još ne čitaju mogu nazive mjeseci ponavljati za vama, uz pokazivanje na listu.',
    talk: [
      'U kojem je mjesecu tvoj rođendan?',
      'Koji su mjeseci zimski?',
      'Koji mjesec dolazi nakon ožujka?',
    ],
    links: 'Priroda i društvo, 1. i 2. razred: mjeseci i godišnja doba.',
    related: ['coloringSeasons', 'timeCalendar', 'timeDaysOrder'],
  },
  initialLetterLatin: {
    learn:
      'Dijete imenuje sličicu, čuje prvi glas i bira točno slovo između tri ponuđena. To je glasovna analiza, vještina koja prethodi čitanju: povezuje glas koji čuje sa slovom koje vidi.',
    classroom:
      'Prije lista igrajte usmenu igru: „Čujem riječ koja počinje s M“. Zatim neka djeca naglas izgovore ime svake sličice, polako i jasno, i tek onda zaokruže slovo. Djetetu kojem je teško izgovorite prvi glas produženo (mmmiš). Kao nastavak, djeca mogu nacrtati još jednu stvar koja počinje istim slovom. Ne ispravljajte dijete odmah: zamolite ga da riječ izgovori ponovno, polako, i najčešće samo čuje pravi glas. Na listu su tri ponuđena slova, pa se može pogađati, zato pazite da dijete prvo izgovori riječ.',
    talk: [
      'Kojim glasom počinje tvoje ime?',
      'Smisli tri riječi koje počinju sa S.',
      'Koja sličica počinje istim glasom kao „lopta“?',
    ],
    links: 'Hrvatski jezik, predškolci i 1. razred: glasovna analiza i početno čitanje.',
    related: ['latin', 'letterMatchLatin', 'syllablesLatin'],
  },
  scriptBridge: {
    learn:
      'Latinica i ćirilica jedna pored druge: dijete spaja ista slova u oba pisma i prepisuje riječi drugim pismom. Uči koja su slova ista, koja samo nalikuju, a koja se pišu potpuno drukčije.',
    classroom:
      'List je koristan u razredu u kojem djeca uče ćirilicu kao drugo pismo. Prvo zajedno izdvojite slova koja izgledaju isto u oba pisma (A, E, J, K, M, O, T), pa ona koja nalikuju, a znače nešto drugo (P, C, H, B). Prepisivanje riječi neka djeca rade naglas, slovo po slovo. Za kraj neka svatko napiše svoje ime u oba pisma. Dobro je da djeca riječi koje prepisuju i naglas pročitaju, u oba pisma, jer tako vide da se ista riječ isto čita bez obzira na pismo.',
    talk: [
      'Koja slova izgledaju isto u oba pisma?',
      'Kako se ćirilicom piše slovo koje u latinici pišemo kao „Š“?',
      'Kako izgleda tvoje ime ćirilicom?',
    ],
    links: 'Ćirilica kao drugo pismo, 2. i 3. razred.',
    related: ['latin', 'cyrillic', 'letterMatchCyrillic'],
  },
  numbers: {
    learn:
      'Dijete uči pravilno pisati znamenke: gleda crni uzorak, prelazi preko sivih znamenki i na kraju retka piše samostalno. Uči i smjer poteza, odozgo prema dolje, kako bi znamenke bile čitljive i iste veličine.',
    classroom:
      'Uvodite po jednu znamenku, uz brojanje predmeta: kada pišete 3, neka djeca pokažu tri prsta i prebroje tri predmeta. Pokažite potez na ploči i u zraku prije pisanja. Pazite na znamenke koje djeca često pišu zrcalno, poput 2, 3, 5 i 7. Redak ne mora biti završen odjednom. Djeca koja tek uče mogu prvo znamenku napisati prstom po pijesku ili brašnu, pa tek onda olovkom. Pohvalite pravilan potez, a ne samo ljepotu znamenke.',
    talk: [
      'Odakle počinješ pisati broj 5?',
      'Koliko je prstiju broj 8?',
      'Gdje oko sebe vidiš brojeve?',
    ],
    links: 'Matematika, predškolci i 1. razred: pisanje znamenki i brojevi do 10.',
    related: ['count', 'quantity', 'coloringNumbers', 'mathAdd10'],
  },
  coloringTraffic: {
    learn:
      'Dijete boji svjetla semafora pravim redom, crveno gore, žuto u sredini, zeleno dolje, i uči da ulicu prelazimo samo na pješačkom prijelazu kada je zeleno. To su prva prometna pravila koja treba znati prije nego što samo krene u školu.',
    classroom:
      'Prije bojanja pitajte djecu kako dolaze u školu ili vrtić i koje znakove vide usput. Nakon bojanja igrajte igru semafora: kada podignete crveno, svi stoje, na zeleno hodaju. Najbolje je list povezati sa šetnjom do najbližeg pješačkog prijelaza, uz razgovor o tome kako se gleda lijevo i desno. Kod kuće roditelj može na putu do vrtića ili škole zastati na prijelazu i pitati dijete što treba učiniti prije nego što krene.',
    talk: [
      'Što radimo kada je na semaforu crveno?',
      'Gdje prelazimo ulicu?',
      'Kako ti ideš u školu ili vrtić?',
    ],
    links: 'Priroda i društvo, predškolci i 1. razred: promet i sigurnost.',
    related: ['coloringVehicles', 'coloringCars', 'coloringBicycle'],
  },
  coloringRecycle: {
    learn:
      'Dijete spaja predmete s kantama u koje ih bacamo i boji kante: za papir plavo, za plastiku žuto, a za staklo zeleno. Uči da se otpad razvrstava i da tako čuvamo prirodu.',
    classroom:
      'Prije lista donesite nekoliko čistih predmeta, novine, plastičnu bocu i staklenku, i neka djeca pogode gdje što ide. Nakon bojanja dogovorite s razredom gdje će u učionici stajati kutija za papir. List je dobar za Dan planeta Zemlje ili temu o zaštiti prirode. Boje spremnika u vašem mjestu mogu biti drukčije, pa to provjerite s djecom. Djeci koja prije završe dajte zadatak da nacrtaju još jedan predmet za svaku kantu.',
    talk: [
      'U koju kantu ide stara bilježnica?',
      'Zašto razvrstavamo otpad?',
      'Što možeš ponovno upotrijebiti umjesto da baciš?',
    ],
    links: 'Priroda i društvo, predškolci i 1. – 3. razred: zaštita prirode.',
    related: ['coloringEarth', 'testNatureSociety', 'mathWordProblems'],
  },
  coloringFood: {
    learn:
      'Na velikom tanjuru je zdrava hrana koja daje snagu svaki dan, a u donjem polju slatkiši koje jedemo samo ponekad. Dijete uči razliku između hrane za svaki dan i one za posebne prilike, bez zabrana i griže savjesti.',
    classroom:
      'Prije bojanja neka djeca kažu što su jela za doručak i užinu. Nakon bojanja napravite zajednički pano „Naš zdravi tanjur“ od crteža ili isječaka iz kataloga. Slatkiš koji je dijete zaokružilo nije pogreška: razgovarajte o tome kada ga jedemo. List je dobar uz temu prehrane i zdravlja. Djeci koja prije završe dajte zadatak da nacrtaju svoju omiljenu zdravu užinu u prazan dio lista ili na poleđini.',
    talk: [
      'Što si danas jeo za doručak?',
      'Koje voće i povrće najviše voliš?',
      'Kada jedemo slatkiše?',
    ],
    links: 'Priroda i društvo, predškolci i 1. – 2. razred: zdrava prehrana.',
    related: ['coloringFruitVeg', 'coloringHandWash', 'mathWordProblems'],
  },
  trace: {
    learn:
      'Dijete olovkom prati isprekidanu crtu od bube do cvijeta, od lakših staza prema težima. Jača kontrolu olovke i koordinaciju oka i ruke, što je osnova za kasnije pisanje slova i brojeva.',
    classroom:
      'Najbolje za mlađu djecu, uz debelu olovku ili bojicu. Pokažite pravilan hvat i podsjetite dijete da ne žuri. Prvo neka stazu prijeđe prstom, pa tek onda olovkom. Isti zadatak postoji i kao igra „Prati stazu“ na stranici, pa dijete može naizmjence vježbati na ekranu i na papiru. Ako dijete izađe sa staze, to nije pogreška koju treba brisati: pohvalite dio koji je uspjelo i pustite ga da pokuša na sljedećoj stazi. Staze se mogu raditi i više puta, drugom bojom.',
    talk: [
      'Kamo ide buba?',
      'Koja ti je staza bila najteža?',
      'Možeš li stazu prijeći bez podizanja olovke?',
    ],
    links: 'Predškolci: grafomotorika i priprema za pisanje.',
    related: ['lines', 'waves', 'dots', 'maze'],
  },
  coloringClassroom: {
    learn:
      'Dijete upoznaje prostor i ljude koje će sresti u školi: učionicu, učiteljicu, klupe, ploču i globus. Bojanje je mirna prilika da kroz razgovor smanji tremu pred polazak u prvi razred i kaže što ga zanima, a što brine.',
    classroom:
      'U vrtiću ili na upisu u školu podijelite list i pitajte djecu što misle da se radi u učionici. U prvim danima prvog razreda može poslužiti kao zadatak dok se djeca upoznaju. Neka svako dijete na slici pokaže gdje bi voljelo sjediti i što bi prvo nacrtalo na ploči. Roditelji ga mogu koristiti kod kuće, uz priču o svom prvom danu škole.',
    talk: [
      'Što misliš da ćeš raditi prvog dana u školi?',
      'Čemu služi globus?',
      'Što bi volio da te učiteljica nauči?',
    ],
    links: 'Predškolci i 1. razred: polazak u školu, moja škola.',
    related: ['coloringProfessions', 'coloringManners', 'testGrade1'],
  },
  coloringSpring: {
    learn:
      'Dijete promatra znakove proljeća: rascvjetano drveće, cvijeće, pčelicu, leptira i toplo sunce. Uči da se priroda u proljeće budi i da su pčele važne jer prenose pelud s cvijeta na cvijet, pa iz cvjetova nastaju plodovi.',
    classroom:
      'Bojanka je dobra na početku proljeća, uz izlazak u školsko dvorište: djeca traže cvjetove i pupoljke koje vide na slici. Prije bojanja pitajte koje boje donosi proljeće. Nakon toga možete napraviti proljetni pano od svih bojanki. Starijoj djeci dodajte zadatak da ispod slike napišu tri riječi o proljeću. Kod kuće dijete može posaditi sjemenku u teglicu i svaki dan gledati je li nešto izraslo iz zemlje.',
    talk: [
      'Što se događa s drvećem u proljeće?',
      'Zašto su pčele važne?',
      'Koje proljetno cvijeće znaš?',
    ],
    links: 'Priroda i društvo, predškolci i 1. razred: proljeće i biljke.',
    related: ['coloringSeasons', 'coloringFlowers', 'coloringInsects', 'coloringBunnies'],
  },
  coloringSummer: {
    learn:
      'Dijete boja ljetne radosti uz more: dvorac od pijeska s kulama, suncobran, loptu i račića. Uz to razgovara o ljetu, odmoru i tome kako se čuvamo od sunca: šešir, krema, voda i hlad u podne.',
    classroom:
      'Bojanka odgovara posljednjim danima školske godine, kada djeci treba mirna aktivnost. Prije bojanja neka djeca ispričaju gdje su bila ili gdje bi voljela otići ljeti. Nakon bojanja pitajte što sve treba ponijeti na plažu da se zaštitimo od sunca. Dobra je i za put, u autu ili autobusu. Kod kuće dijete može bojati na putu na more, a na plaži tražiti stvari sa slike, školjke i račiće.',
    talk: [
      'Kako se štitimo od sunca ljeti?',
      'Što bi ti sagradio od pijeska?',
      'Gdje živi račić?',
    ],
    links: 'Priroda i društvo, predškolci i 1. razred: ljeto i zdravlje.',
    related: ['coloringSummerDays', 'coloringSeasons', 'coloringUnderwater'],
  },
  coloringAutumn: {
    learn:
      'Dijete upoznaje jesen u šumi: ježić nosi jabuku, vjeverica skuplja žir, sova motri s grane, a lišće pada. Uči da se životinje u jesen spremaju za zimu i da jesensko lišće ima mnogo nijansi žute, narančaste, crvene i smeđe.',
    classroom:
      'Uz bojanku donesite nekoliko pravih listova iz dvorišta i neka djeca usporede boje. Dobra je vježba bojanje istog lista s dvije ili tri nijanse. Nakon bojanja razgovarajte o tome kako se ježić i vjeverica spremaju za zimu. List se lijepo uklapa u temu jeseni u vrtiću i prvom razredu. Kod kuće skupite s djetetom nekoliko listova u parku i osušite ih u knjizi.',
    talk: [
      'Zašto vjeverica skuplja žir?',
      'Kakve je boje lišće u jesen?',
      'Što radi jež zimi?',
    ],
    links: 'Priroda i društvo, predškolci i 1. razred: jesen i životinje šume.',
    related: ['coloringLeaves', 'coloringForestAnimals', 'coloringSeasons'],
  },
  coloringWinter: {
    learn:
      'Dijete boja snjegovića s kapom i šalom, sanjke, jelke i pahulje. Razgovara o tome kako se odijevamo kada je hladno i koje se igre igraju samo zimi.',
    classroom:
      'Bojanka je pravi izbor za prosinac i posljednje dane pred zimske praznike. Prije bojanja neka djeca nabroje što oblače kada pada snijeg. Ako pada snijeg, izađite u dvorište i promatrajte pahulje na tamnom rukavu. Bojanka je i prvi dan paketa za zimske praznike, pa je možete koristiti zajedno s njim. Kod kuće dijete može prije izlaska na snijeg samo odabrati odjeću, a roditelj provjeri je li uzelo kapu, šal i rukavice.',
    talk: [
      'Što oblačiš kada je vani hladno?',
      'Koja je tvoja omiljena zimska igra?',
      'Kako izgleda pahulja izbliza?',
    ],
    links: 'Priroda i društvo, predškolci i 1. razred: zima.',
    related: ['winterBreakPack', 'coloringSeasons', 'coloringWeather'],
  },
  coloringAnimals: {
    learn:
      'Dijete upoznaje domaće životinje na farmi: kravu, ovcu, štene i pijetla. Imenuje ih, oponaša njihove glasove i uči što nam koja životinja daje: mlijeko, vunu, jaja ili društvo i čuvanje kuće.',
    classroom:
      'Prije bojanja igrajte igru glasova: vi kažete životinju, djeca oponašaju njezin glas. Nakon bojanja neka djeca kažu što nam daje svaka životinja. Najmlađima je dovoljno imenovanje, a starijima razvrstavanje na domaće i divlje uz bojanku safari. Dobar nastavak je posjet seoskom imanju ili razgovor s djecom koja imaju životinje kod kuće. Kod kuće pogledajte zajedno slikovnicu o farmi ili, ako je moguće, posjetite rodbinu na selu i pomozite oko životinja. Najmlađi mogu bojati jednu životinju dnevno.',
    talk: [
      'Što nam daje krava?',
      'Kako se glasa pijetao?',
      'Koje si domaće životinje vidio uživo?',
    ],
    links: 'Priroda i društvo, predškolci i 1. razred: domaće životinje.',
    related: ['coloringPets', 'coloringSafari', 'testNatureSociety'],
  },
  coloringSafari: {
    learn:
      'Dijete upoznaje divlje životinje afričke savane: lava s grivom, žirafu i majmuna na drvetu. Uči po čemu se divlje životinje razlikuju od domaćih i da žive u toplim krajevima, daleko od nas.',
    classroom:
      'Prije bojanja pokažite Afriku na karti svijeta ili globusu. Pitajte djecu koje dijelove tijela imaju samo ove životinje: grivu, surlu, dugi vrat. Nakon bojanja usporedite bojanku s farmom i razvrstajte životinje na domaće i divlje. Stariji mogu napisati po jednu rečenicu o svakoj životinji. Kod kuće pogledajte zajedno kratak dokumentarni film o savani i neka dijete prepozna životinje s bojanke.',
    talk: [
      'Zašto žirafa ima dug vrat?',
      'Gdje žive lav i žirafa?',
      'Po čemu se divlje životinje razlikuju od domaćih?',
      'Koja je životinja sa slike najveća, a koja najmanja?',
    ],
    links: 'Priroda i društvo, 1. – 2. razred: divlje i domaće životinje.',
    related: ['coloringWildAnimals', 'coloringJungle', 'coloringAnimals'],
  },
  coloringPets: {
    learn:
      'Dijete boja kućne ljubimce, macu s klupkom vune, psa s koskom i zlatnu ribicu u akvariju, i razgovara o tome što je svakom ljubimcu potrebno svaki dan: hrana, voda, čisto mjesto i pažnja.',
    classroom:
      'Prije bojanja pitajte tko ima ljubimca i kako se brine o njemu. Nakon bojanja napravite zajednički popis „Što treba ljubimcu“. Djeca bez ljubimca mogu reći kakvog bi voljela i zašto. Bojanka je dobar povod za razgovor o odgovornosti: ljubimac nije igračka, nego član obitelji. Kod kuće dijete koje ima ljubimca može preuzeti jedan mali svakodnevni zadatak, na primjer nasipati vodu u zdjelicu.',
    talk: [
      'Što treba psu svaki dan?',
      'Kako se brine o ribici u akvariju?',
      'Kakvog bi ljubimca volio imati?',
    ],
    links: 'Priroda i društvo, predškolci i 1. razred: životinje i briga o njima.',
    related: ['coloringPuppies', 'coloringAnimals', 'coloringBunnies'],
  },
  coloringUnderwater: {
    learn:
      'Dijete upoznaje morski svijet: dupina, morsku kornjaču, hobotnicu, morske zvijezde i školjke. Bojanka ima više sitnih detalja, pa dijete vježba strpljenje i bojanje unutar crta.',
    classroom:
      'Bojanka je bolja za djecu koja već sigurno boje, oko pete i šeste godine. Prije bojanja pitajte koliko krakova ima hobotnica i provjerite zajedno na slici. Djeci koja brzo gube strpljenje predložite da danas oboje samo jednu životinju, a ostalo sutra. Uz bojanku se može razgovarati o čuvanju mora od plastike. Kod kuće pogledajte zajedno slike morskih životinja u knjizi i neka dijete pronađe one s bojanke i kaže što zna o njima.',
    talk: [
      'Koliko krakova ima hobotnica?',
      'Što nosi kornjača na leđima?',
      'Kako možemo sačuvati more čistim?',
      'Koja ti je morska životinja najzanimljivija i zašto?',
    ],
    links: 'Priroda i društvo, predškolci i 1. – 2. razred: život u vodi.',
    related: ['coloringSubmarine', 'coloringPirates', 'coloringRecycle'],
  },
  coloringSubmarine: {
    learn:
      'Žuta podmornica na dnu oceana, stara škrinja s blagom i jata ribica potiču maštu. Dijete boja i smišlja priču: što je u škrinji, tko ju je ostavio i kamo podmornica ide dalje.',
    classroom:
      'Nakon bojanja neka svako dijete ispriča ili napiše kratku priču o škrinji, u tri rečenice: početak, što se dogodilo, kraj. Predškolcima je dovoljno usmeno pričanje. Bojanka je dobra i kao uvod u razgovor o tome kako ljudi istražuju more i zašto podmornica može roniti. Kod kuće dijete može ispričati priču o škrinji roditelju prije spavanja, a roditelj je zapiše na poleđini lista.',
    talk: [
      'Što misliš da je u škrinji?',
      'Tko vozi podmornicu?',
      'Kamo bi ti otplovio podmornicom?',
    ],
    links: 'Hrvatski jezik (pričanje priče) i priroda i društvo, predškolci i 1. – 2. razred.',
    related: ['coloringPirates', 'coloringUnderwater', 'coloringCastle'],
  },
  coloringVehicles: {
    learn:
      'Dijete upoznaje prijevozna sredstva na kopnu, vodi i u zraku: lokomotivu na tračnicama, zrakoplov, jedrenjak na valovima i automobil na cesti. Uči ih razvrstavati prema tome gdje se kreću. Uči i nove riječi: tračnice, jedra, pilot, strojovođa.',
    classroom:
      'Na ploči nacrtajte tri polja: kopno, voda, zrak. Nakon bojanja djeca razvrstaju vozila sa slike i dodaju još neka koja znaju. Pitajte kako su došli u školu ili vrtić. Bojanka se uklapa u temu prometa, zajedno s bojankom semafora. Kod kuće u šetnji igrajte se brojanja: koliko autobusa, a koliko automobila prođe pored vas, i koja vozila voze po tračnicama.',
    talk: [
      'Koja vozila idu po vodi?',
      'Čime si ti putovao?',
      'Po čemu ide vlak?',
      'Koje je vozilo najbrže, a koje najsporije?',
    ],
    links: 'Priroda i društvo, predškolci i 1. razred: promet i prijevozna sredstva.',
    related: ['coloringTraffic', 'coloringCars', 'coloringConstruction'],
  },
  coloringConstruction: {
    learn:
      'Dijete boja velika vozila s gradilišta: bager koji kopa, kamion kiper pun pijeska i visoku dizalicu. Uči čemu služi koji stroj i nove riječi za stvari koje viđa na ulici.',
    classroom:
      'Djeca koja vole strojeve rado pričaju, pa ih pustite da objasne što radi bager, a što dizalica. Ako je u blizini gradilište, promatrajte ga sa sigurne udaljenosti. Uz bojanku razgovarajte i o tome zašto se djeca ne igraju na gradilištu. Starijoj djeci: poredajte strojeve redom kojim rade kada se gradi kuća. Kod kuće dijete može od kocaka ili kartonskih kutija napraviti svoje gradilište i pokazati što radi koji stroj.',
    talk: [
      'Što radi bager?',
      'Što prevozi kiper?',
      'Zašto je gradilište opasno za igru?',
      'Što bi ti sagradio da imaš dizalicu?',
    ],
    links: 'Priroda i društvo, predškolci i 1. razred: zanimanja i strojevi.',
    related: ['coloringCars', 'coloringTools', 'coloringVehicles'],
  },
  coloringDino: {
    learn:
      'Dijete boja dinosaura dugog vrata, triceratopsa i bebu koja izlazi iz jajeta. Uči da su dinosauri živjeli davno, prije ljudi, i da o njima znamo po kostima i otiscima koje su znanstvenici pronašli.',
    classroom:
      'Mala djeca često znaju mnogo imena dinosaura, pa ih pustite da budu „stručnjaci“ i ispričaju što znaju. Nakon bojanja razgovarajte kako znamo da su postojali. Pitajte što je beba dinosaura i kako je izgledalo jaje. Starijima kratka rečenica o omiljenom dinosauru. Kod kuće potražite zajedno knjigu o dinosaurima u knjižnici ili posjetite muzej ako je u blizini.',
    talk: [
      'Kako znamo da su dinosauri postojali?',
      'Što jede dinosaur dugog vrata?',
      'Koji ti je dinosaur najdraži?',
      'Kako bi izgledao svijet da dinosauri i danas žive?',
    ],
    links: 'Priroda i društvo, predškolci i 1. – 2. razred: prošlost i živi svijet.',
    related: ['coloringWildAnimals', 'coloringCastle', 'coloringSpace'],
  },
  coloringCastle: {
    learn:
      'Dvorac s kulama i zastavicama, veseli zmaj s cvjetićem i duga na nebu vode dijete u svijet bajke. Uz bojanje dijete prepričava bajke koje zna ili smišlja svoju, s početkom, zapletom i krajem. Vježba i govor, jer opisuje likove i mjesto radnje.',
    classroom:
      'Iskoristite bojanku nakon čitanja bajke. Neka djeca kažu tko bi mogao živjeti u dvorcu i zašto je zmaj ovdje veseo, a ne strašan. Zajedno smislite bajku u kojoj se pojavljuju dvorac, zmaj i duga. Djeca koja pišu mogu zapisati prvu rečenicu: „Nekoć davno…“ Kod kuće pročitajte zajedno bajku prije spavanja, a sutradan neka dijete uz bojanku ispriča što se događalo, svojim riječima. Može i promijeniti kraj priče.',
    talk: [
      'Tko živi u ovom dvorcu?',
      'Zašto je zmaj veseo?',
      'Koju bajku najviše voliš?',
      'Kako bi se zvao zmaj iz tvoje bajke?',
    ],
    links: 'Hrvatski jezik, predškolci i 1. – 2. razred: bajka i pričanje.',
    related: ['coloringSubmarine', 'coloringPirates', 'coloringDino'],
  },
  coloringSpace: {
    learn:
      'Dijete boja astronauta koji lebdi u svemiru, raketu, planete s prstenom i prijateljskog izvanzemaljca. Bojanka otvara prva pitanja o svemiru: što su planeti, zašto astronaut lebdi i kako raketa leti.',
    classroom:
      'Prije bojanja pitajte što djeca znaju o svemiru i zapišite njihova pitanja. Nakon bojanja potražite odgovore na dva-tri pitanja u knjizi ili enciklopediji. Planet s prstenom je Saturn, pa ga možete pokazati na slici Sunčeva sustava. Bojanka je dobra i kao nagrada nakon teme o Zemlji i Suncu. Kod kuće navečer pogledajte zajedno nebo: Mjesec, zvijezde, a ponekad i sjajan planet. Dijete može nacrtati što je vidjelo.',
    talk: [
      'Zašto astronaut lebdi?',
      'Kako se zove planet na kojem živimo?',
      'Što bi ponio na put u svemir?',
      'Koji bi planet volio posjetiti i zašto?',
    ],
    links: 'Priroda i društvo, predškolci i 1. – 3. razred: Zemlja i svemir.',
    related: ['coloringRobot', 'coloringEarth', 'coloringScenes'],
  },
  coloringProfessions: {
    learn:
      'Dijete upoznaje tri zanimanja: vatrogasca sa šmrkom, liječnika sa stetoskopom i kuhara s kapom. Uči što tko radi, što mu treba za posao i kako svako zanimanje pomaže drugim ljudima.',
    classroom:
      'Nakon bojanja neka djeca kažu čime se bave njihovi roditelji ili bake i djedovi. Igrajte igru pogađanja: jedno dijete pokazuje što radi, ostali pogađaju zanimanje. Stariji mogu nacrtati sebe u zanimanju kojim bi se voljeli baviti. Ako je moguće, pozovite roditelja da kratko ispriča o svom poslu. Kod kuće roditelji mogu djetetu ispričati čime se bave, što rade tijekom dana i što im treba za posao.',
    talk: [
      'Što radi vatrogasac?',
      'Čemu služi stetoskop?',
      'Što bi ti volio biti kad odrasteš?',
      'Kojim se poslom bave tvoji roditelji ili bake i djedovi?',
    ],
    links: 'Priroda i društvo, predškolci i 1. – 2. razred: zanimanja ljudi.',
    related: ['coloringClassroom', 'coloringTools', 'coloringCars'],
  },
  coloringSports: {
    learn:
      'Dijete boja djevojčicu na biciklu, dječaka s nogometnom loptom, vijaču i pehar. Razgovara o sportovima koje voli, o kretanju kao dijelu zdravog života i o tome da je u igri važno i pobijediti i izgubiti pošteno.',
    classroom:
      'Bojanka je dobra nakon sata tjelesne i zdravstvene kulture ili kao uvod u temu zdravlja. Neka djeca kažu koji sport treniraju ili bi voljela trenirati. Razgovarajte što znači poštena igra i kako se čestita protivniku. Stariji mogu napraviti grafikon omiljenih sportova u razredu. Kod kuće dijete s roditeljem može odabrati jednu sportsku aktivnost za vikend: šetnju, vožnju bicikla ili igru loptom.',
    talk: [
      'Koji sport voliš igrati?',
      'Zašto je kretanje važno za zdravlje?',
      'Kako se ponašaš kada izgubiš utakmicu?',
      'Koliko igrača ima jedna nogometna momčad na terenu?',
    ],
    links: 'Tjelesna i zdravstvena kultura te priroda i društvo, predškolci i 1. – 2. razred: sport i zdravlje.',
    related: ['coloringBasketball', 'coloringBicycle', 'coloringFood'],
  },
  coloringMusic: {
    learn:
      'Dijete upoznaje glazbala: gitaru, klavir i bubanj, i note koje lebde u zraku. Imenuje glazbala, pokazuje kako se na kojem svira i uči ih razlikovati po zvuku. Uči i da glazba nastaje od ritma, a note su njezin zapis.',
    classroom:
      'Uz bojanku pustite kratke snimke svakog glazbala i neka djeca pogode koje svira. Zatim neka pokretom pokažu kako se svira gitara, a kako bubanj. Bojanka se lijepo uklapa u glazbenu kulturu i pripremu priredbe. Djeca koja sviraju neko glazbalo mogu ga donijeti i pokazati. Kod kuće napravite glazbala od svakodnevnih stvari: lonac je bubanj, kutija s gumicama gitara. Dijete svira, a vi pogađate glazbalo.',
    talk: [
      'Na kojem se glazbalu svira gudalom?',
      'Koje glazbalo ima tipke?',
      'Koje bi glazbalo volio svirati?',
      'Koje glazbalo svira najglasnije, a koje najtiše?',
    ],
    links: 'Glazbena kultura, predškolci i 1. – 2. razred: glazbala.',
    related: ['coloringCircus', 'coloringFair', 'coloringSports'],
  },
  coloringBakery: {
    learn:
      'Torta sa svjećicama, krafna s posipom i kolačić s trešnjom čine veselu bojanku za proslave. Dijete bira boje po svom ukusu i uči riječi za slatkiše, a uz bojanje može brojati svjećice i ukrase. Usput može prebrojati svjećice i katove torte.',
    classroom:
      'Bojanka je dobra za rođendane u vrtiću ili razredu: slavljenik dobiva svoju, a ostali je boje kao čestitku. Pitajte koliko svjećica treba staviti na tortu za njihov rođendan. Uz bojanku zdrave hrane možete razgovarati o tome kada jedemo slatkiše. Stariji mogu napisati čestitku ispod slike. Kod kuće dijete može pomoći u pravljenju kolača: odmjeriti sastojke, prebrojati jaja i ukrasiti kolač, a zatim ga nacrtati.',
    talk: [
      'Koliko će svjećica biti na tvojoj sljedećoj torti?',
      'Koji kolač najviše voliš?',
      'Kada jedemo slatkiše?',
      'Što bi ti pripremio za proslavu u razredu?',
    ],
    links: 'Predškolci i 1. razred: proslave, brojanje i zdrava prehrana.',
    related: ['coloringFood', 'coloringPizza', 'coloringFamily'],
  },
  coloringLatin: {
    learn:
      'Dijete boja šuplja velika i mala slova abecede i sličicu uz svako slovo, a zatim na crti prelazi preko sivih slova i piše ih samostalno. Tako povezuje oblik slova, glas i riječ te vježba pisanje.',
    classroom:
      'Ne dajte sva slova odjednom: svaki dan jedno ili dva, uz slovo koje obrađujete. Neka dijete prvo izgovori ime sličice i istakne prvi glas, pa tek onda boja. Obojena slova možete izrezati i napraviti abecedu na zidu ili malu knjigu slova za svako dijete. Djeci kojoj je teško pisanje na crti može ostati za sljedeći dan.',
    talk: [
      'Koja riječ počinje ovim slovom?',
      'Kako izgleda malo, a kako veliko slovo?',
      'Koje je slovo prvo u tvom imenu?',
    ],
    links: 'Hrvatski jezik, predškolci i 1. razred: početno čitanje i pisanje.',
    related: ['latin', 'initialLetterLatin', 'letterMatchLatin'],
  },
  coloringCyrillic: {
    learn:
      'Dijete boja šuplja slova azbuke i sličicu uz svako slovo, čita riječ i vježba pisanje na crti. Upoznaje oblik ćiriličnih slova i povezuje svako slovo s glasom i prvom riječi.',
    classroom:
      'List je namijenjen djeci koja ćirilicu uče kao drugo pismo, kada već sigurno čitaju latinicom. Uvodite slovo po slovo. Prvo zajedno pročitajte riječ uz sličicu, pa neka djeca boje. Posebno istaknite slova kojih nema u latinici i ona koja nalikuju latiničnima, a čitaju se drukčije. Obojena slova mogu postati zidna azbuka ili mala knjiga slova. Kod kuće dijete može pronaći ćirilična slova na natpisima i u knjigama i pročitati ih.',
    talk: [
      'Koja riječ počinje ovim slovom?',
      'Koje ćirilično slovo nalikuje latiničnom, a čita se drukčije?',
      'Kako se ćirilicom piše prvo slovo tvog imena?',
    ],
    links: 'Ćirilica kao drugo pismo: slova i prve riječi.',
    related: ['cyrillic', 'initialLetterCyrillic', 'letterMatchCyrillic'],
  },
  colorByNumber: {
    learn:
      'Dijete čita broj u svakom polju, u legendi pronalazi boju i boja. Istodobno prepoznaje brojeve od 1 do 6, prati pravilo i vježba preciznost, a na kraju se pojavi cijela slika kao nagrada.',
    classroom:
      'Prije bojanja provjerite prepoznaju li djeca brojeve u legendi i imaju li sve boje. Mlađoj djeci savjetujte da boje jednu po jednu boju: prvo sva polja s brojem 1, pa 2. Tako lakše prate pravilo. Starijoj djeci: neka sama nacrtaju jednostavnu sliku i podijele je na polja s brojevima za prijatelja. Kod kuće roditelj može s djetetom provjeriti broj prije nego što počne bojati novu boju.',
    talk: [
      'Koja boja pripada broju 4?',
      'Što si primijetio dok si bojao?',
      'Kako bi ti napravio bojanku po brojevima?',
    ],
    links: 'Matematika i likovna kultura, predškolci i 1. razred: brojevi do 6.',
    related: ['colors', 'count', 'coloringNumbers'],
  },
  coloringScenes: {
    learn:
      'Velika bojanka s više prizora: priroda sa životinjama, raketa s planetima i morski svijet. Za duže, mirne aktivnosti, kada dijete želi bojati više od jedne slike i usput pričati o svakom prizoru.',
    classroom:
      'Dobra je za produženi boravak, kišne dane ili put, kada treba aktivnost za duže vrijeme. Djeca mogu bojati jedan prizor dnevno. Nakon svakog pitajte što se na njemu događa i neka dijete smisli naslov. Starijoj djeci: napiši tri rečenice o prizoru koji ti se najviše sviđa. Kod kuće bojanka je dobra za kišne dane: dijete boja jedan prizor, a navečer roditelju ispriča što je na njemu. Prizori se ne moraju bojati redom.',
    talk: [
      'Koji ti je prizor najljepši?',
      'Što se događa na slici s morem?',
      'Kakav bi naslov dao ovoj slici?',
    ],
    links: 'Predškolci i 1. razred: likovna kultura i pričanje prema slikama.',
    related: ['coloringSpace', 'coloringUnderwater', 'coloringAnimals'],
  },
  coloringCircus: {
    learn:
      'Dijete boja cirkuski šator sa zastavicama, slončića na lopti, zeca u mađioničarskom šeširu i klauna s balonima. Raznovrsni detalji vježbaju strpljenje, preciznost i odabir boja za veseli prizor. Uz bojanje broji balone i zastavice.',
    classroom:
      'Prije bojanja pitajte tko je bio u cirkusu ili na predstavi i što je vidio. Nakon bojanja neka djeca prebroje balone i zastavice. Može se povezati s pričom ili predstavom u vrtiću: djeca biraju ulogu sa slike i pokazuju je. Mlađoj djeci predložite da boje jedan lik dnevno. Kod kuće dijete može od kutije napraviti cirkuski šator, a od igračaka izvođače, i prirediti malu predstavu za obitelj.',
    talk: [
      'Što radi klaun?',
      'Kako slon može stajati na lopti?',
      'Što bi ti izveo na predstavi?',
      'Koliko balona drži klaun na slici?',
    ],
    links: 'Predškolci i 1. – 2. razred: likovna kultura, pričanje i brojanje.',
    related: ['coloringFair', 'coloringMusic', 'coloringBakery'],
  },
  coloringJungle: {
    learn:
      'Tropska prašuma s tukanom velikog kljuna, šarenim papigom arom, orhidejama, lijanama i leptirićem. Dijete upoznaje toplu i vlažnu šumu daleko od nas i životinje jarkih boja.',
    classroom:
      'Prije bojanja pokažite na globusu gdje rastu tropske šume. Pitajte zašto mislite da su papige tako šarene. Djeca mogu pokušati obojiti papigu sa što više boja, a tukana kao na pravoj fotografiji. Uz bojanku safari djeca mogu usporediti savanu i prašumu. Kod kuće pogledajte zajedno slike prašume u knjizi ili kratak film o papigama i tukanima. Dijete može nacrtati svoju životinju iz prašume i smisliti joj ime, pa ispričati gdje živi i što jede.',
    talk: [
      'Kakvo je vrijeme u prašumi?',
      'Čemu tukanu služi veliki kljun?',
      'Koje boje ima papiga?',
      'Po čemu se prašuma razlikuje od naše šume?',
    ],
    links: 'Priroda i društvo, 1. – 3. razred: biljke i životinje različitih krajeva.',
    related: ['coloringSafari', 'coloringWildAnimals', 'coloringInsects'],
  },
  coloringRobot: {
    learn:
      'Dijete boja retro robota s antenicom i ekranom na prsima, malog drona pomagača, zvijezde i Saturn. Robot je sastavljen od pravokutnika i krugova, pa dijete usput prepoznaje geometrijske oblike i uredno boja manja polja.',
    classroom:
      'Nakon bojanja neka djeca prebroje koliko krugova i pravokutnika ima robot. Zatim neka izmisle što njihov robot zna raditi i kako se zove. Bojanka je dobar povod za razgovor o tome što su strojevi i roboti i kako nam pomažu. Stariji mogu nacrtati svog robota od geometrijskih likova. Kod kuće dijete može od kutija i čepova napraviti svog robota i dati mu ime, a zatim ga nacrtati.',
    talk: [
      'Što bi tvoj robot radio?',
      'Koje oblike vidiš na robotu?',
      'Gdje ljudi danas koriste robote?',
      'Kako bi se zvao tvoj robot?',
    ],
    links: 'Matematika (geometrijski likovi) i tehnika, predškolci i 1. – 2. razred.',
    related: ['coloringSpace', 'shapes', 'mathGeometry'],
  },
  coloringGarden: {
    learn:
      'Dijete boja strašilo sa slamnatim šeširom, gredicu s mrkvama i bundevom, suncokret i kantu za zalijevanje. Uči što raste u vrtu, što biljkama treba da rastu i zašto strašilo stoji u vrtu.',
    classroom:
      'Uz bojanku posadite s djecom sjeme graška ili graha u čaši i pratite ga nekoliko tjedana. Pitajte što biljci treba: voda, svjetlost, zemlja. Bojanka odgovara proljeću, kada se sadi, i jeseni, kada se bere. Djeca mogu nabrojati povrće koje jedu, a koje raste u zemlji. Kod kuće dijete može pomoći u vrtu ili na balkonu: zaliti biljku, posaditi sjemenke ili ubrati povrće, uz razgovor što biljci treba.',
    talk: [
      'Što treba biljci da raste?',
      'Zašto u vrtu stoji strašilo?',
      'Koje povrće raste ispod zemlje?',
      'Koje povrće najviše voliš jesti?',
    ],
    links: 'Priroda i društvo, predškolci i 1. – 2. razred: biljke i povrće.',
    related: ['coloringFruitVeg', 'coloringFlowers', 'coloringSpring'],
  },
  coloringPirates: {
    learn:
      'Morska pustolovina: jedrenjak s razapetim jedrima, pusti otok s palmom, galebovi i otvorena škrinja s blagom. Bojanka potiče maštu i pričanje priče, a dijete usput uči riječi vezane uz more i plovidbu.',
    classroom:
      'Nakon bojanja neka djeca u paru smisle priču o putovanju jedrenjaka do otoka. Mlađima je dovoljno da kažu tko plovi i što će naći. Stariji mogu nacrtati kartu blaga sa strelicama i oznakama strana svijeta. Bojanka je dobra i uz bojanku podmornice, za veliku priču o moru. Kod kuće roditelj može sakriti „blago“ u stanu i nacrtati jednostavnu kartu sa strelicama, a dijete ga traži.',
    talk: [
      'Kamo plovi jedrenjak?',
      'Što je u škrinji s blagom?',
      'Kako bi nacrtao kartu do blaga?',
      'Što bi ti ponio na putovanje jedrenjakom?',
    ],
    links: 'Hrvatski jezik (pričanje) i priroda i društvo (snalaženje u prostoru), predškolci i 1. – 3. razred.',
    related: ['coloringSubmarine', 'coloringUnderwater', 'coloringCastle'],
  },
  coloringFair: {
    learn:
      'Zabavni park s panoramskim kotačem, vrtuljkom s konjićima i štandom sa šećernom vunom i balonima. Sitniji detalji vježbaju kontrolu olovke i kombiniranje boja, a prizor otvara razgovor o igri i druženju.',
    classroom:
      'Prije bojanja neka djeca ispričaju gdje su bila na vrtuljku ili u zabavnom parku. Nakon bojanja prebrojite kabine na kotaču i konjiće na vrtuljku. Djeci koja brzo gube strpljenje predložite da danas oboje kotač, a sutra vrtuljak. Stariji mogu napisati što bi prvo isprobali u parku. Kod kuće dijete može nacrtati svoj vrtuljak ili kotač i smisliti ime za zabavni park, a zatim ispričati što se u njemu događa.',
    talk: [
      'Na što bi prvo sjeo u zabavnom parku?',
      'Koliko kabina ima kotač?',
      'Kako se ponašamo dok čekamo u redu?',
      'Kojim si bojama obojio vrtuljak?',
    ],
    links: 'Predškolci i 1. – 2. razred: likovna kultura, brojanje i pričanje.',
    related: ['coloringCircus', 'coloringMusic', 'coloringBakery'],
  },
  timeSequence: {
    learn:
      'Dijete promatra sličice u retku i upisuje 1, 2, 3 i 4 prema tome što se dogodilo prvo, a što poslije. Razvija osjećaj za vrijeme, uzrok i posljedicu i priprema se za prepričavanje.',
    classroom:
      'Prvi redak riješite zajedno, naglas: „Prvo… zatim… na kraju…“. Djeca zatim samostalno rade ostale retke i boje sličice. Poslije neka svako dijete ispriča jedan redak cijelom rečenicom. Sličice možete i izrezati i dati djeci da ih slože na klupi, pa tek onda upišu brojeve. Kod kuće dijete može poredati fotografije s izleta ili rođendana redom i ispričati što se dogodilo prvo, a što na kraju.',
    talk: [
      'Što se dogodilo prvo?',
      'Što bi se dogodilo nakon posljednje sličice?',
      'Što radiš prvo kada ujutro ustaneš?',
    ],
    links: 'Hrvatski jezik te priroda i društvo, predškolci i 1. razred: redoslijed događaja.',
    related: ['timeRoutine', 'timeDayParts', 'timeWeek'],
  },
  timeRoutine: {
    learn:
      'Dijete boja svoj dan od buđenja do spavanja i na satu pored svake sličice crta kazaljke. Povezuje vrijeme na satu s onim što radi tijekom dana i uči da dan ima ustaljen redoslijed.',
    classroom:
      'Prije lista neka djeca redom ispričaju svoj jučerašnji dan. Djeci koja još ne znaju sat dovoljno je da boje i poredaju sličice, a sat crtaju uz pomoć. Usporedite rutine u razredu: tko ustaje ranije, tko ranije ide spavati. Kod kuće list može poslužiti kao plan jutra. Može visjeti na hladnjaku: dijete samo provjerava što je sljedeće i pomiče magnet. Razgovarajte i o tome zašto je dobro ići na spavanje uvijek u isto vrijeme.',
    talk: [
      'U koliko se sati budiš?',
      'Što radiš nakon ručka?',
      'Zašto je važno dovoljno spavati?',
    ],
    links: 'Priroda i društvo i matematika, predškolci i 1. razred: dnevni ritam i sat.',
    related: ['timeDayParts', 'timeClock', 'timeSequence'],
  },
  timeDaysOrder: {
    learn:
      'Dijete upisuje dan prije i poslije zadanog dana, nadopunjava mjesece koji nedostaju i spaja mjesece s godišnjim dobima. Uvježbava redoslijed dana i mjeseci i vezu mjeseci s godišnjim dobima.',
    classroom:
      'Prije lista zborno izgovorite dane i mjesece redom. Pitajte koji je dan bio jučer, a koji će biti sutra. Djeci kojoj je teško ostavite kalendar ili traku s danima na klupi. Brži učenici mogu sami smisliti zadatke za prijatelja: „Koji dan dolazi nakon srijede?“ Kod kuće dijete može svako jutro reći koji je dan danas, koji je bio jučer i koji će biti sutra, a jednom tjedno i koji je mjesec. Trake s danima mogu ostati na zidu učionice.',
    talk: [
      'Koji dan dolazi nakon petka?',
      'Koji je mjesec prije svibnja?',
      'U kojem je godišnjem dobu prosinac?',
    ],
    links: 'Priroda i društvo i matematika, 1. i 2. razred: dani i mjeseci.',
    related: ['timeWeek', 'timeYear', 'timeCalendar'],
  },
  coloringPuppies: {
    learn:
      'Kroz devet slika sa štencima dijete razgovara o igri, odmoru, higijeni, prijateljstvu i sigurnosti: štene spava u košari, kupa se posebnim šamponom, šeta po kiši i nosi kacigu na skejtbordu. Pitanja ispod slika vježbaju govor i maštu, na primjer da štenetu smisli ime.',
    classroom:
      'Svaka stranica je zaseban zadatak, pa bojanka može trajati cijeli tjedan. Pitanje ispod slike pročitajte naglas prije bojanja i pustite dijete da odgovori cijelom rečenicom. Stranica s psom i mačkom otvara razgovor o prijateljstvu, a stranica s kacigom o sigurnosti. Obojene stranice mogu se uvezati u malu knjigu.',
    talk: [
      'Kako bi nazvao ovo štene?',
      'Što nosiš kada voziš bicikl ili role?',
      'Tko je tvoj najbolji prijatelj?',
    ],
    links: 'Predškolci i 1. razred: priroda i društvo (životinje, prijateljstvo) i govor.',
    related: ['coloringPets', 'coloringBunnies', 'coloringForestAnimals'],
  },
  coloringBunnies: {
    learn:
      'Devet slika sa zečićima u košari, ispod duge, u vrtu, u utrci s kornjačom, na livadi i s obitelji. Zadaci ispod slika vježbaju brojanje i redoslijed boja duge, a stranica s utrkom podsjeća na basnu o zecu i kornjači.',
    classroom:
      'Prije stranice s utrkom ispričajte ili pročitajte basnu o zecu i kornjači i pitajte što nas uči. Na stranici s dugom neka djeca izgovore boje redom prije bojanja. Bojanka je lijepa za proljeće i Uskrs, a stranice se mogu dijeliti jedna po jedna. Djeca koja prije završe mogu nacrtati zečiću prijatelja.',
    talk: [
      'Zašto je kornjača pobijedila zeca?',
      'Koje su boje duge redom?',
      'Što jede zec?',
    ],
    links: 'Predškolci i 1. razred: priroda i društvo (proljeće, životinje), hrvatski jezik (basna).',
    related: ['coloringPuppies', 'coloringSpring', 'coloringForestAnimals'],
  },
  coloringCars: {
    learn:
      'Devet stranica s vozilima: trkaći automobil, vatrogasno vozilo, policijski automobil, školski autobus, bager, kiper, traktor i terenac. Uz bojanje dijete uči čemu služi koje vozilo i brojeve za hitne slučajeve: policija 192, vatrogasci 193.',
    classroom:
      'Na stranicama s vatrogasnim i policijskim vozilom zastanite i ponovite s djecom brojeve za hitne slučajeve i kada se zovu. Neka djeca kažu kojim vozilom dolaze u školu ili vrtić. Zadaci s brojanjem i traženjem detalja odgovaraju mlađoj djeci. Starijima: razvrstajte vozila na ona koja prevoze ljude i ona koja rade teške poslove.',
    talk: [
      'Koji broj zovemo kada gori?',
      'Čemu služi traktor?',
      'Kojim vozilom ideš u vrtić ili školu?',
    ],
    links: 'Priroda i društvo, predškolci i 1. razred: promet, zanimanja i sigurnost.',
    related: ['coloringVehicles', 'coloringConstruction', 'coloringTraffic'],
  },
  coloringFruitVeg: {
    learn:
      'Nasmijano voće i povrće na devet stranica: jabuka i kruška, jagoda i trešnje, banana i grožđe, lubenica, rajčica i paprika, mrkva i bundeva, brokula i kupus, krastavac i grašak. Dijete imenuje voće i povrće, broji ga i razgovara o zdravoj prehrani.',
    classroom:
      'Uz bojanku donesite nekoliko pravih plodova i neka djeca pogode koji je na kojoj stranici. Razvrstajte zajedno što je voće, a što povrće, i što raste na drvetu, a što u zemlji. Zadatke s brojanjem ispod slika neka djeca rade naglas. Bojanka se lijepo uklapa u tjedan zdrave prehrane.',
    talk: [
      'Koje voće raste na drvetu?',
      'Koje povrće jedeš najčešće?',
      'Koliko trešanja vidiš na slici?',
    ],
    links: 'Priroda i društvo, predškolci i 1. – 2. razred: zdrava prehrana i biljke.',
    related: ['coloringFood', 'coloringGarden', 'coloringPizza'],
  },
  coloringLeaves: {
    learn:
      'Devet stranica o lišću: listovi hrasta, javora, breze, ginka i palme, veliki list sa žilicama, jesenska šumska staza i životinje uz lišće. Dijete uči da svako drvo ima list drukčijeg oblika i promatra žilice kroz koje list dobiva vodu.',
    classroom:
      'Najbolje uz šetnju: djeca skupe nekoliko listova i uspoređuju ih sa slikama. Veliki list sa žilicama traži strpljenje, pa je dobar za stariju djecu ili za bojanje u više dana. Listove možete i otiskivati bojom na papir. Bojanka prati jesen i sate o biljkama.',
    talk: [
      'Po čemu se list hrasta razlikuje od lista javora?',
      'Čemu služe žilice na listu?',
      'Zašto lišće u jesen mijenja boju?',
    ],
    links: 'Priroda i društvo i likovna kultura, predškolci i 1. – 3. razred: biljke i jesen.',
    related: ['coloringAutumn', 'coloringForestAnimals', 'coloringFlowers'],
  },
  coloringNumbers: {
    learn:
      'Brojevi od 0 do 9 kao veseli likovi, svaki s nečim što se može prebrojati ili nadopuniti. Zadaci ispod slika (prebroji, nacrtaj još, pokaži prstima) povezuju oblik broja s količinom.',
    classroom:
      'Uvodite jedan broj dnevno, uz brojanje stvarnih predmeta u učionici. Neka dijete prvo pokaže broj prstima, pa tek onda boja. Obojene stranice možete objesiti redom kao brojevnu traku. Djeci koja već znaju brojeve dodajte zadatak da nacrtaju jedan predmet više od broja na stranici. Kod kuće pronađite zajedno brojeve na satu, kalendaru i daljinskom upravljaču.',
    talk: [
      'Pokaži prstima broj 7.',
      'Što si prebrojao na ovoj slici?',
      'Koji je broj prije pet, a koji poslije?',
    ],
    links: 'Matematika, predškolci i 1. razred: brojevi do 10.',
    related: ['numbers', 'count', 'quantity', 'colorByNumber'],
  },
  coloringBasketball: {
    learn:
      'Sedam stranica o košarci: šut na koš, vođenje lopte, početak utakmice, zakucavanje, slavlje, navijačice i pehar. Dijete uči riječi iz igre, broji i traži detalje, a pitanja otvaraju razgovor o momčadi i poštenoj igri.',
    classroom:
      'Bojanka je dobra uz sat tjelesne i zdravstvene kulture s loptom ili uz veliku utakmicu o kojoj djeca pričaju. Pitajte što znači igrati u momčadi i kako se ponašamo kada izgubimo. Stranica s peharom dobra je nagrada na kraju tjedna. Djeca koja treniraju mogu ostalima objasniti pravila. Kod kuće dijete može brojati koliko puta zaredom odbije loptu o pod.',
    talk: [
      'Što znači igrati pošteno?',
      'Koliko je igrača jedne momčadi na terenu?',
      'Što radiš kada tvoja momčad izgubi?',
    ],
    links: 'Tjelesna i zdravstvena kultura te priroda i društvo, predškolci i 1. – 3. razred: sport i suradnja.',
    related: ['coloringSports', 'coloringBicycle', 'coloringFamily'],
  },
  coloringSummerDays: {
    learn:
      'Sedam ljetnih prizora: sunce s naočalama, plaža, bazen, sladoled, dvorac od pijeska, kampiranje i štand s limunadom. Dijete razgovara o ljetu, odmoru i čuvanju od sunca, a zadaci ispod slika vježbaju govor i brojanje.',
    classroom:
      'Podijelite bojanku posljednji tjedan nastave, kao mirnu aktivnost, ili je dajte za ljetne praznike, po jednu stranicu tjedno. Stranica s limunadom otvara razgovor o tome koliko vode treba piti kada je vruće. Početkom rujna djeca mogu donijeti obojene stranice i ispričati svoje ljeto. Kod kuće dijete može bojati jednu stranicu tjedno, kao ljetni dnevnik.',
    talk: [
      'Kako se čuvaš od sunca?',
      'Što bi prodavao na svom štandu?',
      'Što ti je bilo najljepše ovog ljeta?',
    ],
    links: 'Predškolci i 1. – 2. razred: priroda i društvo (ljeto, zdravlje) i govor.',
    related: ['coloringSummer', 'coloringSeasons', 'coloringWeather'],
  },
  coloringFamily: {
    learn:
      'Sedam stranica o obitelji: društvena igra, ručak, šetnja, filmska večer, pravljenje kolača, piknik i polazak u školu. Pitanja ispod slika potiču dijete da priča o svojoj obitelji i zajedničkom vremenu.',
    classroom:
      'Bojanka prati temu „Moja obitelj“. Budite obzirni: obitelji su različite, pa pitanja postavljajte otvoreno („s kim voliš…“). Neka djeca odaberu stranicu koja najviše nalikuje nečemu što rade kod kuće. Roditeljima je možete poslati kao ideju za zajedničku aktivnost vikendom. Kod kuće dijete može na poleđini nacrtati svoju obitelj i reći tko je tko.',
    talk: [
      'Što voliš raditi sa svojom obitelji?',
      'Koju igru igrate zajedno?',
      'Tko ti je pomogao kada si prvi put išao u školu?',
    ],
    links: 'Priroda i društvo i sat razrednika, predškolci i 1. razred: obitelj.',
    related: ['coloringFathersDay', 'coloringManners', 'coloringFeelings'],
  },
  coloringFathersDay: {
    learn:
      'Sedam stranica o trenucima s tatom: transparent „Volimo tatu“, igra loptom, priča za laku noć, vožnja bicikla, nošenje na ramenima, gradnja kućice na drvetu i pecanje. Dijete kroz bojanje i razgovor izražava zahvalnost.',
    classroom:
      'Bojanka može poslužiti kao poklon za Dan očeva: dijete oboji stranicu i ispod napiše ili izgovori poruku. Djeca koja nemaju tatu blizu mogu bojati za djeda, ujaka ili drugu dragu osobu; recite to unaprijed. Pitanja ispod slika potiču dijete da ispriča svoju uspomenu. Kod kuće dijete može obojenu stranicu pokloniti tati ili djedu, uz poruku koju samo napiše ili izgovori.',
    talk: [
      'Što najviše voliš raditi s tatom?',
      'Koju priču za laku noć voliš?',
      'Što bi napisao na transparentu?',
    ],
    links: 'Predškolci i 1. razred: obitelj, izražavanje osjećaja.',
    related: ['coloringFamily', 'coloringBicycle', 'coloringFeelings'],
  },
  coloringEarth: {
    learn:
      'Sedam stranica o planetu Zemlji: Zemlja u svemiru, sadnja drveća, recikliranje, astronauti i djeca iz cijelog svijeta. Dijete uči da je Zemlja naš zajednički dom i što može učiniti da je čuva.',
    classroom:
      'Bojanka je prirodan izbor za Dan planeta Zemlje, 22. travnja. Uz stranicu o recikliranju napravite kutiju za papir u učionici, a uz stranicu o sadnji posadite biljku. Stranica s djecom iz cijelog svijeta otvara razgovor o drugim zemljama i jezicima. Na kraju neka svako dijete kaže jedno obećanje planetu. Kod kuće zajedno razvrstajte otpad jedan dan i prebrojite koliko je bilo papira, a koliko plastike.',
    talk: [
      'Što ti možeš učiniti za planet?',
      'Zašto sadimo drveće?',
      'Kako izgleda Zemlja iz svemira?',
    ],
    links: 'Priroda i društvo, predškolci i 1. – 3. razred: zaštita prirode.',
    related: ['coloringRecycle', 'coloringSpace', 'testNatureSociety'],
  },
  coloringBicycle: {
    learn:
      'Sedam stranica o biciklu: brdski bicikl, vožnja u parku, obiteljska vožnja, pomoćni kotači, utrka, starinski bicikl i sladoled na biciklu. Pitanja otvaraju razgovor o kacigi, pravilima i sigurnoj vožnji.',
    classroom:
      'Bojanka je dobra u proljeće, kada djeca ponovno izvode bicikle. Uz stranicu s pomoćnim kotačima pitajte tko je kako naučio voziti. Uz svaku stranicu pitajte gdje je kaciga i gdje se smije voziti. Stariji mogu nabrojati dijelove bicikla: pedale, lanac, kočnice, svjetlo, zvonce. Kod kuće prije svake vožnje dijete samo provjeri kacigu, kočnice i zvonce, kao pravi biciklist.',
    talk: [
      'Zašto nosimo kacigu?',
      'Gdje je sigurno voziti bicikl?',
      'Tko te naučio voziti?',
      'Koji ti dijelovi bicikla pomažu da staneš?',
    ],
    links: 'Priroda i društvo, predškolci i 1. – 2. razred: promet i sigurnost.',
    related: ['coloringTraffic', 'coloringSports', 'coloringFathersDay'],
  },
  coloringWeather: {
    learn:
      'Sedam stranica o vremenu: oluja, sunčan dan, kiša, vjetar, snijeg, igra po kiši i duga. Dijete uči riječi kojima opisujemo vrijeme i vezu između vremena i odjeće, a zadaci ispod slika vježbaju brojanje.',
    classroom:
      'Uz bojanku vodite vremenski kalendar: svako jutro dijete pogleda kroz prozor i nacrta simbol vremena. Pitajte što obučemo po kiši, a što po suncu. Stranica s dugom dobra je za razgovor o tome kada se duga pojavljuje. Bojanka prati temu godišnjih doba i vremenskih prilika. Kod kuće dijete može svako jutro pogledati kroz prozor i reći kakvo je vrijeme i što da obuče.',
    talk: [
      'Kakvo je vrijeme danas?',
      'Kada se pojavljuje duga?',
      'Što oblačiš kada pada kiša?',
    ],
    links: 'Priroda i društvo, predškolci i 1. – 2. razred: vrijeme i godišnja doba.',
    related: ['coloringSeasons', 'coloringWinter', 'coloringSummerDays'],
  },
  coloringManners: {
    learn:
      'Sedam stranica o lijepom ponašanju: briga o biljci, pomoć u dvorištu i kuhinji, pomoć starijima, red za stolom, čarobne riječi (oprosti, hvala, molim) i dijeljenje igračaka. Dijete uči lijepe navike i zašto drugima čine dobro.',
    classroom:
      'Svaka stranica može biti tema dana: danas vježbamo „hvala“, sutra dijeljenje. Uz pitanja ispod slika neka djeca ispričaju kada su nekome pomogla. Napravite razredni pano „Čarobne riječi“. Bojanka je dobra na početku godine, kada se dogovaraju pravila razreda. Kod kuće roditelj može navečer pitati kada je dijete danas reklo „hvala“ ili nekome pomoglo.',
    talk: [
      'Koje su čarobne riječi?',
      'Kome si danas pomogao?',
      'Kako se osjećaš kada netko podijeli igračku s tobom?',
    ],
    links: 'Sat razrednika te priroda i društvo, predškolci i 1. razred: ponašanje i suradnja.',
    related: ['coloringFeelings', 'coloringFamily', 'coloringHandWash'],
  },
  coloringTools: {
    learn:
      'Sedam stranica s alatima iz kuće i vrta: ključ i odvijač, kliješta, lopata i ašov, valjak za bojanje zidova, kolica, ručna pila i veseli čekić. Dijete uči nazive alata, čemu služe i da se alatom radi uz odrasle.',
    classroom:
      'Ako možete, donesite nekoliko pravih alata (bez oštrih) i neka djeca pogode koji je na kojoj stranici. Uz svaku stranicu pitajte tko u kući koristi taj alat. Posebno razgovarajte o sigurnosti: pila i kliješta nisu igračke. Bojanka se uklapa u temu zanimanja i pomaganja odraslima.',
    talk: [
      'Čemu služi odvijač?',
      'Koji alat koristimo u vrtu?',
      'Zašto se alatom radi uz odrasle?',
    ],
    links: 'Priroda i društvo i tehnika, predškolci i 1. razred: zanimanja i sigurnost.',
    related: ['coloringConstruction', 'coloringProfessions', 'coloringGarden'],
  },
  coloringFlowers: {
    learn:
      'Sedam stranica s cvijećem: ptičica na rascvjetanoj grani, cvjetna mandala, vaza, srce, košara, pčela iznad livade i cvjetni vijenac. Mandala i vijenac imaju mnogo sitnih detalja, pa vježbaju strpljenje i preciznost i kod starije djece.',
    classroom:
      'Mlađoj djeci dajte vazu ili košaru, a starijoj mandalu, koja može biti mirna aktivnost nakon zahtjevnog sata. Kod mandale predložite da boje simetrično, ista boja na istim mjestima. Stranice sa srcem i košarom mogu postati čestitka za Majčin dan. Uz stranicu s pčelom razgovarajte o oprašivanju. Kod kuće mandala je dobra mirna aktivnost prije spavanja.',
    talk: [
      'Koje cvijeće raste u tvom dvorištu?',
      'Zašto pčela leti od cvijeta do cvijeta?',
      'Kome bi poklonio ovu košaru cvijeća?',
    ],
    links: 'Likovna kultura te priroda i društvo, predškolci i 1. – 3. razred: biljke i proljeće.',
    related: ['coloringSpring', 'coloringInsects', 'coloringGarden'],
  },
  coloringInsects: {
    learn:
      'Sedam stranica o malim stanovnicima livade: pčelica, gusjenica, puž i leptir, leptir, bubamara, mrav i vretenca. Uz svaku sliku je zanimljivost ili pitanje, pa dijete uči kako ta mala bića žive i zašto su važna.',
    classroom:
      'Najbolje uz izlazak na livadu ili u dvorište s povećalom: djeca traže kukce sa slika, ali ih ne diraju. Pročitajte zanimljivost naglas prije bojanja. Stranica s gusjenicom i leptirom otvara razgovor o tome kako se gusjenica pretvara u leptira. Stariji mogu prebrojati noge kukca i provjeriti da ih ima šest. Kod kuće na prozoru ili u vrtu potražite bubamaru ili mrava i promatrajte ih bez diranja.',
    talk: [
      'Koliko nogu ima kukac?',
      'U što se pretvara gusjenica?',
      'Zašto ne treba gaziti mrave?',
    ],
    links: 'Priroda i društvo, predškolci i 1. – 3. razred: živi svijet livade.',
    related: ['coloringFlowers', 'coloringSpring', 'coloringJungle'],
  },
  coloringPizza: {
    learn:
      'Sedam stranica o pizzi: komad pizze, pizza na dasci i u kutiji, pizza majstor, djeca za stolom, veseli komad i sastojci. Zadaci vježbaju brojanje, a pizza je prirodan uvod u razgovor o hrani, sastojcima i dijeljenju na jednake dijelove.',
    classroom:
      'Uz stranicu sa sastojcima neka djeca kažu što stavljaju na svoju pizzu i što je od toga povrće. Pizzu podijeljenu na komade iskoristite za prvi razgovor o polovinama i četvrtinama. Stranica s djecom za stolom otvara razgovor o lijepom ponašanju za stolom. Bojanka je vesela i za rođendane. Kod kuće dijete može pomoći da se pizza podijeli na jednake dijelove.',
    talk: [
      'Što stavljaš na svoju pizzu?',
      'Kako pizzu podijeliti na četiri jednaka dijela?',
      'Kako se ponašamo za stolom?',
    ],
    links: 'Predškolci i 1. – 2. razred: zdrava prehrana, brojanje i uvod u razlomke.',
    related: ['coloringFood', 'coloringFruitVeg', 'mathFractions'],
  },
  mathHouses: {
    learn:
      'Broj na krovu kućice zbroj je dvaju brojeva na svakom katu, a dijete upisuje broj koji nedostaje. Tako uči sve načine na koje se broj može rastaviti na dva pribrojnika, na primjer 7 = 3 + 4 = 5 + 2, što je temelj brzog računanja do 10 i do 20.',
    classroom:
      'Prije lista rastavite broj žetonima: sedam žetona u dvije skupine, na sve moguće načine. Neka djeca primijete da se parovi ponavljaju obrnuto (3 i 4, 4 i 3). Kućice su dobre za svakodnevno zagrijavanje od pet minuta: jedna kućica dnevno. Bržim učenicima: napravi kućicu za broj 10 sa svim katovima. Kod kuće rastavljajte broj prstima obiju ruku.',
    talk: [
      'Na koliko načina možeš rastaviti broj 6?',
      'Koji broj s 3 daje 8?',
      'Zašto se na katovima parovi ponavljaju?',
    ],
    links: 'Matematika, 1. razred: rastavljanje brojeva, zbrajanje i oduzimanje do 10.',
    related: ['mathAdd10', 'mathMissing', 'mathPyramids', 'adding'],
  },
  mathMissing: {
    learn:
      'Dijete upisuje broj koji nedostaje da jednakost bude točna, na prvoj stranici do 10, a na drugoj do 20. Uči da zbrajanje i oduzimanje idu zajedno: ako je 4 + ? = 9, onda je ? = 9 − 4. Tako se priprema za jednadžbe u višim razredima.',
    classroom:
      'Prve zadatke riješite s vagom ili žetonima: lijevo i desno mora biti jednako. Pitajte kako možemo saznati koliko nedostaje. Djeci kojoj je teško dopustite da broje od manjeg broja do većeg na prste. Brži učenici mogu provjeriti svaki odgovor oduzimanjem i zapisati ga pored. Kod kuće postavljajte ovakva pitanja u igri: imaš četiri bombona, koliko ti još treba da imaš devet?',
    talk: [
      'Koliko nedostaje do 9 ako imaš 4?',
      'Kako možeš provjeriti svoj odgovor?',
      'Što znači znak jednakosti?',
      'Koliko nedostaje do 20 ako imaš 15?',
    ],
    links: 'Matematika, 1. razred: jednakosti i veza zbrajanja i oduzimanja.',
    related: ['mathHouses', 'mathAdd10', 'mathSub10', 'mathAddSub20'],
  },
  dots: {
    learn:
      'Dijete spaja točke redom, od 1 do posljednjeg broja, dok ne nastane slika, a zatim je boja. Vježba redoslijed brojeva, pažnju i precizan potez, a slika na kraju je nagrada koja motivira. Uči i da brojevi idu redom, bez preskakanja.',
    classroom:
      'Mlađoj djeci prvo pokažite kako se traži sljedeći broj: prstom, pa tek onda olovkom. Ako se dijete izgubi, neka broji naglas. Nakon crtanja pitajte što je nastalo i neka oboji sliku. Isti zadatak postoji i kao igra na stranici, pa dijete može vježbati i na ekranu. Kod kuće roditelj može nacrtati nekoliko točaka s brojevima na papiru, za jednostavan oblik poput kuće ili zvijezde, a dijete ih spaja.',
    talk: [
      'Koji broj dolazi nakon 9?',
      'Što je nastalo kada si spojio točke?',
      'Kojom ćeš bojom obojiti sliku?',
      'Koliko je točaka trebalo spojiti?',
    ],
    links: 'Matematika i grafomotorika, predškolci: redoslijed brojeva.',
    related: ['trace', 'maze', 'count', 'colorByNumber'],
  },
  maze: {
    learn:
      'Dijete olovkom vodi zeca kroz labirint do mrkve, bez prelaska preko ograde. Razvija planiranje unaprijed, pažnju i kontrolu olovke, jer mora gledati i nekoliko koraka naprijed.',
    classroom:
      'Savjetujte djetetu da prvo stazu prijeđe prstom i potraži slijepe ulice, pa tek onda olovkom. Pogreška nije problem: može se vratiti i pokušati drugim putem, ili raditi običnom olovkom i gumicom. Labirinti se mogu raditi i u paru, jedno vodi, drugo provjerava. Isti zadatak postoji i kao igra na stranici. Kod kuće roditelj može nacrtati jednostavan labirint na papiru ili kredom na pločniku, a dijete ga prođe olovkom ili nogama. Poslije dijete crta labirint za roditelja.',
    talk: [
      'Kako si pronašao pravi put?',
      'Što radiš kada dođeš do zida?',
      'Možeš li nacrtati svoj labirint?',
      'Koliko si se puta morao vratiti?',
    ],
    links: 'Predškolci i 1. razred: grafomotorika, pažnja i rješavanje problema.',
    related: ['trace', 'dots', 'differences', 'winterBreakPack'],
  },
  initialLetterCyrillic: {
    learn:
      'Dijete imenuje sličicu, čuje prvi glas i bira točno ćirilično slovo između tri ponuđena, pa ga piše na crti ispred ostatka riječi. Glasovnom analizom povezuje glas koji čuje s ćiriličnim slovom koje vidi.',
    classroom:
      'Prije lista igrajte usmenu igru: „Čujem riječ koja počinje glasom Ш“. Neka djeca naglas izgovore ime sličice i tek onda zaokruže slovo. Pazite na slova koja nalikuju latiničnima (Р, С, Н, В): dijete ih mora čitati kao ćirilična. Kao nastavak, dijete nacrta još jednu stvar koja počinje istim glasom. Kod kuće igrajte igru u autu ili šetnji: roditelj kaže glas, a dijete traži predmet koji počinje tim glasom. Djeca mogu raditi i u paru.',
    talk: [
      'Kojim glasom počinje riječ „шума“?',
      'Koje ćirilično slovo nalikuje latiničnom P?',
      'Smisli riječ koja počinje sa Ж.',
    ],
    links: 'Ćirilica kao drugo pismo: glasovna analiza.',
    related: ['cyrillic', 'syllablesCyrillic', 'letterMatchCyrillic'],
  },
  letterMatchLatin: {
    learn:
      'Dijete crtom spaja svako veliko slovo latinice s malim, a zatim dopisuje malo slovo pored velikog. Uvježbava parove slova, posebno one koji izgledaju različito (A i a, G i g, R i r).',
    classroom:
      'List je za uvježbavanje, kada su sva slova obrađena. Prvo neka djeca naglas pročitaju parove koje spoje. Slova koja se razlikuju po obliku istaknite na ploči. Djeci kojoj je teško dopustite da imaju abecedu na klupi. Bržima: napiši svoje ime velikim, pa malim slovima. Kod kuće dijete može tražiti velika i mala slova na kutijama, novinama i natpisima i pokazati parove.',
    talk: [
      'Koja mala slova izgledaju potpuno drukčije od velikih?',
      'Kada pišemo veliko slovo?',
      'Kako se piše tvoje ime velikim slovima?',
      'Koje veliko i malo slovo izgledaju gotovo isto?',
    ],
    links: 'Hrvatski jezik, 1. razred: velika i mala slova.',
    related: ['latin', 'initialLetterLatin', 'coloringLatin'],
  },
  letterMatchCyrillic: {
    learn:
      'Dijete crtom spaja svako veliko ćirilično slovo s malim i dopisuje malo slovo pored velikog. Uvježbava parove ćiriličnih slova, uključujući ona koja se pišu drukčije nego što nalikuju tiskanima.',
    classroom:
      'Dajte list kada su obrađena sva slova azbuke. Neka djeca naglas čitaju parove dok ih spajaju. Posebno pazite na slova koja postoje samo u ćirilici (Љ, Њ, Ћ, Ђ, Џ). List je koristan djeci koja ćirilicu uče kao drugo pismo, uz azbuku na klupi. Kod kuće dijete može pronaći ćirilična slova na natpisima i ambalaži i pokazati koje je veliko, a koje malo, pa napisati svoje ime ćirilicom. Djeca mogu raditi i u paru.',
    talk: [
      'Kojih ćiriličnih slova nema u latinici?',
      'Kako izgleda malo slovo Д?',
      'Napiši svoje ime ćirilicom.',
      'Koje je ćirilično slovo najteže zapamtiti?',
    ],
    links: 'Ćirilica kao drugo pismo: velika i mala slova.',
    related: ['cyrillic', 'initialLetterCyrillic', 'scriptBridge'],
  },
  syllablesCyrillic: {
    learn:
      'Dijete čita tablicu ćiriličnih slogova i spaja slogove u riječi. To je most između poznavanja slova i tečnog čitanja: dijete vježba povezati glasove u slog, a slogove u riječ, ćirilicom.',
    classroom:
      'Tablicu čitajte prvo zborno, pa pojedinačno. Zatim neka djeca spajaju slogove, izgovore riječ i tek onda je zapišu. Djetetu kojem je teško pokrijte dio tablice da vidi samo jedan redak. Riječi s lista mogu se iskoristiti za kratak diktat ili za crtanje pročitane riječi. Kod kuće dijete može čitati kratke riječi ćirilicom s natpisa i ambalaže, slog po slog, uz pomoć roditelja.',
    talk: [
      'Koliko slogova ima riječ „ливада“?',
      'Smisli riječ koja počinje slogom „ма“.',
      'Koju ti je riječ s lista najteže pročitati?',
      'Koju si riječ sastavio od slogova s lista?',
    ],
    links: 'Ćirilica kao drugo pismo: čitanje slogova.',
    related: ['cyrillic', 'initialLetterCyrillic', 'testReadingComprehension'],
  },
  lines: {
    learn:
      'Dijete povlači ravne crte od jedne sličice do druge: psića do koske, zeca do mrkve, kišu od oblaka do cvijeta i raketu do mjeseca. To je prva grafomotorička vježba za dijete koje tek uči držati olovku. Uči i da crta ide od početne do krajnje točke bez žurbe.',
    classroom:
      'Prije rada pokažite pravilan hvat olovke i položaj papira. Neka dijete prvo prijeđe crtu prstom, pa olovkom, i neka uvijek ide slijeva nadesno ili odozgo prema dolje, kao kod pisanja. Pohvalite trud, a ne savršenu crtu. List se može raditi više puta, bojicama različitih boja. Kod kuće isti pokret dijete vježba bojeći kredom po pločniku ili flomasterom po velikom papiru: duge, ravne crte od jedne do druge točke.',
    talk: [
      'Kamo ide zec?',
      'Odakle kreće tvoja crta?',
      'Koja ti je crta bila najlakša?',
      'Kako držiš olovku?',
    ],
    links: 'Predškolci: grafomotorika i priprema za pisanje.',
    related: ['trace', 'waves', 'outlines'],
  },
  waves: {
    learn:
      'Dijete prati valove, petlje i šare u recima, od crnog uzorka do kraja retka, po mogućnosti bez podizanja olovke. Vježba ritmičan, povezan pokret ruke, isti onaj koji poslije treba za pisana slova.',
    classroom:
      'Prije lista neka djeca rukom naprave valove u zraku, uz pjesmicu ili brojanje u ritmu. Na listu neka rade polako i ne podižu olovku ako mogu. Ako se ruka umori, napravite stanku i protresite šake. Ovaj je list dobar korak između ravnih crta i pisanja prvih slova. Kod kuće iste šare dijete može crtati prstom po pijesku, brašnu ili zamagljenom staklu, što je zabavno i bez olovke.',
    talk: [
      'Koja šara nalikuje valovima na moru?',
      'Možeš li cijeli redak bez podizanja olovke?',
      'Gdje si vidio ovakve šare?',
      'Koja ti je šara bila najlakša, a koja najteža?',
    ],
    links: 'Predškolci i početak 1. razreda: grafomotorika i priprema za pisanje.',
    related: ['lines', 'trace', 'latin'],
  },
  outlines: {
    learn:
      'Dijete prelazi olovkom preko isprekidanih oblika: kruga, kvadrata, trokuta, srca i zvijezde, i imenuje ih. Vježba potez u različitim smjerovima i usput uči nazive osnovnih oblika. Uči i da se krug crta bez kutova, a kvadrat s četiri.',
    classroom:
      'Neka dijete prije precrtavanja pokaže oblik prstom u zraku i izgovori ime. Krug se crta jednim potezom, a kvadrat i trokut imaju kutove gdje se zastane. Nakon precrtavanja oblici se mogu obojiti. Kao igru, potražite iste oblike u učionici: prozor je pravokutnik, sat je krug. Kod kuće potražite oblike u kuhinji i sobi: tanjur je krug, prozor pravokutnik, komad sendviča trokut. Dijete može oblike nacrtati prstom u zraku, pa olovkom na papiru, i reći im imena.',
    talk: [
      'Koliko kutova ima trokut?',
      'Što u sobi ima oblik kruga?',
      'Koji je oblik najteže nacrtati?',
      'Kakav oblik ima zvijezda?',
    ],
    links: 'Predškolci: grafomotorika i geometrijski oblici.',
    related: ['shapes', 'colors', 'lines'],
  },
  colors: {
    learn:
      'Dijete gleda legendu na vrhu, prepoznaje krug, kvadrat, trokut i druge oblike i boja svaki oblik zadanom bojom. Imenuje boje i oblike i uči pratiti pravilo iz legende. Vježba i pažnju, jer mora pratiti pravilo do kraja lista.',
    classroom:
      'Prije bojanja provjerite ima li dijete sve boje iz legende i neka ih imenuje. Najmlađima pomaže da boje jedan po jedan oblik: prvo sve krugove, pa sve kvadrate. Nakon bojanja pitajte koliko je bilo kojih oblika. Isti zadatak postoji i kao igra na stranici. Kod kuće igrajte potragu: „Pronađi tri crvene stvari“ ili „Pronađi nešto okruglo i plavo“. Tako dijete povezuje boje i oblike oko sebe.',
    talk: [
      'Kojom si bojom obojio krugove?',
      'Koliko trokuta ima na listu?',
      'Koja ti je omiljena boja?',
      'Koliko si krugova obojio?',
    ],
    links: 'Predškolci: boje, oblici i praćenje pravila.',
    related: ['colorByNumber', 'shapes', 'outlines'],
  },
  count: {
    learn:
      'Dijete broji sličice u svakom retku i zaokružuje točan broj. Povezuje količinu s brojem, što je prvi korak prema računanju, i uči brojati svaki predmet točno jednom. Uči i da posljednji izgovoreni broj kaže koliko ima svega, što je temelj brojanja i kasnijeg računanja.',
    classroom:
      'Naučite dijete da pri brojanju dodiruje svaku sličicu prstom ili je označi točkicom, da ne broji dvaput. Brojite naglas zajedno u prvom retku. Prije lista brojite stvarne predmete: olovke, kocke, prste. Isti zadatak postoji i kao igra na stranici. Kod kuće brojite posvuda: stepenice, jabuke u košari, automobile na parkiralištu. Neka dijete dodiruje svaki predmet dok broji. Kada sigurno broji do pet, prijeđite na deset.',
    talk: [
      'Koliko je sličica u ovom retku?',
      'Kako znaš da nisi preskočio nijednu?',
      'Koliko prstiju imaš na jednoj ruci?',
      'U kojem je retku bilo najviše sličica?',
    ],
    links: 'Matematika, predškolci: brojanje do 10.',
    related: ['quantity', 'numbers', 'coloringNumbers', 'adding'],
  },
  quantity: {
    learn:
      'Obrnut zadatak od brojanja: dijete vidi broj i nacrta toliko kružića, jabuka ili sunaca. Tako se provjerava razumije li zaista što broj znači, a ne samo da ga prepoznaje. Uči i da isti broj može značiti jabuke, kružiće ili sunca.',
    classroom:
      'Dajte list nakon lista s brojanjem. Neka dijete naglas broji dok crta i stane kada dođe do broja. Jednostavni kružići sasvim su dovoljni, ne treba lijepo crtati. Nakon toga neka prijatelj provjeri brojanjem. Bržima: nacrtaj jedan više nego što pokazuje broj. Kod kuće tražite od djeteta da donese točno onoliko predmeta koliko kažete: pet žlica, tri jabuke, sedam štipaljki. Zatim zajedno prebrojite.',
    talk: [
      'Koliko jabuka treba nacrtati za broj 6?',
      'Kako znaš kada trebaš stati?',
      'Nacrtaj jedan manje od 5.',
      'Koji je broj tražio najviše crtanja?',
    ],
    links: 'Matematika, predškolci i 1. razred: broj i količina.',
    related: ['count', 'numbers', 'adding', 'compareNumbers'],
  },
  adding: {
    learn:
      'Dijete broji sličice lijevo i desno od znaka plus i upisuje koliko ih ima zajedno. To je prvo zbrajanje, uz sliku, prije računanja samo s brojevima, pa dijete razumije da zbrajanje znači spajanje dviju skupina.',
    classroom:
      'Prije lista zbrajajte predmetima: dvije olovke i tri olovke, koliko ih je zajedno? Neka dijete prvo prebroji lijevu skupinu, pa nastavi brojanje na desnoj. Poslije ga potaknite da ne broji ponovno od jedan, nego od broja lijeve skupine. Ovaj je list dio i paketa za zimske praznike. Kod kuće zbrajajte svakodnevne stvari: dvije žlice na stolu i još tri, koliko ih je ukupno? Tako zbrajanje postaje dio igre.',
    talk: [
      'Što znači znak plus?',
      'Koliko je 3 i još 2?',
      'Kako možeš brže prebrojati?',
      'Što se dogodi kada dodaš nulu?',
    ],
    links: 'Matematika, predškolci i 1. razred: zbrajanje do 10.',
    related: ['subtraction', 'mathAdd10', 'mathHouses', 'count'],
  },
  subtraction: {
    learn:
      'Dijete gleda koliko je sličica ukupno, koliko je precrtano i broji koliko je ostalo. Kroz sliku uči što znači oduzimanje: iz skupine nešto odlazi, a mi brojimo ostatak. Precrtane sličice pokazuju što je oduzeto, pa dijete vidi cijeli zadatak pred sobom.',
    classroom:
      'Prije lista oduzimajte predmetima: pet jabuka na stolu, dvije pojedemo, koliko ostaje? Neka dijete prstom pokrije precrtane sličice i prebroji ostale. Nakon nekoliko redaka pitajte može li pogoditi odgovor bez brojanja. List je dobar most prema oduzimanju samo s brojevima. Kod kuće oduzimajte u igri: na tanjuru je šest keksa, pojeli smo dva, koliko je ostalo? Neka dijete prvo pogađa, a zatim provjeri brojanjem.',
    talk: [
      'Koliko je ostalo kada su precrtane tri?',
      'Što znači znak minus?',
      'Ispričaj priču za ovaj zadatak.',
      'Što se dogodi kada ništa ne precrtamo?',
    ],
    links: 'Matematika, predškolci i 1. razred: oduzimanje do 10.',
    related: ['adding', 'mathSub10', 'mathMissing'],
  },
  compareNumbers: {
    learn:
      'Dijete broji sličice lijevo i desno, pa upisuje znak manje, veće ili jednako. Budući da prvo broji, znak dobiva jasno značenje: otvoreni dio okrenut je prema većoj skupini. Uči i riječi više, manje i jednako, koje koristi i izvan matematike.',
    classroom:
      'Znakove možete predstaviti kao gladna usta koja se okreću prema većoj hrpi. Prvo neka djeca kažu riječima „lijevo je više“ ili „jednako je“, pa tek onda upišu znak. Djeci kojoj je teško uparite sličice crtama: koja skupina ima višak? Brži učenici mogu uspoređivati brojeve bez sličica. Kod kuće usporedite dvije hrpe: gumbe, bombone ili kocke. Dijete prvo pogađa gdje ima više, pa provjerava brojanjem i parovima.',
    talk: [
      'Gdje ima više sličica?',
      'Kada pišemo znak jednakosti?',
      'Koji je broj veći: 7 ili 9?',
      'Kako izgleda znak veće?',
    ],
    links: 'Matematika, 1. razred: uspoređivanje brojeva do 10.',
    related: ['count', 'missingNumbers', 'mathNumberLine'],
  },
  missingNumbers: {
    learn:
      'Dijete upisuje brojeve koji nedostaju u vagonima vlaka od 1 do 10, a zatim prethodnik i sljedbenik zadanih brojeva. Uvježbava redoslijed brojeva i pojmove „za jedan manji“ i „za jedan veći“. Uči i da svaki broj ima svoje mjesto u nizu.',
    classroom:
      'Prije lista napravite vlak od djece: svako dijete drži karticu s brojem i stanu redom. Zatim jedno dijete izađe, a ostali pogađaju koji broj nedostaje. Na listu neka djeca naglas broje kroz vagone. Prethodnik i sljedbenik pokažite na brojevnoj traci na zidu. Kod kuće brojite stepenice naglas, a roditelj zastane i dijete kaže koji je broj sljedeći ili koji je bio prije.',
    talk: [
      'Koji je broj prije 6?',
      'Koji je broj za jedan veći od 8?',
      'Koji broj nedostaje u vlaku?',
      'Koliko vagona ima vlak?',
    ],
    links: 'Matematika, 1. razred: brojevi do 10, prethodnik i sljedbenik.',
    related: ['mathNumberLine', 'compareNumbers', 'numbers'],
  },
  sizes: {
    learn:
      'Dijete ispod sličica upisuje brojeve od 1 do 4, od najmanje do najveće. Vježba uspoređivanje po veličini i redanje, pojmove koji prethode mjerenju, i uči riječi manji, veći, najmanji i najveći te ih koristi u rečenici.',
    classroom:
      'Prije lista poredajte predmete različite veličine: olovke, kutije ili djecu po visini. Neka djeca opisuju riječima: „Ovaj je veći od onoga.“ Na listu prvo pronađu najmanju i najveću sličicu, pa one između. Isti zadatak postoji i kao igra na stranici. Kod kuće poredajte s djetetom predmete po veličini: cipele članova obitelji, lonce, žlice ili igračke. Pitajte koji je najmanji, a koji najveći, i neka dijete objasni kako je odlučilo.',
    talk: [
      'Koja je sličica najmanja?',
      'Tko je najviši u tvojoj obitelji?',
      'Kako možeš provjeriti što je veće?',
      'Što je veće: lopta ili kuća?',
    ],
    links: 'Matematika, predškolci: uspoređivanje i redoslijed po veličini.',
    related: ['pattern', 'count', 'compareNumbers'],
  },
  pattern: {
    learn:
      'Dijete gleda kako se sličice ponavljaju i u prazne kvadratiće crta što dolazi dalje. Uočava pravilo u nizu, osnovu matematičkog mišljenja, i uči izgovoriti pravilo riječima. Uči da pravilo vrijedi do kraja niza, na primjer „crveno, plavo, crveno, plavo“.',
    classroom:
      'Prije lista napravite niz od djece: dječak, djevojčica, dječak… ili od kocaka dviju boja. Neka djeca naglas „pjevaju“ niz da čuju ritam. Na listu neka prvo kažu pravilo, pa tek onda crtaju. Brži učenici mogu smisliti svoj niz za prijatelja. Isti zadatak postoji i kao igra na stranici. Kod kuće pravite nizove od svakodnevnih stvari: žlica, vilica, žlica, vilica, ili perle dviju boja na koncu. Dijete nastavlja niz, a zatim smišlja svoj za roditelja.',
    talk: [
      'Što dolazi nakon zvijezde?',
      'Kako glasi pravilo ovog niza?',
      'Smisli svoj niz od dviju boja.',
      'Koliko se sličica ponavlja u ovom nizu?',
    ],
    links: 'Matematika, predškolci: nizovi i pravila.',
    related: ['odd', 'sizes', 'mathEvenOdd'],
  },
  odd: {
    learn:
      'U svakom retku jedna sličica nije kao ostale, a dijete je pronalazi, zaokružuje i objašnjava zašto ne pripada. Vježba razvrstavanje po osobinama i govor, jer mora reći razlog. Uči predmete razvrstavati po boji, obliku ili namjeni.',
    classroom:
      'Najvažniji dio je objašnjenje: tražite da dijete kaže cijelu rečenicu („Jabuka je voće, a ostalo su igračke“). Ponekad postoji više točnih odgovora, pa prihvatite svaki dobro objašnjen. List je dobar za rad u paru. Ovaj je list dio i paketa za zimske praznike. Kod kuće igrajte istu igru s predmetima: na stol stavite tri žlice i jednu olovku, a dijete pronađe uljeza i objasni zašto. Zatim dijete smišlja zadatak za vas.',
    talk: [
      'Zašto ova sličica ne pripada?',
      'Što je zajedničko ostalim sličicama?',
      'Smisli svoj redak s jednim uljezom.',
      'Može li biti više točnih odgovora?',
    ],
    links: 'Predškolci i 1. razred: logika, razvrstavanje i govor.',
    related: ['match', 'pattern', 'differences'],
  },
  match: {
    learn:
      'Dijete crtom spaja sličice koje idu zajedno: psića i kosku, kišu i kišobran. Razvija logičko povezivanje i bogati rječnik, jer imenuje predmete i objašnjava vezu. Uči i da predmeti mogu ići zajedno zbog upotrebe, mjesta ili navike, i da to objasni riječima.',
    classroom:
      'Neka dijete prije spajanja imenuje sve sličice. Nakon spajanja tražite da kaže zašto idu zajedno. Crta ide od točke do točke, pa dijete vježba i precizan potez. Kao igru, recite jedan predmet, a djeca traže par u učionici: kreda i ploča, četkica i pasta. Kod kuće igrajte istu igru sa stvarima: dijete pronalazi parove u kući, četkicu i pastu, cipelu i čarapu, šalicu i tanjurić, i objašnjava zašto idu zajedno. Tako uči nove riječi i povezivanje.',
    talk: [
      'Zašto kiša i kišobran idu zajedno?',
      'Što ide uz cipelu?',
      'Smisli svoj par predmeta.',
      'Što ide uz četkicu za zube?',
    ],
    links: 'Predškolci: logika, povezivanje i govor.',
    related: ['odd', 'shapes', 'lines'],
  },
  shapes: {
    learn:
      'Dijete spaja svaku sličicu s njezinom sjenom. Vježba opažanje oblika i obrisa, važno poslije za prepoznavanje slova koja se razlikuju samo u detalju, kao b i d. Uči i da sjena pokazuje oblik, ali ne i boju predmeta, pa mora gledati samo obris.',
    classroom:
      'Prije lista igrajte se sjenama: baterijskom svjetiljkom osvijetlite predmet i neka djeca pogode što je. Na listu neka dijete traži po čemu se sjena prepoznaje: uši, rep, ručka. Djeci kojoj je teško pomozite pitanjem: „Koja sjena ima isto ovo?“ Isti zadatak postoji i kao igra na stranici. Kod kuće navečer baterijskom svjetiljkom pravite sjene igračaka na zidu i neka dijete pogađa koja je igračka. Zatim dijete pravi sjenu, a vi pogađate.',
    talk: [
      'Po čemu si prepoznao sjenu?',
      'Zašto sjena nema boju?',
      'Kada vidiš svoju sjenu?',
      'Koja ti je sjena bila najteža?',
    ],
    links: 'Predškolci: vizualno opažanje i priprema za čitanje.',
    related: ['outlines', 'match', 'differences'],
  },
  differences: {
    learn:
      'Dijete uspoređuje gornju i donju sliku i na donjoj zaokružuje pet stvari koje su drukčije. Vježba pažnju, strpljenje i pažljivo promatranje detalja, korak po korak. Uči sliku pregledavati sustavno, dio po dio, umjesto nasumično.',
    classroom:
      'Savjetujte djetetu da slike pregleda dio po dio: prvo gornji lijevi kut, pa desni. Ako nađe manje od pet, recite u kojem dijelu slike još treba tražiti. Nakon toga neka opiše razlike riječima: „Gore je sunce, dolje ga nema.“ Ovaj je list dio i paketa za zimske praznike. Kod kuće igrajte igru s predmetima na stolu: dijete pogleda pet predmeta, zatvori oči, vi pomaknete ili uklonite jedan, a dijete otkriva što se promijenilo. Zatim zamijenite uloge. Djeca mogu raditi i u paru.',
    talk: [
      'Koju si razliku pronašao prvu?',
      'Kako si tražio razlike?',
      'Kojih je pet stvari drukčije?',
      'Koju je razliku bilo najteže pronaći?',
    ],
    links: 'Predškolci i 1. razred: pažnja i opažanje.',
    related: ['odd', 'symmetry', 'copy', 'maze'],
  },
  symmetry: {
    learn:
      'Na mreži je nacrtana samo lijeva polovina slike, a dijete crta desnu, kao u zrcalu, brojeći kvadratiće. Upoznaje simetriju i vježba snalaženje u prostoru: lijevo, desno, gore i dolje. Uči da obje polovine imaju jednak broj kvadratića od zrcala.',
    classroom:
      'Prije lista stavite malo zrcalo na isprekidanu crtu i pokažite kako se polovina „nadopuni“. Možete i presavijati papir s mrljom boje da nastane leptir. Na listu neka dijete crta točku po točku, brojeći kvadratiće od zrcala. Bržima: nacrtaj svoju polovinu, a prijatelj neka nadopuni. Kod kuće presavijte papir na pola, dijete nacrta polovinu leptira ili srca uz pregib, izreže i otvori, pa vidi simetričan oblik.',
    talk: [
      'Što je zrcalo na ovom listu?',
      'Koliko je kvadratića od crte do ove točke?',
      'Što je u prirodi simetrično?',
      'Je li tvoje lice simetrično?',
    ],
    links: 'Matematika, predškolci i 1. – 2. razred: simetrija i snalaženje na mreži.',
    related: ['copy', 'mathGeometry', 'differences'],
  },
  copy: {
    learn:
      'Dijete precrtava crtež s lijeve mreže na praznu mrežu desno, kvadratić po kvadratić, krećući od istog kuta. Razvija snalaženje u prostoru, pažnju i preciznost, vještine važne za pisanje i geometriju. Uči i brojati kvadratiće u dva smjera, vodoravno i okomito.',
    classroom:
      'Pokažite kako se broji: „Od kuta tri kvadratića desno, dva dolje.“ Prve crte nacrtajte zajedno. Djeci kojoj je teško označite isti početni kut bojom na objema mrežama. Kada završe, neka usporede crteže preklapanjem lista prema svjetlu. Brži učenici mogu nacrtati svoj crtež za prijatelja. Kod kuće dijete može precrtavati jednostavne crteže na kockastom papiru iz bilježnice za matematiku. Počnite od kućice ili stepenica, pa prijeđite na teže oblike.',
    talk: [
      'Odakle si počeo crtati?',
      'Kako si znao kamo ide sljedeća crta?',
      'Što je bilo najteže precrtati?',
      'Kako si provjerio da je crtež isti?',
    ],
    links: 'Matematika, predškolci i 1. – 2. razred: snalaženje na mreži.',
    related: ['symmetry', 'mathGeometry', 'dots'],
  },
  // Listovi po predmetima (crtež prevodi src/i18n/subjectText/hr.ts)
  mathTensOnes: {
    learn:
      'Dijete razumije mjesnu vrijednost znamenke: ista znamenka ne vrijedi isto na mjestu desetica i na mjestu jedinica. Povezuje sliku (štapići i kockice), zapis s D i J i sam broj, a u posljednjem zadatku od triju znamenki sastavlja sve moguće dvoznamenkaste brojeve.',
    classroom:
      'Prije lista neka djeca od slamki vežu snopove po deset i sastave broj koji im kažete. Prvi zadatak rade samostalno, a drugi u paru: jedan čita desetice, drugi jedinice. Ako dijete napiše 502 umjesto 52, vratite ga na snopove. U četvrtom zadatku tražite sustav: prvo svi brojevi koji počinju s 3, pa s 5, pa s 8. Kod kuće se isto vježba s kutijicama po deset tjestenina. Djeci kojoj je teško ostavite snopove na klupi tijekom cijelog lista, a sklonite ih tek kad ih sama prestanu upotrebljavati.',
    talk: [
      'Zašto 34 i 43 nisu isti broj?',
      'Što znači nula u broju 60?',
      'Kako si provjerio da si napisao sve brojeve?',
    ],
    links:
      'Matematika, 1. i 2. razred: brojevi do 100.',
    related: ['mathNumberLine', 'mathAddSub100', 'compareNumbers'],
  },
  mathColorResult: {
    learn:
      'Dijete vježba zbrajanje i oduzimanje do 20 s rezultatima 10, 12, 15 i 18 i uočava da isti rezultat nastaje iz mnogo različitih računa. Slika služi kao samoprovjera: polje pogrešne boje odmah se primijeti.',
    classroom:
      'List je dobar za ponavljanje ili za djecu koja ranije završe. Savjetujte da prvo točkicom označe boju u nekoliko polja, pa tek onda boje. Sliku podijelite u paru: jedno dijete radi gornju, drugo donju polovicu. Nemojte unaprijed otkriti što je na slici. Za kraj neka svatko smisli još tri računa za rezultat 15 i usporedi ih s prijateljem iz klupe.',
    talk: [
      'Koje račune znaš napamet?',
      'Kako si otkrio polje koje je pogrešno obojeno?',
      'Koliko različitih računa ima rezultat 10?',
    ],
    links:
      'Matematika, 1. i 2. razred: zbrajanje i oduzimanje do 20, uz likovnu kulturu.',
    related: ['mathAddSub20', 'mathMissing', 'colorByNumber'],
  },
  mathMagicSquares: {
    learn:
      'Dijete zbraja tri broja, traži nepoznati pribrojnik i bira redak u kojem su već poznata dva broja. Uz računanje razvija strategiju i strpljenje, a u drugom zadatku istražuje što se događa kad svakom broju doda deset.',
    classroom:
      'Prvi kvadrat riješite zajedno i naglas recite kako birate redak: tražimo onaj u kojem nedostaje samo jedan broj. Zatim djeca rade u paru. Olovka i gumica su obavezne jer je pogrešan pokušaj dio zadatka. U drugom zadatku pustite ih da prvo pogode hoće li desni kvadrat biti magičan. Brži mogu svaki broj pomnožiti s dva i provjeriti. Kod kuće se kvadrat može složiti od papirića s brojevima od 1 do 9, pa se brojevi premještaju bez brisanja. Djeci kojoj je teško dajte samo prva dva kvadrata i dopustite da zbroj provjeravaju na papiru sa strane.',
    talk: [
      'Od kojeg si retka krenuo i zašto?',
      'Koji broj stoji u sredini i kakav je prema zbroju?',
      'Zašto je kvadrat ostao magičan kad smo svuda dodali 10?',
    ],
    links:
      'Matematika, 2–4. razred: zbrajanje, oduzimanje i nepoznati pribrojnik.',
    related: ['mathPyramids', 'mathNumberPatterns', 'mathMissing'],
  },
  mathPerimeterArea: {
    learn:
      'Dijete razlikuje opseg (duljinu ruba) i površinu (broj kvadratića u liku) i računa ih za pravokutnik, kvadrat i složene likove. U drugom zadatku otkriva da pravokutnici istog opsega mogu imati različitu površinu.',
    classroom:
      'Neka prvo prstom obiđu lik, a zatim dlanom pokriju njegovu unutrašnjost: to su opseg i površina. Kod složenih likova savjetujte da označe početni kut kako neku stranicu ne bi preskočili. Drugi zadatak riješite u skupinama i usporedite rješenja: 1 × 5, 2 × 4 i 3 × 3. Podsjetite da je i kvadrat pravokutnik. Kod kuće izmjerite stol ili tepih: koliko trake treba za rub, a koliko papira da se pokrije cijela površina. Djeci kojoj je teško savjetujte da kvadratiće u liku broje olovkom i u svaki upišu redni broj.',
    talk: [
      'Kada nam u životu treba opseg, a kada površina?',
      'Koja dva lika imaju isti opseg?',
      'Koji pravokutnik ima najveću površinu?',
    ],
    links:
      'Matematika, 3–5. razred: opseg i površina pravokutnika i kvadrata.',
    related: ['mathGeometry', 'mathMultiplicationGrid', 'mathMeasuring'],
  },
  mathMeasuring: {
    learn:
      'Dijete uči da je duljina razlika između kraja i početka, a ne broj na kojem predmet završava. Ponavlja odnose mjernih jedinica i crta dužinu zadane duljine, za što mu treba pravo ravnalo.',
    classroom:
      'Počnite pogreškom: postavite olovku od broja 2 na ravnalu i pitajte koliko je duga. Većina će pročitati broj na kraju, i to je dobar povod za razgovor. Prvi zadatak riješite zajedno, a jedinice samostalno. Ravnala na listu su nacrtana, pa ih ne treba upotrebljavati za mjerenje; treći se zadatak rješava svojim ravnalom. Kod kuće neka dijete izmjeri pet stvari iz svoje sobe i poreda ih od najkraće do najdulje. Tko griješi u pretvaranju jedinica, neka na papirnatoj traci označi jedan decimetar i podijeli ga na centimetre, pa traku drži pokraj lista.',
    talk: [
      'Zašto je važno odakle počinje predmet?',
      'Što bi mjerio metrima, a što milimetrima?',
      'Koliko je duga tvoja olovka?',
    ],
    links:
      'Matematika, 2. i 3. razred: mjerenje duljine i mjerne jedinice.',
    related: ['mathGeometry', 'mathPerimeterArea', 'mathNumberLine'],
  },
  mathBarChart: {
    learn:
      'Dijete povezuje visinu stupca s brojem, uspoređuje podatke i zbraja ih, a zatim obrnuto, broj iz tablice pretvara u stupac. Uči i postaviti pitanje na koje grafikon može odgovoriti.',
    classroom:
      'Prvo zajedno pročitajte što stoji na osima. Prva dva pitanja su čitanje, a druga dva traže račun, pa ih ne preskačite. Nakon lista provedite pravo glasanje u razredu: svatko stavi svoju kocku ili papirić na hrpu omiljenog voća, i grafikon nastaje pred djecom. Pitanja koja djeca smisle razmijenite među klupama. Kod kuće dijete može sedam dana bilježiti koliko je čaša vode popilo i od toga nacrtati svoj grafikon. Djeci kojoj je teško pokažite kako ravnalom prate crtu od vrha stupca do broja sa strane.',
    talk: [
      'Što se na grafikonu vidi brže nego u tablici?',
      'Što nam grafikon ne može reći?',
      'O čemu bi ti volio napraviti grafikon?',
    ],
    links:
      'Matematika, 2–4. razred: prikazivanje podataka; veza s prirodom i društvom.',
    related: ['mathWordProblems', 'worldWeatherDiary', 'compareNumbers'],
  },
  mathColumn: {
    learn:
      'Dijete uvježbava postupak pisanog zbrajanja i oduzimanja i pravilno potpisivanje znamenki. Kod skrivenih znamenki mora razumjeti postupak, a ne samo ponoviti ga. U tekstualnom zadatku bira računske radnje i provjerava rezultat.',
    classroom:
      'Jedan račun s prijelazom riješite na ploči i govorite što zamjenjujete: deset jedinica za jednu deseticu. Račun 900 − 356 izdvojite jer nule zbunjuju. Zadatke sa skrivenim znamenkama dajte u paru. Prije tekstualnog zadatka neka svatko procijeni hoće li rezultat biti veći ili manji od 648. Djeci kojoj je teško dajte prvo račune bez prijelaza, 345 + 232 i 587 − 243, a ostale sljedeći dan. Kod kuće je dovoljno pet računa na dan; bolje je riješiti manje i provjeriti ih nego žuriti kroz cijeli list.',
    talk: [
      'Što radiš kad je gornja znamenka manja od donje?',
      'Kako provjeravaš oduzimanje?',
      'Kako si pronašao skrivenu znamenku?',
    ],
    links:
      'Matematika, 3. i 4. razred: brojevi do 1000.',
    related: ['mathAddSub100', 'mathWordProblems', 'testMathOperations'],
  },
  mathNumberPatterns: {
    learn:
      'Dijete uočava pravilnost, provjerava je na svim zadanim brojevima i zapisuje riječima. Posljednja dva niza u prvom zadatku imaju korak koji se mijenja, pa potiču na pažljivije promatranje.',
    classroom:
      'Pokažite kako se između brojeva upisuje korak, na primjer +3 iznad svake strelice. To je najbolji način da se vidi pravilo. Nizove 7 i 8 ostavite za one koji su sigurni u prvih šest. U drugom zadatku neka objasne po čemu znaju da je broj uljez. Nizove koje djeca smisle razmijenite i napravite malu zbirku razreda. Kod kuće tražite nizove oko sebe: kućne brojeve u ulici, stranice u knjizi ili datume jednog dana u tjednu na kalendaru. Djeci kojoj je teško pomaže brojevni pravac, na kojem svaki korak niza pokažu skokom prsta.',
    talk: [
      'Kako si otkrio pravilo?',
      'Može li isti početak imati dva različita nastavka?',
      'Koji niz najbrže raste?',
    ],
    links:
      'Matematika, 2–4. razred: brojevni nizovi i pravilnosti.',
    related: ['pattern', 'mathMissing', 'mathMagicSquares'],
  },
  mathRemainders: {
    learn:
      'Dijete dijeli brojeve koji nisu djeljivi, zapisuje količnik i ostatak i zna da je ostatak uvijek manji od djelitelja. U trećem zadatku tumači rezultat: nekad treba dodati još jednu skupinu, a nekad ostatak zanemariti.',
    classroom:
      'Počnite sa žetonima ili kockicama i podijelite ih u jednake skupine. Provjeru uvedite odmah: količnik puta djelitelj plus ostatak. Treći zadatak vodite kao razgovor jer mnoga djeca odgovore „4 čamca“, pa tri učenika ostanu na obali. Usporedite ga s kutijama za jaja, gdje se ne zaokružuje naviše. Kod kuće neka dijete podijeli karte ili bombone članovima obitelji i kaže koliko je ostalo. Djeci koja još ne znaju tablicu napamet dopustite da je drže pred sobom jer je ovdje cilj razumjeti ostatak, a ne ispitivati množenje.',
    talk: [
      'Zašto ostatak ne može biti veći od djelitelja?',
      'Što se dogodilo s učenicima iz ostatka?',
      'Kako provjeravaš rezultat?',
    ],
    links:
      'Matematika, 3. i 4. razred: dijeljenje s ostatkom.',
    related: ['mathDivide', 'mathMultiply', 'testMultiplicationDivision'],
  },
  mathCoordinates: {
    learn:
      'Dijete određuje položaj točke parom brojeva i razumije zašto je redoslijed važan. U drugom zadatku pretvara zapis u crtež, a zatim samo zapisuje kutove prozora koji je dodalo.',
    classroom:
      'Napravite mrežu na podu ljepljivom trakom i neka djeca hodaju do zadane točke: „tri desno, dva gore“. Tek onda prijeđite na list. Najčešća je pogreška zamjena brojeva, pa usporedite točke (2, 5) i (5, 2). Brži učenici mogu nacrtati svoj lik na mreži i izdiktirati točke prijatelju. Kod kuće dijete može igrati potapanje brodova jer se i tu mjesto pogađa pomoću dvaju podataka. Djeci kojoj je teško neka jedan prst ide po donjoj crti, a drugi po lijevoj, dok se ne sretnu kod sličice.',
    talk: [
      'Jesu li (2, 3) i (3, 2) isto mjesto?',
      'Gdje u životu upotrebljavamo ovakav zapis?',
      'Kako bi prijatelju objasnio put do jabuke?',
    ],
    links:
      'Matematika, 3–5. razred: orijentacija u ravnini; priprema za čitanje karte.',
    related: ['copy', 'worldCompass', 'mathGeometry'],
  },
  mathBigNumbers: {
    learn:
      'Dijete vidi da vrijednost znamenke ovisi o mjestu na kojem stoji i da nula čuva prazno mjesto. Vježba čitanje i pisanje višeznamenkastih brojeva, njihovo uspoređivanje i zaokruživanje na tisuće.',
    classroom:
      'Prije lista podijelite šest učenika na mjesta od stotica tisuća do jedinica i dajte im kartice sa znamenkama: razred čita broj, a zatim dvije znamenke zamijene mjesta. Pri čitanju neka djeca prvo izgovore tisuće, pa ostatak broja. Najviše pogrešaka nastaje kod brojeva s nulom, kao 306 040, pa njih upišite i u tablicu. Kod uspoređivanja kreću slijeva i traže prvu znamenku koja se razlikuje. Za zaokruživanje je dovoljno pogledati znamenku stotica. Kod kuće dijete može čitati broj stanovnika gradova i poredati ih po veličini.',
    talk: [
      'Koliko vrijedi znamenka 5 u broju 305 617, a koliko u broju 54 000?',
      'Što bi se dogodilo da u broju 306 040 zaboravimo nule?',
      'Kada nam je dovoljan zaokružen broj?',
    ],
    links:
      'Matematika, 4–5. razred: brojevi do milijun i mjesna vrijednost znamenke.',
    related: ['mathTensOnes', 'mathLongMultiply', 'testGrade4'],
  },
  mathLongMultiply: {
    learn:
      'Dijete uvježbava postupak pisanog množenja jednoznamenkastim i dvoznamenkastim brojem i pisanog dijeljenja. Kvadratići mu pomažu da znamenke potpiše točno, a posljednji zadatak traži da samo odabere računske radnje.',
    classroom:
      'Prije računanja neka djeca procijene rezultat: 246 puta 35 je oko 250 puta 40, dakle nešto manje od 10 000. Tako će sama primijetiti veliku pogrešku. Kod množenja dvoznamenkastim brojem naglasite da drugi djelomični umnožak počinje jedno mjesto ulijevo. Kod zadatka 8 036 : 4 zastanite kod nule u količniku jer je djeca često izostave. Dijeljenje neka provjere množenjem. Djeci kojoj je teško dajte tablicu množenja, da se bave postupkom, a ne pamćenjem. Kod kuće je bolje riješiti tri zadatka uredno nego cijelu stranicu na brzinu, pa ostatak ostaviti za sutra.',
    talk: [
      'Kako možeš procijeniti rezultat prije računanja?',
      'Kako provjeravaš je li dijeljenje točno?',
      'Zašto drugi red pomičemo ulijevo?',
    ],
    links:
      'Matematika, 4–5. razred: pisano množenje i dijeljenje višeznamenkastih brojeva.',
    related: ['mathMultiply', 'mathDivide', 'mathRemainders'],
  },
  mathEquations: {
    learn:
      'Dijete razlikuje izraz od jednadžbe, poštuje redoslijed računskih radnji i nepoznati broj traži suprotnom radnjom. Provjerom rješenja stječe naviku da samo otkrije pogrešku.',
    classroom:
      'Počnite s prva dva izraza: brojevi su isti, a zagrade mijenjaju rezultat. Pitajte zašto. Jednadžbu objasnite kao vagu: što napravimo na jednoj strani, moramo i na drugoj. Kod primjera 9 600 : x = 40 djeca često pomnože umjesto da podijele, pa pokažite isti odnos na manjim brojevima, 12 : x = 4. Rješenje se obavezno vraća u početnu jednadžbu. Brži učenici mogu smisliti zagonetku o zamišljenom broju za prijatelja iz klupe. Kod kuće roditelj može postaviti istu igru usmeno, s brojevima do sto.',
    talk: [
      'Zašto (240 + 60) · 5 nije isto što i 240 + 60 · 5?',
      'Kojom računskom radnjom tražiš nepoznati djelitelj?',
      'Kako znaš da ti je rješenje točno?',
    ],
    links:
      'Matematika, 4–5. razred: brojevni izrazi, jednadžbe i nejednadžbe.',
    related: ['mathMissing', 'mathLongMultiply', 'testMathOperations'],
  },
  mathDivisibility: {
    learn:
      'Dijete otkriva proste brojeve križanjem višekratnika, a zatim pravila djeljivosti upotrebljava umjesto dugog dijeljenja. Povezuje rastavljanje na faktore sa zajedničkim djeliteljima i višekratnicima.',
    classroom:
      'Sito riješite zajedno na ploči, a svaki broj čije višekratnike križate neka ima svoju boju. Zastanite kod broja 1: nije prost jer ima samo jednog djelitelja. U tablici neka djeca prvo gledaju posljednju znamenku, a tek onda zbrajaju znamenke za 3 i 9. Za NZD i NZV djeca kojoj je teško mogu ispisati sve djelitelje i nekoliko prvih višekratnika, a brža se služe faktorima. U nekim se udžbenicima najveći zajednički djelitelj zove i najveća zajednička mjera, pa uskladite naziv sa svojim. Kod kuće se pravila mogu vježbati na brojevima registarskih tablica.',
    talk: [
      'Zašto je 2 jedini paran prost broj?',
      'Kako bez dijeljenja znaš da je 411 djeljivo s 3?',
      'Gdje bi ti u životu pomogao najmanji zajednički višekratnik?',
    ],
    links:
      'Matematika, 5. razred: djeljivost, prosti i složeni brojevi, NZD i NZV.',
    related: ['mathEvenOdd', 'mathFractionOps', 'testGrade5'],
  },
  mathFractionOps: {
    learn:
      'Dijete razumije da isti dio cjeline može imati različite zapise i to primjenjuje kad razlomke svodi na zajednički nazivnik. Na kraju rezultat skraćuje ako je moguće.',
    classroom:
      'Krenite od papirnate trake: presavijte je na pola, pa na četvrtine i osmine, i pokažite da je polovina isto što i četiri osmine. Tek onda prijeđite na račun. Česta je pogreška zbrajanje nazivnika, pa pitajte mogu li pola torte i trećina torte biti dvije petine, što je manje od pola. Zadatak s tortom neka djeca prvo osjenčaju na crtežu. Učenicima kojima je teško ponudite popis višekratnika brojeva 2, 3, 4, 6 i 10. Kod kuće razlomci oživljavaju uz recept: pola šalice i četvrtina šalice brašna.',
    talk: [
      'Zašto ne zbrajamo nazivnike?',
      'Kako znaš da se razlomak više ne može skratiti?',
      'Je li 5/8 veće ili manje od polovine?',
    ],
    links:
      'Matematika, 5. razred: računske radnje s razlomcima.',
    related: ['mathFractions', 'mathDivisibility', 'mathDecimals'],
  },
  mathDecimals: {
    learn:
      'Dijete povezuje desetinke i stotinke s razlomcima, čita decimalne brojeve s brojevnog pravca i pravilno potpisuje zarez pri računanju.',
    classroom:
      'Najbliži je primjer novac: 1,35 € je jedan euro i 35 centi. Kod uspoređivanja mnoga djeca misle da je 2,45 veće od 2,5 jer ima više znamenki. Dopišite nulu, 2,50, i razlika postaje jasna. Kod oduzimanja 20 − 7,35 pokažite da 20 možemo zapisati kao 20,00. Množenje i dijeljenje s 10 i 100 neka djeca objasne pomicanjem zareza. Kod kuće iskoristite račun iz trgovine: dijete zaokruži cijene i procijeni ukupan iznos, pa provjeri točan zbroj. Djeca kojoj je brojevni pravac težak neka prvo upišu sve desetinke ispod crtica, pa tek onda traže slova.',
    talk: [
      'Zašto je 2,5 veće od 2,45?',
      'Što se događa sa zarezom kad broj pomnožiš sa 100?',
      'Gdje si danas vidio decimalni broj?',
    ],
    links:
      'Matematika, 5. razred: decimalni zapis i računanje s decimalnim brojevima.',
    related: ['mathFractionOps', 'mathMoney', 'testGrade5'],
  },
  mathVolume: {
    learn:
      'Dijete vidi da je obujam broj jediničnih kockica koje ispunjavaju tijelo i odatle dolazi do pravila duljina puta širina puta visina. Razlikuje oplošje od obujma.',
    classroom:
      'Ako imate kockice, neka skupine prvo sagrade tijela s crteža. Pitajte koliko je kockica u jednom sloju i koliko ima slojeva. Na crtežu se ne vide sve kockice, pa djeca koja broje samo vidljive dobivaju premalo. Za oplošje rastavite kutiju od čaja: šest strana, po dvije jednake. Mreže precrtajte, izrežite i savijte, jer tada mreža B sama pokaže zašto ne može biti kocka. Kod kuće dijete može izmjeriti kutiju od cipela, izračunati njezin obujam i usporediti je s nekom drugom kutijom koju ima u kući.',
    talk: [
      'Koliko kockica na crtežu ne vidimo?',
      'Po čemu se razlikuju oplošje i obujam?',
      'Zašto se mreža B ne može saviti u kocku?',
    ],
    links:
      'Matematika, 4–5. razred: geometrijska tijela, oplošje i obujam.',
    related: ['mathPerimeterArea', 'mathGeometry', 'mathMeasuring'],
  },
  langSyllables: {
    learn:
      'Dijete sluša riječ i dijeli je na slogove, što pomaže i tečnijem čitanju i pravilnom prelasku u novi red. Uočava da svaki slog ima samoglasnik i da i kratka riječ, kao „pas“, može imati samo jedan slog.',
    classroom:
      'Prvo plješćite imena djece iz razreda i razvrstajte ih po broju slogova. Zatim izgovorite riječi s lista prije nego što ih djeca rastave. Kod riječi „auto“ zastanite: ima tri sloga, a-u-to. Izmiješane slogove možete napisati na kartice, pa da ih djeca slažu na klupi. Djeci koja brže rade predložite da od slogova s lista sastave nove, izmišljene riječi i objasne što znače. Kod kuće se slogovi mogu brojiti uz stube, jedan slog, jedna stuba. Dijete koje još teško čita neka prvo riješi samo prvi zadatak, uz sličice, a ostatak ostavite za sljedeći sat.',
    talk: [
      'Koliko slogova ima tvoje ime?',
      'Koja riječ na listu ima najviše slogova?',
      'Koje slovo mora postojati u svakom slogu?',
    ],
    links:
      'Hrvatski jezik, 1. i 2. razred: slog, početno čitanje i pisanje.',
    related: ['syllablesLatin', 'syllablesCyrillic', 'langCrossword'],
  },
  langWordTypes: {
    learn:
      'Dijete prepoznaje vrste riječi pomoću pitanja: tko ili što, što radi, kakav je. Zatim provjerava znanje u rečenici, gdje riječ mora odgovarati i po značenju i po obliku.',
    classroom:
      'Prvo svakoj vrsti dodijelite pokret: za imenicu ruke na stolu, za glagol trčanje u mjestu, za pridjev ruke kao okvir slike. Izgovarajte riječi, a djeca odgovaraju pokretom. Zatim rješavaju list. U trećem zadatku prihvatite različita rješenja i tražite da kažu na koje pitanje riječ odgovara. Djeca kojoj je teško neka prvo pronađu samo imenice, a zatim glagole; ono što ostane su pridjevi. Kod kuće se može igrati uz sliku iz novina: dijete kaže pet stvari koje vidi, što tko radi i kakvo je što.',
    talk: [
      'Kojim pitanjem prepoznaješ pridjev?',
      'Može li rečenica biti bez glagola?',
      'Koju ti je riječ bilo teško razvrstati?',
    ],
    links:
      'Hrvatski jezik, 2–4. razred: gramatika, vrste riječi.',
    related: ['testLanguageGrammar', 'langGenderNumber', 'langSentenceOrder'],
  },
  langSentenceOrder: {
    learn:
      'Dijete slaže riječi u rečenicu sa smislom i uočava znakove koji mu pomažu: riječ s velikim slovom ide na početak, a točka na kraj. U drugom zadatku proširuje rečenicu odgovarajući na pitanja kakav, gdje i kada.',
    classroom:
      'Napišite jednu rečenicu na velikim karticama i pozovite djecu da se poredaju ispred ploče. Neka isprobaju i drukčiji red: „Danas idemo u park“ i „Idemo danas u park“. Rečenica o dječaku koji trči dobra je za rad u skupini, pa usporedite koliko je različitih rečenica nastalo. Djeci kojoj je teško pomozite tako da podcrtaju riječ s velikim slovom i odmah je upišu na početak. Kod kuće roditelj može izrezati bilo koju rečenicu iz slikovnice, prepisanu na papir, pa je dijete ponovno sastavlja.',
    talk: [
      'Po čemu znaš koja je riječ prva?',
      'Može li ista rečenica imati drukčiji red riječi?',
      'Koja ti se proširena rečenica najviše sviđa?',
    ],
    links:
      'Hrvatski jezik, 1–3. razred: rečenica, red riječi i jezično izražavanje.',
    related: ['langCapitalMarks', 'langWordTypes', 'langStoryPlan'],
  },
  langCapitalMarks: {
    learn:
      'Dijete ispravlja rečenice napisane malim slovima i bira znak prema tome izjavljuje li rečenica nešto, pita ili usklikuje. Na kraju samo piše sve tri vrste rečenica.',
    classroom:
      'Pročitajte iste riječi na tri načina, kao izjavu, pitanje i usklik: „Pada kiša“. Djeca podižu karticu sa znakom koji su čula. Zatim rješavaju list. Kod rečenice o Petru podsjetite da se velikim slovom pišu i ime dječaka i ime grada. Za kraj neka u paru jedno drugom provjere rečenice iz trećeg zadatka. Kod kuće dijete može napisati popis: imena ukućana, mjesto, rijeku i planinu u blizini. Tako vlastita imena veže uz ono što poznaje. Djeca kojoj je teško neka prvo crvenom olovkom označe slova koja treba promijeniti, a tek onda prepišu rečenicu.',
    talk: [
      'Što se u glasu mijenja kad pitaš?',
      'Koja imena pišemo velikim slovom?',
      'Kada ti u pisanju zatreba uskličnik?',
    ],
    links:
      'Hrvatski jezik, 2. i 3. razred: pravopis.',
    related: ['langSentenceOrder', 'testLanguageGrammar', 'scriptBridge'],
  },
  langOpposites: {
    learn:
      'Dijete povezuje riječi po značenju i vidi kako zamjena jedne riječi mijenja cijelu rečenicu. Uči nove riječi, kao što su „krasan“, „hitro“ i „odvažan“, i bira ih prema smislu.',
    classroom:
      'Prvo igrajte usmeno: vi kažete riječ, a djeca suprotnu. Kod sličnih riječi pitajte mogu li uvijek zamijeniti jedna drugu: kažemo „idem kući“, ali ne uvijek „idem domu“. Treći zadatak neka svatko riješi samostalno, pa pročitajte rješenja naglas. Napravite na zidu popis riječi umjesto „lijepo“ i dopunjavajte ga. Kod kuće je dobra igra u automobilu: jedan kaže riječ, a drugi suprotnu, pa se zamijene. Djeci kojoj je teško pročitajte ponuđene riječi naglas i objasnite one koje rijetko čuju. Riječi koje su im nove neka upišu u svoj mali rječnik na kraju bilježnice.',
    talk: [
      'Ima li svaka riječ suprotnu?',
      'Čime možeš zamijeniti riječ „dobar“?',
      'Kako se promijenila rečenica o kući?',
    ],
    links:
      'Hrvatski jezik, 2–4. razred: značenje riječi i bogaćenje rječnika.',
    related: ['writingHandbookLatin', 'langWordTypes', 'langStoryPlan'],
  },
  langGenderNumber: {
    learn:
      'Dijete određuje rod imenice pomoću pokazne riječi i mijenja broj. Uočava da se uz imenicu mijenjaju i druge riječi u rečenici: učenik čita, učenici čitaju.',
    classroom:
      'Donesite nekoliko predmeta i neka djeca uz svaki kažu taj, ta ili to. Nepravilne imenice, kao što je „čovjek – ljudi“, obradite zajedno. Prihvatite oba oblika kad su pravilna. Rečenicu iz trećeg zadatka napišite na ploči i strelicama pokažite što se promijenilo. Kod kuće se rod vježba usput, uz posuđe ili odjeću: taj tanjur, ta žlica, to staklo. Djeci kojoj je teško savjetujte da imenicu uvijek izgovore naglas zajedno s pokaznom riječju jer će pogrešan spoj sama čuti. Brži učenici mogu smisliti još tri imenice koje u množini potpuno promijene oblik.',
    talk: [
      'Kako znaš kojeg je roda riječ „jezero“?',
      'Koja te množina iznenadila?',
      'Što se sve promijenilo u rečenici?',
    ],
    links:
      'Hrvatski jezik, 2–4. razred: imenice, rod i broj.',
    related: ['langWordTypes', 'testLanguageGrammar', 'langIjeJe'],
  },
  langIjeJe: {
    learn:
      'Dijete sluša je li slog dug ili kratak i bira ije ili je. Zatim uočava da se dugo ije često skraćuje u srodnoj riječi: cvijet, ali cvjetić. Pravilo ima iznimke, pa se česte riječi i pamte.',
    classroom:
      'Izgovarajte riječi polako i pretjerano dugo, a djeca rukom pokazuju dug ili kratak slog. Napravite na zidu dva stupca koja rastu cijele godine. Oblike u drugom zadatku pročitajte naglas prije pisanja. Rečenicu s pogreškama dajte kao detektivski zadatak, ali na kraju obavezno prepišite točnu, da pogrešan oblik ne ostane u pamćenju. Kod kuće je korisno da dijete svakog dana napiše po dvije teške riječi i upotrijebi ih u rečenici, umjesto da odjednom uči dug popis. Tko nije siguran, neka provjeri u rječniku ili pravopisu.',
    talk: [
      'Čuješ li razliku između „riječ“ i „rječnik“?',
      'Koju riječ uvijek moraš provjeriti?',
      'Kako pamtiš teške riječi?',
    ],
    links:
      'Hrvatski jezik, 2–5. razred: pravopis, pisanje ije i je.',
    related: ['testLanguageGrammar', 'langGenderNumber', 'langCapitalMarks'],
  },
  langReading: {
    learn:
      'Dijete čita s razumijevanjem: pronalazi podatak u tekstu, zaključuje ono što nije izravno rečeno i tumači postupak lika. Na kraju smišlja naslov, za što mora izdvojiti ono najvažnije.',
    classroom:
      'Neka prvo svi pročitaju tiho, a zatim naglas po ulogama. Kod prvog pitanja tražite dokaz iz teksta: tko kaže da je zima, neka pokaže po čemu zna. Posljednje pitanje nema jedan točan odgovor, pa saslušajte više mišljenja. Djeci koja sporije čitaju podijelite tekst na tri dijela i nakon svakog kratko porazgovarajte o tome što se dogodilo. Brži učenici mogu napisati što je dječak rekao kad je ostavio crtež. Kod kuće dijete može priču prepričati nekome tko je nije čitao, pa provjeriti je li spomenulo sve važno. Isti tekst pročitajte ponovno nakon nekoliko dana i usporedite koliko čitanje ide lakše.',
    talk: [
      'Kako se dječak osjećao na početku, a kako na kraju?',
      'Što bi ti učinio na Milinu mjestu?',
      'Zašto je dječak nacrtao baš dvije rukavice?',
    ],
    links:
      'Hrvatski jezik, 2. i 3. razred: čitanje s razumijevanjem; razgovor o pomaganju.',
    related: ['testReadingComprehension', 'langStoryPlan', 'coloringFeelings'],
  },
  langStoryPlan: {
    learn:
      'Dijete uči da priča ima početak, sredinu i kraj i da je lakše pisati kad se prvo napravi plan. Na kraju samo provjerava svoj tekst prema kratkom popisu.',
    classroom:
      'Prvo ispričajte zajedničku priču: svatko dodaje po jednu rečenicu. Zatim djeca popunjavaju plan, a mogu početi i crtežom, pa tek onda pisati. Riječi u vrhu su pomoć, a ne obaveza. Popis za provjeru upotrijebite na kraju: neka dijete uz svaku stavku pokaže mjesto u svojoj priči. Od plana priču prepišu u bilježnicu. Kod kuće dijete može plan prvo ispričati roditelju, pa ga tek onda zapisati. Kome je pisanje naporno, dovoljna je jedna rečenica u svakom dijelu.',
    talk: [
      'Što se neobično dogodilo tvojem liku?',
      'Koji ti je dio priče bilo najteže smisliti?',
      'Što bi promijenio kad bi priču pisao ponovno?',
    ],
    links:
      'Hrvatski jezik, 2–4. razred: jezično izražavanje i stvaralačko pisanje.',
    related: ['writingHandbookLatin', 'langReading', 'langOpposites'],
  },
  langCrossword: {
    learn:
      'Dijete piše riječi slovo po slovo i pazi na č, š i broj slova. Broj polja otkriva mu pogrešku, a skrivena riječ potvrđuje da je sve točno. U drugom dijelu riječ prepoznaje iz opisa.',
    classroom:
      'Objasnite da u svako polje ide jedno slovo. Prva je križaljka za samostalan rad, a opise u drugoj pročitajte zajedno s djecom koja sporije čitaju. Tko završi, neka na papiru s kvadratićima napravi križaljku sa svojim imenom u skrivenom stupcu i da je prijatelju da je riješi. Djeci kojoj je teško upišite po jedno slovo u svaku riječ ili im dajte odgovore na papiru, izmiješane, pa neka samo biraju. Kod kuće se ista igra može napraviti s imenima članova obitelji.',
    talk: [
      'Kako si znao da je riječ točno napisana?',
      'Koji ti je opis bio najlakši?',
      'Kako bi ti opisao riječ „sunce“?',
    ],
    links:
      'Hrvatski jezik, 1–3. razred: pisanje riječi i rječnik.',
    related: ['letterMatchLatin', 'initialLetterLatin', 'musicWords'],
  },
  langSentenceParts: {
    learn:
      'Dijete uči da se član rečenice prepoznaje pitanjem, a ne mjestom u rečenici. Vježba kratku rečenicu obogatiti objektom, atributom i priložnim oznakama.',
    classroom:
      'Rečenicu iz drugog zadatka napišite na kartice i podijelite djeci. Neka stanu u red, a zatim mijenjaju mjesta: rečenica i dalje ima isti subjekt. Uvijek počnite od predikata jer od njega postavljamo ostala pitanja. Upozorite da i u rečenici „U dvorištu rastu lipe“ subjekt može biti na kraju. Kod posljednjeg zadatka pročitajte nekoliko rješenja i usporedite kako se slika u glavi mijenja sa svakom dodanom riječju. Kod kuće dijete može uzeti jednu rečenicu iz lektire i postaviti sva pitanja. Djeci kojoj je teško dajte istu rečenicu izrezanu na dijelove, pa neka uz svaki dio prvo stave karticu s pitanjem.',
    talk: [
      'Od koje riječi počinješ rastavljati rečenicu?',
      'Može li rečenica biti bez objekta?',
      'Koja je dodana riječ najviše promijenila rečenicu?',
    ],
    links:
      'Hrvatski jezik, 4–5. razred: članovi rečenice.',
    related: ['langWordTypes', 'langCases', 'langSentenceOrder'],
  },
  langCases: {
    learn:
      'Dijete povezuje svaki padež s njegovim pitanjem i uočava da se imenici mijenja nastavak. U rečenicama bira oblik prema smislu, a ne napamet.',
    classroom:
      'Uz tablicu se poslužite pomoćnim riječima: nema učenika, dajem učeniku, vidim učenika, pričam o učeniku, idem s učenikom. Genitiv i akuzativ imenice „učenik“ su isti, kao i dativ i lokativ, pa neka odluče pitanje i smisao rečenice. Kod imenice „škola“ razlika između genitiva i akuzativa jasno se vidi. Vokativ odglumite dozivanjem i podsjetite na zarez. Djeci kojoj je teško ostavite pitanja na ploči tijekom cijelog sata. Kod kuće dijete može sklanjati ime svojeg ljubimca ili omiljenog predmeta. Tablicu s lista mogu zalijepiti u bilježnicu i služiti se njome kao podsjetnikom dok ne steknu sigurnost, a zatim je pokriti papirom.',
    talk: [
      'Koja dva padeža imenice „učenik“ izgledaju isto?',
      'Kako razlikuješ dativ i lokativ?',
      'Kad u govoru upotrebljavamo vokativ?',
    ],
    links:
      'Hrvatski jezik, 5. razred: sklonidba imenica.',
    related: ['langGenderNumber', 'langSentenceParts', 'testGrade5'],
  },
  langVerbTenses: {
    learn:
      'Dijete razlikuje prošlo, sadašnje i buduće vrijeme i vidi da se zajedno s vremenom mijenja cijeli glagolski oblik. Određuje lice i broj i prepoznaje infinitiv.',
    classroom:
      'Na podu označite tri polja: prošlo, sadašnje i buduće. Pročitajte rečenicu, a djeca stanu u pravo polje. Zatim ista rečenica putuje kroz sva tri. Obratite pažnju na pomoćne glagole i njihovo mjesto u rečenici, na primjer „Djeca su trčala“ i „Djeca će trčati“. Lice najlakše odrede kad ispred glagola stave zamjenicu. Kod infinitiva zastanite kod oblika „ići“ i „peći“ jer se često griješi u pisanju slova ć. Kod kuće dijete može napisati po jednu rečenicu o jučerašnjem, današnjem i sutrašnjem danu, pa podcrtati glagole u sve tri rečenice.',
    talk: [
      'Po čemu prepoznaješ prošlo vrijeme?',
      'Koja ti zamjenica pomaže odrediti lice?',
      'Kako glasi infinitiv od „idem“?',
    ],
    links:
      'Hrvatski jezik, 3–5. razred: glagolska vremena, lice i broj.',
    related: ['langWordTypes', 'langSentenceParts', 'testLanguageGrammar'],
  },
  artColorWheel: {
    learn:
      'Dijete razlikuje osnovne i izvedene boje i samo ih dobiva miješanjem. Uči da bijela i crna mijenjaju nijansu i da se od jedne boje može napraviti cijela ljestvica tonova.',
    classroom:
      'Podijelite samo crvenu, žutu, plavu, bijelu i crnu temperu, bez gotovih izvedenih boja. Djeca prvo popune tri osnovna polja, pa miješaju na poklopcu ili paleti. Crnu dodajte vrhom kista jer brzo prevlada. Ako radite bojicama, jednu boju nanesite preko druge laganim pritiskom. Gotove krugove izložite i usporedite različite zelene. Kod kuće se boje mogu miješati i s vodom i prehrambenim bojama u prozirnim čašama. Djeci koja su nesigurna recite da prvo isprobaju mješavinu na posebnom papiru, a u krug nanesu tek boju kojom su zadovoljna.',
    talk: [
      'Koje dvije boje daju zelenu?',
      'Zašto nisu svi dobili istu ljubičastu?',
      'Gdje u učionici vidiš izvedene boje?',
    ],
    links:
      'Likovna kultura, 1–4. razred: osnovne i izvedene boje.',
    related: ['colors', 'artWarmCool', 'colorByNumber'],
  },
  artWarmCool: {
    learn:
      'Dijete razvrstava boje na tople i hladne i svjesno ih bira. Uspoređuje dvije slike istog krajolika i riječima opisuje raspoloženje koje su boje stvorile.',
    classroom:
      'Prije bojenja razvrstajte bojice na dvije hrpe i razgovarajte zašto ih tako zovemo. Podsjetite da sunce na drugoj slici može biti i plavo ili ljubičasto jer slikar ne mora oponašati stvarnost. Mogu raditi i u paru, svatko po jednu sliku, pa ih izrežu i zalijepe zajedno. Na kraju usporedite radove cijelog razreda. Kod kuće dijete može razvrstati odjeću ili igračke na tople i hladne boje i reći kojih ima više. Djeci koja teže završavaju veliku površinu dopustite da nebo oboje položenom bojicom ili da rade vodenim bojama.',
    talk: [
      'Koje godišnje doba vidiš na prvoj, a koje na drugoj slici?',
      'Koja je slika mirnija?',
      'Koje bi boje odabrao za svoju sobu?',
    ],
    links:
      'Likovna kultura, 1–4. razred: tople i hladne boje.',
    related: ['artColorWheel', 'coloringSeasons', 'coloringFeelings'],
  },
  artLineKinds: {
    learn:
      'Dijete upoznaje liniju kao osnovno sredstvo crteža i vidi da linija može djelovati mirno ili nemirno. Popunjavajući ribu, spaja različite linije u cjelinu.',
    classroom:
      'Neka prvo linije crtaju prstom po zraku, a zatim hodaju po njima kao po konopcu. Na listu rade flomasterom ili crnom olovkom, bez boje, da linija dođe do izražaja. Podsjetite da jedno polje može imati guste, a drugo rijetke linije. Gotove ribe izrežite i napravite zajednički akvarij na panou. Kod kuće se iste linije mogu crtati prstom po brašnu na plehu ili štapom po pijesku. Djeci kojoj spirala teško ide pokažite prvo jednu veliku petlju, pa dvije, pa tek onda cijeli niz sitnih petlji kao na uzorku.',
    talk: [
      'Koja linija sliči moru, a koja munji?',
      'Kakvu liniju ostavlja puž, a kakvu zec?',
      'Što se mijenja kad su linije gušće?',
    ],
    links:
      'Likovna kultura, 1–3. razred: linija; priprema i vježba za pisanje.',
    related: ['lines', 'waves', 'artTextures'],
  },
  artSelfPortrait: {
    learn:
      'Dijete upoznaje osnovne odnose na licu: oči su otprilike na sredini glave, a ne pri vrhu. Promatra oblik lica, boju očiju i kose i uočava ono po čemu je posebno.',
    classroom:
      'Osigurajte mala ogledala ili crtajte po fotografiji od kuće. Neka djeca prvo rukama izmjere: od vrha glave do očiju i od očiju do brade. Pomoćne su linije blage, pa se mogu precrtati ili obrisati. Radove bez imena izložite i pogađajte tko je tko. Usporedite ih s radovima istog djeteta na kraju godine. Djeci koja kažu da ne znaju crtati predložite da krenu od onoga što im je najlakše, na primjer od kose ili naočala, a oči ostave za kraj. Kod kuće mogu na isti način nacrtati nekoga iz obitelji i usporediti što im je zajedničko.',
    talk: [
      'Što si primijetio tek kad si se dobro pogledao?',
      'Kako crtež pokazuje da si raspoložen?',
      'Po čemu se tvoje lice razlikuje od drugih?',
    ],
    links:
      'Likovna kultura, 1–5. razred: portret; priroda i društvo: ja i drugi.',
    related: ['worldBody', 'coloringFeelings', 'artMask'],
  },
  artMandala: {
    learn:
      'Dijete boji sitnija polja, vježba strpljenje i uočava simetriju oko sredine. Birajući boje unaprijed, planira ritam: iste latice dobivaju istu boju.',
    classroom:
      'Neka prvo odaberu najviše šest boja i oboje kružiće na dnu lista. Kreću od sredine, prsten po prsten. Uz tihu glazbu list može trajati i dva sata, a nitko ne mora završiti odjednom. Pokažite razliku: jedna mandala s dvije boje i jedna sa šest. Za starije: neka na prazan krug šestarom nacrtaju svoju. Djeci kojoj su sitna polja naporna dopustite da oboje samo srednji cvijet, a ostalo ostave za drugi dan. Naoštrene drvene bojice bolje su od debelih flomastera jer ne prelaze preko rubova. Kod kuće mandala može biti miran zajednički posao roditelja i djeteta.',
    talk: [
      'Koliko se puta ponavlja ista latica?',
      'Kakav si osjećaj imao dok si bojio?',
      'Gdje u prirodi vidiš krug s laticama?',
    ],
    links:
      'Likovna kultura, 2–5. razred: ritam, simetrija i boja.',
    related: ['symmetry', 'artKilim', 'coloringFlowers'],
  },
  artKilim: {
    learn:
      'Dijete uočava kako se motiv ponavlja i prenosi ga kvadratić po kvadratić. Razvija osjećaj za ritam i simetriju, a usput upoznaje ćilim kao dio narodnog stvaralaštva.',
    classroom:
      'Donesite pravi ćilim ili fotografiju i potražite motiv koji se ponavlja. Zatim zajedno pročitajte prvi red šare: koliko praznih, pa koliko obojenih polja. Neka prvo označe polja točkicom, pa tek onda boje. Trake izrežite i spojite u zajednički ćilim razreda. Pitajte kod kuće imaju li baka ili djed stari ćilim. Djeci kojoj je teško pokrijte papirom sve redove osim onoga koji upravo prenose, da se ne izgube u mreži. Kod kuće se ista šara može složiti od kockica ili nanizati od perlica. Gotov rad može postati i lijep straničnik za knjigu.',
    talk: [
      'Na kojem se polju šara ponovno pojavljuje?',
      'Zašto su ljudi ukrašavali ćilime?',
      'Koju bi šaru ti smislio?',
    ],
    links:
      'Likovna kultura, 2–5. razred: ornament i ritam; priroda i društvo: tradicija.',
    related: ['pattern', 'copy', 'artMandala'],
  },
  artFinishDrawing: {
    learn:
      'Dijete razvija maštu i fleksibilno razmišljanje: isti početak može postati mnogo različitih stvari. Dajući naziv crtežu, povezuje sliku i riječ.',
    classroom:
      'Pokažite na ploči krug i pitajte što sve može biti, dok ne skupite deset ideja. Zatim svatko radi sam, bez gledanja kod drugih. Papir se smije okretati. Kad završe, usporedite što je nastalo od istih točaka. Nemojte ocjenjivati ljepotu crteža, nego pohvalite neobičnu ideju. Jedan okvir može postati početak priče. Djetetu koje dugo gleda u prazan okvir predložite da list okrene naopako ili da se sjeti nečega iz kuhinje, šume ili svemira. Kod kuće roditelj i dijete mogu crtati isti početak na dva papira, pa na kraju usporediti ideje.',
    talk: [
      'Što je sve nastalo od valovite linije?',
      'Koji ti je početak bio najteži?',
      'Koji te naziv nasmijao?',
    ],
    links:
      'Likovna kultura, 1–5. razred: maštovito crtanje; jezik: pričanje po slici.',
    related: ['langStoryPlan', 'outlines', 'artLineKinds'],
  },
  artLightDark: {
    learn:
      'Dijete kontrolira pritisak olovke i dobiva više tonova jednom olovkom. Uočava da sjena ovisi o svjetlu i da zbog nje ravan crtež izgleda kao da ima volumen.',
    classroom:
      'Zamračite učionicu i osvijetlite loptu svjetiljkom s jedne strane. Neka djeca pokažu najsvjetliji i najtamniji dio, a zatim pomičite svjetiljku. Ljestvicu rade meko, u više slojeva, a ne odmah jakim pritiskom. Kod kutije se svaka strana sjenča drukčijim tonom, a kod lopte je prijelaz postupan. Najbolje se radi mekšom olovkom, na primjer 2B, dok tvrda olovka ne može dati taman ton. Djeca koja jako pritišću neka prvo sjenčaju na posebnom papiru. Kod kuće mogu navečer, uz jednu svjetiljku, promatrati sjenu čaše i nacrtati je iz dvaju položaja.',
    talk: [
      'Gdje je na lopti najsvjetlije mjesto?',
      'Što se događa sa sjenom kad pomakneš svjetiljku?',
      'Kako jednom olovkom dobivaš više tonova?',
    ],
    links:
      'Likovna kultura, 3–5. razred: svijetlo i tamno, oblik i prostor.',
    related: ['artTextures', 'mathGeometry', 'artLineKinds'],
  },
  artTextures: {
    learn:
      'Dijete povezuje dodir i crtež: istom olovkom crta grubu ciglu i meko krzno, mijenjajući vrstu i gustoću linija. Tehnikom otiska otkriva šare koje oko teško vidi.',
    classroom:
      'Počnite dodirom: u vrećici pripremite koru, vunu, kamen i tkaninu, pa neka djeca opisuju ono što osjećaju. Za otisak uzmite tanak papir i olovku ili voštanu boju položenu bočno. Otiske mogu napraviti na posebnom papiru, izrezati i zalijepiti u polja. Od preostalih isječaka napravite kolaž. Djeci kojoj je precrtavanje teško predložite da prvo prate uzorak prstom i kažu kakve su linije: duge, kratke, guste ili savijene. Kod kuće mogu napraviti zbirku otisaka, na primjer gumb, ključ, košara i tkanina, i pustiti ukućane da pogađaju što je što.',
    talk: [
      'Koja je površina najhrapavija?',
      'Kako si nacrtao da je krzno meko?',
      'Što si otkrio na otisku lista?',
    ],
    links:
      'Likovna kultura, 2–5. razred: tekstura; priroda i društvo: svojstva materijala.',
    related: ['artLightDark', 'artLineKinds', 'worldSenses'],
  },
  artMask: {
    learn:
      'Dijete crta simetričan oblik brojeći kvadratiće od osi. Birajući boje i ime, gradi lik, pa crtež postaje i početak priče ili male predstave.',
    classroom:
      'Pokažite kako se točka prenosi: tri kvadratića lijevo od crte postaju tri kvadratića desno. Neka prvo označe kutove, pa ih spoje. Kad je oboje, maska se može zalijepiti na karton, izrezati i prorezati za oči, uz pomoć odraslih. Na kraju svaka maska kaže svoje ime i pokaže svoju moć pokretom. Djeci kojoj je teško označite nekoliko kutova na desnoj strani, pa neka ih samo povežu. Os simetrije provjerite malim ogledalom postavljenim na isprekidanu crtu. Kod kuće dijete može masku oslikati i temperama, a list prethodno zalijepiti na tvrđi papir da se ne savija.',
    talk: [
      'Kako si našao mjesto za drugo oko?',
      'Kakav je karakter tvoje maske?',
      'Kada ljudi nose maske?',
    ],
    links:
      'Likovna kultura, 2–5. razred: simetrija i maska; matematika: osna simetrija.',
    related: ['symmetry', 'artSelfPortrait', 'copy'],
  },
  musicNotes: {
    learn:
      'Dijete povezuje mjesto note na crtovlju s njezinim imenom i visinom tona. Uočava da note idu redom: crta, praznina, crta, praznina.',
    classroom:
      'Otpjevajte ljestvicu uz pokret ruke, svaki ton malo više. Zatim na podu trakom napravite pet crta i neka djeca stanu na mjesto zadane note. Kod čitanja pomaže oslonac: nota so je na crti oko koje se ključ zavija. Treći zadatak rješavajte običnom olovkom, da se nota lako ispravi. Djeci kojoj je teško ostavite prvi red kao pomoć i neka od poznate note broje korake prema gore ili prema dolje. Kod kuće se imena nota mogu vježbati uz kartice: na jednoj strani nota, na drugoj ime. Dovoljno je pet minuta na dan, uz pjevanje svake note.',
    talk: [
      'Koja nota ima svoju malu crtu?',
      'Kako znaš da je la više od fa?',
      'Koju notu najlakše prepoznaješ?',
    ],
    links:
      'Glazbena kultura, 3–5. razred: notno pismo i ljestvica.',
    related: ['musicTrebleClef', 'musicKeyboard', 'musicHighLow'],
  },
  musicTrebleClef: {
    learn:
      'Dijete uči nacrtati violinski ključ od početne točke i zna da crtovlje ima pet crta i četiri praznine, koje se broje odozdo.',
    classroom:
      'Ključ prvo nacrtajte na ploči polako, u tri dijela: spirala, luk prema gore i ravna crta prema dolje. Djeca ga prate po zraku, pa po klupi. Na listu svatko tri puta prijeđe veliki ključ, svaki put drugom bojom. Mali su ključevi teži, pa pohvalite trud. Ne tražite savršen oblik, nego da spirala obavije drugu crtu. Ljevacima okrenite papir onako kako im odgovara. Kod kuće se ključ može pisati prstom po brašnu ili oblikovati od vunice i plastelina, što pomaže djeci koja još nemaju sigurnu ruku. Najljepši ključ iz reda neka svatko sam zaokruži.',
    talk: [
      'Koju crtu obavija spirala ključa?',
      'Koliko crta, a koliko praznina ima crtovlje?',
      'Na što te podsjeća oblik ključa?',
    ],
    links:
      'Glazbena kultura, 2–5. razred: crtovlje i violinski ključ.',
    related: ['musicNotes', 'waves', 'artLineKinds'],
  },
  musicNoteValues: {
    learn:
      'Dijete razlikuje cijelu notu, polovinku, četvrtinku i osminku i zna koliko doba traje svaka. Zbrajajući ih, uočava odnos cjeline i dijelova: dvije osminke traju kao jedna četvrtinka.',
    classroom:
      'Svaku notu prvo izvedite: pljesnite i držite dlanove spojene dok brojite dobe. Podijelite razred: jedni drže cijelu notu, a drugi plješću četvrtinke. Pokažite krug izrezan na polovine, četvrtine i osmine. Kod taktova neka djeca prvo ispod nota upišu broj doba, pa tek onda crtaju. Djeci kojoj je teško ispod svake note nacrtajte onoliko crtica koliko doba traje. Kod kuće se može izrezati papirnata traka za cijelu notu, pa je presavijati na polovine, četvrtine i osmine. Tako dijete rukama provjeri zadatke prije nego što ih upiše.',
    talk: [
      'Koja nota traje najdulje?',
      'Koliko osminki stane u jednu dobu?',
      'Gdje si još čuo za polovine i četvrtine?',
    ],
    links:
      'Glazbena kultura, 3–5. razred: notne vrijednosti; matematika: razlomci.',
    related: ['mathFractions', 'musicRhythm', 'musicNotes'],
  },
  musicRhythm: {
    learn:
      'Dijete čita znakove za jedan pljesak, dva brza pljeska i pauzu i izvodi ih u ravnomjernom tempu. Uči da je i tišina dio glazbe.',
    classroom:
      'Održavajte puls tapkanjem noge, a djeca izgovaraju: ta, ti-ti, a na pauzu prst na usta. Kad red ide sigurno, podijelite razred na četiri skupine, svaka svoj red. Zatim ih spojite u mali orkestar. Ritmove koje djeca smisle razmijenite: jedan svira, a drugi pokazuje koji je red čuo. Djeca kojoj je teško neka prvo samo izgovaraju slogove, bez pljeskanja, a pljesak dodajte tek kad glas ide ravnomjerno. Kod kuće se ritam može kucati drvenim žlicama. Neka roditelj ponovi ritam koji je dijete smislilo, pa zamijenite uloge.',
    talk: [
      'Što radimo kad vidimo znak za pauzu?',
      'Koji ti je red bio najteži?',
      'Kako zvuči tvoje ime u ritmu?',
    ],
    links:
      'Glazbena kultura, 1–4. razred: ritam i stvaralaštvo.',
    related: ['musicNoteValues', 'langSyllables', 'musicLoudSoft'],
  },
  musicInstruments: {
    learn:
      'Dijete prepoznaje glazbala i razvrstava ih po načinu na koji zvuče: titra žica, struji zrak ili se udara. Svoje zaključke zapisuje svojim riječima.',
    classroom:
      'Pustite kratke snimke svakog glazbala i neka djeca pokazuju sličicu. O klaviru i harmonici razgovarajte posebno: oba imaju tipke, ali u klaviru batić udara žicu, a u harmonici struji zrak. Zato je za njih posebna boja. Kod kuće mogu napraviti zvečku od bočice i riže i reći kojoj skupini pripada. Djeci koja neka glazbala nisu vidjela pokažite fotografiju ili snimku prije bojenja. Kod kuće neka uz omiljenu pjesmu pokušaju prepoznati barem dva glazbala. Ako netko u razredu svira, zamolite to dijete da donese glazbalo i pokaže kako nastaje zvuk.',
    talk: [
      'Kako nastaje zvuk na bubnju?',
      'Po čemu su truba i frula slične?',
      'Koje si glazbalo čuo uživo?',
    ],
    links:
      'Glazbena kultura, 1–4. razred: glazbala; priroda i društvo: zvuk.',
    related: ['coloringMusic', 'musicListening', 'musicWords'],
  },
  musicLoudSoft: {
    learn:
      'Dijete razlikuje jačinu zvuka i upoznaje oznake piano, mezzoforte i forte. Plješćući prema veličini krugova, izvodi crescendo i decrescendo i uči upravljati jačinom.',
    classroom:
      'Počnite minutom slušanja: što se čuje u učionici, a što izvana. Kod prvog zadatka prihvatite razlike jer zrakoplov daleko na nebu nije glasan. Zatim recite istu rečenicu tiho, srednje i glasno. Kod krugova dirigirajte rukama, pa dirigiranje prepustite djeci. Na kraju razgovarajte kada nam jak zvuk smeta. Djeci osjetljivoj na buku najavite glasne dijelove i dopustite da pokriju uši. Kod kuće se jačina može vježbati uz priču: medvjed govori glasno, a miš šapuće. Na kraju sata pokažite rukom znak za tiho i služite se njime i na drugim satima, umjesto podizanja glasa.',
    talk: [
      'Koji ti zvuk najviše smeta?',
      'Zašto skladatelj negdje želi tišinu?',
      'Je li tiho isto što i sporo?',
    ],
    links:
      'Glazbena kultura, 1–4. razred: dinamika.',
    related: ['musicRhythm', 'musicHighLow', 'worldSenses'],
  },
  musicHighLow: {
    learn:
      'Dijete uspoređuje visinu tonova i prati ide li melodija prema gore, prema dolje ili ostaje na istom mjestu. Razlikuje visinu od jačine, što se često miješa.',
    classroom:
      'Odsvirajte ili otpjevajte dva tona, a djeca ustaju kad čuju viši i čučnu kad čuju dublji. Zatim rukom u zraku crtaju kretanje melodije. Drugi zadatak rješavajte notu po notu, pokrivajući ostatak papirom. Glasove životinja obavezno odglumite. Naglasite da miš može cijukati tiho, ali visoko. Djeci kojoj je teško prvo dajte tonove koji su daleko jedan od drugoga, pa razliku postupno smanjujte. Kod kuće se čaše s različitom količinom vode mogu kucnuti žlicom i poredati od najdubljeg do najvišeg tona. To dijete čuje, vidi i samo provjeri.',
    talk: [
      'Može li dubok glas biti tih?',
      'Gdje melodija ostaje na istom tonu?',
      'Čiji je glas u razredu najdublji?',
    ],
    links:
      'Glazbena kultura, 2–4. razred: visina tona i melodija.',
    related: ['musicNotes', 'musicLoudSoft', 'musicKeyboard'],
  },
  musicKeyboard: {
    learn:
      'Dijete pronalazi tonove na tipkama i prati zapis melodije slijeva nadesno. Uočava redove koji se ponavljaju i tako razumije da pjesma ima oblik.',
    classroom:
      'Neka djeca prvo oboje tipke, a zatim krugove istim bojama. Melodiju prvo otpjevajte slovima, pa svirajte po nacrtanoj klavijaturi, svaki prst na svojoj tipki. Pravo glazbalo dođe na kraju, u malim skupinama. Pitajte tko prepoznaje melodiju: nastala je u Francuskoj u 18. stoljeću i pjeva se diljem svijeta s različitim riječima. Djeci kojoj je teško dajte samo prvi red melodije dok ga ne odsviraju bez zastajanja, a zatim dodajte drugi. Kod kuće se klavijatura s lista može zalijepiti na karton i upotrijebiti za tihu vježbu. Važnije je ravnomjerno svirati nego brzo.',
    talk: [
      'Koji su redovi potpuno isti?',
      'Gdje se nalaze crne tipke?',
      'Po kojem tonu prepoznaješ početak melodije?',
    ],
    links:
      'Glazbena kultura, 1–5. razred: sviranje i oblik pjesme.',
    related: ['musicNotes', 'musicHighLow', 'coloringMusic'],
  },
  musicListening: {
    learn:
      'Dijete sluša pažljivo i s ciljem, imenuje osobine glazbe i izražava doživljaj crtežom i riječima. Uči svoju ocjenu objasniti, a ne samo reći sviđa mi se.',
    classroom:
      'Odaberite kratku skladbu, do četiri minute, i pustite je dva puta. Prvi se put samo sluša, zatvorenih očiju. Drugi put djeca zaokružuju i crtaju. Naslov otkrijte tek na kraju i usporedite ga s crtežima. Listove čuvajte u mapi, pa na kraju godine svatko ima svoj glazbeni dnevnik. Mlađoj djeci pročitajte ponuđene riječi naglas i objasnite što znači svečana ili tajanstvena glazba. Kod kuće dijete može popuniti isti list za pjesmu koju vole roditelji, pa usporediti dojmove. Ne ispravljajte doživljaj; tražite samo da kaže što ga je u glazbi na to navelo.',
    talk: [
      'Što si zamislio dok je glazba svirala?',
      'Koje si glazbalo prvo prepoznao?',
      'Zašto dvoje ljudi istu glazbu čuje drukčije?',
    ],
    links:
      'Glazbena kultura, 1–5. razred: slušanje glazbe; likovna kultura.',
    related: ['musicInstruments', 'coloringFeelings', 'artLineKinds'],
  },
  musicWords: {
    learn:
      'Dijete ponavlja glazbene pojmove kao što su ritam, tempo i melodija, vježba pažnju i pravilno pisanje. U drugom zadatku povezuje riječ s njezinim značenjem.',
    classroom:
      'List je dobar za kraj teme ili zamjenu sata. Savjetujte sustav: prvo traži rijetko slovo, na primjer J ili V, pa gledaj desno i dolje. Pronađenu riječ dijete označi i na popisu. Prije rečenica neka svatko za tri riječi usmeno objasni što znače. Brži mogu na papiru s kvadratićima sastaviti svoju mrežu za prijatelja. Djeci kojoj je teško pokažite prvo slovo i smjer za dvije ili tri riječi. Kod kuće se potraga može igrati na vrijeme, ali samo ako to dijete zabavlja. Riječi koje su im nepoznate neka upišu u rječnik glazbenih pojmova na kraju bilježnice.',
    talk: [
      'Što znači riječ tempo?',
      'Koju si riječ najteže pronašao?',
      'Koju bi riječ ti dodao u mrežu?',
    ],
    links:
      'Glazbena kultura, 2–5. razred: glazbeni pojmovi.',
    related: ['langCrossword', 'musicInstruments', 'musicListening'],
  },
  worldSenses: {
    learn:
      'Dijete imenuje pet osjetila i razumije da jednu stvar najčešće upoznajemo pomoću više njih. Kratko promatranje bez vida pokazuje mu koliko se oslanja na oči.',
    classroom:
      'Pripremite kutiju iznenađenja: predmete koje djeca pogađaju samo dodirom ili mirisom. Provjerite prije toga da nitko nema alergiju. Tablicu popunite zajedno za jabuku, a ostalo u paru. Odgovori se mogu razlikovati, važno je objašnjenje. Podsjetite da se nepoznate stvari nikad ne kušaju i ne mirišu izbliza. Djeci koja se boje zatvoriti oči predložite da samo spuste pogled ili pokriju oči dlanovima. Kod kuće dijete može isto ponoviti na balkonu, u parku i u kuhinji, pa usporediti što je gdje čulo i namirisalo. Tako vidi da svako mjesto ima svoj zvuk i miris.',
    talk: [
      'Kojim osjetilom upoznaješ glazbu?',
      'Što si čuo tek kad si zatvorio oči?',
      'Kako se snalazi čovjek koji ne vidi?',
    ],
    links:
      'Priroda i društvo, 1. i 2. razred: moje tijelo i osjetila.',
    related: ['worldBody', 'musicLoudSoft', 'coloringHandWash'],
  },
  worldBody: {
    learn:
      'Dijete imenuje dijelove tijela, i one koje rjeđe spominje, kao što su lakat i rame, i zna čemu služe. Povezuje ih sa svakodnevnim navikama koje čuvaju zdravlje.',
    classroom:
      'Počnite igrom: vi kažete dio tijela, a djeca ga dodirnu, prvo polako, pa sve brže. Riječi ispod crteža su pomoć i mogu se presaviti za one koji žele teže. Treći zadatak povežite sa stvarnim danom: spavanje, voda, kretanje, pranje ruku. Od velikih papira možete napraviti obris jednog djeteta i zajedno upisati dijelove. Djeci koja tek uče pisati čitajte riječi redom, a ona neka upisuju samo početno slovo. Kod kuće se zdrave navike mogu pretvoriti u malu tablicu na hladnjaku, u kojoj dijete svaku večer označi što je napravilo. Nakon tjedan dana zajedno pogledajte što je bilo najteže.',
    talk: [
      'Koji dio tijela upotrebljavaš dok pišeš?',
      'Što bi bilo teško bez lakta?',
      'Koju zdravu naviku želiš uvesti?',
    ],
    links:
      'Priroda i društvo, 1–3. razred: ljudsko tijelo i zdravlje.',
    related: ['worldSenses', 'coloringHandWash', 'coloringFood'],
  },
  worldPlantParts: {
    learn:
      'Dijete prepoznaje korijen, stabljiku, list i cvijet i zna što svaki dio radi za biljku. Zatim znanje prenosi na hranu: mrkva je korijen, a zrno graška sjeme.',
    classroom:
      'Donesite jednu travku ili maslačak s korijenom i pustite djecu da ga promatraju povećalom. Zatim popunite crtež. Spajanje riješite u paru, uz objašnjenje: što bi bilo da biljka nema korijen? Za treći zadatak donesite mrkvu, salatu, jabuku i grašak ili njihove slike, pa neka ih djeca razvrstavaju. Djeci kojoj je teško prvo pokažite dio na pravoj biljci, pa tek onda isti dio na crtežu. Kod kuće se mrkvin vrh može staviti u tanjurić s vodom, a dijete će za nekoliko dana vidjeti nove listiće. Usput tražite u kuhinji hranu od svakog dijela biljke.',
    talk: [
      'Zašto biljci treba korijen?',
      'Koji dio biljke jedeš kad jedeš mrkvu?',
      'Zašto su cvjetovi šareni?',
    ],
    links:
      'Priroda i društvo, 1–4. razred: biljke.',
    related: ['worldPlantGrowth', 'coloringFlowers', 'testNatureSociety'],
  },
  worldPlantGrowth: {
    learn:
      'Dijete upoznaje redoslijed rasta: zrno, klica, prvi listovi, mlada biljka. Uči i kako radi istraživač: promatrati redovito, mjeriti i zapisivati i kad se ništa ne vidi.',
    classroom:
      'Potrebni su prozirna čaša, vata, voda i dva-tri zrna jer neko možda neće proklijati. Vata treba biti vlažna, a ne potopljena. Napravite i dvije usporedbe: jednu čašu u mraku i jednu bez vode. Bilježenje traje dvije minute, najbolje na početku sata. Ako zrno ne proklija, i to je rezultat o kojem vrijedi razgovarati. Djeci kojoj je mjerenje teško pomozite da nulu na ravnalu postave točno uz površinu vate. Ako pokus radite kod kuće, čašu držite na svijetlom mjestu, ali ne na radijatoru.',
    talk: [
      'Što je prvo izraslo iz zrna?',
      'Što se dogodilo sa zrnom u mraku?',
      'Zašto mjerimo istog dana i na isti način?',
    ],
    links:
      'Priroda i društvo, 1–4. razred: biljke i pokusi; matematika: mjerenje.',
    related: ['worldPlantParts', 'mathMeasuring', 'worldFloatSink'],
  },
  worldAnimalYoung: {
    learn:
      'Dijete uči nazive mladunaca, od kojih neke, kao ždrijebe i jare, rijetko čuje. Razlikuje domaće i divlje životinje prema tome tko se o njima brine i gdje žive.',
    classroom:
      'Podijelite kartice sa životinjama i mladuncima, pa neka djeca glasom životinje traže svoj par. Zatim rješavaju list. Kod razvrstavanja pitajte za objašnjenje: jež može doći u dvorište, ali se sam brine o sebi. Djeca sa sela često znaju više, pa im prepustite riječ. Na kraju napravite popis što dobivamo od životinja. Djeci kojoj je teško prvo dajte parove koje sigurno znaju, kao što su krava i tele ili pas i štene, a ostale pronađite zajedno. Kod kuće mogu potražiti mladunče neke divlje životinje, na primjer medvjeda ili lisice, i sutradan ga predstaviti drugima.',
    talk: [
      'Kako se zove mladunče koze?',
      'Po čemu znaš da je životinja domaća?',
      'O kojoj bi se životinji ti mogao brinuti?',
    ],
    links:
      'Priroda i društvo, 1. i 2. razred: životinje; jezik: rječnik.',
    related: ['coloringAnimals', 'coloringForestAnimals', 'worldLivingNature'],
  },
  worldLivingNature: {
    learn:
      'Dijete razlikuje živu i neživu prirodu i provjerava svoje mišljenje pomoću osobina: živa bića dišu, hrane se, rastu i razmnožavaju se. Uočava da je biljka živa iako ne hoda.',
    classroom:
      'Pitajte prvo: je li jela živa? A oblak, koji se kreće? Tako se vidi da kretanje nije dovoljno. Zatim razvrstajte sličice. Kod osobina provjerite svaku na ribi i na cvijetu; ako ne vrijedi za oboje, nije zajednička. Treći zadatak riješite vani, s podlogom i olovkom, pa usporedite nalaze. Djecu koja se dvoume kod drveta podsjetite na pitanja: hrani li se, raste li, daje li nove biljke? Kod kuće neka na jednoj polici ili u jednoj prostoriji pronađu po tri primjera i objasne ih ukućanima. Dobar su povod za razgovor i sjemenke jer na prvi pogled ne pokazuju život.',
    talk: [
      'Zašto je drvo živo biće?',
      'Rastu li kamen i oblak?',
      'Što živom biću treba od nežive prirode?',
    ],
    links:
      'Priroda i društvo, 1–3. razred: priroda oko nas.',
    related: ['worldPlantParts', 'worldAnimalYoung', 'testNatureSociety'],
  },
  worldWaterCycle: {
    learn:
      'Dijete razumije da se voda ne gubi, nego stalno kruži i mijenja stanje. Povezuje pojave koje poznaje, kišu, snijeg, rosu i paru, u jednu cjelinu.',
    classroom:
      'Napravite pokus: u staklenku ulijte malo tople vode, pokrijte je tanjurom s ledom i promatrajte kapljice. To radi odrasla osoba. Zatim djeca prate strelice prstom i pričaju priču jedne kapi. Kod posljednjeg zadatka razgovarajte o pari: ono bijelo iznad lonca već su sitne kapljice. Crtež oboje na kraju. Djeci kojoj je teško čitajte ponuđene riječi redom i pokazujte broj na crtežu. Kod kuće neka obilježe rub lokve kredom i vrate se nakon nekoliko sati da vide koliko se smanjila. Dva načina štednje vode mogu odmah isprobati i zapisati kako im je išlo.',
    talk: [
      'Odakle dolazi voda u oblaku?',
      'Kamo ode lokva nakon kiše?',
      'Kada kod kuće trošimo najviše vode?',
    ],
    links:
      'Priroda i društvo, 2–4. razred: voda i vremenske pojave.',
    related: ['worldWeatherDiary', 'testNatureSociety', 'coloringRecycle'],
  },
  worldWeatherDiary: {
    learn:
      'Dijete redovito promatra i bilježi, čita termometar i zaključuje iz tablice. Povezuje vrijeme s odjećom i ponašanjem i vidi zašto je važno mjeriti u isto doba dana.',
    classroom:
      'Dogovorite točno vrijeme promatranja, na primjer na početku drugog sata. Dežurni učenik čita termometar, a svi upisuju. Za vikend dijete bilježi kod kuće. Ako ponovite dnevnik u listopadu, siječnju i svibnju, dobit ćete lijepu usporedbu godišnjih doba, a od temperatura možete nacrtati grafikon. Djeci koja još ne čitaju termometar sigurno prvo pokažite gdje je nula, a zatim zajedno brojite crtice. Kod kuće mogu usporediti svoju prognozu s onom na televiziji. Ako neki dan preskoče, polje neka ostane prazno jer se podatak ne izmišlja, i to je važan dio promatranja.',
    talk: [
      'Kada je bilo najtoplije?',
      'Je li tvoja prognoza bila točna?',
      'Zašto mjerimo uvijek u isto vrijeme?',
    ],
    links:
      'Priroda i društvo, 1–4. razred: vrijeme i godišnja doba; matematika: podaci.',
    related: ['mathBarChart', 'coloringWeather', 'timeWeek'],
  },
  worldCompass: {
    learn:
      'Dijete određuje glavne strane svijeta pomoću Sunca i kompasa i primjenjuje ih na planu. Opisujući put, upotrebljava točne izraze umjesto „tamo“ i „ovuda“.',
    classroom:
      'Izađite ujutro u dvorište, okrenite se prema Suncu i raširite ruke. Označite kredom strane svijeta i igrajte: „Tri koraka na sjever!“ U učionici zalijepite oznake na zidove. Na planu je sjever gore, što pokazuje strelica. Brži učenici mogu smisliti svoj put, a prijatelj pogađa kamo su stigli. Djeca kojoj je teško neka prst postave na školu i pomiču ga polje po polje, izgovarajući stranu svijeta. Kod kuće neka uz pomoć roditelja otkriju na koju stranu gleda njihov prozor i kada kroz njega ulazi Sunce. Zatim mogu nacrtati jednostavan plan svoje ulice.',
    talk: [
      'Na kojoj su strani svijeta vrata naše učionice?',
      'Kako bi se snašao bez kompasa?',
      'Što je južno od škole na planu?',
    ],
    links:
      'Priroda i društvo, 2–4. razred: orijentacija u prostoru i plan.',
    related: ['mathCoordinates', 'coloringTraffic', 'maze'],
  },
  worldFloatSink: {
    learn:
      'Dijete uči korake pokusa: pretpostavka, provjera, bilježenje i zaključak. Otkriva da nije važno samo je li predmet velik, nego i od čega je napravljen.',
    classroom:
      'Pripremite prozirnu posudu, krpu i predmete iz tablice. Obavezno prvo popunite pretpostavke, prije nego što bilo što dodirne vodu. Naglasite da pogrešna pretpostavka nije pogreška, nego otkriće. Zadatak za kraj: neka isti komad plastelina jednom bude kuglica, a drugi put čamac, pa usporedite. Uz vodu uvijek treba biti odrasla osoba. Djeci koja se teško odlučuju recite da prvo uzmu predmet u ruku i osjete koliko je težak. Podijelite uloge u skupini: jedno spušta predmet, drugo promatra, treće zapisuje, pa ih zamijenite. Kod kuće se pokus lako ponavlja u umivaoniku, s drugim predmetima koje dijete samo odabere.',
    talk: [
      'Koji te predmet iznenadio?',
      'Zašto jabuka pluta, a mali novčić tone?',
      'Kako mogu plutati veliki brodovi?',
    ],
    links:
      'Priroda i društvo, 1–4. razred: pokusi i svojstva materijala.',
    related: ['worldPlantGrowth', 'coloringPirates', 'worldWaterCycle'],
  },
  worldRivers: {
    learn:
      'Dijete razvrstava rijeke po slijevovima i uz pomoć karte povezuje ih s gradovima. Razumije pojmove izvor, pritok i ušće i prati put vode do mora.',
    classroom:
      'List rješavajte uz kartu: dijete prvo prstom prati rijeku od izvora do ušća, pa tek onda upisuje. Pokažite da Sana prvo stiže u Unu, a Una u Savu, pa sve one pripadaju crnomorskom slijevu. Neka djeca pronađu rijeku koja je najbliža njihovu mjestu i utvrde kojem slijevu pripada. Brži učenici mogu dodati još jednu rijeku i grad s karte. Kod kuće neka uz pomoć odraslih opišu rijeku ili potok u blizini: kamo teče, kakva je voda i tko u njoj živi. Od tih opisa možete napraviti zajednički pano.',
    talk: [
      'Koja je rijeka najbliža tvojoj školi?',
      'Zašto su mnogi gradovi nastali uz rijeke?',
      'Kojim putem voda iz Vrbasa stiže do mora?',
    ],
    links:
      'Priroda i društvo, 4–5. razred: vode Bosne i Hercegovine.',
    related: ['worldWaterCycle', 'worldCompass', 'testGrade4'],
  },
  worldSolarSystem: {
    learn:
      'Dijete nabraja planete redom od Sunca i razlikuje dva gibanja Zemlje: oko svoje osi i oko Sunca. Povezuje ih s danom i noći i s godišnjim dobima.',
    classroom:
      'Zamračite učionicu, a ručna svjetiljka neka bude Sunce. Dijete s globusom polako okreće Zemlju i pokazuje gdje sviće, a gdje pada mrak. Prije prvog zadatka zajedno smislite rečenicu u kojoj riječi počinju istim slovima kao planeti. Naglasite da su na crtežu veličine i udaljenosti umanjene da bi sve stalo na papir. Česta je zabluda da je ljeti toplije jer smo bliže Suncu. Uzrok je nagnuta Zemljina os. Kod kuće dijete može sedam večeri crtati oblik Mjeseca i usporediti crteže. Treći i četvrti zadatak ostavite za kraj sata, kao provjeru onoga što su vidjeli u pokusu.',
    talk: [
      'Što bi bilo kad se Zemlja ne bi okretala?',
      'Zašto Sunce nije planet?',
      'Zašto imamo godišnja doba?',
    ],
    links:
      'Priroda i društvo, 5. razred: svemir, Sunčev sustav i gibanje Zemlje.',
    related: ['coloringSpace', 'coloringEarth', 'timeYear'],
  },
  worldFoodChain: {
    learn:
      'Dijete razumije da hranidbeni lanac počinje biljkom i da strelica pokazuje tko je komu hrana. Zaključuje kako nestanak jedne karike utječe na ostale.',
    classroom:
      'Podijelite djeci kartice sa živim bićima i klupko vune. Vunom povežite tko se kime hrani, pa neka „trava“ pusti svoj kraj: svi osjete da se mreža pomaknula. Obratite pažnju na smjer strelice jer je djeca često crtaju od lisice prema zecu. Pri razvrstavanju razgovarajte o medvjedu: jede i plodove i ribu, pa je svejed. Spomenite i razlagače, gljive i bakterije, kojih na listu nema. Kod kuće dijete može nacrtati hranidbeni lanac koji završava čovjekom, prema onome što je jelo za ručak. Djeci kojoj je teško dajte slike umjesto riječi, pa neka lanac prvo slože na klupi, a zatim ga prepišu.',
    talk: [
      'Zašto hranidbeni lanac uvijek počinje biljkom?',
      'Kojem lancu pripada čovjek?',
      'Što bi bilo kad bi nestale sove?',
    ],
    links:
      'Priroda i društvo, 4–5. razred: životne zajednice i hranidbeni lanci.',
    related: ['worldLivingNature', 'coloringForestAnimals', 'testNatureSociety'],
  },
  ...sportHr.guides,
  ...musicLabHr.guides,
  ...artStudioHr.guides,
  ...digitalHr.guides,
  ...worldPracticeHr.guides,
  ...languagePracticeHr.guides,
  ...mathPracticeHr.guides,
  ...mathThousandHr.guides,
  ...languageLessonGuidesHr,
};
