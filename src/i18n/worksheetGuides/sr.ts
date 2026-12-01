import type { WorksheetId } from '../../games/ids';

// Proširen tekst za najvažnije radne listove: šta dijete uči, kako list iskoristiti na času,
// pitanja za razgovor i veza sa predmetom. Prikazuje se ispod lista (ne štampa se) i u statičnom HTML-u.
// Piše se samo o onome što je stvarno na listu. Deli se sa vite.config.ts.
export interface SheetGuide {
  learn: string;
  classroom: string;
  talk: string[];
  links: string;
  related: WorksheetId[]; // srodni listovi — stranica ispisuje njihove naslove kao linkove
  imageAlt?: string; // opis sličice (og:image); bez njega alt = naslov + uzrast
}

export type WorksheetGuides = Partial<Record<WorksheetId, SheetGuide>>;

export const worksheetGuidesSr: WorksheetGuides = {
  testGrade1: {
    learn:
      'Test ne uči novo gradivo, nego pokazuje šta je dijete usvojilo iz brojeva, slova i glasova, računa do 20 i prvih rečenica. Dijete vježba i samostalan rad: da pročita uputstvo, uradi zadatak do kraja i provjeri ga.',
    classroom:
      'Podijelite isti list cijelom odjeljenju i recite da svako počne od I nivoa i ide dokle može. Tako niko nije izdvojen, a vi u jednom času dobijete sliku cijelog razreda. Pregledajte rezultate po nivoima: djeca koja su stala na I nivou dobijaju dopunsku vježbu, a ona koja su riješila III nivo zadatke za dodatnu nastavu. Isti test možete ponoviti krajem godine i uporediti napredak.',
    talk: [
      'Koji zadatak ti je bio najlakši, a koji najteži?',
      'Kako si provjerio da je račun tačan?',
      'Šta bi još volio da naučiš do kraja godine?',
    ],
    links:
      'Matematika i maternji jezik za 1. razred, uz početno čitanje i pisanje.',
    related: ['syllablesLatin', 'mathAdd10', 'mathAddSub20', 'testMathOperations'],
  },
  testGrade2: {
    learn:
      'Dijete pokazuje koliko sigurno računa do 100, sa prelazom i bez prelaza preko desetice, prepoznaje vrste riječi i rečenice i zna redoslijed godišnjih doba. Na III nivou rješava zadatke u dva koraka i piše kratak opis.',
    classroom:
      'Test je dobar za kontrolni na kraju teme ili polugodišta. Unaprijed objasnite djeci da nivoi idu od lakšeg ka težem i da je u redu ne završiti sve. Za djecu koja sporije čitaju pročitajte uputstva naglas. Poslije pregleda složite grupe za ponavljanje prema nivou do kog su djeca stigla, a kratak opis sa III nivoa iskoristite kao početak razgovora o pisanju.',
    talk: [
      'Kako računaš kad prelaziš preko desetice?',
      'Po čemu znaš da je neka riječ imenica?',
      'Šta si napisao u opisu i zašto si izabrao baš to?',
    ],
    links:
      'Matematika (brojevi do 100), maternji jezik (vrste riječi, rečenica) i priroda i društvo (godišnja doba) u 2. razredu.',
    related: ['mathAddSub100', 'mathPyramids', 'testLanguageGrammar', 'homeWorkbookMath2'],
  },
  testGrade3: {
    learn:
      'Provjerava tablicu množenja i dijeljenja, izraze sa zagradama, imenice, glagole i pridjeve, orijentaciju u prostoru i čitanje plana naselja. Na III nivou dijete rješava tekstualne zadatke sa nepoznatim činiocem, gdje mora razumjeti odnos množenja i dijeljenja.',
    classroom:
      'Iskoristite ga za sistematizaciju na kraju polugodišta. Dobro je da djeca prije testa jednom zajedno riješe sličan zadatak sa zagradama i pročitaju plan naselja, jer tu najčešće griješe. Poslije pregleda vratite list i zamolite svako dijete da samo ispravi jednu grešku drugom bojom. Rezultati III nivoa pokazuju ko je spreman za zahtjevnije tekstualne zadatke.',
    talk: [
      'Zašto prvo računamo ono što je u zagradi?',
      'Kako iz množenja možeš provjeriti dijeljenje?',
      'Kako bi drugu objasnio put od škole do svoje kuće?',
    ],
    links:
      'Matematika, maternji jezik i priroda i društvo u 3. razredu.',
    related: ['mathMultiply', 'mathDivide', 'mathWordProblems', 'testMultiplicationDivision'],
  },
  mathAdd10: {
    learn:
      'Dijete uvježbava sabiranje do 10 dok račun ne postane automatski. Zadaci su raspoređeni uvijek isto, pa dijete vidi koliko je uradilo i koliko mu je ostalo, a uz ponavljanje primjećuje i da zamjena sabiraka ne mijenja zbir.',
    classroom:
      'Ne dajte obje strane odjednom. Prva strana može biti rad na času, a druga domaći. Djeci koja još broje na prstima dozvolite prste ili sličice, pa list ponovite poslije nekoliko sedmica i uporedite brzinu. Dobra varijanta je rad u paru: jedno dijete računa, drugo provjerava, pa zamijene uloge. Brže učenike zamolite da u slobodnom redu sami smisle tri zadatka sa zbirom 10.',
    talk: [
      'Koji parovi brojeva zajedno daju 10?',
      'Šta je lakše: 2 + 7 ili 7 + 2? Zašto je rezultat isti?',
      'Kako možeš provjeriti zbir bez prstiju?',
    ],
    links:
      'Matematika, 1. razred: sabiranje u skupu brojeva do 10.',
    related: ['mathSub10', 'mathHouses', 'mathAddSub20', 'adding'],
  },
  mathAddSub20: {
    learn:
      'Prva strana utvrđuje račun do 20 bez prelaza preko desetice, a druga uvodi najteži korak prvog razreda: prelaz preko desetice, kao u zadacima 8 + 5 ili 14 − 6. Dijete uči da dopuni do 10 pa doda ostatak, odnosno da prvo oduzme do 10.',
    classroom:
      'Prije druge strane pokažite na tabli ili sa žetonima kako 8 + 5 postaje 8 + 2 + 3. Zatim neka djeca prvih nekoliko zadataka riješe naglas, objašnjavajući korake. Prvu stranu možete dati kao ponavljanje cijelom odjeljenju, a drugu tek kad većina sigurno računa do 10. List je dobar i za dopunsku nastavu, jer se lako vidi u kojem tipu zadatka dijete griješi.',
    talk: [
      'Koliko fali do 10 broju 8?',
      'Kako bi riješio 14 − 6 u dva koraka?',
      'Gdje u životu sabiramo do 20?',
    ],
    links:
      'Matematika, 1. razred: sabiranje i oduzimanje do 20.',
    related: ['mathNumberLine', 'mathPyramids', 'mathMissing', 'mathAddSub100'],
  },
  mathAddSub100: {
    learn:
      'Dijete sabira i oduzima dvocifrene brojeve do 100, prvo bez prelaza, pa sa prelazom preko desetice (37 + 25, 62 − 18). Uči strategiju koja je napisana na listu: prvo desetice, pa jedinice. Uz račun dijete utvrđuje i mjesnu vrijednost: zna da je u broju 37 trojka desetica, a sedmica jedinica, i da se pri prelazu deset jedinica pretvara u jednu deseticu.',
    classroom:
      'Prije rada sa djecom rastavite jedan broj na desetice i jedinice, uz štapiće ili crtež. Na času može poslužiti za samostalan rad poslije obrade, a kod kuće za utvrđivanje. Kod druge strane tražite da djeca kod prva tri zadatka zapišu i međukorak (37 + 20 = 57, 57 + 5 = 62). Greške na drugoj strani obično pokazuju da dijete još ne razumije mjesnu vrijednost.',
    talk: [
      'Koliko desetica i jedinica ima broj 62?',
      'Zašto je lakše prvo sabrati desetice?',
      'Kako možeš oduzimanje provjeriti sabiranjem?',
    ],
    links:
      'Matematika, 2. razred: sabiranje i oduzimanje do 100.',
    related: ['mathPyramids', 'testGrade2', 'homeWorkbookMath2', 'mathWordProblems'],
  },
  mathMultiply: {
    learn:
      'Prva strana uvježbava množenje brojevima od 1 do 5, a druga od 6 do 10, ukupno 96 zadataka. Cilj je da dijete tablicu zna napamet i bez brojanja, jer na tome kasnije počiva dijeljenje i pisano množenje. Uz ponavljanje dijete otkriva i pravilnosti: množenje sa 10 dopisuje nulu, proizvod sa 5 uvijek završava na 0 ili 5, a zamjena činilaca ne mijenja proizvod.',
    classroom:
      'Ne tražite brzinu odmah. Prvo neka dijete riješi stranu bez ograničenja vremena, a poslije nekoliko dana ponovo, uz bilježenje koliko je minuta trebalo. Napredak je najbolja motivacija. Zadatke koje dijete pogriješi zaokružite i od njih napravite karticu za vježbu kod kuće. Na času list može poslužiti i kao zagrijavanje od pet minuta: samo jedan red dnevno.',
    talk: [
      'Koji dio tablice ti je najteži?',
      'Kako možeš izračunati 6 · 7 ako znaš 5 · 7?',
      'Zašto je 3 · 4 isto što i 4 · 3?',
    ],
    links:
      'Matematika, 2. i 3. razred: tablica množenja.',
    related: ['mathMultiplicationGrid', 'mathDivide', 'testMultiplicationDivision'],
  },
  mathWordProblems: {
    learn:
      'Dijete uči da pročita zadatak, izdvoji važne brojeve, odabere računsku operaciju i odgovori cijelom rečenicom. Zadaci su vezani za užinu, sat, dane u sedmici, saobraćaj, sakupljanje ambalaže i pranje ruku, pa matematika dobija smisao u svakodnevnom životu.',
    classroom:
      'Prvi zadatak riješite zajedno: pročitajte ga dva puta, podvucite brojeve i pitanje, pa tek onda pišite račun. Za djecu koja teže čitaju dobro je raditi u paru, gdje jedno čita, a drugo zapisuje. Zadaci se mogu povezati sa časovima prirode i društva o zdravoj hrani, vremenu i saobraćaju. Na kraju neka djeca sama smisle jedan zadatak o svom razredu.',
    talk: [
      'Koje riječi u zadatku ti govore da treba sabirati, a koje oduzimati?',
      'Zašto odgovaramo cijelom rečenicom?',
      'Smisli zadatak o svom putu do škole.',
    ],
    links:
      'Matematika, 2. i 3. razred: tekstualni zadaci, uz teme prirode i društva (zdrava ishrana, vrijeme, saobraćaj, čuvanje prirode).',
    related: ['mathMoney', 'timeClockMath', 'coloringFood', 'coloringRecycle'],
  },
  mathMoney: {
    learn:
      'Dijete broji kovanice i novčanice u konvertibilnim markama, sabira cijene kupljenog školskog pribora i računa kusur. Uči da je novac praktična primjena sabiranja i oduzimanja i da se kusur može provjeriti sabiranjem. Rad sa cjenovnikom uči ga i da čita podatke iz tabele.',
    classroom:
      'Najbolje funkcioniše uz malu „prodavnicu“ u učionici: nekoliko predmeta sa cijenama i papirne kovanice. Djeca prvo kupuju i plaćaju u paru, a zatim rješavaju list. Kod računanja kusura pokažite i način kakav koriste prodavci: dopunjavanje od cijene do plaćenog iznosa. Za djecu koja brže završe dodajte zadatak da sa 10 KM kupe što više stvari sa cjenovnika.',
    talk: [
      'Kojim kovanicama možeš platiti 3 KM?',
      'Koliko ti treba kusura ako platiš 5 KM, a nešto košta 3 KM i 50 pf?',
      'Zašto je dobro provjeriti kusur?',
    ],
    links:
      'Matematika, 1. i 2. razred: novac (KM i feninzi), sabiranje i oduzimanje, uz temu kupovine iz prirode i društva.',
    related: ['mathAddSub20', 'mathAddSub100', 'mathWordProblems'],
  },
  timeClockRead: {
    learn:
      'Dijete čita sat sa kazaljkama za pune sate i pola sata i povezuje ga sa digitalnim zapisom (6:30). Uči razliku između male i velike kazaljke i da „pola“ znači da je velika kazaljka na šestici.',
    classroom:
      'Prije lista donesite pravi sat ili napravite sat od papirnog tanjira sa pomičnim kazaljkama. Neka djeca podese sat prema vremenu koje izgovorite, a tek onda rade prvu stranu. Drugu stranu, sa spajanjem, mogu raditi u paru. Vežite vrijeme sa rasporedom dana: u koliko sati počinje nastava, kada je veliki odmor, kada se ide kući.',
    talk: [
      'Koliko je sati kada je velika kazaljka na 12, a mala na 7?',
      'U koliko sati ti ustaješ, a u koliko ideš na spavanje?',
      'Po čemu se razlikuju puni sat i pola sata?',
    ],
    links:
      'Priroda i društvo i matematika u 1. i 2. razredu: snalaženje u vremenu.',
    related: ['timeClock', 'timeClockMath', 'timeDayParts', 'timeRoutine'],
  },
  timeCalendar: {
    learn:
      'Dijete čita kalendar jednog mjeseca: pronalazi dan u sedmici za neki datum, broji dane i nedjelje i računa datum za sedmicu dana ili dva dana ranije. Tako povezuje dane u sedmici, brojeve i računanje.',
    classroom:
      'Počnite sa kalendarom koji visi u učionici: koji je danas datum, koji je dan, koliko je ostalo do kraja mjeseca. Zatim neka djeca samostalno odgovore na pitanja ispod kalendara na listu. Pitanja se mogu čitati naglas za djecu koja još sporo čitaju. Kao nastavak, neka svako dijete na kalendaru zaokruži jedan važan datum iz svog mjeseca i ispriča zašto je važan.',
    talk: [
      'Koliko dana ima sedmica, a koliko ovaj mjesec?',
      'Koji je datum bio juče, a koji će biti sutra?',
      'Koji datum ti je važan i zašto?',
    ],
    links:
      'Priroda i društvo i matematika, 1–3. razred: dani u sedmici, mjeseci i kalendar.',
    related: ['timeWeek', 'timeDaysOrder', 'timeYear'],
  },
  latin: {
    learn:
      'Dijete uči pravilan oblik i veličinu slova latinice: prvo prati uzorak, zatim prelazi preko sivih slova i na kraju reda piše samostalno. Uči i raspored u linijama: velika slova dodiruju gornju liniju, a mala isprekidanu srednju.',
    classroom:
      'Slova se ne uče sva odjednom. Odštampajte list i koristite red po red, uz slovo koje obrađujete taj dan. Prvo pokažite potez u vazduhu ili na tabli, zatim neka dijete napiše slovo prstom po klupi, pa tek onda olovkom. Pazite na hvat olovke i položaj papira, jer su loše navike kasnije teško ispraviti. Za kraj neka dijete zaokruži slovo koje mu je najljepše ispalo.',
    talk: [
      'Koje riječi počinju ovim slovom?',
      'Gdje počinje potez kod ovog slova?',
      'Koje slovo ti je najteže i zašto?',
    ],
    links:
      'Maternji jezik, 1. razred: početno pisanje latinicom.',
    related: ['initialLetterLatin', 'letterMatchLatin', 'syllablesLatin', 'coloringLatin'],
  },
  cyrillic: {
    learn:
      'Dijete uči pravilan oblik i veličinu slova ćirilice: prati uzorak, prelazi preko sivih slova i na kraju reda piše samostalno. Posebna pažnja je na slovima koja ne postoje u latinici (љ, њ, ћ, ђ, џ, ж, ш, ч) i na onima koja liče na latinična, a znače drugo (р, с, н, в).',
    classroom:
      'Uvodite slovo po slovo, prema redoslijedu iz bukvara. Pokažite potez na tabli, neka djeca napišu slovo u vazduhu, pa na listu. Kod slova koja liče na latinična izgovorite glas i nekoliko riječi, da dijete ne pomiješa р i p. List je koristan i djeci koja su prvo naučila latinicu, a sada uče ćirilicu kao drugo pismo.',
    talk: [
      'Koje slovo ćirilice izgleda kao latinično, a čita se drugačije?',
      'Smisli riječ koja počinje sa ш.',
      'Kojim slovima ćirilice možeš napisati svoje ime?',
    ],
    links:
      'Srpski jezik, 1. razred: početno pisanje ćirilicom, i za učenike koji ćirilicu uče kao drugo pismo.',
    related: ['initialLetterCyrillic', 'letterMatchCyrillic', 'syllablesCyrillic', 'scriptBridge'],
  },
  syllablesLatin: {
    learn:
      'Dijete čita tablicu slogova i spaja slogove u riječi. To je most između poznavanja slova i tečnog čitanja: dijete koje zna slova, ali ih još sporo spaja, ovdje vježba da glasove poveže u slog, a slogove u riječ. Dijete usput uči da riječ ima slogove koji se mogu čuti i otpljeskati, što kasnije pomaže i pri pisanju i rastavljanju riječi na kraju reda.',
    classroom:
      'Tablicu slogova čitajte naglas zajedno, horski, pa pojedinačno. Zatim neka djeca spajaju slogove u riječi, izgovore ih i tek onda zapišu. Za djecu kojoj je teško, pokrijte dio tablice papirom da vide samo jedan red. Riječi sa lista mogu se iskoristiti za kratak diktat ili za crtanje: dijete nacrta jednu riječ koju je pročitalo.',
    talk: [
      'Koliko slogova ima riječ „lopta“? Otpljeskaj!',
      'Smisli riječ koja počinje slogom „ma“.',
      'Koja riječ sa lista ti je najsmješnija?',
    ],
    links:
      'Maternji jezik, 1. razred: početno čitanje.',
    related: ['initialLetterLatin', 'latin', 'testReadingComprehension'],
  },
  coloringSeasons: {
    learn:
      'Na jednom listu dijete vidi sva četiri godišnja doba i uočava razlike: cvijeće, ptice i pčele u proljeće, sunce i more ljeti, lišće, žireve i bundeve u jesen, snijeg i Sneška Bjelića zimi. Bojanje traži da izabere boje koje odgovaraju svakom godišnjem dobu.',
    classroom:
      'Prije bojenja pitajte djecu koje boje vide napolju u svakom godišnjem dobu. List je dobar uvod u temu godišnjih doba ili ponavljanje na kraju teme. Neka djeca imenuju sve što je na slici i kažu u koje godišnje doba pripada. Gotove listove možete izrezati na četiri dijela i djeca ih poredaju redom, od proljeća do zime.',
    talk: [
      'Koje je godišnje doba sada?',
      'Šta radi vjeverica u jesen?',
      'Koje ti je godišnje doba najdraže i zašto?',
    ],
    links:
      'Priroda i društvo (u FBiH moja okolina) za predškolce i 1. razred: godišnja doba i promjene u prirodi.',
    related: ['coloringSpring', 'coloringSummer', 'coloringAutumn', 'coloringWinter', 'timeYear'],
    imageAlt:
      'Bojanka podijeljena na četiri polja: proljeće sa pticom na grani, cvijećem, leptirima i pčelama, ljeto sa suncem u naočarima i dvorcem od pijeska, jesen sa vjevericom, žirevima i bundevama i zima sa Sneškom Bjelićem i pahuljama',
  },
  coloringForestAnimals: {
    learn:
      'Dijete upoznaje devet šumskih životinja: medu, lisicu, ježa, sovu, zeku, lane, vjevericu, rakuna i žabicu. Ispod svake slike je zanimljivost, na primjer da lisica čuje miša ispod snijega ili da žaba počinje život kao punoglavac, pa bojenje postaje i mala lekcija o prirodi.',
    classroom:
      'Svaka strana može biti zaseban dan ili zadatak za dijete koje ranije završi. Pročitajte zanimljivost naglas prije bojenja i pitajte šta djeca već znaju o toj životinji. Od obojenih strana napravite pano „Životinje naše šume“, uz koji djeca ispričaju po jednu zanimljivost. Crteži imaju debele obrise, pa ih mogu bojiti i najmlađi.',
    talk: [
      'Koje od ovih životinja žive u šumi blizu nas?',
      'Šta jede jež i zašto je prijatelj bašte?',
      'Koja životinja se zimi skriva i spava?',
    ],
    links:
      'Priroda i društvo za predškolce i 1–2. razred: životinje u šumi i njihove navike.',
    related: ['coloringWildAnimals', 'coloringLeaves', 'coloringAutumn'],
    imageAlt:
      'Bojanka: nasmijana lisica sjedi na proplanku, iza nje su jelke i zvijezde na nebu, a oko nje pečurke, trava i žirevi',
  },
  coloringWildAnimals: {
    learn:
      'Dijete upoznaje dvanaest divljih životinja, od onih iz naših šuma (medvjed, vuk, sova, jež i vjeverica) do onih iz dalekih krajeva (žirafa, lav, zebra, krokodil, slon, pingvin i majmun). Ime svake životinje je napisano velikim slovima za bojenje, pa dijete usput prepoznaje slova i čita prve riječi.',
    classroom:
      'Bojanka je pogodna za temu o životinjama i staništima: djeca razvrstaju obojene strane na „naše šume“ i „daleki krajevi“. Zanimljivost ispod slike pročitajte naglas ili je dajte djeci koja već čitaju. Posljednja strana je prazna, za crtanje vlastite životinje, pa je dobar završetak teme: dijete nacrta životinju i kaže gdje živi i šta jede.',
    talk: [
      'Koje od ovih životinja možeš sresti u našoj šumi?',
      'Gdje živi pingvin, a gdje žirafa?',
      'Kakvu bi životinju ti izmislio?',
    ],
    links:
      'Priroda i društvo, 1–3. razred: divlje životinje i njihova staništa, uz početno čitanje (imena životinja).',
    related: ['coloringForestAnimals', 'coloringSafari', 'coloringJungle'],
  },
  coloringHandWash: {
    learn:
      'Dijete uči redoslijed pranja ruku u četiri koraka: pokvasi ruke, nasapunjaj, trljaj ruke, isperi i obriši. Bojenjem i prepričavanjem korake pamti lakše nego kada ih samo čuje. Uči i kada se ruke peru: prije jela, poslije igre napolju, poslije toaleta i kada dođe kući. Uz bojenje vježba i finu motoriku, jer slike imaju jasne, ali ne prevelike površine, i prepričavanje redom, što je važno i za kasnije pričanje po slikama.',
    classroom:
      'List je dobar za početak školske godine ili poslije bolesti u razredu. Prvo zajedno pogledajte slike i izgovorite korake redom, pa neka djeca oboje. Poslije bojenja neka jedno dijete pokaže korake na lavabou, a ostali provjere redoslijed na listu. Obojen list možete okačiti pored lavaboa u učionici ili kod kuće, kao podsjetnik.',
    talk: [
      'Kada sve treba da opereš ruke?',
      'Zašto je sapun važan?',
      'Koliko dugo treba trljati ruke?',
    ],
    links:
      'Priroda i društvo (u FBiH moja okolina) za predškolce i 1. razred: zdravlje i higijena.',
    related: ['coloringFood', 'coloringManners', 'timeRoutine'],
  },
  coloringFeelings: {
    learn:
      'Dijete prepoznaje i imenuje šest osjećanja: sreću, tugu, ljutnju, strah, iznenađenje i mir. U velikom krugu na dnu crta kako se samo osjeća, pa uči da su sva osjećanja u redu i da se o njima može razgovarati. Crtanje lica razvija i posmatranje: dijete primjećuje kako izgledaju oči, obrve i usta kada smo ljuti, a kako kada smo iznenađeni.',
    classroom:
      'Najbolje radi na jutarnjem krugu ili na času odjeljenske zajednice. Prije bojenja neka djeca pokažu licem svako osjećanje, pa pogode koje je drug pokazao. Krug „Danas se osjećam“ ne mora se dijeliti sa razredom. Dijete samo bira da li želi da ispriča. List je koristan i kod kuće, kada dijete teško kaže šta ga muči.',
    talk: [
      'Kada si se posljednji put osjećao srećno?',
      'Šta ti pomaže kad si ljut?',
      'Kako znaš da je drug tužan?',
    ],
    links:
      'Odjeljenska zajednica i priroda i društvo, predškolci i 1–2. razred: emocije i odnosi sa drugima.',
    related: ['coloringManners', 'coloringFamily'],
  },
  winterBreakPack: {
    learn:
      'Kroz dvanaest dana dijete ponavlja ono što je vježbalo u vrtiću ili prvom razredu: bojenje, lavirint, brojanje, spajanje tačaka, sabiranje i oduzimanje sa sličicama, logiku, godišnja doba, pronalaženje razlika, simetriju i nizove. Bojeći pahuljice u planu, uči da prati svoj napredak.',
    classroom:
      'Paket je napravljen za zimski raspust, pa ga učitelj može podijeliti posljednjeg dana prvog polugodišta, sa kratkom porukom roditeljima. Dovoljno je 15 do 20 minuta dnevno, a dani se ne moraju raditi redom. Poslije raspusta neka djeca donesu diplomu i ispričaju koji im je dan bio najzabavniji. Paket može poslužiti i u produženom boravku.',
    talk: [
      'Koji list ti je bio najlakši, a koji najteži?',
      'Šta si radio za raspust osim listova?',
      'Koliko si pahuljica obojio?',
    ],
    links:
      'Predškolci i 1. razred: matematika, grafomotorika, logika i priroda i društvo (godišnja doba). Svaki list iz paketa postoji i posebno.',
    related: ['coloringWinter', 'coloringSeasons', 'maze', 'differences'],
  },
  testGrade4: {
    learn:
      'Test pokazuje koliko je dijete sigurno u gradivu četvrtog razreda: višecifreni brojevi, pisano množenje i dijeljenje, pravopis, subjekat i predikat, organi čovjeka i ekosistemi. Na III nivou računa površinu, analizira tekst i objašnjava veze u prirodi, pa se vidi ko gradivo primjenjuje, a ko ga samo prepoznaje.',
    classroom:
      'Dajte isti list cijelom odjeljenju i dovoljno vremena, jer pisano dijeljenje traži pažnju. Uputstva za III nivo pročitajte naglas, da djeca znaju šta se traži u analizi teksta. Poslije pregleda vratite radove i neka svako dijete pronađe i ispravi jednu svoju grešku. Rezultati su dobra osnova za grupe na dopunskoj i dodatnoj nastavi u drugom polugodištu.',
    talk: [
      'Kako provjeravaš rezultat pisanog dijeljenja?',
      'Kako u rečenici pronalaziš subjekat i predikat?',
      'Šta bi se desilo kad bi iz šume nestale sve ptice?',
    ],
    links: 'Matematika, maternji jezik i priroda i društvo u 4. razredu.',
    related: ['testGrade3', 'testGrade5', 'testReadingComprehension', 'mathRomanNumerals'],
  },
  testGrade5: {
    learn:
      'Provjera gradiva petog razreda: razlomci i računanje sa njima, uglovi i geometrijski zadaci, vrste i služba riječi, padeži, stilske figure i snalaženje na geografskoj karti. Pokazuje koliko je dijete spremno za predmetnu nastavu, gdje svaki predmet predaje drugi nastavnik.',
    classroom:
      'Najbolje služi kao završna provjera razredne nastave, krajem maja ili u junu. Zadatke sa geografskom kartom i stilskim figurama prije testa jednom zajedno ponovite. Rezultate po nivoima možete prenijeti roditeljima kao kratku povratnu informaciju: šta dijete sigurno zna, a šta da ponovi preko ljeta, prije šestog razreda.',
    talk: [
      'Kako znaš koji je od dva razlomka veći?',
      'Koju stilsku figuru si prepoznao i po čemu?',
      'Šta te najviše raduje, a šta brine u vezi sa šestim razredom?',
    ],
    links: 'Matematika, maternji jezik i priroda i društvo u 5. razredu, završetak razredne nastave.',
    related: ['testGrade4', 'mathFractions', 'mathGeometry', 'testReadingComprehension'],
  },
  testMathOperations: {
    learn:
      'Dijete pokazuje koliko sigurno sabira i oduzima: na I nivou do 20, na II nivou do 100, sa zagradama i nepoznatim brojem, a na III nivou rješava složen tekstualni zadatak i magični kvadrat, gdje mora isprobavati i provjeravati.',
    classroom:
      'Test je dovoljno kratak za pola časa, pa ostatak časa možete iskoristiti za zajedničku provjeru. Magični kvadrat sa III nivoa je dobar i kao izazov za cijelo odjeljenje poslije testa: ko nađe rješenje, objašnjava kako je razmišljao. List može poslužiti i kao domaći za ponavljanje prije kontrolnog.',
    talk: [
      'Šta prvo računaš kada u zadatku ima zagrada?',
      'Kako si pronašao nepoznati broj?',
      'Kako si riješio magični kvadrat?',
    ],
    links: 'Matematika, 1. i 2. razred: sabiranje i oduzimanje do 20 i do 100.',
    related: ['mathAddSub20', 'mathAddSub100', 'mathMissing', 'mathPyramids'],
  },
  testLanguageGrammar: {
    learn:
      'Provjerava gramatiku maternjeg jezika na tri nivoa: vrste rečenica i pisanje velikog slova, zatim imenice, glagole i pridjeve sa rodom i brojem, i na kraju ispravljanje grešaka i kratak opis sa pridjevima. Dijete pokazuje da pravila ne zna samo napamet, nego i da ih koristi u svom pisanju.',
    classroom:
      'Prije testa ponovite sa djecom po jedan primjer za svaku vrstu rečenice i znak na kraju. Na III nivou dijete piše kratak opis, pa ostavite dovoljno vremena. Opise poslije pregleda možete pročitati naglas, uz dozvolu djece, i zajedno potražiti najljepše pridjeve. Greške iz ispravke dobra su osnova za kratko ponavljanje pravopisa.',
    talk: [
      'Po čemu znaš da je rečenica upitna?',
      'Kada pišemo veliko slovo?',
      'Kojim pridjevima bi opisao svoju učionicu?',
    ],
    links: 'Maternji jezik, 2. i 3. razred: rečenica, vrste riječi i pravopis.',
    related: ['testGrade2', 'testGrade3', 'testReadingComprehension'],
  },
  testNatureSociety: {
    learn:
      'Provjerava znanje o biljkama, životinjama i prirodi: dijelove biljke, staništa i korist domaćih životinja, godišnja doba, lanac ishrane i zaštitu vode i šuma. Na III nivou dijete objašnjava svojim riječima, pa se vidi da li razumije veze u prirodi ili samo pamti pojmove.',
    classroom:
      'Test je dobar na kraju teme o živoj prirodi ili kao ponavljanje pred kraj godine. Mlađoj djeci pitanja pročitajte naglas. Odgovore sa III nivoa iskoristite za razgovor: šta možemo uraditi da sačuvamo vodu i šumu u svom mjestu. Dobar nastavak je kratka šetnja u kojoj djeca traže biljke i životinje sa testa.',
    talk: [
      'Koji su dijelovi biljke i čemu služe?',
      'Kakvu korist imamo od krave, kokoške i ovce?',
      'Kako ti možeš pomoći da voda ostane čista?',
    ],
    links: 'Priroda i društvo (u FBiH moja okolina), 1–3. razred: biljke, životinje i zaštita prirode.',
    related: ['coloringRecycle', 'coloringSeasons', 'coloringForestAnimals', 'coloringEarth'],
  },
  testReadingComprehension: {
    learn:
      'Uz kratku basnu dijete pokazuje koliko razumije pročitano: na I nivou pronalazi likove i mjesto radnje, na II nivou redoslijed događaja i uzroke, a na III nivou poruku basne i svoj stav. To je razlika između tečnog čitanja i čitanja sa razumijevanjem.',
    classroom:
      'Neka djeca prvo samostalno pročitaju basnu dva puta, pa tek onda odgovaraju. Za djecu koja sporo čitaju možete basnu pročitati naglas, ako želite provjeriti samo razumijevanje. Poslije testa razgovarajte o poruci: da li se svi slažu i zašto. Isti tip pitanja možete koristiti i uz basne iz čitanke.',
    talk: [
      'Ko su glavni likovi u basni?',
      'Zašto se desilo ono što se desilo na kraju?',
      'Da li se slažeš sa porukom basne?',
    ],
    links: 'Maternji jezik, 2–4. razred: čitanje sa razumijevanjem, basna.',
    related: ['testLanguageGrammar', 'syllablesLatin', 'testGrade2'],
  },
  testMultiplicationDivision: {
    learn:
      'Provjerava množenje i dijeljenje na tri nivoa: tablicu do 5, tablicu do 10 sa redoslijedom računskih operacija i poređenjem, pa jednačine sa nepoznatim činiocem i tekstualni zadatak. Pokazuje da li dijete razumije vezu između množenja i dijeljenja.',
    classroom:
      'Dajte test kada je tablica množenja obrađena i uvježbana, ne odmah poslije obrade. Djeca koja stanu na I nivou trebaju više vježbe sa listovima za tablicu, a ona koja riješe III nivo mogu dobiti zahtjevnije tekstualne zadatke. Redoslijed operacija je čest izvor grešaka, pa ga prije testa jednom ponovite na tabli.',
    talk: [
      'Kako iz 4 · 6 = 24 dobiješ dva zadatka dijeljenja?',
      'Šta računamo prvo: množenje ili sabiranje?',
      'Kako si pronašao nepoznati činilac?',
    ],
    links: 'Matematika, 2. i 3. razred: množenje i dijeljenje.',
    related: ['mathMultiply', 'mathDivide', 'mathMultiplicationGrid', 'mathWordProblems'],
  },
  mathSub10: {
    learn:
      'Dijete uvježbava oduzimanje do 10 dok ga ne zna napamet. Ponavljanjem uočava vezu sa sabiranjem: ako zna da je 6 + 4 = 10, zna i da je 10 − 4 = 6. To je osnova za kasnije oduzimanje do 20 sa prelazom.',
    classroom:
      'Dajte listove jedan po jedan: prva strana na času, druga kao domaći. Djeci kojima je teško dozvolite žetone ili precrtavanje sličica. Dobra vježba je i provjera sabiranjem: dijete uz tri zadatka napiše i odgovarajući zadatak sabiranja. Isti list možete ponoviti poslije nekoliko sedmica i uporediti koliko je dijete brže i sigurnije. Zadaci su uvijek na istom mjestu, pa roditelj ili učitelj lako vidi koje razlike dijete pogrešno računa i može ih posebno uvježbati.',
    talk: [
      'Koliko ostane kada od 10 oduzmeš 3?',
      'Kako sabiranjem možeš provjeriti oduzimanje?',
      'Gdje kod kuće oduzimamo?',
    ],
    links: 'Matematika, 1. razred: oduzimanje do 10.',
    related: ['mathAdd10', 'subtraction', 'mathMissing', 'mathAddSub20'],
  },
  mathDivide: {
    learn:
      'Dijete uvježbava dijeljenje: na prvoj strani brojevima do 5, na drugoj do 10, ukupno 96 zadataka. Uči da dijeljenje rješava uz pomoć tablice množenja, jer je svaki zadatak dijeljenja obrnut zadatak množenja.',
    classroom:
      'Prije lista pokažite dijeljenje predmetima: 12 bombona na 3 djece. Zatim neka djeca uz svaki od prvih nekoliko zadataka zapišu i množenje kojim su se pomogla. Lista se ne mora završiti odjednom, dovoljno je nekoliko redova dnevno. Djeci koja griješe u istom redu tablice dajte ponovo list sa množenjem za taj broj. Ostatka nema, svi zadaci se dijele bez ostatka, pa se dijete može usredsrijediti samo na vezu sa tablicom množenja. Kod kuće je dovoljno pet minuta dnevno.',
    talk: [
      'Kako možeš 20 jabuka podijeliti na 4 tanjira?',
      'Koje množenje ti pomaže da izračunaš 35 : 5?',
      'Šta znači podijeliti na jednake dijelove?',
    ],
    links: 'Matematika, 2. i 3. razred: dijeljenje i tablica množenja.',
    related: ['mathMultiply', 'mathMultiplicationGrid', 'testMultiplicationDivision'],
  },
  mathFractions: {
    learn:
      'Dijete upoznaje razlomke kroz bojenje dijelova figure: polovine, trećine, četvrtine i osmine. Zapisuje razlomak i poredi razlomke istog imenioca. Uči da razlomak znači jednake dijelove cjeline i da više dijelova znači manji svaki dio.',
    classroom:
      'Prije lista podijelite sa djecom jabuku, palačinku ili list papira na polovine i četvrtine. Pitajte šta je veće: polovina ili četvrtina iste jabuke. Na listu neka djeca prvo boje, pa tek onda zapisuju razlomak. Za brže učenike dodajte zadatak da nacrtaju svoju figuru i podijele je na osmine. Kod poređenja neka dijete gleda obojene dijelove, a ne samo brojeve: tako sam zaključi da je 3/8 manje od 5/8 jer je obojeno manje dijelova iste figure.',
    talk: [
      'Šta je veće: 1/2 ili 1/4 iste pice?',
      'Na koliko jednakih dijelova je podijeljena figura?',
      'Gdje u životu dijelimo nešto na polovine?',
    ],
    links: 'Matematika, 3–5. razred: razlomci, uvod i poređenje.',
    related: ['mathGeometry', 'testGrade5', 'mathDivide'],
  },
  mathGeometry: {
    learn:
      'Dijete broji stranice i tjemena trougla, kvadrata i pravougaonika, prepoznaje kocku, kvadar, valjak i loptu i povezuje ih sa predmetima iz okruženja. Uči i razliku između duži, prave, poluprave i krive linije.',
    classroom:
      'Uz list donesite predmete: kutiju, konzervu, loptu i kocku za igru. Djeca prvo pipaju i imenuju tijela, pa tek onda rješavaju list. Dobra igra je „potraga“ u učionici: ko pronađe najviše predmeta oblika kvadra ili valjka. Linije možete pokazati koncem: zategnut konac je duž, a opušten kriva linija. Djeci koja brže završe dajte papir sa tačkicama i zadatak da nacrtaju svoju kuću samo od trouglova, kvadrata i pravougaonika i prebroje tjemena. Kod kuće djeca mogu potražiti kuglu i valjak u kuhinji.',
    talk: [
      'Koliko tjemena ima trougao?',
      'Koji predmet u učionici ima oblik kvadra?',
      'Po čemu se razlikuju kocka i kvadar?',
    ],
    links: 'Matematika, 1–3. razred: geometrijske figure, tijela i linije.',
    related: ['shapes', 'mathFractions', 'symmetry'],
  },
  mathPyramids: {
    learn:
      'Svaka cigla u piramidi je zbir dvije cigle ispod nje. Dijete sabira, ali i oduzima kada nedostaje donja cigla, pa samo otkriva koji račun treba. Prva strana je do 20, a druga do 100.',
    classroom:
      'Prvu piramidu riješite zajedno na tabli i pitajte kako se može naći cigla koja fali dolje. Djeca brzo shvate da tada oduzimaju. Piramide su dobre za rad u paru, jer partneri mogu provjeriti jedan drugog odozgo prema dolje. Brži učenici mogu napraviti svoju piramidu za druga. Prvu stranu, do 20, mogu raditi i učenici prvog razreda na kraju godine, a druga strana je za drugi razred, poslije obrade računa do 100.',
    talk: [
      'Kako si pronašao ciglu koja fali na dnu?',
      'Koji broj mora biti na vrhu ako su dolje 5, 3 i 2?',
      'Kako možeš provjeriti cijelu piramidu?',
    ],
    links: 'Matematika, 1. i 2. razred: sabiranje i oduzimanje do 20 i do 100.',
    related: ['mathAddSub20', 'mathAddSub100', 'mathHouses', 'testMathOperations'],
  },
  mathNumberLine: {
    learn:
      'Dijete dopunjava brojevnu pravu i računa skokove naprijed i nazad. Sabiranje vidi kao kretanje udesno, a oduzimanje kao kretanje ulijevo, što pomaže da razumije račun i redoslijed brojeva.',
    classroom:
      'Napravite brojevnu pravu na podu, ljepljivom trakom, i neka djeca skaču: „stoji na 7, skoči 3 naprijed“. Tek onda dajte list. Prava na papiru je dobra i za djecu koja teško računaju napamet, jer mogu prstom pratiti skokove. Kasnije je mogu koristiti za račun preko desetice. Djeci koja brzo računaju dajte zadatak da sama nacrtaju luk i napišu skok za druga, a drug izračuna gdje skok završava. Kod kuće isto se može vježbati na stepenicama, korak po korak.',
    talk: [
      'Na kom broju završiš ako sa 8 skočiš 5 naprijed?',
      'U koju stranu skačeš kada oduzimaš?',
      'Koji broj je između 14 i 16?',
    ],
    links: 'Matematika, 1. i 2. razred: brojevi i računanje do 20.',
    related: ['mathAddSub20', 'missingNumbers', 'compareNumbers'],
  },
  mathRomanNumerals: {
    learn:
      'Dijete upoznaje rimske brojeve do XX: povezuje ih sa arapskim ciframa, zapisuje brojeve i datume rimskim znakovima i rješava jednostavno sabiranje i oduzimanje. Uči pravilo da manji znak ispred većeg znači oduzimanje (IV, IX).',
    classroom:
      'Počnite od mjesta gdje djeca vide rimske brojeve: sat na zgradi, poglavlja u knjizi, oznake razreda. Na tabli napišite I, V i X i pustite djecu da pogađaju kako se pišu ostali. Na listu neka prvo povežu brojeve, pa tek onda zapisuju. Kao igra, djeca mogu napisati datum svog rođenja rimskim brojevima. Djeci kojoj je teško dozvolite malu tabelu sa I, V i X pored lista, dok ne zapamte vrijednost znakova. Kod kuće potražite rimske brojeve na satu ili u knjizi.',
    talk: [
      'Zašto se 4 piše IV, a ne IIII?',
      'Gdje si vidio rimske brojeve?',
      'Kako bi rimskim brojevima napisao svoj razred?',
    ],
    links: 'Matematika, 3. i 4. razred: rimski brojevi.',
    related: ['testGrade4', 'mathGeometry', 'timeCalendar'],
  },
  mathEvenOdd: {
    learn:
      'Dijete razvrstava brojeve do 100 na parne i neparne: boji balone, spaja predmete u parove i nastavlja nizove. Uči da je broj paran kada se predmeti mogu složiti u parove bez ostatka i da parnost zavisi od cifre jedinica.',
    classroom:
      'Prije lista neka djeca stanu u parove: ako jedno ostane samo, broj djece je neparan. Zatim pokažite sa žetonima nekoliko brojeva. Na listu neka prvo spajaju sličice u parove, pa tek onda boje balone. Za brže učenike: pronađi parne brojeve u svom datumu rođenja ili broju kuće. Djeci kojoj je teško dozvolite da prvo provjeravaju žetonima, a brže pitajte da li je zbir dva parna broja uvijek paran.',
    talk: [
      'Kako znaš da je 38 paran broj?',
      'Ako nas je u razredu 23, može li svako imati para?',
      'Koji broj dolazi poslije 46 u nizu parnih brojeva?',
    ],
    links: 'Matematika, 1. i 2. razred: brojevi do 100, nizovi.',
    related: ['mathAddSub100', 'pattern', 'mathMultiply'],
  },
  mathMultiplicationGrid: {
    learn:
      'Dijete uči šta množenje znači prije nego što ga uči napamet: 3 · 4 je isto što i 4 + 4 + 4. Broji tačkice po redovima i kolonama, dopunjava grupe sa sličicama i popunjava malu tablicu množenja do 5.',
    classroom:
      'List je dobar na samom početku učenja množenja. Prije njega neka djeca slože kockice ili žetone u redove i kolone i zapišu zbir i proizvod. Mrežu tačkica možete okrenuti za 90 stepeni i pitati da li se broj tačkica promijenio: tako djeca sama otkriju da zamjena činilaca ne mijenja proizvod. Djeci kojoj je teško dozvolite da tačkice prebroje i olovkom, red po red, a brže zamolite da sami nacrtaju mrežu za 4 · 5.',
    talk: [
      'Kako se 5 + 5 + 5 može kraće zapisati?',
      'Koliko je tačkica u 3 reda po 4?',
      'Gdje u životu vidiš stvari složene u redove?',
    ],
    links: 'Matematika, 2. i 3. razred: uvod u množenje.',
    related: ['mathMultiply', 'mathDivide', 'testMultiplicationDivision'],
  },
  timeClock: {
    learn:
      'Prvi susret sa satom: dijete razlikuje kratku kazaljku za sate i dugu za minute, upisuje koliko je sati i crta kazaljke. Uči da sat ima 12 brojeva i da se kazaljke kreću uvijek u istom smjeru.',
    classroom:
      'Prije lista napravite sa djecom sat od papirnog tanjira, sa dvije kazaljke različite dužine. Neka podese sat na vrijeme kada idu u školu, kada ručaju i kada spavaju. Na listu prvo boje veliki sat, pa upisuju vrijeme. Drugu stranu, sa crtanjem kazaljki, ostavite za sljedeći dan, da dijete ne pomiješa korake.',
    talk: [
      'Koja kazaljka pokazuje sate?',
      'Koliko je sati kada je kratka kazaljka na 3, a duga na 12?',
      'Gdje kod kuće imate sat sa kazaljkama?',
    ],
    links: 'Priroda i društvo i matematika, 1. i 2. razred: sat i mjerenje vremena.',
    related: ['timeClockRead', 'timeClockMath', 'timeDayParts'],
  },
  timeClockMath: {
    learn:
      'Dijete računa sa vremenom: koliko će biti sati poslije nekoliko sati i koliko je bilo prije. Na drugom satu crta kazaljke i upisuje novo vrijeme, pa povezuje sat sa sabiranjem i oduzimanjem.',
    classroom:
      'Počnite od rasporeda dana: nastava počinje u 8, traje 4 sata, kada se završava? Neka djeca pokazuju odgovor na satu od papira. Prelaz preko 12 je najteži dio, pa ga posebno pokažite. List je dobra priprema za tekstualne zadatke o vremenu, kao što je pitanje koliko je dijete spavalo. Djeci kojoj je teško dajte pravi sat ili sat od papira, da kazaljku pomjeraju rukom i broje sate na prste.',
    talk: [
      'Koliko će biti sati za 3 sata ako je sada 10?',
      'Koliko je trajao tvoj put do škole?',
      'Šta se desi sa kazaljkom kada prođe 12?',
    ],
    links: 'Matematika i priroda i društvo, 2. i 3. razred: računanje sa vremenom.',
    related: ['timeClockRead', 'timeClock', 'mathWordProblems'],
  },
  timeDayParts: {
    learn:
      'Dijete povezuje jutro, podne, veče i noć sa onim što tada radi i uči riječi kojima govorimo o vremenu. Posmatra gdje je sunce ujutru, a gdje u podne, i šta se dešava kada izađe mjesec.',
    classroom:
      'Prije bojenja neka djeca ispričaju šta su radila jutros, a šta će raditi uveče. Na listu boje sliku za svaki dio dana. Možete napraviti i lanac aktivnosti: djeca izrežu ili nacrtaju svoje aktivnosti i poredaju ih od jutra do noći. List je dobar uvod prije učenja sata. Djeca koja još ne govore dobro jezik mogu na listu pokazivati prstom, a vi izgovarate riječi jutro, podne, veče i noć i ponavljate ih zajedno.',
    talk: [
      'Šta radiš ujutru prije škole ili vrtića?',
      'Gdje je sunce u podne?',
      'Šta rade životinje noću?',
    ],
    links: 'Priroda i društvo (u FBiH moja okolina) za predškolce i 1. razred: dijelovi dana.',
    related: ['timeRoutine', 'timeSequence', 'timeClock', 'timeWeek'],
  },
  timeWeek: {
    learn:
      'Dijete uči dane u sedmici redom, uz gusjenicu na kojoj boji školske dane jednom bojom, a vikend drugom. Dopunjava juče, danas i sutra i uz svaki dan crta ili piše šta tada radi.',
    classroom:
      'Svako jutro u razredu recite koji je dan danas, a koji je bio juče. List je dobar na početku teme o vremenu, a gusjenicu možete okačiti na zid i svaki dan pomjerati štipaljku. Djeca koja još ne pišu mogu nacrtati aktivnosti. Kao igru, izgovarajte dane redom i zastanite: ko zna koji dan dolazi sljedeći? Djeca koja već čitaju mogu pročitati dane sa gusjenice naglas, a ona koja ne čitaju ponavljaju za vama, dok ne zapamte redoslijed.',
    talk: [
      'Koji je dan danas, a koji će biti sutra?',
      'Koji dan ti je najdraži i zašto?',
      'Koliko dana u sedmici ideš u školu?',
    ],
    links: 'Priroda i društvo, predškolci i 1. razred: dani u sedmici.',
    related: ['timeDaysOrder', 'timeCalendar', 'timeDayParts'],
  },
  timeYear: {
    learn:
      'Dijete boji mjesece po godišnjim dobima: zimske plavo, proljećne zeleno, ljetnje žuto, a jesenje narandžasto. Pronalazi mjesec svog rođendana i dopunjava rečenicu, pa uči redoslijed mjeseci i vezu mjeseci i godišnjih doba.',
    classroom:
      'Prije bojenja izgovorite mjesece redom i pitajte u kom godišnjem dobu je svaki. Poslije bojenja napravite rođendanski grafikon razreda: ko je rođen u kom mjesecu. List je dobar uz bojanku četiri godišnja doba i kao ponavljanje na kraju teme o vremenu. Djeci koja brže završe postavite pitanja: koliko mjeseci traje jedno godišnje doba, koliko ih je do tvog rođendana i u kom mjesecu počinje škola. Djeca koja još ne čitaju mogu nazive mjeseci ponavljati za vama, uz pokazivanje na listu.',
    talk: [
      'U kom mjesecu je tvoj rođendan?',
      'Koji mjeseci su zimski?',
      'Koji mjesec dolazi poslije marta?',
    ],
    links: 'Priroda i društvo, 1. i 2. razred: mjeseci i godišnja doba.',
    related: ['coloringSeasons', 'timeCalendar', 'timeDaysOrder'],
  },
  initialLetterLatin: {
    learn:
      'Dijete imenuje sličicu, čuje prvi glas i bira tačno slovo između tri ponuđena. To je glasovna analiza, vještina koja prethodi čitanju: povezuje glas koji čuje sa slovom koje vidi.',
    classroom:
      'Prije lista igrajte usmenu igru: „Čujem riječ koja počinje sa M“. Zatim neka djeca naglas izgovore ime svake sličice, polako i jasno, i tek onda zaokruže slovo. Za djecu kojoj je teško izgovorite prvi glas produženo (mmmiš). Kao nastavak, djeca mogu nacrtati još jednu stvar koja počinje istim slovom. Ne ispravljajte dijete odmah: zamolite ga da riječ izgovori ponovo, polako, i najčešće samo čuje pravi glas. Na listu su tri ponuđena slova, pa se može pogađati, zato pazite da dijete prvo izgovori riječ.',
    talk: [
      'Kojim glasom počinje tvoje ime?',
      'Smisli tri riječi koje počinju sa S.',
      'Koja sličica počinje istim glasom kao „lopta“?',
    ],
    links: 'Maternji jezik, predškolci i 1. razred: glasovna analiza i početno čitanje.',
    related: ['latin', 'letterMatchLatin', 'syllablesLatin'],
  },
  scriptBridge: {
    learn:
      'Latinica i ćirilica jedna pored druge: dijete spaja ista slova u oba pisma i prepisuje riječi drugim pismom. Uči koja slova su ista, koja samo liče, a koja se pišu potpuno drugačije.',
    classroom:
      'List je koristan u razredu u kome djeca uče drugo pismo. Prvo zajedno izdvojite slova koja izgledaju isto u oba pisma (A, E, J, K, M, O, T), pa ona koja liče, a znače drugo (P, C, H, B). Prepisivanje riječi neka djeca rade naglas, slovo po slovo. Za kraj neka svako napiše svoje ime u oba pisma. Dobro je da djeca riječi koje prepisuju i naglas pročitaju, u oba pisma, jer tako vide da se ista riječ isto čita bez obzira na pismo.',
    talk: [
      'Koja slova izgledaju isto u oba pisma?',
      'Kako se ćirilicom piše slovo koje u latinici pišemo kao „Š“?',
      'Kako izgleda tvoje ime ćirilicom?',
    ],
    links: 'Maternji jezik, 2. i 3. razred: latinica i ćirilica.',
    related: ['latin', 'cyrillic', 'letterMatchCyrillic'],
  },
  numbers: {
    learn:
      'Dijete uči da pravilno piše cifre: gleda crni uzorak, prelazi preko sivih cifara i na kraju reda piše samostalno. Uči i smjer poteza, odozgo nadolje, kako bi cifre bile čitljive i iste veličine.',
    classroom:
      'Uvodite po jednu cifru, uz brojanje predmeta: kada pišete 3, neka djeca pokažu tri prsta i prebroje tri predmeta. Pokažite potez na tabli i u vazduhu prije pisanja. Pazite na cifre koje djeca često pišu naopako, kao 2, 3, 5 i 7. Red ne mora biti završen odjednom. Djeca koja tek uče mogu prvo cifru napisati prstom po pijesku ili brašnu, pa tek onda olovkom. Pohvalite pravilan potez, a ne samo ljepotu cifre.',
    talk: [
      'Odakle počinješ da pišeš broj 5?',
      'Koliko prstiju je broj 8?',
      'Gdje oko sebe vidiš brojeve?',
    ],
    links: 'Matematika, predškolci i 1. razred: pisanje cifara i brojevi do 10.',
    related: ['count', 'quantity', 'coloringNumbers', 'mathAdd10'],
  },
  homeWorkbookMath2: {
    learn:
      'Vježbanka obuhvata gradivo matematike drugog razreda: sabiranje i oduzimanje do 100, zamjenu mjesta i združivanje sabiraka, veće i manje, množenje, sat i kalendar, novac u KM i grafikone. Kroz dvanaest dana dijete vodi pas Njuško, a dijete uči da redovno vježba malo, umjesto mnogo odjednom.',
    classroom:
      'Vježbanka je pravljena za rad kod kuće, na raspustu ili tokom godine, uz plan na prvoj strani. Učitelj je može preporučiti roditeljima djece kojoj treba više vježbe ili je podijeliti pred zimski ili ljetni raspust. Rješenja su na kraju, pa roditelj sam provjerava rad. Veliki izazov je dobar i za čas dodatne nastave.',
    talk: [
      'Koji dan u vježbanci ti je bio najzabavniji?',
      'Šta ti je Njuško pomogao da naučiš?',
      'Koji zadatak bi htio da uradiš još jednom?',
    ],
    links: 'Matematika, 2. razred: ponavljanje gradiva cijele godine.',
    related: ['mathAddSub100', 'mathMoney', 'timeClockRead', 'testGrade2'],
  },
  writingHandbookLatin: {
    learn:
      'Kroz 12 tema dijete uči kako nastaje priča: ideja, junak, mjesto i vrijeme radnje, početak, zaplet, vrhunac, dijalog, pripovjedač, kraj i prepravljanje. Uz svaku temu je pravilo kojeg se drže pisci, primjer, preporuka knjige i vježba, a na kraju plan priče i lista za provjeru.',
    classroom:
      'Priručnik se ne radi odjednom. Najbolje je jedna tema sedmično, na času maternjeg jezika, literarnoj sekciji ili dodatnoj nastavi. Pročitajte pravilo i primjer zajedno, pa neka djeca urade vježbu. Na kraju polugodišta djeca uz plan priče pišu svoju priču i provjeravaju je listom za provjeru, a najbolje priče mogu ući u razredni zbornik.',
    talk: [
      'Ko je junak tvoje priče i šta želi?',
      'Šta je zaplet u priči koju si nedavno pročitao?',
      'Šta bi promijenio kad bi ponovo pisao svoj sastav?',
    ],
    links: 'Maternji jezik, 3–5. razred: pisanje sastava, priča i lektira.',
    related: ['writingHandbookCyrillic', 'testReadingComprehension', 'testLanguageGrammar'],
  },
  coloringTraffic: {
    learn:
      'Dijete boji svjetla semafora pravim redom, crveno gore, žuto u sredini, zeleno dole, i uči da ulicu prelazimo samo na pješačkom prelazu kada je zeleno. To su prva pravila saobraćaja koja treba da zna prije nego što samo krene u školu.',
    classroom:
      'Prije bojenja pitajte djecu kako dolaze u školu ili vrtić i koje znakove vide usput. Poslije bojenja igrajte igru semafora: kada podignete crveno, svi stoje, na zeleno hodaju. Najbolje je list povezati sa šetnjom do najbližeg pješačkog prelaza, uz razgovor o tome kako se gleda lijevo i desno. Kod kuće roditelj može na putu do vrtića ili škole zastati na prelazu i pitati dijete šta treba da uradi prije nego što krene.',
    talk: [
      'Šta radimo kada je na semaforu crveno?',
      'Gdje prelazimo ulicu?',
      'Kako ti ideš u školu ili vrtić?',
    ],
    links: 'Priroda i društvo (u FBiH moja okolina), predškolci i 1. razred: saobraćaj i bezbjednost.',
    related: ['coloringVehicles', 'coloringCars', 'coloringBicycle'],
  },
  coloringRecycle: {
    learn:
      'Dijete spaja predmete sa kantama u koje ih bacamo i boji kante: za papir plavo, za plastiku žuto, a za staklo zeleno. Uči da se otpad razvrstava i da tako čuvamo prirodu.',
    classroom:
      'Prije lista donesite nekoliko čistih predmeta, novine, plastičnu flašu i teglu, i neka djeca pogode gdje šta ide. Poslije bojenja dogovorite sa razredom gdje će u učionici stajati kutija za papir. List je dobar za Dan planete Zemlje ili temu o zaštiti prirode. Boje kanti u vašem mjestu mogu biti drugačije, pa to provjerite sa djecom. Djeci koja brže završe dajte zadatak da nacrtaju još jedan predmet za svaku kantu.',
    talk: [
      'U koju kantu ide stara sveska?',
      'Zašto razvrstavamo otpad?',
      'Šta možeš ponovo upotrijebiti umjesto da baciš?',
    ],
    links: 'Priroda i društvo, predškolci i 1–3. razred: zaštita prirode.',
    related: ['coloringEarth', 'testNatureSociety', 'mathWordProblems'],
  },
  coloringFood: {
    learn:
      'Na velikom tanjiru je zdrava hrana koja daje snagu svaki dan, a u donjem polju slatkiši koje jedemo samo ponekad. Dijete uči razliku između hrane za svaki dan i one za posebne prilike, bez zabrana i griže savjesti.',
    classroom:
      'Prije bojenja neka djeca kažu šta su jela za doručak i užinu. Poslije bojenja napravite zajednički pano „Naš zdrav tanjir“ od crteža ili isječaka iz kataloga. Slatkiš koji je dijete zaokružilo nije greška: razgovarajte o tome kada ga jedemo. List je dobar uz temu ishrane i zdravlja. Djeci koja brže završe dajte zadatak da nacrtaju svoju omiljenu zdravu užinu u prazan dio lista ili na poleđini.',
    talk: [
      'Šta si danas jeo za doručak?',
      'Koje voće i povrće najviše voliš?',
      'Kada jedemo slatkiše?',
    ],
    links: 'Priroda i društvo, predškolci i 1–2. razred: zdrava ishrana.',
    related: ['coloringFruitVeg', 'coloringHandWash', 'mathWordProblems'],
  },
  trace: {
    learn:
      'Dijete olovkom prati isprekidanu liniju od bube do cvijeta, od lakših staza ka težim. Jača kontrolu olovke i koordinaciju oka i ruke, što je osnova za kasnije pisanje slova i brojeva.',
    classroom:
      'Najbolje za mlađu djecu, uz debelu olovku ili bojicu. Pokažite pravilan hvat i podsjetite dijete da ne žuri. Prvo neka stazu pređe prstom, pa tek onda olovkom. Isti zadatak postoji i kao igra „Prati stazu“ na sajtu, pa dijete može naizmjenično vježbati na ekranu i na papiru. Ako dijete izađe sa staze, to nije greška koju treba brisati: pohvalite dio koji je uspjelo i pustite ga da pokuša na sljedećoj stazi. Staze se mogu raditi i više puta, drugom bojom.',
    talk: [
      'Gdje ide buba?',
      'Koja staza ti je bila najteža?',
      'Možeš li stazu preći bez podizanja olovke?',
    ],
    links: 'Predškolci: grafomotorika i priprema za pisanje.',
    related: ['lines', 'waves', 'dots', 'maze'],
  },
  coloringClassroom: {
    learn:
      'Dijete upoznaje prostor i ljude koje će sresti u školi: učionicu, učiteljicu, klupe, tablu i globus. Bojenje je mirna prilika da kroz razgovor smanji tremu pred polazak u prvi razred i da kaže šta ga zanima, a šta brine.',
    classroom:
      'U vrtiću ili na upisu u školu podijelite list i pitajte djecu šta misle da se radi u učionici. U prvim danima prvog razreda može poslužiti kao zadatak dok se djeca upoznaju. Neka svako dijete na slici pokaže gdje bi voljelo da sjedi i šta bi prvo nacrtalo na tabli. Roditelji ga mogu koristiti kod kuće, uz priču o svom prvom danu škole.',
    talk: [
      'Šta misliš da ćeš raditi prvog dana u školi?',
      'Čemu služi globus?',
      'Šta bi volio da te učiteljica nauči?',
    ],
    links: 'Predškolci i 1. razred: polazak u školu, moja škola.',
    related: ['coloringProfessions', 'coloringManners', 'testGrade1'],
  },
  coloringSpring: {
    learn:
      'Dijete posmatra znakove proljeća: rascvjetalo drveće, cvijeće, pčelicu, leptira i toplo sunce. Uči da se priroda u proljeće budi i da su pčele važne jer prenose polen sa cvijeta na cvijet, pa iz cvjetova nastaju plodovi.',
    classroom:
      'Bojanka je dobra na početku proljeća, uz izlazak u školsko dvorište: djeca traže cvjetove i pupoljke koje vide na slici. Prije bojenja pitajte koje boje donosi proljeće. Poslije možete napraviti proljećni pano od svih bojanki. Za stariju djecu dodajte zadatak da ispod slike napišu tri riječi o proljeću. Kod kuće dijete može posaditi sjemenku u saksiju i svakog dana gledati da li je nešto izraslo iz zemlje.',
    talk: [
      'Šta se dešava sa drvećem u proljeće?',
      'Zašto su pčele važne?',
      'Koje proljećno cvijeće znaš?',
    ],
    links: 'Priroda i društvo, predškolci i 1. razred: proljeće i biljke.',
    related: ['coloringSeasons', 'coloringFlowers', 'coloringInsects', 'coloringBunnies'],
  },
  coloringSummer: {
    learn:
      'Dijete boji ljetne radosti pored mora: dvorac od pijeska sa kulama, suncobran, loptu i račića. Uz to razgovara o ljetu, odmoru i tome kako se čuvamo od sunca: šešir, krema, voda i hlad u podne.',
    classroom:
      'Bojanka odgovara posljednjim danima školske godine, kada djeci treba mirna aktivnost. Prije bojenja neka djeca ispričaju gdje su bila ili gdje bi voljela otići ljeti. Poslije bojenja pitajte šta sve treba ponijeti na plažu da se zaštitimo od sunca. Dobra je i za put, u autu ili autobusu. Kod kuće bojanka je dobra za put na more: dijete boji u autu, a na plaži traži stvari sa slike, školjke i račiće.',
    talk: [
      'Kako se štitimo od sunca ljeti?',
      'Šta bi ti sagradio od pijeska?',
      'Gdje živi račić?',
    ],
    links: 'Priroda i društvo, predškolci i 1. razred: ljeto i zdravlje.',
    related: ['coloringSummerDays', 'coloringSeasons', 'coloringUnderwater'],
  },
  coloringAutumn: {
    learn:
      'Dijete upoznaje jesen u šumi: ježić nosi jabuku, vjeverica skuplja žir, sova motri sa grane, a lišće pada. Uči da se životinje u jesen spremaju za zimu i da jesenje lišće ima mnogo nijansi žute, narandžaste, crvene i smeđe.',
    classroom:
      'Uz bojanku donesite nekoliko pravih listova iz dvorišta i neka djeca uporede boje. Dobra vježba je bojenje istog lista sa dvije ili tri nijanse. Poslije bojenja razgovarajte o tome kako se ježić i vjeverica spremaju za zimu. List se lijepo uklapa u temu jeseni u vrtiću i prvom razredu. Kod kuće skupite sa djetetom nekoliko listova u parku i osušite ih u knjizi.',
    talk: [
      'Zašto vjeverica skuplja žir?',
      'Kakve boje je lišće u jesen?',
      'Šta radi jež zimi?',
    ],
    links: 'Priroda i društvo, predškolci i 1. razred: jesen i životinje šume.',
    related: ['coloringLeaves', 'coloringForestAnimals', 'coloringSeasons'],
  },
  coloringWinter: {
    learn:
      'Dijete boji zimske igre: sanke koje jure niz brdo, kapu i šal, pahulje i veselog psa u snijegu. Razgovara o tome kako se oblačimo kada je hladno i koje se igre igraju samo zimi.',
    classroom:
      'Bojanka je pravi izbor za decembar i posljednje dane pred zimski raspust. Prije bojenja neka djeca nabroje šta oblače kada pada snijeg. Ako pada snijeg, izađite u dvorište i posmatrajte pahulje na tamnom rukavu. Bojanka je i prvi dan paketa za zimski raspust, pa je možete koristiti zajedno sa njim. Kod kuće dijete može prije izlaska na snijeg samo izabrati odjeću, a roditelj provjeri da li je ponijelo kapu, šal i rukavice.',
    talk: [
      'Šta oblačiš kada je napolju hladno?',
      'Koja je tvoja omiljena zimska igra?',
      'Kako izgleda pahulja izbliza?',
    ],
    links: 'Priroda i društvo, predškolci i 1. razred: zima.',
    related: ['winterBreakPack', 'coloringSeasons', 'coloringWeather'],
  },
  coloringAnimals: {
    learn:
      'Dijete upoznaje domaće životinje na farmi: kravu, ovcu, štene i pijetla. Imenuje ih, oponaša njihove glasove i uči šta nam koja životinja daje: mlijeko, vunu, jaja ili društvo i čuvanje kuće.',
    classroom:
      'Prije bojenja igrajte igru glasova: vi kažete životinju, djeca oponašaju njen glas. Poslije bojenja neka djeca kažu šta nam daje svaka životinja. Za najmlađe je dovoljno imenovanje, a za starije razvrstavanje na domaće i divlje uz bojanku safari. Dobar nastavak je posjeta seoskom imanju ili razgovor sa djecom koja imaju životinje kod kuće. Kod kuće pogledajte zajedno slikovnicu o farmi ili, ako je moguće, posjetite rodbinu na selu i pomozite oko životinja.',
    talk: [
      'Šta nam daje krava?',
      'Kako se glasa pijetao?',
      'Koje domaće životinje si vidio uživo?',
    ],
    links: 'Priroda i društvo, predškolci i 1. razred: domaće životinje.',
    related: ['coloringPets', 'coloringSafari', 'testNatureSociety'],
  },
  coloringSafari: {
    learn:
      'Dijete upoznaje divlje životinje afričke savane: lava sa grivom, žirafu, slona sa surlom i majmuna na drvetu. Uči po čemu se divlje životinje razlikuju od domaćih i da žive u toplim krajevima, daleko od nas.',
    classroom:
      'Na mapi svijeta ili globusu pokažite Afriku prije bojenja. Pitajte djecu koje dijelove tijela imaju samo ove životinje: grivu, surlu, dugi vrat. Poslije bojenja uporedite bojanku sa farmom i razvrstajte životinje na domaće i divlje. Stariji mogu napisati po jednu rečenicu o svakoj životinji. Kod kuće pogledajte zajedno kratak dokumentarni film o savani i neka dijete prepozna životinje sa bojanke.',
    talk: [
      'Zašto žirafa ima dug vrat?',
      'Gdje žive lav i slon?',
      'Po čemu se divlje životinje razlikuju od domaćih?',
      'Koja životinja sa slike je najveća, a koja najmanja?',
    ],
    links: 'Priroda i društvo, 1–2. razred: divlje i domaće životinje.',
    related: ['coloringWildAnimals', 'coloringJungle', 'coloringAnimals'],
  },
  coloringPets: {
    learn:
      'Dijete boji kućne ljubimce, macu sa klupkom vune, psa sa koskom i zlatnu ribicu u akvarijumu, i razgovara o tome šta je svakom ljubimcu potrebno svaki dan: hrana, voda, čisto mjesto i pažnja.',
    classroom:
      'Prije bojenja pitajte ko ima ljubimca i kako se brine o njemu. Poslije bojenja napravite zajedničku listu „Šta treba ljubimcu“. Djeca bez ljubimca mogu reći kakvog bi voljela i zašto. Bojanka je dobar povod za razgovor o odgovornosti: ljubimac nije igračka, nego član porodice. Kod kuće dijete koje ima ljubimca može preuzeti jedan mali svakodnevni zadatak, na primjer da sipa vodu u činiju.',
    talk: [
      'Šta treba psu svaki dan?',
      'Kako se brine o ribici u akvarijumu?',
      'Kakvog ljubimca bi volio da imaš?',
    ],
    links: 'Priroda i društvo, predškolci i 1. razred: životinje i briga o njima.',
    related: ['coloringPuppies', 'coloringAnimals', 'coloringBunnies'],
  },
  coloringUnderwater: {
    learn:
      'Dijete upoznaje morski svijet: delfina, morsku kornjaču, hobotnicu, morske zvijezde i školjke. Bojanka ima više sitnih detalja, pa dijete vježba strpljenje i bojenje unutar linija.',
    classroom:
      'Bojanka je bolja za djecu koja već boje sigurno, oko pete i šeste godine. Prije bojenja pitajte koliko krakova ima hobotnica i provjerite zajedno na slici. Djeci koja brzo gube strpljenje predložite da danas oboje samo jednu životinju, a ostalo sutra. Uz bojanku se može razgovarati o čuvanju mora od plastike. Kod kuće pogledajte zajedno slike morskih životinja u knjizi i neka dijete pronađe one sa bojanke i kaže šta zna o njima.',
    talk: [
      'Koliko krakova ima hobotnica?',
      'Šta nosi kornjača na leđima?',
      'Kako možemo sačuvati more čistim?',
      'Koja morska životinja ti je najzanimljivija i zašto?',
    ],
    links: 'Priroda i društvo, predškolci i 1–2. razred: život u vodi.',
    related: ['coloringSubmarine', 'coloringPirates', 'coloringRecycle'],
  },
  coloringSubmarine: {
    learn:
      'Žuta podmornica na dnu okeana, stara škrinja sa blagom i jata ribica podstiču maštu. Dijete boji i smišlja priču: šta je u škrinji, ko ju je ostavio i kuda podmornica ide dalje.',
    classroom:
      'Poslije bojenja neka svako dijete ispriča ili napiše kratku priču o škrinji, u tri rečenice: početak, šta se desilo, kraj. Za predškolce je dovoljno usmeno pričanje. Bojanka je dobra i kao uvod u razgovor o tome kako ljudi istražuju more i zašto podmornica može da roni. Kod kuće dijete može ispričati priču o škrinji roditelju prije spavanja, a roditelj je zapiše na poleđini lista.',
    talk: [
      'Šta misliš da je u škrinji?',
      'Ko vozi podmornicu?',
      'Kuda bi ti otplovio podmornicom?',
    ],
    links: 'Maternji jezik (pričanje priče) i priroda i društvo, predškolci i 1–2. razred.',
    related: ['coloringPirates', 'coloringUnderwater', 'writingHandbookLatin'],
  },
  coloringVehicles: {
    learn:
      'Dijete upoznaje prevozna sredstva na kopnu, vodi i u vazduhu: lokomotivu na šinama, avion, jedrenjak na talasima i auto na putu. Uči da ih razvrstava po tome gdje se kreću. Uči i nove riječi: šine, jedra, pilot, mašinovođa.',
    classroom:
      'Na tabli nacrtajte tri polja: kopno, voda, vazduh. Poslije bojenja djeca razvrstaju vozila sa slike i dodaju još neka koja znaju. Pitajte kako su došli u školu ili vrtić. Bojanka se uklapa u temu saobraćaja, zajedno sa bojankom semafora. Kod kuće u šetnji igrajte se brojanja: koliko autobusa, a koliko automobila prođe pored vas, i koja vozila voze po šinama.',
    talk: [
      'Koja vozila idu po vodi?',
      'Čime si ti putovao?',
      'Po čemu ide voz?',
      'Koje vozilo je najbrže, a koje najsporije?',
    ],
    links: 'Priroda i društvo, predškolci i 1. razred: saobraćaj i prevozna sredstva.',
    related: ['coloringTraffic', 'coloringCars', 'coloringConstruction'],
  },
  coloringConstruction: {
    learn:
      'Dijete boji velika vozila sa gradilišta: bager koji kopa, kamion kiper pun pijeska i visoku dizalicu. Uči čemu služi svaka mašina i nove riječi za stvari koje viđa na ulici.',
    classroom:
      'Djeca koja vole mašine rado pričaju, pa ih pustite da objasne šta radi bager, a šta dizalica. Ako je u blizini gradilište, posmatrajte ga sa sigurne udaljenosti. Uz bojanku razgovarajte i o tome zašto se djeca ne igraju na gradilištu. Za stariju djecu: poredajte mašine redom kojim rade kada se gradi kuća. Kod kuće dijete može od kocki ili kartonskih kutija napraviti svoje gradilište i pokazati šta radi koja mašina.',
    talk: [
      'Šta radi bager?',
      'Šta prevozi kiper?',
      'Zašto je gradilište opasno za igru?',
      'Šta bi ti sagradio da imaš dizalicu?',
    ],
    links: 'Priroda i društvo, predškolci i 1. razred: zanimanja i mašine.',
    related: ['coloringCars', 'coloringTools', 'coloringVehicles'],
  },
  coloringDino: {
    learn:
      'Dijete boji dinosaurusa dugog vrata, triceratopsa i bebu koja izlazi iz jajeta. Uči da su dinosaurusi živjeli davno, prije ljudi, i da o njima znamo po kostima i otiscima koje su naučnici pronašli.',
    classroom:
      'Mala djeca često znaju mnogo imena dinosaurusa, pa ih pustite da budu „stručnjaci“ i ispričaju šta znaju. Poslije bojenja razgovarajte kako znamo da su postojali. Pitajte šta je beba dinosaurusa i kako je izgledalo jaje. Za stariju djecu, kratka rečenica o omiljenom dinosaurusu. Kod kuće potražite zajedno knjigu o dinosaurusima u biblioteci, ili posjetite muzej ako je u blizini.',
    talk: [
      'Kako znamo da su dinosaurusi postojali?',
      'Šta jede dinosaurus dugog vrata?',
      'Koji dinosaurus ti je najdraži?',
      'Kako bi izgledao svijet da dinosaurusi i danas žive?',
    ],
    links: 'Priroda i društvo, predškolci i 1–2. razred: prošlost i živi svijet.',
    related: ['coloringWildAnimals', 'coloringCastle', 'coloringSpace'],
  },
  coloringCastle: {
    learn:
      'Dvorac sa kulama i zastavicama, veseli zmaj sa cvjetićem i duga na nebu vode dijete u svijet bajke. Uz bojenje dijete prepričava bajke koje zna ili smišlja svoju, sa početkom, zapletom i krajem. Uz bojenje vježba i govor, jer opisuje likove i mjesto radnje.',
    classroom:
      'Iskoristite bojanku poslije čitanja bajke. Neka djeca kažu ko bi mogao živjeti u dvorcu i zašto je zmaj ovdje veseo, a ne strašan. Zajedno smislite bajku u kojoj se pojavljuju dvorac, zmaj i duga. Djeca koja pišu mogu zapisati prvu rečenicu: „Nekada davno…“ Kod kuće pročitajte zajedno bajku prije spavanja, a sutradan neka dijete uz bojanku ispriča šta se dešavalo, svojim riječima. Može i promijeniti kraj priče.',
    talk: [
      'Ko živi u ovom dvorcu?',
      'Zašto je zmaj veseo?',
      'Koju bajku najviše voliš?',
      'Kako bi se zvao zmaj iz tvoje bajke?',
    ],
    links: 'Maternji jezik, predškolci i 1–2. razred: bajka i pričanje.',
    related: ['coloringSubmarine', 'coloringPirates', 'coloringDino'],
  },
  coloringSpace: {
    learn:
      'Dijete boji astronauta koji lebdi u svemiru, raketu, planete sa prstenom i prijateljskog vanzemaljca. Bojanka otvara prva pitanja o svemiru: šta su planete, zašto astronaut lebdi i kako raketa leti.',
    classroom:
      'Prije bojenja pitajte šta djeca znaju o svemiru i zapišite njihova pitanja. Poslije bojenja potražite odgovore na dva-tri pitanja u knjizi ili enciklopediji. Planeta sa prstenom je Saturn, pa je možete pokazati na slici Sunčevog sistema. Bojanka je dobra i kao nagrada poslije teme o Zemlji i Suncu. Kod kuće uveče pogledajte zajedno nebo: Mjesec, zvijezde, a ponekad i sjajnu planetu. Dijete može nacrtati šta je vidjelo.',
    talk: [
      'Zašto astronaut lebdi?',
      'Kako se zove planeta na kojoj živimo?',
      'Šta bi ponio na put u svemir?',
      'Koju planetu bi volio posjetiti i zašto?',
    ],
    links: 'Priroda i društvo, predškolci i 1–3. razred: Zemlja i svemir.',
    related: ['coloringRobot', 'coloringEarth', 'coloringScenes'],
  },
  coloringProfessions: {
    learn:
      'Dijete upoznaje tri zanimanja: vatrogasca sa šmrkom, doktora sa stetoskopom i kuvara sa kapom. Uči šta ko radi, šta mu treba za posao i kako svako zanimanje pomaže drugim ljudima.',
    classroom:
      'Poslije bojenja neka djeca kažu čime se bave njihovi roditelji ili bake i djedovi. Igrajte igru pogađanja: jedno dijete pokazuje šta radi, ostali pogađaju zanimanje. Stariji mogu nacrtati sebe u zanimanju kojim bi se voljeli baviti. Ako je moguće, pozovite roditelja da kratko ispriča o svom poslu. Kod kuće roditelji mogu djetetu ispričati čime se bave, šta rade tokom dana i šta im treba za posao.',
    talk: [
      'Šta radi vatrogasac?',
      'Čemu služi stetoskop?',
      'Šta bi ti volio da budeš kad porasteš?',
      'Koji posao rade tvoji roditelji ili bake i djedovi?',
    ],
    links: 'Priroda i društvo, predškolci i 1–2. razred: zanimanja ljudi.',
    related: ['coloringClassroom', 'coloringTools', 'coloringCars'],
  },
  coloringSports: {
    learn:
      'Dijete boji fudbalsku i košarkašku loptu, bicikl, patike za trčanje i zlatni pehar. Razgovara o sportovima koje voli, o kretanju kao dijelu zdravog života i o tome da je u igri važno i pobijediti i izgubiti fer.',
    classroom:
      'Bojanka je dobra poslije časa fizičkog vaspitanja ili kao uvod u temu zdravlja. Neka djeca kažu koji sport treniraju ili bi voljela da treniraju. Razgovarajte šta znači fer igra i kako se čestita protivniku. Stariji mogu napraviti grafikon omiljenih sportova u razredu. Kod kuće dijete može sa roditeljem odabrati jednu sportsku aktivnost za vikend: šetnju, vožnju bicikla ili igru loptom.',
    talk: [
      'Koji sport voliš da igraš?',
      'Zašto je kretanje važno za zdravlje?',
      'Kako se ponašaš kada izgubiš utakmicu?',
      'Koliko igrača ima jedan fudbalski tim na terenu?',
    ],
    links: 'Fizičko vaspitanje i priroda i društvo, predškolci i 1–2. razred: sport i zdravlje.',
    related: ['coloringBasketball', 'coloringBicycle', 'coloringFood'],
  },
  coloringMusic: {
    learn:
      'Dijete upoznaje muzičke instrumente: gitaru, klavir, bubnjeve i violinu, i note koje lebde u vazduhu. Imenuje instrumente, pokazuje kako se na kojem svira i uči da ih razlikuje po zvuku. Uči i da muzika nastaje od ritma, a note su njen zapis.',
    classroom:
      'Uz bojanku pustite kratke snimke svakog instrumenta i neka djeca pogode koji svira. Zatim neka pokažu pokretom kako se svira gitara, a kako bubanj. Bojanka se lijepo uklapa u muzičku kulturu i u pripremu priredbe. Djeca koja sviraju neki instrument mogu ga donijeti i pokazati. Kod kuće napravite instrumente od svakodnevnih stvari: šerpa je bubanj, kutija sa gumicama gitara. Dijete svira, a vi pogađate instrument.',
    talk: [
      'Na kojem instrumentu se svira gudalom?',
      'Koji instrument ima dirke?',
      'Koji instrument bi volio da sviraš?',
      'Koji instrument svira najglasnije, a koji najtiše?',
    ],
    links: 'Muzička kultura, predškolci i 1–2. razred: muzički instrumenti.',
    related: ['coloringCircus', 'coloringFair', 'coloringSports'],
  },
  coloringBakery: {
    learn:
      'Torta sa svjećicama, krofne sa posipom, mafini i sladoledi čine veselu bojanku za proslave. Dijete bira boje po svom ukusu i uči riječi za slatkiše, a uz bojenje može brojati svjećice i ukrase. Brojanjem svjećica i krofni usput vježba brojanje do deset.',
    classroom:
      'Bojanka je dobra za rođendane u vrtiću ili odjeljenju: slavljenik dobija svoju, a ostali je boje kao čestitku. Pitajte koliko svjećica treba staviti na tortu za njihov rođendan. Uz bojanku zdrave hrane možete razgovarati o tome kada jedemo slatkiše. Stariji mogu napisati čestitku ispod slike. Kod kuće dijete može pomoći u pravljenju kolača: odmjeriti sastojke, prebrojati jaja i ukrasiti kolač, a zatim ga nacrtati.',
    talk: [
      'Koliko svjećica će biti na tvojoj sljedećoj torti?',
      'Koji kolač najviše voliš?',
      'Kada jedemo slatkiše?',
      'Šta bi ti pripremio za proslavu u razredu?',
    ],
    links: 'Predškolci i 1. razred: proslave, brojanje i zdrava ishrana.',
    related: ['coloringFood', 'coloringPizza', 'coloringFamily'],
  },
  coloringLatin: {
    learn:
      'Dijete boji šuplja velika i mala slova abecede i sličicu uz svako slovo, a zatim na liniji prelazi preko sivih slova i piše ih samostalno. Tako povezuje oblik slova, glas i riječ, i vježba pisanje.',
    classroom:
      'Ne dajte sva slova odjednom: svaki dan jedno ili dva, uz slovo koje obrađujete. Neka dijete prvo izgovori ime sličice i istakne prvi glas, pa tek onda boji. Obojena slova možete izrezati i napraviti abecedu na zidu ili malu knjigu slova za svako dijete. Za djecu kojoj je teško, pisanje na liniji može ostati za sljedeći dan.',
    talk: [
      'Koja riječ počinje ovim slovom?',
      'Kako izgleda malo, a kako veliko slovo?',
      'Koje slovo je prvo u tvom imenu?',
    ],
    links: 'Maternji jezik, predškolci i 1. razred: početno čitanje i pisanje latinicom.',
    related: ['latin', 'initialLetterLatin', 'letterMatchLatin'],
  },
  coloringCyrillic: {
    learn:
      'Dijete boji šuplja slova azbuke i sličicu uz svako slovo, čita riječ i vježba pisanje na liniji. Upoznaje oblik ćiriličnih slova i povezuje svako slovo sa glasom i prvom riječi.',
    classroom:
      'Uvodite slovo po slovo, prema redoslijedu iz bukvara. Prvo pročitajte riječ uz sličicu zajedno, pa neka djeca boje. Posebno istaknite slova kojih nema u latinici i ona koja liče na latinična, a čitaju se drugačije. Obojena slova mogu postati zidna azbuka ili mala knjiga slova. Kod kuće dijete može pronaći ćirilična slova na natpisima, kutijama i u knjigama i pročitati ih.',
    talk: [
      'Koja riječ počinje ovim slovom?',
      'Koje slovo ćirilice liči na latinično, a čita se drugačije?',
      'Kako se ćirilicom piše prvo slovo tvog imena?',
    ],
    links: 'Srpski jezik, predškolci i 1. razred: početno čitanje i pisanje ćirilicom.',
    related: ['cyrillic', 'initialLetterCyrillic', 'letterMatchCyrillic'],
  },
  colorByNumber: {
    learn:
      'Dijete čita broj u svakom polju, u legendi pronalazi boju i boji. Istovremeno prepoznaje brojeve od 1 do 6, prati pravilo i vježba preciznost, a na kraju se pojavi cijela slika kao nagrada.',
    classroom:
      'Prije bojenja provjerite da li djeca prepoznaju brojeve u legendi i imaju li sve boje. Mlađoj djeci savjetujte da boje jednu boju po jednu: prvo sva polja sa brojem 1, pa 2. Tako lakše prate pravilo. Za stariju djecu: neka sami nacrtaju jednostavnu sliku i podijele je na polja sa brojevima za druga. Kod kuće roditelj može provjeriti broj sa djetetom prije nego što počne bojiti novu boju.',
    talk: [
      'Koja boja pripada broju 4?',
      'Šta si primijetio dok si bojio?',
      'Kako bi ti napravio bojanku po brojevima?',
    ],
    links: 'Matematika i likovna kultura, predškolci i 1. razred: brojevi do 6.',
    related: ['colors', 'count', 'coloringNumbers'],
  },
  coloringScenes: {
    learn:
      'Velika bojanka sa više scena: priroda sa životinjama, raketa sa planetama i morski svijet. Za duže, mirne aktivnosti, kada dijete želi da boji više od jedne slike i da usput priča o svakoj sceni.',
    classroom:
      'Dobra je za produženi boravak, kišne dane ili put, kada treba aktivnost za duže vrijeme. Djeca mogu bojiti jednu scenu dnevno. Poslije svake scene pitajte šta se na njoj dešava i neka dijete smisli naslov. Za stariju djecu: napiši tri rečenice o sceni koja ti se najviše sviđa. Kod kuće bojanka je dobra za kišne dane: dijete boji jednu scenu, a uveče roditelju ispriča šta je na njoj.',
    talk: [
      'Koja scena ti je najljepša?',
      'Šta se dešava na slici sa morem?',
      'Kakav naslov bi dao ovoj slici?',
    ],
    links: 'Predškolci i 1. razred: likovna kultura i pričanje po slikama.',
    related: ['coloringSpace', 'coloringUnderwater', 'coloringAnimals'],
  },
  coloringCircus: {
    learn:
      'Dijete boji cirkusku šatru sa zastavicama, slončića na lopti, zeku u mađioničarskom šeširu i klovna sa balonima. Raznovrsni detalji vježbaju strpljenje, preciznost i biranje boja za veselu scenu. Uz bojenje broji balone i zastavice.',
    classroom:
      'Prije bojenja pitajte ko je bio u cirkusu ili na predstavi i šta je vidio. Poslije bojenja neka djeca prebroje balone i zastavice. Može se povezati sa pričom ili predstavom u vrtiću: djeca biraju ulogu sa slike i pokazuju je. Za mlađu djecu predložite da boje jedan lik dnevno. Kod kuće dijete može od kutije napraviti cirkusku šatru, a od igračaka izvođače, i prirediti malu predstavu za porodicu.',
    talk: [
      'Šta radi klovn?',
      'Kako slon može stajati na lopti?',
      'Šta bi ti izveo na predstavi?',
      'Koliko balona drži klovn na slici?',
    ],
    links: 'Predškolci i 1–2. razred: likovna kultura, pričanje i brojanje.',
    related: ['coloringFair', 'coloringMusic', 'coloringBakery'],
  },
  coloringJungle: {
    learn:
      'Tropska prašuma sa tukanom velikog kljuna, šarenim papagajem arom, orhidejama, lijanama i leptirićem. Dijete upoznaje toplu i vlažnu šumu daleko od nas i životinje sa jarkim bojama.',
    classroom:
      'Prije bojenja pokažite na globusu gdje rastu tropske šume. Pitajte zašto mislite da su papagaji tako šareni. Djeca mogu probati da oboje papagaja sa što više boja, a tukana kao na pravoj fotografiji. Uz bojanku safari djeca mogu uporediti savanu i prašumu. Kod kuće pogledajte zajedno slike prašume u knjizi ili kratak film o papagajima i tukanima. Dijete može nacrtati svoju životinju iz prašume i smisliti joj ime, pa ispričati gdje živi i šta jede.',
    talk: [
      'Kakvo je vrijeme u prašumi?',
      'Čemu služi tukanu veliki kljun?',
      'Koje boje ima papagaj?',
      'Po čemu se prašuma razlikuje od naše šume?',
    ],
    links: 'Priroda i društvo, 1–3. razred: biljke i životinje različitih krajeva.',
    related: ['coloringSafari', 'coloringWildAnimals', 'coloringInsects'],
  },
  coloringRobot: {
    learn:
      'Dijete boji retro robota sa antenicom i ekranom na grudima, malog drona pomagača, zvijezde i Saturn. Robot je sastavljen od pravougaonika i krugova, pa dijete usput prepoznaje geometrijske oblike i uredno boji manja polja.',
    classroom:
      'Poslije bojenja neka djeca prebroje koliko krugova i pravougaonika ima robot. Zatim neka izmisle šta njihov robot zna da radi i kako mu je ime. Bojanka je dobar povod za razgovor o tome šta su mašine i roboti i kako nam pomažu. Stariji mogu nacrtati svog robota od geometrijskih oblika. Kod kuće dijete može od kutija i čepova napraviti svog robota i dati mu ime, a zatim ga nacrtati.',
    talk: [
      'Šta bi tvoj robot radio?',
      'Koje oblike vidiš na robotu?',
      'Gdje ljudi danas koriste robote?',
      'Kako bi se zvao tvoj robot?',
    ],
    links: 'Matematika (geometrijski oblici) i tehnika, predškolci i 1–2. razred.',
    related: ['coloringSpace', 'shapes', 'mathGeometry'],
  },
  coloringGarden: {
    learn:
      'Dijete boji strašilo sa slamnatim šeširom, gredicu sa šargarepama i bundevom, suncokret i kantu za zalivanje. Uči šta raste u bašti, šta biljkama treba da rastu i zašto strašilo stoji u bašti.',
    classroom:
      'Uz bojanku posadite sa djecom sjeme graška ili pasulja u čaši i pratite ga nekoliko sedmica. Pitajte šta biljci treba: voda, svjetlost, zemlja. Bojanka odgovara proljeću, kada se sadi, i jeseni, kada se bere. Djeca mogu nabrojati povrće koje jedu, a koje raste u zemlji. Kod kuće dijete može pomoći u bašti ili na balkonu: zaliti biljku, posaditi sjemenke ili ubrati povrće, uz razgovor šta biljci treba.',
    talk: [
      'Šta treba biljci da raste?',
      'Zašto u bašti stoji strašilo?',
      'Koje povrće raste ispod zemlje?',
      'Koje povrće ti najviše voliš da jedeš?',
    ],
    links: 'Priroda i društvo, predškolci i 1–2. razred: biljke i povrće.',
    related: ['coloringFruitVeg', 'coloringFlowers', 'coloringSpring'],
  },
  coloringPirates: {
    learn:
      'Morska pustolovina: jedrenjak sa razapetim jedrima, pusto ostrvo sa palmom, galebovi i otvorena škrinja sa blagom. Bojanka podstiče maštu i pričanje priče, a dijete usput uči riječi vezane za more i plovidbu.',
    classroom:
      'Poslije bojenja neka djeca u paru smisle priču o putovanju jedrenjaka do ostrva. Za mlađe je dovoljno da kažu ko plovi i šta će naći. Stariji mogu nacrtati mapu blaga sa strelicama i oznakama strana svijeta. Bojanka je dobra i uz bojanku podmornice, za veliku priču o moru. Kod kuće roditelj može sakriti „blago“ u stanu i nacrtati jednostavnu mapu sa strelicama, a dijete ga traži.',
    talk: [
      'Kuda plovi jedrenjak?',
      'Šta je u škrinji sa blagom?',
      'Kako bi nacrtao mapu do blaga?',
      'Šta bi ti ponio na putovanje jedrenjakom?',
    ],
    links: 'Maternji jezik (pričanje) i priroda i društvo (orijentacija), predškolci i 1–3. razred.',
    related: ['coloringSubmarine', 'coloringUnderwater', 'coloringCastle'],
  },
  coloringFair: {
    learn:
      'Zabavni park sa panoramskim točkom, vrteškom sa konjićima i štandom sa šećernom vunom i balonima. Sitniji detalji vježbaju kontrolu olovke i kombinovanje boja, a scena otvara razgovor o igri i druženju.',
    classroom:
      'Prije bojenja neka djeca ispričaju gdje su bila na vrtešci ili u zabavnom parku. Poslije bojenja prebrojte kabine na točku i konjiće na vrtešci. Djeci koja brzo gube strpljenje predložite da danas oboje točak, a sutra vrtešku. Stariji mogu napisati šta bi prvo probali u parku. Kod kuće dijete može nacrtati svoju vrtešku ili točak i smisliti ime za zabavni park, a zatim ispričati šta se u njemu dešava.',
    talk: [
      'Na šta bi prvo sjeo u zabavnom parku?',
      'Koliko kabina ima točak?',
      'Kako se ponašamo dok čekamo u redu?',
      'Kojim bojama si obojio vrtešku?',
    ],
    links: 'Predškolci i 1–2. razred: likovna kultura, brojanje i pričanje.',
    related: ['coloringCircus', 'coloringMusic', 'coloringBakery'],
  },
  timeSequence: {
    learn:
      'Dijete posmatra sličice u redu i upisuje 1, 2, 3 i 4 prema tome šta se desilo prvo, a šta poslije. Razvija osjećaj za vrijeme, uzrok i posljedicu i priprema se za prepričavanje.',
    classroom:
      'Prvi red riješite zajedno, glasno: „Prvo… zatim… na kraju…“. Djeca zatim samostalno rade ostale redove i boje sličice. Poslije neka svako dijete ispriča jedan red cijelom rečenicom. Sličice možete i izrezati i dati djeci da ih slože na klupi, pa tek onda upišu brojeve. Kod kuće dijete može poredati fotografije sa izleta ili rođendana redom i ispričati šta se desilo prvo, a šta na kraju.',
    talk: [
      'Šta se desilo prvo?',
      'Šta bi se desilo poslije posljednje sličice?',
      'Šta radiš prvo kada ujutru ustaneš?',
    ],
    links: 'Maternji jezik i priroda i društvo, predškolci i 1. razred: redoslijed događaja.',
    related: ['timeRoutine', 'timeDayParts', 'timeWeek'],
  },
  timeRoutine: {
    learn:
      'Dijete boji svoj dan od buđenja do spavanja i na satu pored svake sličice crta kazaljke. Povezuje vrijeme na satu sa onim što radi u toku dana i uči da dan ima ustaljen redoslijed.',
    classroom:
      'Prije lista neka djeca ispričaju svoj jučerašnji dan redom. Za djecu koja još ne znaju sat, dovoljno je da boje i poredaju sličice, a sat crtaju uz pomoć. Uporedite rutine u razredu: ko ustaje ranije, ko ide ranije na spavanje. Kod kuće list može poslužiti kao plan jutra. Kod kuće list može visiti na frižideru kao plan jutra: dijete samo provjerava šta je sljedeće i pomjera magnet.',
    talk: [
      'U koliko sati se budiš?',
      'Šta radiš poslije ručka?',
      'Zašto je važno spavati dovoljno?',
    ],
    links: 'Priroda i društvo i matematika, predškolci i 1. razred: dnevni ritam i sat.',
    related: ['timeDayParts', 'timeClock', 'timeSequence'],
  },
  timeDaysOrder: {
    learn:
      'Dijete upisuje dan prije i poslije zadatog dana, dopunjava mjesece koji nedostaju i spaja mjesece sa godišnjim dobima. Utvrđuje redoslijed dana i mjeseci i vezu mjeseci sa godišnjim dobima.',
    classroom:
      'Prije lista izgovorite dane i mjesece redom, horski. Pitajte koji je dan bio juče i koji će biti sutra. Za djecu kojoj je teško ostavite kalendar ili traku sa danima na klupi. Brži učenici mogu sami smisliti zadatke za druga: „Koji dan dolazi poslije srijede?“ Kod kuće dijete može svakog jutra reći koji je dan danas, koji je bio juče i koji će biti sutra, a jednom sedmično i koji je mjesec.',
    talk: [
      'Koji dan dolazi poslije petka?',
      'Koji mjesec je prije maja?',
      'U kom godišnjem dobu je decembar?',
    ],
    links: 'Priroda i društvo i matematika, 1. i 2. razred: dani i mjeseci.',
    related: ['timeWeek', 'timeYear', 'timeCalendar'],
  },
  coloringPuppies: {
    learn:
      'Kroz devet slika sa štencima dijete razgovara o igri, odmoru, higijeni, prijateljstvu i bezbjednosti: štene spava u korpi, kupa se posebnim šamponom, šeta po kiši i nosi kacigu na skejtbordu. Pitanja ispod slika vježbaju govor i maštu, na primjer da štenetu smisli ime.',
    classroom:
      'Svaka strana je zaseban zadatak, pa bojanka može trajati cijelu sedmicu. Pitanje ispod slike pročitajte naglas prije bojenja i pustite dijete da odgovori cijelom rečenicom. Strana sa psom i mačkom otvara razgovor o drugarstvu, a strana sa kacigom o bezbjednosti. Obojene strane mogu se uvezati u malu knjigu.',
    talk: [
      'Kako bi nazvao ovo štene?',
      'Šta nosiš kada voziš bicikl ili rolere?',
      'Ko je tvoj najbolji prijatelj?',
    ],
    links: 'Predškolci i 1. razred: priroda i društvo (životinje, drugarstvo) i govor.',
    related: ['coloringPets', 'coloringBunnies', 'coloringForestAnimals'],
  },
  coloringBunnies: {
    learn:
      'Devet slika sa zečićima u korpi, ispod duge, u bašti, u trci sa kornjačom, na livadi i sa porodicom. Zadaci ispod slika vježbaju brojanje i redoslijed boja duge, a strana sa trkom podsjeća na basnu o zecu i kornjači.',
    classroom:
      'Prije strane sa trkom ispričajte ili pročitajte basnu o zecu i kornjači i pitajte šta nas uči. Na strani sa dugom neka djeca izgovore boje redom prije bojenja. Bojanka je lijepa za proljeće i Uskrs, a strane se mogu dijeliti jedna po jedna. Djeca koja brže završe mogu nacrtati zečiću prijatelja.',
    talk: [
      'Zašto je kornjača pobijedila zeca?',
      'Koje su boje duge redom?',
      'Šta jede zec?',
    ],
    links: 'Predškolci i 1. razred: priroda i društvo (proljeće, životinje), maternji jezik (basna).',
    related: ['coloringPuppies', 'coloringSpring', 'coloringForestAnimals'],
  },
  coloringCars: {
    learn:
      'Devet strana sa vozilima: trkaći auto, vatrogasni kamion, policijski auto, školski autobus, bager, kiper, traktor i terenski džip. Uz bojenje dijete uči čemu služi koje vozilo i brojeve za hitne slučajeve: policija 122, vatrogasci 123.',
    classroom:
      'Na stranama sa vatrogasnim i policijskim autom zastanite i ponovite sa djecom brojeve za hitne slučajeve i kada se zovu. Neka djeca kažu kojim vozilom dolaze u školu ili vrtić. Zadaci sa brojanjem i traženjem detalja odgovaraju mlađoj djeci. Za starije: razvrstajte vozila na ona koja prevoze ljude i ona koja rade teške poslove.',
    talk: [
      'Koji broj zovemo kada gori?',
      'Čemu služi traktor?',
      'Kojim vozilom ideš u vrtić ili školu?',
    ],
    links: 'Priroda i društvo, predškolci i 1. razred: saobraćaj, zanimanja i bezbjednost.',
    related: ['coloringVehicles', 'coloringConstruction', 'coloringTraffic'],
  },
  coloringFruitVeg: {
    learn:
      'Nasmijano voće i povrće na devet strana: jabuka i kruška, jagoda i trešnje, banana i grožđe, lubenica, paradajz i paprika, mrkva i bundeva, brokoli i kupus, krastavac i grašak. Dijete imenuje voće i povrće, broji ga i razgovara o zdravoj ishrani.',
    classroom:
      'Uz bojanku donesite nekoliko pravih plodova i neka djeca pogode koji je na kojoj strani. Razvrstajte zajedno šta je voće, a šta povrće, i šta raste na drvetu, a šta u zemlji. Zadatke sa brojanjem ispod slika neka djeca rade naglas. Bojanka se lijepo uklapa u nedjelju zdrave ishrane.',
    talk: [
      'Koje voće raste na drvetu?',
      'Koje povrće jedeš najčešće?',
      'Koliko trešanja vidiš na slici?',
    ],
    links: 'Priroda i društvo, predškolci i 1–2. razred: zdrava ishrana i biljke.',
    related: ['coloringFood', 'coloringGarden', 'coloringPizza'],
  },
  coloringLeaves: {
    learn:
      'Devet strana o lišću: listovi hrasta, javora, breze, ginka i palme, veliki list sa žilicama, jesenja šumska staza i životinje uz lišće. Dijete uči da svako drvo ima list drugačijeg oblika i posmatra žilice kroz koje list dobija vodu.',
    classroom:
      'Najbolje uz šetnju: djeca skupe nekoliko listova i porede ih sa slikama. Veliki list sa žilicama traži strpljenje, pa je dobar za stariju djecu ili za bojenje u više dana. Listove možete i otiskivati bojom na papir. Bojanka prati jesen i časove o biljkama.',
    talk: [
      'Po čemu se list hrasta razlikuje od lista javora?',
      'Čemu služe žilice na listu?',
      'Zašto lišće u jesen mijenja boju?',
    ],
    links: 'Priroda i društvo i likovna kultura, predškolci i 1–3. razred: biljke i jesen.',
    related: ['coloringAutumn', 'coloringForestAnimals', 'coloringFlowers'],
  },
  coloringNumbers: {
    learn:
      'Brojevi od 0 do 9 kao veseli likovi, svaki sa nečim što se može prebrojati ili dopuniti. Zadaci ispod slika (prebroj, nacrtaj još, pokaži prstima) povezuju oblik broja sa količinom.',
    classroom:
      'Uvodite jedan broj dnevno, uz brojanje stvarnih predmeta u učionici. Neka dijete prvo pokaže broj prstima, pa tek onda boji. Obojene strane možete okačiti redom kao brojevnu traku. Za djecu koja već znaju brojeve, dodajte zadatak da nacrtaju još jedan predmet više od broja na strani. Kod kuće pronađite zajedno brojeve na satu, kalendaru i daljinskom upravljaču.',
    talk: [
      'Pokaži prstima broj 7.',
      'Šta si prebrojao na ovoj slici?',
      'Koji broj je prije pet, a koji poslije?',
    ],
    links: 'Matematika, predškolci i 1. razred: brojevi do 10.',
    related: ['numbers', 'count', 'quantity', 'colorByNumber'],
  },
  coloringBasketball: {
    learn:
      'Sedam strana o košarci: šut na koš, vođenje lopte, početak utakmice, zakucavanje, slavlje, navijačice i pehar. Dijete uči riječi iz igre, broji i traži detalje, a pitanja otvaraju razgovor o timu i fer-pleju.',
    classroom:
      'Bojanka je dobra uz čas fizičkog vaspitanja sa loptom ili uz veliku utakmicu o kojoj djeca pričaju. Pitajte šta znači igrati u timu i kako se ponašamo kada izgubimo. Strana sa peharom je dobra nagrada na kraju sedmice. Djeca koja treniraju mogu objasniti pravila ostalima. Kod kuće dijete može brojati koliko puta zaredom odbije loptu o pod.',
    talk: [
      'Šta znači igrati fer?',
      'Koliko igrača jednog tima je na terenu?',
      'Šta radiš kada tvoj tim izgubi?',
    ],
    links: 'Fizičko vaspitanje i priroda i društvo, predškolci i 1–3. razred: sport i saradnja.',
    related: ['coloringSports', 'coloringBicycle', 'coloringFamily'],
  },
  coloringSummerDays: {
    learn:
      'Sedam ljetnih prizora: sunce s naočarima, plaža, bazen, sladoled, dvorac od pijeska, kampovanje i štand sa limunadom. Dijete razgovara o ljetu, odmoru i čuvanju od sunca, a zadaci ispod slika vježbaju govor i brojanje.',
    classroom:
      'Podijelite bojanku posljednje sedmice nastave, kao mirnu aktivnost, ili je dajte za ljetni raspust, po jednu stranu sedmično. Strana sa limunadom otvara razgovor o tome koliko vode treba piti kada je vruće. Na početku septembra djeca mogu donijeti obojene strane i ispričati svoje ljeto. Kod kuće dijete može bojiti po jednu stranu sedmično, kao ljetni dnevnik.',
    talk: [
      'Kako se čuvaš od sunca?',
      'Šta bi prodavao na svom štandu?',
      'Šta ti je bilo najljepše ovog ljeta?',
    ],
    links: 'Predškolci i 1–2. razred: priroda i društvo (ljeto, zdravlje) i govor.',
    related: ['coloringSummer', 'coloringSeasons', 'coloringWeather'],
  },
  coloringFamily: {
    learn:
      'Sedam strana o porodici: društvena igra, ručak, šetnja, filmsko veče, pravljenje kolača, piknik i polazak u školu. Pitanja ispod slika podstiču dijete da priča o svojoj porodici i zajedničkom vremenu.',
    classroom:
      'Bojanka prati temu „Moja porodica“. Budite obazrivi: porodice su različite, pa pitanja postavljajte otvoreno („s kim voliš da…“). Neka djeca izaberu stranu koja najviše liči na nešto što rade kod kuće. Roditeljima je možete poslati kao ideju za zajedničku aktivnost vikendom. Kod kuće dijete može nacrtati na poleđini sliku svoje porodice i reći ko je ko.',
    talk: [
      'Šta voliš da radiš sa svojom porodicom?',
      'Koju igru igrate zajedno?',
      'Ko ti je pomogao kada si prvi put išao u školu?',
    ],
    links: 'Priroda i društvo i odjeljenska zajednica, predškolci i 1. razred: porodica.',
    related: ['coloringFathersDay', 'coloringManners', 'coloringFeelings'],
  },
  coloringFathersDay: {
    learn:
      'Sedam strana o trenucima sa tatom: transparent „Volimo tatu“, igra loptom, priča za laku noć, vožnja bicikla, nošenje na ramenima, gradnja kućice na drvetu i pecanje. Dijete kroz bojenje i razgovor izražava zahvalnost.',
    classroom:
      'Bojanka može poslužiti kao poklon za Dan očeva: dijete oboji stranu i ispod napiše ili diktira poruku. Djeca koja nemaju tatu u blizini mogu bojiti za djeda, ujaka ili drugu dragu osobu, recite to unaprijed. Pitanja ispod slika podstiču dijete da ispriča svoju uspomenu. Kod kuće dijete može obojenu stranu pokloniti tati ili djedu, uz poruku koju samo napiše ili izgovori.',
    talk: [
      'Šta najviše voliš da radiš sa tatom?',
      'Koju priču za laku noć voliš?',
      'Šta bi napisao na transparentu?',
    ],
    links: 'Predškolci i 1. razred: porodica, izražavanje osjećanja.',
    related: ['coloringFamily', 'coloringBicycle', 'coloringFeelings'],
  },
  coloringEarth: {
    learn:
      'Sedam strana o planeti Zemlji: Zemlja u svemiru, sadnja drveća, recikliranje, astronauti i djeca iz cijelog svijeta. Dijete uči da je Zemlja naš zajednički dom i šta može uraditi da je čuva.',
    classroom:
      'Bojanka je prirodan izbor za Dan planete Zemlje, 22. aprila. Uz stranu o recikliranju napravite kutiju za papir u učionici, a uz stranu o sadnji posadite biljku. Strana sa djecom iz cijelog svijeta otvara razgovor o drugim zemljama i jezicima. Na kraju neka svako dijete kaže jedno obećanje planeti. Kod kuće zajedno razvrstajte otpad jedan dan i prebrojte koliko je bilo papira, a koliko plastike.',
    talk: [
      'Šta ti možeš uraditi za planetu?',
      'Zašto sadimo drveće?',
      'Kako izgleda Zemlja iz svemira?',
    ],
    links: 'Priroda i društvo, predškolci i 1–3. razred: zaštita prirode.',
    related: ['coloringRecycle', 'coloringSpace', 'testNatureSociety'],
  },
  coloringBicycle: {
    learn:
      'Sedam strana o biciklu: brdski bicikl, vožnja u parku, porodična vožnja, pomoćni točkovi, trka, starinski bicikl i sladoled na biciklu. Pitanja otvaraju razgovor o kacigi, pravilima i bezbjednoj vožnji.',
    classroom:
      'Bojanka je dobra u proljeće, kada djeca ponovo izvode bicikle. Uz stranu sa pomoćnim točkovima pitajte ko je kako naučio da vozi. Uz svaku stranu pitajte gdje je kaciga i gdje se smije voziti. Stariji mogu nabrojati dijelove bicikla: pedale, lanac, kočnice, svjetlo, zvonce. Kod kuće prije svake vožnje dijete samo provjeri kacigu, kočnice i zvonce, kao pravi biciklista.',
    talk: [
      'Zašto nosimo kacigu?',
      'Gdje je sigurno voziti bicikl?',
      'Ko te je naučio da voziš?',
      'Koji dijelovi bicikla ti pomažu da staneš?',
    ],
    links: 'Priroda i društvo, predškolci i 1–2. razred: saobraćaj i bezbjednost.',
    related: ['coloringTraffic', 'coloringSports', 'coloringFathersDay'],
  },
  coloringWeather: {
    learn:
      'Sedam strana o vremenu: oluja, sunčan dan, kiša, vjetar, snijeg, igra po kiši i duga. Dijete uči riječi kojima opisujemo vrijeme i vezu između vremena i odjeće, a zadaci ispod slika vježbaju brojanje.',
    classroom:
      'Uz bojanku vodite vremenski kalendar: svako jutro dijete pogleda kroz prozor i nacrta simbol vremena. Pitajte šta obučemo po kiši, a šta po suncu. Strana sa dugom je dobra za razgovor o tome kada se duga pojavljuje. Bojanka prati temu godišnjih doba i vremenskih prilika. Kod kuće dijete može svako jutro pogledati kroz prozor i reći kakvo je vrijeme i šta da obuče.',
    talk: [
      'Kakvo je vrijeme danas?',
      'Kada se pojavljuje duga?',
      'Šta oblačiš kada pada kiša?',
    ],
    links: 'Priroda i društvo, predškolci i 1–2. razred: vrijeme i godišnja doba.',
    related: ['coloringSeasons', 'coloringWinter', 'coloringSummerDays'],
  },
  coloringManners: {
    learn:
      'Sedam strana o lijepom ponašanju: briga o biljci, pomoć u dvorištu i kuhinji, pomoć starijima, red na stolu, čarobne riječi (izvini, hvala, molim) i dijeljenje igračaka. Dijete uči lijepe navike i zašto drugima čine dobro.',
    classroom:
      'Svaka strana može biti tema dana: danas vježbamo „hvala“, sutra dijeljenje. Uz pitanja ispod slika neka djeca ispričaju kada su nekome pomogla. Napravite razredni pano „Čarobne riječi“. Bojanka je dobra na početku godine, kada se dogovaraju pravila razreda. Kod kuće roditelj može uveče pitati kada je dijete danas reklo „hvala“ ili nekome pomoglo.',
    talk: [
      'Koje su čarobne riječi?',
      'Kome si danas pomogao?',
      'Kako se osjećaš kada neko podijeli igračku sa tobom?',
    ],
    links: 'Odjeljenska zajednica i priroda i društvo, predškolci i 1. razred: ponašanje i saradnja.',
    related: ['coloringFeelings', 'coloringFamily', 'coloringHandWash'],
  },
  coloringTools: {
    learn:
      'Sedam strana sa alatima iz kuće i bašte: ključ i odvijač, kliješta, lopata i ašov, valjak za krečenje, kolica, ručna testera i veseli čekić. Dijete uči nazive alata, čemu služe i da se alatom radi uz odrasle.',
    classroom:
      'Ako možete, donesite nekoliko pravih alata (bez oštrih) i neka djeca pogode koji je na kojoj strani. Uz svaku stranu pitajte ko u kući koristi taj alat. Posebno razgovarajte o sigurnosti: testera i kliješta nisu igračke. Bojanka se uklapa uz temu zanimanja i pomaganja odraslima.',
    talk: [
      'Čemu služi odvijač?',
      'Koji alat koristimo u bašti?',
      'Zašto se alatom radi uz odrasle?',
    ],
    links: 'Priroda i društvo i tehnika, predškolci i 1. razred: zanimanja i bezbjednost.',
    related: ['coloringConstruction', 'coloringProfessions', 'coloringGarden'],
  },
  coloringFlowers: {
    learn:
      'Sedam strana sa cvijećem: ptičica na rascvjetaloj grani, cvjetna mandala, vaza, srce, korpa, pčela iznad livade i cvjetni vijenac. Mandala i vijenac imaju mnogo sitnih detalja, pa vježbaju strpljenje i preciznost i kod starije djece.',
    classroom:
      'Mlađoj djeci dajte vazu ili korpu, a starijoj mandalu, koja može biti mirna aktivnost poslije zahtjevnog časa. Kod mandale predložite da boje simetrično, ista boja na istim mjestima. Strane sa srcem i korpom mogu postati čestitka za 8. mart ili Dan majki. Uz stranu sa pčelom razgovarajte o oprašivanju. Kod kuće mandala je dobra mirna aktivnost prije spavanja.',
    talk: [
      'Koje cvijeće raste u tvom dvorištu?',
      'Zašto pčela leti od cvijeta do cvijeta?',
      'Kome bi poklonio ovu korpu cvijeća?',
    ],
    links: 'Likovna kultura i priroda i društvo, predškolci i 1–3. razred: biljke i proljeće.',
    related: ['coloringSpring', 'coloringInsects', 'coloringGarden'],
  },
  coloringInsects: {
    learn:
      'Sedam strana o malim stanovnicima livade: pčelica, gusjenica, puž i leptir, leptir, bubamara, mrav i vilin konjic. Uz svaku sliku je zanimljivost ili pitanje, pa dijete uči kako ti mali stvorovi žive i zašto su važni.',
    classroom:
      'Najbolje uz izlazak na livadu ili u dvorište sa lupom: djeca traže insekte sa slika, ali ih ne diraju. Pročitajte zanimljivost naglas prije bojenja. Strana sa gusjenicom i leptirom otvara razgovor o tome kako se gusjenica pretvara u leptira. Stariji mogu prebrojati noge insekta i provjeriti da ih ima šest. Kod kuće na prozoru ili u bašti potražite bubamaru ili mrava i posmatrajte ih bez diranja.',
    talk: [
      'Koliko nogu ima insekt?',
      'U šta se pretvara gusjenica?',
      'Zašto ne treba gaziti mrave?',
    ],
    links: 'Priroda i društvo, predškolci i 1–3. razred: živi svijet livade.',
    related: ['coloringFlowers', 'coloringSpring', 'coloringJungle'],
  },
  coloringPizza: {
    learn:
      'Sedam strana o pici: parče pice, pica na dasci i u kutiji, pica majstor, djeca za stolom, veselo parče i sastojci. Zadaci vježbaju brojanje, a pica je prirodan uvod u razgovor o hrani, sastojcima i dijeljenju na jednake dijelove.',
    classroom:
      'Uz stranu sa sastojcima neka djeca kažu šta stavljaju na svoju picu i šta je od toga povrće. Picu podijeljenu na parčad iskoristite za prvi razgovor o polovinama i četvrtinama. Strana sa djecom za stolom otvara razgovor o lijepom ponašanju za stolom. Bojanka je vesela i za rođendane. Kod kuće dijete može pomoći da se pica podijeli na jednake dijelove.',
    talk: [
      'Šta stavljaš na svoju picu?',
      'Kako picu podijeliti na četiri jednaka dijela?',
      'Kako se ponašamo za stolom?',
    ],
    links: 'Predškolci i 1–2. razred: zdrava ishrana, brojanje i uvod u razlomke.',
    related: ['coloringFood', 'coloringFruitVeg', 'mathFractions'],
  },
  writingHandbookCyrillic: {
    learn:
      'Isti priručnik kao latinično izdanje, ali štampan ćirilicom: 12 tema o tome kako nastaje priča, od ideje i junaka do zapleta, dijaloga, kraja i prepravljanja. Dijete uči pisati priču i istovremeno čita i piše ćirilicom.',
    classroom:
      'Priručnik je za odjeljenja koja pišu ćirilicom ili za vježbanje drugog pisma. Radite jednu temu sedmično: pročitajte pravilo i primjer zajedno, pa neka djeca urade vježbu. Na kraju polugodišta djeca uz plan priče pišu svoju priču. Ako odjeljenje koristi oba pisma, dio djece može raditi latinično, a dio ćirilično izdanje. Kod kuće dijete može pisati priču ćirilicom u svesci, uz plan priče iz priručnika.',
    talk: [
      'Ko je junak tvoje priče i šta želi?',
      'Kako se završava tvoja priča?',
      'Šta bi prepravio kada bi ponovo pisao?',
    ],
    links: 'Maternji jezik, 3–5. razred: pisanje priče i ćirilica.',
    related: ['writingHandbookLatin', 'scriptBridge', 'testReadingComprehension'],
  },
  mathHouses: {
    learn:
      'Broj na krovu kućice je zbir dva broja na svakom spratu, a dijete upisuje broj koji nedostaje. Tako uči sve načine na koje se broj može rastaviti na dva sabirka, na primjer 7 = 3 + 4 = 5 + 2, što je temelj brzog računa do 10 i do 20.',
    classroom:
      'Prije lista rastavite broj žetonima: sedam žetona u dvije grupe, na sve moguće načine. Neka djeca primijete da se parovi ponavljaju obrnuto (3 i 4, 4 i 3). Kućice su dobre za svakodnevno zagrijavanje od pet minuta: jedna kućica dnevno. Za brže učenike: napravi kućicu za broj 10 sa svim spratovima. Kod kuće rastavljajte broj prstima obje ruke.',
    talk: [
      'Na koliko načina možeš rastaviti broj 6?',
      'Koji broj sa 3 daje 8?',
      'Zašto se na spratovima parovi ponavljaju?',
    ],
    links: 'Matematika, 1. razred: rastavljanje brojeva, sabiranje i oduzimanje do 10.',
    related: ['mathAdd10', 'mathMissing', 'mathPyramids', 'adding'],
  },
  mathMissing: {
    learn:
      'Dijete upisuje broj koji nedostaje da jednakost bude tačna, na prvoj strani do 10, a na drugoj do 20. Uči da sabiranje i oduzimanje idu zajedno: ako 4 + ? = 9, onda je ? = 9 − 4. Tako se priprema za jednačine u višim razredima.',
    classroom:
      'Prve zadatke riješite sa vagom ili žetonima: lijevo i desno mora biti isto. Pitajte kako možemo saznati koliko fali. Djeci kojoj je teško dozvolite da broje od manjeg broja do većeg na prste. Brži učenici mogu provjeriti svaki odgovor oduzimanjem i zapisati ga pored. Kod kuće postavljajte ovakva pitanja u igri: imaš četiri bombone, koliko ti treba još da imaš devet?',
    talk: [
      'Koliko fali do 9 ako imaš 4?',
      'Kako možeš provjeriti svoj odgovor?',
      'Šta znači znak jednako?',
      'Koliko fali do 20 ako imaš 15?',
    ],
    links: 'Matematika, 1. razred: jednakosti i veza sabiranja i oduzimanja.',
    related: ['mathHouses', 'mathAdd10', 'mathSub10', 'mathAddSub20'],
  },
  dots: {
    learn:
      'Dijete spaja tačke redom, od 1 do posljednjeg broja, dok ne nastane slika, a zatim je boji. Vježba redoslijed brojeva, pažnju i precizan potez, a slika na kraju je nagrada koja motiviše. Uči i da brojevi idu redom, bez preskakanja.',
    classroom:
      'Mlađoj djeci prvo pokažite kako se traži sljedeći broj: prstom, pa tek onda olovkom. Ako se dijete izgubi, neka naglas broji. Poslije crtanja pitajte šta je nastalo i neka oboji sliku. Isti zadatak postoji kao igra na sajtu, pa dijete može vježbati i na ekranu. Kod kuće roditelj može nacrtati nekoliko tačaka sa brojevima na papiru, za jednostavan oblik kao kuća ili zvijezda, a dijete ih spaja.',
    talk: [
      'Koji broj dolazi poslije 9?',
      'Šta je nastalo kada si spojio tačke?',
      'Kojom bojom ćeš obojiti sliku?',
      'Koliko tačaka je trebalo spojiti?',
    ],
    links: 'Matematika i grafomotorika, predškolci: redoslijed brojeva.',
    related: ['trace', 'maze', 'count', 'colorByNumber'],
  },
  maze: {
    learn:
      'Dijete olovkom vodi zeku kroz lavirint do šargarepe, bez prelaska preko ograde. Razvija planiranje unaprijed, pažnju i kontrolu olovke, jer mora gledati i nekoliko koraka naprijed.',
    classroom:
      'Savjetujte djetetu da prvo stazu pređe prstom i potraži ćorsokake, pa tek onda olovkom. Greška nije problem: može se vratiti i probati drugim putem, ili raditi običnom olovkom i gumicom. Lavirinti se mogu raditi i u paru, jedno vodi, drugo provjerava. Isti zadatak postoji kao igra na sajtu. Kod kuće roditelj može nacrtati jednostavan lavirint na papiru ili kredom na trotoaru, a dijete ga prođe olovkom ili nogama. Kasnije dijete crta lavirint za roditelja.',
    talk: [
      'Kako si našao pravi put?',
      'Šta radiš kada dođeš do zida?',
      'Možeš li nacrtati svoj lavirint?',
      'Koliko puta si morao da se vratiš?',
    ],
    links: 'Predškolci i 1. razred: grafomotorika, pažnja i rješavanje problema.',
    related: ['trace', 'dots', 'differences', 'winterBreakPack'],
  },
  initialLetterCyrillic: {
    learn:
      'Dijete imenuje sličicu, čuje prvi glas i bira tačno ćirilično slovo između tri ponuđena, pa ga piše na crti ispred ostatka riječi. Glasovnom analizom povezuje glas koji čuje sa ćiriličnim slovom koje vidi.',
    classroom:
      'Prije lista igrajte usmenu igru: „Čujem riječ koja počinje glasom Ш“. Neka djeca naglas izgovore ime sličice i tek onda zaokruže slovo. Pazite na slova koja liče na latinična (Р, С, Н, В): dijete ih mora čitati kao ćirilična. Kao nastavak, dijete nacrta još jednu stvar koja počinje istim glasom. Kod kuće igrajte igru u autu ili šetnji: roditelj kaže glas, a dijete traži predmet koji počinje tim glasom.',
    talk: [
      'Kojim glasom počinje riječ „шума“?',
      'Koje ćirilično slovo liči na latinično P?',
      'Smisli riječ koja počinje sa Ж.',
    ],
    links: 'Srpski jezik, predškolci i 1. razred: glasovna analiza i ćirilica.',
    related: ['cyrillic', 'syllablesCyrillic', 'letterMatchCyrillic'],
  },
  letterMatchLatin: {
    learn:
      'Dijete linijom spaja svako veliko slovo latinice sa malim, a zatim dopisuje malo slovo pored velikog. Utvrđuje parove slova, posebno one koji izgledaju različito (A i a, G i g, R i r).',
    classroom:
      'List je za utvrđivanje, kada su sva slova obrađena. Prvo neka djeca naglas pročitaju parove koje spoje. Slova koja se razlikuju po obliku istaknite na tabli. Djeci kojoj je teško dozvolite da imaju abecedu na klupi. Za brže učenike: napiši svoje ime velikim, pa malim slovima. Kod kuće dijete može tražiti velika i mala slova na kutijama, novinama i natpisima i pokazati parove.',
    talk: [
      'Koja mala slova izgledaju potpuno drugačije od velikih?',
      'Kada pišemo veliko slovo?',
      'Kako se piše tvoje ime velikim slovima?',
      'Koje veliko i malo slovo izgledaju skoro isto?',
    ],
    links: 'Maternji jezik, 1. razred: velika i mala slova latinice.',
    related: ['latin', 'initialLetterLatin', 'coloringLatin'],
  },
  letterMatchCyrillic: {
    learn:
      'Dijete linijom spaja svako veliko ćirilično slovo sa malim i dopisuje malo slovo pored velikog. Utvrđuje parove ćiriličnih slova, uključujući ona koja se pišu drugačije nego što liče na štampana.',
    classroom:
      'Dajte list kada su obrađena sva slova azbuke. Neka djeca naglas čitaju parove dok ih spajaju. Posebno pazite na slova koja postoje samo u ćirilici (Љ, Њ, Ћ, Ђ, Џ). List je koristan i djeci koja ćirilicu uče kao drugo pismo, uz azbuku na klupi. Kod kuće dijete može pronaći ćirilična slova na natpisima i ambalaži i pokazati koje je veliko, a koje malo, pa napisati svoje ime ćirilicom.',
    talk: [
      'Koja ćirilična slova nema u latinici?',
      'Kako izgleda malo slovo Д?',
      'Napiši svoje ime ćirilicom.',
      'Koje ćirilično slovo je najteže zapamtiti?',
    ],
    links: 'Srpski jezik, 1. i 2. razred: velika i mala slova ćirilice.',
    related: ['cyrillic', 'initialLetterCyrillic', 'scriptBridge'],
  },
  syllablesCyrillic: {
    learn:
      'Dijete čita tablicu ćiriličnih slogova i spaja slogove u riječi. Most je između poznavanja slova i tečnog čitanja: dijete vježba da glasove poveže u slog, a slogove u riječ, ćirilicom.',
    classroom:
      'Tablicu čitajte prvo horski, pa pojedinačno. Zatim neka djeca spajaju slogove, izgovore riječ i tek onda je zapišu. Djeci kojoj je teško pokrijte dio tablice da vide samo jedan red. Riječi sa lista mogu se iskoristiti za kratak diktat ili za crtanje pročitane riječi. Kod kuće dijete može čitati kratke riječi ćirilicom sa natpisa i ambalaže, slog po slog, uz pomoć roditelja.',
    talk: [
      'Koliko slogova ima riječ „ливада“?',
      'Smisli riječ koja počinje slogom „ма“.',
      'Koja riječ sa lista ti je najteža za čitanje?',
      'Koju riječ si sastavio od slogova sa lista?',
    ],
    links: 'Srpski jezik, 1. razred: početno čitanje ćirilicom.',
    related: ['cyrillic', 'initialLetterCyrillic', 'testReadingComprehension'],
  },
  lines: {
    learn:
      'Dijete povlači ravne linije od jedne sličice do druge: kucu do koske, zeku do šargarepe, kišu od oblaka do cvijeta i raketu do mjeseca. To je prva grafomotorička vježba za dijete koje tek uči da drži olovku. Uči i da linija ide od početne do krajnje tačke bez žurbe.',
    classroom:
      'Pokažite pravilan hvat olovke i položaj papira prije rada. Neka dijete prvo pređe liniju prstom, pa olovkom, i neka uvijek ide s lijeva nadesno ili odozgo nadolje, kao kod pisanja. Pohvalite trud, a ne savršenu liniju. List se može raditi više puta, bojicama različitih boja. Kod kuće isti pokret dijete vježba bojeći kredom po trotoaru ili flomasterom po velikom papiru: duge, ravne linije od jedne do druge tačke.',
    talk: [
      'Kuda ide zeka?',
      'Odakle kreće tvoja linija?',
      'Koja linija ti je bila najlakša?',
      'Kako držiš olovku?',
    ],
    links: 'Predškolci: grafomotorika i priprema za pisanje.',
    related: ['trace', 'waves', 'outlines'],
  },
  waves: {
    learn:
      'Dijete prati talase, petlje i šare u redovima, od crnog uzorka do kraja reda, po mogućnosti bez podizanja olovke. Vježba ritmičan, povezan pokret ruke, isti onaj koji kasnije treba za pisana slova.',
    classroom:
      'Prije lista neka djeca naprave talase rukom u vazduhu, uz pjesmicu ili brojanje u ritmu. Na listu neka rade polako i ne podižu olovku ako mogu. Ako ruka zamori, napravite pauzu i protresite šake. Ovaj list je dobar korak između ravnih linija i pisanja prvih slova. Kod kuće iste šare dijete može crtati prstom po pijesku, brašnu ili zamagljenom staklu, što je zabavno i bez olovke.',
    talk: [
      'Koja šara liči na talase na moru?',
      'Možeš li cijeli red bez podizanja olovke?',
      'Gdje si vidio ovakve šare?',
      'Koja šara ti je bila najlakša, a koja najteža?',
    ],
    links: 'Predškolci i početak 1. razreda: grafomotorika i priprema za pisanje.',
    related: ['lines', 'trace', 'latin'],
  },
  outlines: {
    learn:
      'Dijete prelazi olovkom preko isprekidanih oblika: kruga, kvadrata, trougla, srca i zvijezde, i imenuje ih. Vježba potez u različitim smjerovima i usput uči nazive osnovnih oblika. Uči i da se krug crta bez uglova, a kvadrat sa četiri.',
    classroom:
      'Neka dijete prije precrtavanja pokaže oblik prstom u vazduhu i izgovori ime. Krug se crta u jednom potezu, a kvadrat i trougao imaju uglove gdje se zastane. Poslije precrtavanja oblici se mogu obojiti. Kao igru, potražite iste oblike u učionici: prozor je pravougaonik, sat je krug. Kod kuće potražite oblike u kuhinji i sobi: tanjir je krug, prozor pravougaonik, parče sendviča trougao. Dijete može oblike nacrtati i prstom u vazduhu, pa olovkom na papiru, i reći im imena.',
    talk: [
      'Koliko uglova ima trougao?',
      'Šta u sobi ima oblik kruga?',
      'Koji oblik je najteže nacrtati?',
      'Koji oblik ima zvijezda?',
    ],
    links: 'Predškolci: grafomotorika i geometrijski oblici.',
    related: ['shapes', 'colors', 'lines'],
  },
  colors: {
    learn:
      'Dijete gleda legendu na vrhu, prepoznaje krug, kvadrat, trougao i druge oblike i boji svaki oblik zadatom bojom. Imenuje boje i oblike i uči da prati pravilo iz legende. Vježba i pažnju, jer mora pratiti pravilo do kraja lista.',
    classroom:
      'Prije bojenja provjerite da dijete ima sve boje iz legende i neka ih imenuje. Najmlađima pomaže da boje jedan oblik po jedan: prvo sve krugove, pa sve kvadrate. Poslije bojenja pitajte koliko je bilo kojih oblika. Isti zadatak postoji kao igra na sajtu. Kod kuće igrajte potragu: „Pronađi tri crvene stvari“ ili „Pronađi nešto okruglo i plavo“. Tako dijete povezuje boje i oblike oko sebe.',
    talk: [
      'Kojom bojom si obojio krugove?',
      'Koliko trouglova ima na listu?',
      'Koja ti je omiljena boja?',
      'Koliko krugova si obojio?',
    ],
    links: 'Predškolci: boje, oblici i praćenje pravila.',
    related: ['colorByNumber', 'shapes', 'outlines'],
  },
  count: {
    learn:
      'Dijete broji sličice u svakom redu i zaokružuje tačan broj. Povezuje količinu sa brojem, što je prvi korak ka računanju, i uči da broji svaki predmet tačno jednom. Uči i da posljednji izgovoreni broj kaže koliko ima svega, što je temelj brojanja i kasnijeg računanja.',
    classroom:
      'Naučite dijete da pri brojanju dodiruje svaku sličicu prstom ili je precrta tačkicom, da ne broji dva puta. Brojte naglas zajedno u prvom redu. Prije lista brojite stvarne predmete: olovke, kocke, prste. Isti zadatak postoji kao igra na sajtu. Kod kuće brojite svuda: stepenice, jabuke u korpi, auta na parkingu. Neka dijete dodiruje svaki predmet dok broji. Kada broji sigurno do pet, pređite na deset.',
    talk: [
      'Koliko je sličica u ovom redu?',
      'Kako znaš da nisi preskočio nijednu?',
      'Koliko prstiju imaš na jednoj ruci?',
      'U kom redu je bilo najviše sličica?',
    ],
    links: 'Matematika, predškolci: brojanje do 10.',
    related: ['quantity', 'numbers', 'coloringNumbers', 'adding'],
  },
  quantity: {
    learn:
      'Obrnut zadatak od brojanja: dijete vidi broj i nacrta toliko kružića, jabuka ili sunaca. Tako se provjerava da li zaista razumije šta broj znači, a ne samo da ga prepoznaje. Uči i da isti broj može značiti jabuke, kružiće ili sunca.',
    classroom:
      'Dajte list poslije lista sa brojanjem. Neka dijete naglas broji dok crta i stane kada dođe do broja. Jednostavni kružići su sasvim dovoljni, ne treba lijepo crtati. Poslije neka drug provjeri brojanjem. Za brže: nacrtaj jedan više nego što pokazuje broj. Kod kuće tražite od djeteta da donese tačno onoliko predmeta koliko kažete: pet kašika, tri jabuke, sedam štipaljki. Zatim zajedno prebrojte.',
    talk: [
      'Koliko jabuka treba nacrtati za broj 6?',
      'Kako znaš kada da staneš?',
      'Nacrtaj jedan manje od 5.',
      'Koji broj je tražio najviše crtanja?',
    ],
    links: 'Matematika, predškolci i 1. razred: broj i količina.',
    related: ['count', 'numbers', 'adding', 'compareNumbers'],
  },
  adding: {
    learn:
      'Dijete broji sličice lijevo i desno od znaka plus i upisuje koliko ih ima zajedno. To je prvo sabiranje, uz sliku, prije računa samo sa brojevima, pa dijete razumije da sabiranje znači spajanje dvije grupe.',
    classroom:
      'Prije lista sabirajte predmetima: dvije olovke i tri olovke, koliko ih je zajedno? Neka dijete prvo prebroji lijevu grupu, pa nastavi brojanje na desnoj. Kasnije ga podstaknite da ne broji ponovo od jedan, nego od broja lijeve grupe. Ovaj list je dio i paketa za zimski raspust. Kod kuće sabirajte svakodnevne stvari: dvije kašike na stolu i još tri, koliko ih je ukupno? Tako sabiranje postaje dio igre.',
    talk: [
      'Šta znači znak plus?',
      'Koliko je 3 i još 2?',
      'Kako možeš brže prebrojati?',
      'Šta se desi kada dodaš nula?',
    ],
    links: 'Matematika, predškolci i 1. razred: sabiranje do 10.',
    related: ['subtraction', 'mathAdd10', 'mathHouses', 'count'],
  },
  subtraction: {
    learn:
      'Dijete gleda koliko je sličica ukupno, koliko je precrtano i broji koliko je ostalo. Kroz sliku uči šta znači oduzimanje: od grupe nešto odlazi, a mi brojimo ostatak. Precrtane sličice pokazuju šta je oduzeto, pa dijete vidi cijeli zadatak pred sobom.',
    classroom:
      'Prije lista oduzimajte predmetima: pet jabuka na stolu, dvije pojedemo, koliko ostaje? Neka dijete prstom pokrije precrtane sličice i prebroji ostale. Poslije nekoliko redova pitajte da li može pogoditi odgovor bez brojanja. List je dobar most prema oduzimanju samo sa brojevima. Kod kuće oduzimajte u igri: na tanjiru je šest keksa, pojeli smo dva, koliko je ostalo? Neka dijete prvo pogađa, a zatim provjeri brojanjem.',
    talk: [
      'Koliko je ostalo kada je precrtano tri?',
      'Šta znači znak minus?',
      'Ispričaj priču za ovaj zadatak.',
      'Šta se desi kada ništa ne precrtamo?',
    ],
    links: 'Matematika, predškolci i 1. razred: oduzimanje do 10.',
    related: ['adding', 'mathSub10', 'mathMissing'],
  },
  compareNumbers: {
    learn:
      'Dijete broji sličice lijevo i desno, pa upisuje znak manje, veće ili jednako. Pošto prvo broji, znak dobija jasno značenje: otvoreni dio okrenut je prema većoj grupi. Uči i riječi više, manje i jednako, koje koristi i van matematike.',
    classroom:
      'Znakove možete predstaviti kao gladna usta koja se okreću prema većoj gomili. Prvo neka djeca kažu riječima „lijevo je više“ ili „isto je“, pa tek onda upišu znak. Za djecu kojoj je teško, upari sličice linijama: koja grupa ima višak? Brži učenici mogu porediti brojeve bez sličica. Kod kuće uporedite dvije gomile: dugmad, bombone ili kocke. Dijete prvo pogađa gdje ima više, pa provjerava brojanjem i parovima.',
    talk: [
      'Gdje ima više sličica?',
      'Kada pišemo znak jednako?',
      'Koji je broj veći: 7 ili 9?',
      'Kako izgleda znak veće?',
    ],
    links: 'Matematika, 1. razred: poređenje brojeva do 10.',
    related: ['count', 'missingNumbers', 'mathNumberLine'],
  },
  missingNumbers: {
    learn:
      'Dijete upisuje brojeve koji nedostaju u vagonima voza od 1 do 10, a zatim prethodnik i sljedbenik zadatih brojeva. Utvrđuje redoslijed brojeva i pojmove „za jedan manji“ i „za jedan veći“. Uči i da svaki broj ima svoje mjesto u nizu.',
    classroom:
      'Prije lista napravite voz od djece: svako dijete drži karticu sa brojem i stanu redom. Zatim jedno dijete izađe, a ostali pogađaju koji broj fali. Na listu neka djeca naglas broje kroz vagone. Prethodnik i sljedbenik pokažite na brojevnoj traci na zidu. Kod kuće brojite stepenice naglas, a roditelj zastane i dijete kaže koji je broj sljedeći ili koji je bio prije.',
    talk: [
      'Koji broj je prije 6?',
      'Koji broj je za jedan veći od 8?',
      'Koji broj fali u vozu?',
      'Koliko vagona ima voz?',
    ],
    links: 'Matematika, 1. razred: brojevi do 10, prethodnik i sljedbenik.',
    related: ['mathNumberLine', 'compareNumbers', 'numbers'],
  },
  sizes: {
    learn:
      'Dijete ispod sličica upisuje brojeve od 1 do 4, od najmanje do najveće. Vježba poređenje po veličini i ređanje, pojmove koji prethode mjerenju, i uči riječi manji, veći, najmanji i najveći. Uči i riječi manji, veći, najmanji i najveći i koristi ih u rečenici.',
    classroom:
      'Prije lista poređajte predmete različite veličine: olovke, kutije ili djecu po visini. Neka djeca opisuju riječima: „Ovaj je veći od onog.“ Na listu prvo pronađu najmanju i najveću sličicu, pa one između. Isti zadatak postoji kao igra na sajtu. Kod kuće poredajte sa djetetom predmete po veličini: cipele članova porodice, šerpe, kašike ili igračke. Pitajte koja je najmanja, a koja najveća, i neka dijete objasni kako je odlučilo.',
    talk: [
      'Koja sličica je najmanja?',
      'Ko je najviši u tvojoj porodici?',
      'Kako možeš provjeriti šta je veće?',
      'Šta je veće: lopta ili kuća?',
    ],
    links: 'Matematika, predškolci: poređenje i redoslijed po veličini.',
    related: ['pattern', 'count', 'compareNumbers'],
  },
  pattern: {
    learn:
      'Dijete gleda kako se sličice ponavljaju i u prazne kvadratiće crta šta dolazi dalje. Uočava pravilo u nizu, osnovu matematičkog mišljenja, i uči da pravilo izgovori riječima. Uči da pravilo vrijedi do kraja niza i da se može izgovoriti riječima, na primjer „crveno, plavo, crveno, plavo“.',
    classroom:
      'Prije lista napravite niz od djece: dječak, djevojčica, dječak… ili od kocki dvije boje. Neka djeca naglas „pjevaju“ niz da čuju ritam. Na listu neka prvo kažu pravilo, pa tek onda crtaju. Brži učenici mogu smisliti svoj niz za druga. Isti zadatak postoji kao igra na sajtu. Kod kuće pravite nizove od svakodnevnih stvari: kašika, viljuška, kašika, viljuška, ili perle dvije boje na koncu. Dijete nastavlja niz, a zatim smišlja svoj za roditelja.',
    talk: [
      'Šta dolazi poslije zvijezde?',
      'Kako glasi pravilo ovog niza?',
      'Smisli svoj niz od dvije boje.',
      'Koliko sličica se ponavlja u ovom nizu?',
    ],
    links: 'Matematika, predškolci: nizovi i pravila.',
    related: ['odd', 'sizes', 'mathEvenOdd'],
  },
  odd: {
    learn:
      'U svakom redu jedna sličica nije kao ostale, a dijete je pronalazi, zaokružuje i objašnjava zašto ne pripada. Vježba razvrstavanje po osobinama i govor, jer mora reći razlog. Uči da predmete razvrstava po boji, obliku ili namjeni.',
    classroom:
      'Najvažniji dio je objašnjenje: tražite da dijete kaže cijelu rečenicu („Jabuka je voće, a ostalo su igračke“). Ponekad postoji više tačnih odgovora, pa prihvatite svaki dobro objašnjen. List je dobar za rad u paru. Ovaj list je dio i paketa za zimski raspust. Kod kuće igrajte istu igru sa predmetima: na sto stavite tri kašike i jednu olovku, a dijete pronađe uljeza i objasni zašto. Zatim dijete smišlja zadatak za vas.',
    talk: [
      'Zašto ova sličica ne pripada?',
      'Šta je zajedničko ostalim sličicama?',
      'Smisli svoj red sa jednom uljezom.',
      'Da li može biti više tačnih odgovora?',
    ],
    links: 'Predškolci i 1. razred: logika, razvrstavanje i govor.',
    related: ['match', 'pattern', 'differences'],
  },
  match: {
    learn:
      'Dijete linijom spaja sličice koje idu zajedno: kucu i kosku, kišu i kišobran. Razvija logičko povezivanje i bogati rječnik, jer imenuje predmete i objašnjava vezu. Uči i da predmeti mogu ići zajedno zbog upotrebe, mjesta ili navike, i da to objasni riječima.',
    classroom:
      'Neka dijete prije spajanja imenuje sve sličice. Poslije spajanja tražite da kaže zašto idu zajedno. Linija ide od tačke do tačke, pa dijete vježba i precizan potez. Kao igru, recite jedan predmet, a djeca traže par u učionici: kreda i tabla, četka i pasta. Kod kuće igrajte istu igru sa stvarima: dijete pronalazi parove u kući, četkicu i pastu, cipelu i čarapu, šolju i tanjirić, i objašnjava zašto idu zajedno. Tako uči nove riječi i povezivanje.',
    talk: [
      'Zašto kiša i kišobran idu zajedno?',
      'Šta ide uz cipelu?',
      'Smisli svoj par predmeta.',
      'Šta ide uz četkicu za zube?',
    ],
    links: 'Predškolci: logika, povezivanje i govor.',
    related: ['odd', 'shapes', 'lines'],
  },
  shapes: {
    learn:
      'Dijete spaja svaku sličicu sa njenom sjenkom. Vježba opažanje oblika i obrisa, važno kasnije za prepoznavanje slova koja se razlikuju samo u detalju, kao b i d. Uči i da sjenka pokazuje oblik, ali ne i boju predmeta, pa mora gledati samo obris.',
    classroom:
      'Prije lista igrajte se sjenkama: baterijskom lampom osvijetlite predmet i neka djeca pogode šta je. Na listu neka dijete traži po čemu se sjenka prepoznaje: uši, rep, ručka. Djeci kojoj je teško pomozite pitanjem: „Koja sjenka ima isto ovo?“ Isti zadatak postoji kao igra na sajtu. Kod kuće uveče baterijskom lampom pravite sjenke igračaka na zidu i neka dijete pogađa koja je igračka. Zatim dijete pravi sjenku, a vi pogađate.',
    talk: [
      'Po čemu si prepoznao sjenku?',
      'Zašto sjenka nema boju?',
      'Kada vidiš svoju sjenku?',
      'Koja sjenka ti je bila najteža?',
    ],
    links: 'Predškolci: vizuelno opažanje i priprema za čitanje.',
    related: ['outlines', 'match', 'differences'],
  },
  differences: {
    learn:
      'Dijete poredi gornju i donju sliku i na donjoj zaokružuje pet stvari koje su drugačije. Vježba pažnju, strpljenje i pažljivo posmatranje detalja, korak po korak. Uči i da sliku pregleda sistematično, dio po dio, umjesto nasumično.',
    classroom:
      'Savjetujte djetetu da slike pregleda dio po dio: prvo gornji lijevi ugao, pa desni. Ako nađe manje od pet, recite u kom dijelu slike još treba tražiti. Poslije neka opiše razlike riječima: „Gore je sunce, dole ga nema.“ Ovaj list je dio i paketa za zimski raspust. Kod kuće igrajte igru sa predmetima na stolu: dijete pogleda pet predmeta, zatvori oči, vi pomjerite ili sklonite jedan, a dijete otkriva šta se promijenilo. Zatim zamijenite uloge.',
    talk: [
      'Koju razliku si našao prvu?',
      'Kako si tražio razlike?',
      'Kojih pet stvari je drugačije?',
      'Koja razlika je bila najteža za pronaći?',
    ],
    links: 'Predškolci i 1. razred: pažnja i opažanje.',
    related: ['odd', 'symmetry', 'copy', 'maze'],
  },
  symmetry: {
    learn:
      'Na mreži je nacrtana samo lijeva polovina slike, a dijete crta desnu, kao u ogledalu, brojeći kvadratiće. Upoznaje simetriju i vježba orijentaciju u prostoru: lijevo, desno, gore i dolje. Uči da obje polovine imaju isti broj kvadratića od ogledala.',
    classroom:
      'Prije lista stavite malo ogledalo na isprekidanu liniju i pokažite kako se polovina „dopuni“. Možete i presavijati papir sa mrljom boje da nastane leptir. Na listu neka dijete crta tačku po tačku, brojeći kvadratiće od ogledala. Za brže: nacrtaj svoju polovinu, a drug neka dopuni. Kod kuće presavijte papir na pola, dijete nacrta polovinu leptira ili srca uz pregib, izreže i otvori, pa vidi simetričan oblik.',
    talk: [
      'Šta je ogledalo na ovom listu?',
      'Koliko kvadratića je od linije do ove tačke?',
      'Šta u prirodi je simetrično?',
      'Da li je tvoje lice simetrično?',
    ],
    links: 'Matematika, predškolci i 1–2. razred: simetrija i orijentacija na mreži.',
    related: ['copy', 'mathGeometry', 'differences'],
  },
  copy: {
    learn:
      'Dijete precrtava crtež sa lijeve mreže na praznu mrežu desno, kvadratić po kvadratić, krećući od istog ugla. Razvija prostornu orijentaciju, pažnju i preciznost, vještine važne za pisanje i geometriju. Uči i da broji kvadratiće u dva smjera, vodoravno i uspravno.',
    classroom:
      'Pokažite kako se broji: „Od ugla tri kvadratića desno, dva dolje.“ Prve linije nacrtajte zajedno. Djeci kojoj je teško označite isti početni ugao bojom na obje mreže. Kada završe, neka uporede crteže preklapanjem lista prema svjetlu. Brži učenici mogu nacrtati svoj crtež za druga. Kod kuće dijete može precrtavati jednostavne crteže na kockastom papiru iz sveske za matematiku. Počnite od kućice ili stepenica, pa prelazite na teže oblike.',
    talk: [
      'Odakle si počeo da crtaš?',
      'Kako si znao gdje ide sljedeća linija?',
      'Šta je bilo najteže precrtati?',
      'Kako si provjerio da je crtež isti?',
    ],
    links: 'Matematika, predškolci i 1–2. razred: orijentacija na mreži.',
    related: ['symmetry', 'mathGeometry', 'dots'],
  },
};
