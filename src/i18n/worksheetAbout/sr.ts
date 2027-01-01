import { sport } from '../sportTexts';
import { musicLab } from '../musicLabTexts';
import { artStudio } from '../artStudioTexts';
import { digital } from '../digitalTexts';
import { worldPractice } from '../worldPracticeTexts';
import { languagePractice } from '../languagePracticeTexts';
import { mathPractice } from '../mathPracticeTexts';
import { mathThousand } from '../mathThousandTexts';
import { languageLessonAbout } from '../languageLessonTexts';
import type { WorksheetId } from '../../games/ids';

// „O ovom listu“ — opis za roditelje i učitelje: uzrast, šta dijete vježba i kada se list koristi.
// Ne štampa se (uputstvo za dijete na listu je `t.games.worksheet.sheets[id].text`); ide na stranicu lista
// i u meta opis. Deli se sa vite.config.ts, pa ne sme uvoziti ništa zavisno od okruženja.
export interface SheetAbout {
  age: string;
  text: string;
}

export type WorksheetAbout = Partial<Record<WorksheetId, SheetAbout>>;

export const worksheetAboutSr: WorksheetAbout = {
  // Diferencirani testovi
  testGrade1: {
    age: '1. razred',
    text: 'Isti test u tri težine: svako dijete radi zadatke koji odgovaraju njegovom znanju, a učitelj odmah vidi ko je usvojio osnovno, a ko je spreman za više. Obuhvata računanje do 20, prvo slovo i slogove, živu prirodu, godišnja doba i sastavljanje rečenice. Pogodan za provjeru na kraju polugodišta ili ponavljanje kod kuće.',
  },
  testGrade2: {
    age: '2. razred',
    text: 'Diferencirana provjera za drugi razred: račun do 100 sa prelazom i bez njega, imenice, vrste rečenica, veliko slovo, domaće i divlje životinje i strane svijeta. Svaki nivo ima svoje zadatke, pa list dobija cijelo odjeljenje, a svaki učenik radi dio koji može savladati. Koristan za kontrolni, ponavljanje pred kraj godine ili rad kod kuće.',
  },
  testGrade3: {
    age: '3. razred',
    text: 'Provjera za treći razred na tri nivoa: tablica množenja i dijeljenja, izrazi sa zagradama, glagoli, rod i broj imenica, oblici reljefa, vode i orijentacija u prirodi. Prvi nivo provjerava osnovu, a treći traži jednačinu, tekstualni zadatak u dva koraka i objašnjenje svojim riječima. Dobar za kontrolni ili sistematizaciju gradiva.',
  },
  testGrade4: {
    age: '4. razred',
    text: 'Diferencirani test za četvrti razred: višecifreni brojevi, pisano množenje i dijeljenje, obim i površina pravougaonika, subjekat i predikat, organi čovjeka, fotosinteza i pouka basne. Zadaci su raspoređeni u tri nivoa, pa se iz rezultata lako vidi kome treba dodatna podrška, a kome veći izazov.',
  },
  testGrade5: {
    age: '5. razred',
    text: 'Provjera za peti razred na tri nivoa: razlomci i decimalni brojevi, uglovi, padeži, služba riječi, stilske figure, razmjernik na karti i građa Zemlje. Pogodan za završnu provjeru razredne nastave i ponavljanje pred prelazak u predmetnu nastavu.',
  },
  testMathOperations: {
    age: '1–2. razred',
    text: 'Kontrolna vježba iz sabiranja i oduzimanja u tri nivoa: od osnovnog računa do 20, preko računa do 100 sa zagradama i nepoznatim brojem, do tekstualnog zadatka i zagonetke o tri uzastopna broja. Može poslužiti kao kontrolni, domaći zadatak ili ponavljanje.',
  },
  testLanguageGrammar: {
    age: '2–3. razred',
    text: 'Provjera iz maternjeg jezika na tri nivoa: vrste rečenica i veliko slovo, imenice, glagoli i pridjevi (rod i broj), pa ispravljanje grešaka i kratak opis. Isti list radi cijelo odjeljenje, a svako dijete dio koji mu odgovara.',
  },
  testNatureSociety: {
    age: '1–3. razred',
    text: 'Diferencirani test iz prirode i društva: dijelovi biljke, staništa i korist domaćih životinja, godišnja doba, lanac ishrane i čuvanje vode i prirode od plastike. Treći nivo traži objašnjenje svojim riječima, pa dobro pokazuje ko gradivo razumije, a ko ga samo pamti.',
  },
  testReadingComprehension: {
    age: '2–4. razred',
    text: 'Test čitanja sa razumijevanjem uz kratku basnu: glavni likovi i činjenice iz priče, redoslijed događaja i uzroci, pa poruka basne i lični stav. Pomaže da se vidi da li dijete samo čita ili i razumije pročitano.',
  },
  testMultiplicationDivision: {
    age: '2–3. razred',
    text: 'Provjera množenja i dijeljenja na tri nivoa: osnovni primjeri iz tablice, zatim redoslijed računskih operacija, poređenje i nepoznati broj, pa tekstualni zadatak u dva koraka i logički zadatak. Dobra za kontrolni poslije učenja tablice množenja.',
  },

  // Priručnici i vježbanke
  coloringBasketball: {
    age: '4–8 godina',
    text: 'Bojanka od 7 strana o košarci: šut na koš, vođenje lopte, početak utakmice, zakucavanje, slavlje, navijačice i pehar. Ispod svake slike je pitanje ili zadatak (brojanje, pronalaženje detalja) koji otvara razgovor o igri, timu i fer-pleju.',
  },
  coloringSummerDays: {
    age: '3–7 godina',
    text: 'Bojanka od 7 strana o ljetu: sunce s naočarima, plaža, bazen, sladoled, dvorac od pijeska, kampovanje i štand sa limunadom. Dobra je za kraj školske godine i ljetni raspust; ispod svake slike je pitanje ili zadatak za razgovor.',
  },
  coloringFamily: {
    age: '3–7 godina',
    text: 'Bojanka od 7 strana o porodici: društvena igra, ručak, šetnja, filmsko veče, pravljenje kolača, piknik i polazak u školu. Pitanja ispod slika podstiču dijete da priča o svojoj porodici, pa je bojanka dobra i uz temu „Moja porodica“.',
  },
  coloringFathersDay: {
    age: '3–7 godina',
    text: 'Bojanka od 7 strana za Dan očeva: transparent „Volimo tatu“, igra loptom, priča za laku noć, vožnja bicikla, nošenje na ramenima, gradnja kućice na drvetu i pecanje. Može poslužiti i kao poklon tati.',
  },
  coloringEarth: {
    age: '4–8 godina',
    text: 'Bojanka od 7 strana o planeti Zemlji: Zemlja u svemiru, sadnja drveća, recikliranje, astronauti i djeca iz cijelog svijeta. Dobra je za Dan planete Zemlje i časove o zaštiti prirode; ispod svake slike je pitanje ili zadatak.',
  },
  coloringBicycle: {
    age: '3–7 godina',
    text: 'Bojanka od 7 strana o biciklu: brdski bicikl, vožnja u parku, porodična vožnja, pomoćni točkovi, trka, starinski bicikl i sladoled na biciklu. Pitanja ispod slika otvaraju razgovor i o kacigi i bezbjednoj vožnji.',
  },
  coloringWeather: {
    age: '3–7 godina',
    text: 'Bojanka od 7 strana o vremenskim prilikama: oluja, sunčan dan, kiša, vjetar, snijeg, igra po kiši i duga. Dobra je uz časove o godišnjim dobima i vremenu; ispod svake slike je pitanje ili zadatak sa brojanjem.',
  },
  coloringTools: {
    age: '3–7 godina',
    text: 'Bojanka od 7 strana sa alatima iz kuće i bašte: ključ i odvijač, kliješta, lopata i ašov, valjak za krečenje, kolica, ručna testera i veseli čekić. Uz svaku sliku je pitanje o tome čemu alat služi — dobra prilika za razgovor o sigurnosti i pomaganju odraslima.',
  },
  coloringFlowers: {
    age: '3–8 godina',
    text: 'Bojanka od 7 strana sa cvijećem: ptičica na rascvjetaloj grani, cvjetna mandala, vaza, srce, korpa, pčela iznad livade i cvjetni vijenac. Mandala i vijenac imaju više sitnih detalja, pa su dobri i za stariju djecu.',
  },
  coloringInsects: {
    age: '3–7 godina',
    text: 'Bojanka od 7 strana o malim stanovnicima livade: pčelica, gusjenica, puž i leptir, leptir, bubamara, mrav i vilin konjic. Uz svaku sliku je kratka zanimljivost ili pitanje za razgovor o prirodi.',
  },
  coloringPizza: {
    age: '3–7 godina',
    text: 'Bojanka od 7 strana o pici: parče pice, pica na dasci i u kutiji, pica majstor, djeca za stolom, veselo parče i sastojci. Zadaci uz slike vježbaju brojanje i razgovor o hrani.',
  },
  coloringManners: {
    age: '3–7 godina',
    text: 'Bojanka od 7 strana o lijepom ponašanju: briga o biljci, pomoć u dvorištu i kuhinji, pomoć starijima, red na stolu, čarobne riječi (izvini, hvala, molim) i dijeljenje igračaka. Svaka slika ima pitanje za razgovor o lijepim navikama.',
  },
  coloringCars: {
    age: '3–7 godina',
    text: 'Bojanka od 9 strana sa veselim vozilima: trkaći auto, vatrogasni kamion, policijski auto, školski autobus, bager, kiper, traktor i terenski džip. Ispod svake slike je pitanje ili mali zadatak (brojanje, pronalaženje detalja, brojevi za hitne slučajeve 122 i 123) za razgovor sa djetetom dok boji.',
  },
  coloringFruitVeg: {
    age: '3–7 godina',
    text: 'Bojanka od 9 strana sa nasmijanim voćem i povrćem: jabuka i kruška, jagoda i trešnje, banana i grožđe, lubenica, paradajz i paprika, mrkva i bundeva, brokoli i kupus, krastavac i grašak. Dobra je uz temu zdrave ishrane, a ispod svake slike je pitanje ili zadatak sa brojanjem.',
  },
  coloringLeaves: {
    age: '4–8 godina',
    text: 'Bojanka od 9 strana o lišću i prirodi: listovi hrasta, javora, breze, ginka i palme, veliki list sa žilicama za strpljivo bojenje, jesenja šumska staza i životinje uz lišće. Lijepa je za jesen i za časove o biljkama; ispod svake slike je pitanje ili zadatak.',
  },
  coloringNumbers: {
    age: '3–6 godina',
    text: 'Bojanka od 11 strana sa brojevima od 0 do 9: svaki broj je veseli lik sa nečim što se može prebrojati ili dopuniti. Ispod svake slike je mali zadatak (prebroj, nacrtaj još, pokaži prstima), pa dijete uz bojenje vježba i brojanje.',
  },
  coloringBunnies: {
    age: '3–7 godina',
    text: 'Bojanka od 9 strana sa veselim zečićima: u korpi, ispod duge, u bašti, u trci sa kornjačom, na livadi i sa porodicom. Ispod svake slike je pitanje ili mali zadatak (brojanje, redoslijed boja duge, basna o zecu i kornjači) za razgovor sa djetetom dok boji. Lijepa je i za proljeće i Uskrs.',
  },
  coloringPuppies: {
    age: '3–7 godina',
    text: 'Bojanka od 9 strana sa razigranim štencima: igra s loptom, spavanje u korpi, kupanje, šetnja po kiši, ljuljaška, skejtbord i drugarstvo sa mačkom. Ispod svake slike je pitanje ili mali zadatak koji podstiče razgovor sa djetetom dok boji.',
  },
  coloringForestAnimals: {
    age: '3–7 godina',
    text: 'Bojanka od 9 strana sa šumskim životinjama: medo, lisica, jež, sova, zeko, lane, vjeverica, rakun i žabica. Crteži imaju debele, jasne obrise, pa su pogodni i za najmlađe, a ispod svake slike je kratka zanimljivost koju roditelj ili učitelj može pročitati djetetu.',
  },
  coloringWildAnimals: {
    age: '4–8 godina',
    text: 'Bojanka od 14 strana: naslovna strana, 12 divljih životinja (medvjed, vuk, sova, jež i vjeverica iz naših šuma, pa žirafa, lav, zebra, krokodil, slon, pingvin i majmun) i strana za crtanje vlastite životinje. Ispod svake slike je ime životinje u slovima za bojenje i kratka zanimljivost za čitanje sa djetetom.',
  },
  winterBreakPack: {
    age: '5–7 godina',
    text: 'Paket od 14 strana za zimski raspust: plan sa 12 pahuljica, pa svaki dan po jedan list (zimska bojanka, lavirint, brojanje, spajanje tačaka, sabiranje i oduzimanje sa sličicama, logika, godišnja doba, razlike, simetrija i nizovi) i diploma na kraju. Dovoljno je 15 do 20 minuta dnevno, a dijete samo prati šta je uradilo.',
  },
  homeWorkbookMath2: {
    age: '2. razred',
    text: 'Vježbanka od 16 strana za rad kod kuće: 12 dana po jedna strana, a kroz zadatke dijete vodi pas Njuško. Obuhvata gradivo matematike drugog razreda, od računa do 100 do sata, kalendara i novca u KM. Na kraju su veliki izazov, diploma i rješenja, pa roditelj može sam provjeriti rad.',
  },
  writingHandbookLatin: {
    age: '3–5. razred',
    text: 'Priručnik od 15 strana za djecu koja vole da pišu ili tek treba da zavole pisanje. Kroz 12 tema objašnjava kako nastaje priča, od ideje i junaka do zapleta, dijaloga i prepravljanja, uz primjere, preporuke knjiga i vježbe. Koristan za literarnu sekciju, dodatnu nastavu ili pisanje sastava kod kuće.',
  },
  writingHandbookCyrillic: {
    age: '3–5. razred',
    text: 'Priručnik „Kako nastaje priča“ štampan ćirilicom: 12 tema o pisanju priče, primjeri, preporuke za čitanje, vježbe, plan priče i lista za provjeru. Pogodan za odjeljenja koja pišu ćirilicom i za vježbanje oba pisma.',
  },

  // Bojanke
  coloringClassroom: {
    age: '4–7 godina',
    text: 'Bojanka za predškolce i prvake pred polazak u školu: učionica, učiteljica, đaci u klupama, tabla i globus. Dobra prilika za razgovor o tome šta dijete čeka u školi i kako izgleda prvi dan.',
  },
  coloringSeasons: {
    age: '4–7 godina',
    text: 'Četiri godišnja doba na jednom listu, uz temu godišnjih doba u vrtiću i prvom razredu. Dok boji, dijete može reći šta se mijenja u prirodi i kakvo je vrijeme u svakom godišnjem dobu.',
  },
  coloringSpring: {
    age: '3–7 godina',
    text: 'Proljećna bojanka sa rascvjetalim drvećem, pčelicom, leptirom i suncem. Uz bojenje se lijepo uklapa razgovor o buđenju prirode i o tome zašto su pčele važne.',
  },
  coloringSummer: {
    age: '3–7 godina',
    text: 'Ljetna bojanka sa morem, dvorcem od pijeska, suncobranom i loptom. Zgodna za kraj školske godine, raspust ili put, kad djetetu treba mirna aktivnost.',
  },
  coloringAutumn: {
    age: '3–7 godina',
    text: 'Jesenja bojanka sa ježićem, vjevericom, sovom i lišćem. Prati teme o jeseni i životinjama koje se spremaju za zimu, a jesenje lišće je dobra prilika za igru sa više nijansi iste boje.',
  },
  coloringWinter: {
    age: '3–7 godina',
    text: 'Zimska bojanka sa Sneškom Bjelićem, sankama, jelkama i pahuljama. Pogodna za decembar, zimski raspust i razgovor o tome kako se oblačimo kad je hladno.',
  },
  coloringAnimals: {
    age: '3–6 godina',
    text: 'Domaće životinje na farmi: krava, ovca, štene i pijetao. Dok boji, dijete može imenovati životinje, oponašati njihove glasove i reći šta nam koja životinja daje.',
  },
  coloringSafari: {
    age: '4–7 godina',
    text: 'Divlje životinje afričke savane: lav, žirafa i majmun. Dobar povod za razgovor o tome po čemu se divlje životinje razlikuju od domaćih i gdje žive.',
  },
  coloringPets: {
    age: '3–6 godina',
    text: 'Kućni ljubimci: maca, pas i zlatna ribica. Uz bojanku se može razgovarati o tome kako se brinemo o ljubimcu i šta mu je potrebno svaki dan.',
  },
  coloringUnderwater: {
    age: '3–7 godina',
    text: 'Morski svijet sa delfinom, kornjačom, hobotnicom, morskim zvijezdama i školjkama. Ima više sitnih detalja, pa je dobra za djecu koja već boje unutar linija.',
  },
  coloringSubmarine: {
    age: '4–7 godina',
    text: 'Podmornica na dnu okeana i škrinja sa blagom. Bojanka koja podstiče maštu: dijete može smisliti priču o tome šta je u škrinji i ko ju je tu ostavio.',
  },
  coloringVehicles: {
    age: '3–6 godina',
    text: 'Prevozna sredstva na kopnu, vodi i u vazduhu: lokomotiva, avion, jedrenjak i auto. Pogodna uz temu saobraćaja i za razvrstavanje vozila po tome gdje se kreću.',
  },
  coloringConstruction: {
    age: '3–6 godina',
    text: 'Građevinske mašine: bager, kamion kiper i dizalica. Omiljena tema mnoge djece i dobar povod za razgovor o tome čemu služi koja mašina.',
  },
  coloringDino: {
    age: '4–7 godina',
    text: 'Dinosaurusi i beba dinosaurusa koja izlazi iz jajeta. Bojanka za male ljubitelje praistorije, uz koju se može pričati o tome kako znamo da su dinosaurusi postojali.',
  },
  coloringCastle: {
    age: '3–7 godina',
    text: 'Dvorac iz bajke sa kulama, zastavicama, veselim zmajem i dugom. Dobar uvod u pričanje bajki ili izmišljanje sopstvene.',
  },
  coloringSpace: {
    age: '4–7 godina',
    text: 'Astronaut, raketa, planete i prijateljski vanzemaljac. Povod za prva pitanja o svemiru, planetama i tome kako se leti u kosmos.',
  },
  coloringProfessions: {
    age: '4–7 godina',
    text: 'Vatrogasac, doktor i kuvar. Bojanka uz temu zanimanja: dijete može reći šta ko radi, šta mu treba za posao i čime bi ono voljelo da se bavi kad poraste.',
  },
  coloringSports: {
    age: '4–7 godina',
    text: 'Fudbal, vožnja bicikla, vijača i pobjednički pehar. Pogodna uz temu sporta i zdravog života ili kao nagrada poslije časa fizičkog vaspitanja.',
  },
  coloringMusic: {
    age: '4–7 godina',
    text: 'Gitara, klavir, bubanj i note. Dobra uz muzičku kulturu: dijete imenuje instrumente i pokazuje kako se na kojem svira.',
  },
  coloringBakery: {
    age: '3–7 godina',
    text: 'Torta sa svjećicama, krofna i kolačić sa trešnjom. Vesela bojanka za rođendane i proslave u vrtiću ili odjeljenju.',
  },
  coloringLatin: {
    age: '5–7 godina, 1. razred',
    text: 'Šuplja velika i mala slova abecede sa sličicom uz svako slovo i linijom za pisanje. Dijete kroz bojenje upoznaje oblik slova, povezuje ga sa glasom i zatim ga samo napiše.',
  },
  coloringCyrillic: {
    age: '5–7 godina, 1. razred',
    text: 'Šuplja slova azbuke sa sličicom i riječju uz svako slovo i linijom za pisanje. Dijete upoznaje oblik ćiriličnog slova, čita prvu riječ i povezuje slovo sa glasom.',
  },
  colorByNumber: {
    age: '4–7 godina',
    text: 'Bojanka po brojevima od 1 do 6: dijete čita broj u polju i bira boju iz legende. Istovremeno vježba prepoznavanje brojeva, pažnju i preciznost bojenja.',
  },
  coloringScenes: {
    age: '3–7 godina',
    text: 'Velika bojanka sa više scena: priroda sa životinjama, svemir i more. Za duže, mirne aktivnosti, kad dijete želi da boji više od jedne slike.',
  },
  coloringHandWash: {
    age: '3–6 godina',
    text: 'Četiri sličice koje pokazuju kako se pravilno peru ruke. Bojanka uči higijensku naviku: dijete boji, a zatim redom prepričava korake.',
  },
  coloringTraffic: {
    age: '4–7 godina',
    text: 'Semafor i pješački prelaz: dijete boji svjetla pravim redom i uči kada se prelazi ulica. Korisna pred polazak u školu, kad dijete počinje samo da ide ulicom.',
  },
  coloringFood: {
    age: '4–7 godina',
    text: 'Zdrava hrana na tanjiru i slatkiši koji se jedu samo ponekad. Bojanka otvara razgovor o tome šta jedemo svaki dan, a šta rijetko, bez zabrana i griže savjesti.',
  },
  coloringRecycle: {
    age: '4–8 godina',
    text: 'Razvrstavanje otpada: papir, plastika i staklo idu u kante svoje boje. Dijete spaja predmete sa kantama i boji ih, pa uči prve korake u čuvanju prirode.',
  },
  coloringFeelings: {
    age: '3–7 godina',
    text: 'Lica sa različitim osjećanjima i prazan krug u koji dijete crta kako se danas osjeća. Pomaže djetetu da imenuje osjećanja, a odraslom da otvori razgovor.',
  },
  coloringCircus: {
    age: '4–8 godina',
    text: 'Cirkuska šatra, slončić na lopti, zeka u mađioničarskom šeširu i klovn sa balonima. Raznovrsni detalji vježbaju strpljenje i precizno bojenje unutar linije.',
  },
  coloringJungle: {
    age: '4–8 godina',
    text: 'Tropska prašuma sa tukanom, papagajem arom, lijanama i cvjetovima. Pogodna uz razgovor o divljim životinjama i toplim krajevima svijeta.',
  },
  coloringRobot: {
    age: '4–8 godina',
    text: 'Prijateljski robot sa ekranom, dugmićima i malim letećim dronom u svemiru. Dobra za vježbanje geometrijskih oblika i uredno bojenje manjih polja.',
  },
  coloringGarden: {
    age: '3–7 godina',
    text: 'Baštensko strašilo, suncokret, kanta za zalivanje, šargarepe i bundeva u leji. Lijepo prati teme o biljkama, povrću, proljeću i jesenjim plodovima.',
  },
  coloringPirates: {
    age: '4–8 godina',
    text: 'Jedrenjak na talasima, ostrvo sa palmom i otvorena škrinja sa blagom. Podstiče maštu i pričanje priče dok dijete boji scenu.',
  },
  coloringFair: {
    age: '4–8 godina',
    text: 'Zabavni park sa panoramskim točkom, vrteškom sa konjićima i kolicima sa balonima. Sitniji detalji vježbaju kontrolu olovke i kombinovanje boja.',
  },
  colors: {
    age: '3–5 godina',
    text: 'Bojenje oblika prema legendi: dijete prepoznaje krug, kvadrat, trougao i druge oblike, imenuje boje i povezuje jedno sa drugim. Papirna verzija igre sa ovog sajta.',
  },

  // Spoznaja vremena
  timeSequence: {
    age: '4–7 godina',
    text: 'Nizovi sličica koje dijete slaže po redu: šta je bilo prvo, a šta poslije. Razvija osjećaj za vrijeme i za uzrok i posljedicu, a priprema i za prepričavanje.',
  },
  timeDayParts: {
    age: '4–7 godina',
    text: 'Jutro, podne, veče i noć kroz svakodnevne aktivnosti. Dijete povezuje dio dana sa onim što tada radi i uči riječi kojima govorimo o vremenu.',
  },
  timeRoutine: {
    age: '5–7 godina',
    text: 'Dnevna rutina od buđenja do spavanja, sa satom pored svake sličice. Dijete crta kazaljke i povezuje vrijeme na satu sa onim što radi u toku dana.',
  },
  timeClock: {
    age: '1–2. razred',
    text: 'Uvod u čitanje sata na dvije strane: upisivanje vremena i crtanje kazaljki. Jasno razlikuje kratku kazaljku za sate i dugu za minute, pa je dobar za prvi susret sa satom.',
  },
  timeClockRead: {
    age: '1–2. razred',
    text: 'Vježba čitanja sata za pune sate i pola sata: upisivanje vremena i spajanje sata sa tačnim zapisom. Pogodna poslije uvodne lekcije o satu.',
  },
  timeClockMath: {
    age: '2–3. razred',
    text: 'Računanje sa vremenom: koliko će biti sati poslije nekoliko sati i koliko je bilo prije. Povezuje sat sa sabiranjem i oduzimanjem i priprema za tekstualne zadatke o vremenu.',
  },
  timeWeek: {
    age: '5–7 godina, 1. razred',
    text: 'Dani u sedmici na gusjenici: dijete boji školske dane i vikend, čita dane redom i dopunjava juče, danas i sutra.',
  },
  timeDaysOrder: {
    age: '1–2. razred',
    text: 'Dani u sedmici i mjeseci u godini redom: dan prije i poslije, mjeseci koji nedostaju i povezivanje mjeseci sa godišnjim dobima.',
  },
  timeCalendar: {
    age: '1–3. razred',
    text: 'Čitanje kalendara jednog mjeseca: dijete pronalazi datume i dane u sedmici i broji dane. Vježba snalaženja u kalendaru kakav viđa kod kuće i u školi.',
  },
  timeYear: {
    age: '1–2. razred',
    text: 'Mjeseci i godišnja doba na jednom listu: dijete boji mjesece po godišnjim dobima, pronalazi mjesec svog rođendana i dopunjava rečenicu.',
  },

  // Pisanje
  latin: {
    age: '5–7 godina, 1. razred',
    text: 'Vježba pisanja slova latinice u linijama: uzorak, siva slova za precrtavanje i prazno mjesto za samostalno pisanje. Pomaže da dijete od početka usvoji pravilan oblik i veličinu slova.',
  },
  cyrillic: {
    age: '5–7 godina, 1. razred',
    text: 'Vježba pisanja slova ćirilice u linijama: uzorak, siva slova za precrtavanje i prazno mjesto za samostalno pisanje. Pomaže da dijete od početka usvoji pravilan oblik i veličinu slova.',
  },
  initialLetterLatin: {
    age: '5–7 godina, 1. razred',
    text: 'Glasovna analiza na latinici: dijete imenuje sličicu, čuje prvi glas i bira tačno slovo. Važna vještina prije čitanja, jer povezuje glas sa slovom.',
  },
  initialLetterCyrillic: {
    age: '5–7 godina, 1. razred',
    text: 'Glasovna analiza na ćirilici: dijete imenuje sličicu, čuje prvi glas i bira tačno slovo. Važna vještina prije čitanja, jer povezuje glas sa slovom.',
  },
  letterMatchLatin: {
    age: '1. razred',
    text: 'Povezivanje velikih i malih slova latinice: spajanje linijom i dopisivanje malog slova pored velikog. Za utvrđivanje kad su sva slova obrađena.',
  },
  letterMatchCyrillic: {
    age: '1–2. razred',
    text: 'Povezivanje velikih i malih slova ćirilice: spajanje linijom i dopisivanje malog slova pored velikog. Za utvrđivanje kad su sva slova obrađena.',
  },
  syllablesLatin: {
    age: '1. razred',
    text: 'Čitanje tablice slogova i spajanje slogova u riječi na latinici. Most između poznavanja slova i tečnog čitanja, za djecu koja znaju slova, ali ih još sporo spajaju.',
  },
  syllablesCyrillic: {
    age: '1. razred',
    text: 'Čitanje tablice slogova i spajanje slogova u riječi na ćirilici. Most između poznavanja slova i tečnog čitanja, za djecu koja znaju slova, ali ih još sporo spajaju.',
  },
  scriptBridge: {
    age: '2–3. razred',
    text: 'Latinica i ćirilica jedna pored druge: spajanje istih slova i prepisivanje riječi drugim pismom. Za učenike koji uče drugo pismo i za utvrđivanje oba pisma.',
  },
  numbers: {
    age: '5–7 godina, 1. razred',
    text: 'Pisanje cifara u redovima: uzorak, siva cifra za precrtavanje i prazno mjesto za samostalno pisanje. Dijete uči pravilan smjer poteza, odozgo nadolje.',
  },

  // Grafomotorika
  trace: {
    age: '3–5 godina',
    text: 'Praćenje staza od lakših ka težim. Jača kontrolu olovke i koordinaciju oka i ruke, osnovu za kasnije pisanje. Papirna verzija igre „Prati stazu“ sa ovog sajta.',
  },
  lines: {
    age: '3–5 godina',
    text: 'Ravne linije od jedne sličice do druge. Prva grafomotorička vježba za dijete koje tek uči da drži olovku.',
  },
  waves: {
    age: '4–6 godina',
    text: 'Talasi, petlje i šare u redovima. Vježba ritmičan, povezan pokret ruke, isti onaj koji kasnije treba za pisana slova.',
  },
  outlines: {
    age: '3–5 godina',
    text: 'Precrtavanje osnovnih oblika: krug, kvadrat, trougao, srce i zvijezda. Dijete vježba potez i usput uči nazive oblika.',
  },
  dots: {
    age: '4–6 godina',
    text: 'Spajanje tačaka po brojevima dok ne nastane slika. Vježba redoslijed brojeva, pažnju i precizan potez, a na kraju slijedi bojenje.',
  },
  maze: {
    age: '4–6 godina',
    text: 'Lavirinti u kojima dijete olovkom vodi zeku do šargarepe. Razvija planiranje, pažnju i kontrolu olovke bez prelaska preko linija.',
  },

  // Matematika
  count: {
    age: '3–5 godina',
    text: 'Brojanje sličica i zaokruživanje tačnog broja. Povezuje količinu sa brojem, što je prvi korak ka računanju.',
  },
  quantity: {
    age: '4–6 godina',
    text: 'Obrnut zadatak od brojanja: dijete vidi broj i crta toliko predmeta. Tako se provjerava da li zaista razumije šta broj znači.',
  },
  adding: {
    age: '5–7 godina, 1. razred',
    text: 'Sabiranje uz sličice: dijete broji obje grupe i upisuje koliko ih ima ukupno. Prvo sabiranje, prije računa sa samim brojevima.',
  },
  subtraction: {
    age: '5–7 godina, 1. razred',
    text: 'Oduzimanje uz precrtane sličice: koliko je bilo, koliko je oduzeto i koliko je ostalo. Uvod u oduzimanje kroz sliku.',
  },
  compareNumbers: {
    age: '1. razred',
    text: 'Poređenje grupa i brojeva znakovima <, > i =. Dijete prvo broji, a zatim upisuje znak, pa znak dobija jasno značenje.',
  },
  missingNumbers: {
    age: '1. razred',
    text: 'Brojevni niz do 10, prethodnik i sljedbenik. Utvrđuje redoslijed brojeva i pojmove „za jedan manji“ i „za jedan veći“.',
  },
  sizes: {
    age: '3–5 godina',
    text: 'Slaganje predmeta od najmanjeg do najvećeg. Vježba poređenje po veličini i ređanje, pojmove koji prethode mjerenju.',
  },
  mathNumberLine: {
    age: '1–2. razred',
    text: 'Brojevna prava sa skokovima naprijed i nazad. Dijete vidi sabiranje i oduzimanje kao kretanje po pravoj, što pomaže kod računa preko desetice.',
  },
  mathHouses: {
    age: '1–2. razred',
    text: 'Kućice brojeva: rastavljanje broja na dva sabirka. Ključna vježba za brz račun do 10 i do 20.',
  },
  mathAdd10: {
    age: '1–2. razred',
    text: '96 zadataka sabiranja do 10 na dvije strane. Za utvrđivanje i uvježbavanje, dok dijete račun do 10 ne zna napamet.',
  },
  mathSub10: {
    age: '1–2. razred',
    text: '96 zadataka oduzimanja do 10 na dvije strane. Za utvrđivanje i uvježbavanje, dok dijete račun do 10 ne zna napamet.',
  },
  mathMissing: {
    age: '1–2. razred',
    text: 'Jednakosti sa brojem koji nedostaje, do 10 i do 20. Razvija razumijevanje veze između sabiranja i oduzimanja.',
  },
  mathAddSub20: {
    age: '1–2. razred',
    text: 'Sabiranje i oduzimanje do 20: prva strana bez prelaza, druga sa prelazom preko desetice. Pogodno za utvrđivanje i domaći rad.',
  },
  mathPyramids: {
    age: '1–2. razred',
    text: 'Brojevne piramide do 20 i do 100. Zanimljiviji oblik vježbanja sabiranja i oduzimanja, jer dijete samo otkriva koji račun treba.',
  },
  mathAddSub100: {
    age: '2–3. razred',
    text: 'Sabiranje i oduzimanje do 100, bez prelaza i sa prelazom preko desetice. Za utvrđivanje gradiva drugog razreda.',
  },
  mathMultiply: {
    age: '2–3. razred',
    text: '96 zadataka iz tablice množenja: prva strana do 5, druga do 10. Za utvrđivanje i uvježbavanje tablice.',
  },
  mathDivide: {
    age: '2–3. razred',
    text: '96 zadataka dijeljenja: prva strana brojevima do 5, druga do 10. Najbolje ide uz tablicu množenja.',
  },
  mathWordProblems: {
    age: '2–3. razred',
    text: 'Tekstualni zadaci iz svakodnevnog života: hrana, sat, dani, saobraćaj i priroda. Dijete čita zadatak, piše račun i odgovor cijelom rečenicom.',
  },
  mathFractions: {
    age: '3–5. razred',
    text: 'Uvod u razlomke kroz bojenje i čitanje dijelova figure (polovine, trećine, četvrtine, šestine i osmine) uz poređenje razlomaka jednakih imenilaca.',
  },
  mathGeometry: {
    age: '1–3. razred',
    text: 'Ravne geometrijske figure (stranice i tjemena), povezivanje geometrijskih tijela sa predmetima iz okruženja i prepoznavanje duži, prave, poluprave i krive linije.',
  },
  mathEvenOdd: {
    age: '1–2. razred',
    text: 'Parni i neparni brojevi do 100: bojenje balona po parnosti, spajanje predmeta u parove po dvoje i nastavljanje parnih i neparnih nizova.',
  },
  mathMoney: {
    age: '1–2. razred',
    text: 'Sabiranje novčanica i kovanica (KM), računanje cijene školskog pribora prema cjenovniku i vraćanje kusura na kasi.',
  },
  mathRomanNumerals: {
    age: '3–4. razred',
    text: 'Rimski brojevi do XX: povezivanje sa arapskim ciframa, zapisivanje brojeva rimskim znakovima i jednostavan račun sabiranja i oduzimanja.',
  },
  mathMultiplicationGrid: {
    age: '2–3. razred',
    text: 'Množenje kao zbir jednakih sabiraka, prebrojavanje tačkica po redovima i kolonama i popunjavanje mini Pitagorine tablice do 5.',
  },

  // Logika
  pattern: {
    age: '3–6 godina',
    text: 'Nastavljanje niza sličica koje se ponavljaju. Razvija uočavanje pravila, osnovu matematičkog mišljenja.',
  },
  odd: {
    age: '3–6 godina',
    text: 'Pronalaženje sličice koja ne pripada grupi. Vježba razvrstavanje i govor, jer dijete objašnjava zašto je izabralo baš tu sličicu.',
  },
  match: {
    age: '3–5 godina',
    text: 'Spajanje predmeta koji idu zajedno. Razvija logičko povezivanje i bogati rječnik.',
  },
  shapes: {
    age: '3–5 godina',
    text: 'Spajanje sličica sa njihovim sjenkama. Vježba opažanje oblika, važno kasnije za prepoznavanje slova.',
  },
  differences: {
    age: '4–7 godina',
    text: 'Pet razlika između dvije slike. Vježba pažnju i pažljivo posmatranje detalja.',
  },
  symmetry: {
    age: '5–8 godina',
    text: 'Docrtavanje druge polovine slike na mreži, kao u ogledalu. Uvod u simetriju i orijentaciju u prostoru.',
  },
  copy: {
    age: '5–8 godina',
    text: 'Precrtavanje crteža na mrežu, kvadratić po kvadratić. Razvija prostornu orijentaciju, pažnju i preciznost.',
  },
  // Listovi po predmetima
  mathTensOnes: {
    age: '1–2. razred',
    text: 'Dijete vidi da se dvocifren broj sastoji od desetica i jedinica: broji štapiće i kockice, rastavlja i sastavlja brojeve i poredi ih. Dobra osnova prije računanja do 100.',
  },
  mathColorResult: {
    age: '1–2. razred',
    text: 'Devedeset kratkih računa do 20 krije sliku. Dijete računa, pronalazi boju u legendi i boji polje, a slika mu na kraju sama pokaže da li je računalo tačno.',
  },
  mathMagicSquares: {
    age: '2–4. razred',
    text: 'Šest magičnih kvadrata sa sve manje datih brojeva. Dijete sabira i oduzima, ali mora i da odluči odakle da krene, pa je list dobar za dodatnu nastavu i za djecu koja vole zagonetke.',
  },
  mathPerimeterArea: {
    age: '3–5. razred',
    text: 'Obim i površina se često miješaju. Na mreži dijete broji stranice oko figure i kvadratiće u njoj, pa vidi razliku prije nego što nauči formule.',
  },
  mathMeasuring: {
    age: '2–3. razred',
    text: 'Čitanje dužine sa lenjira, i kad predmet ne počinje od nule, zatim pretvaranje metara, decimetara, centimetara i milimetara i crtanje duži.',
  },
  mathBarChart: {
    age: '2–4. razred',
    text: 'Prvi susret sa podacima: dijete čita stupčasti grafikon, odgovara na pitanja i samo crta grafikon prema tabeli. Primjeri su iz odjeljenja, pa se lako ponove sa pravim podacima.',
  },
  mathColumn: {
    age: '3–4. razred',
    text: 'Sabiranje i oduzimanje trocifrenih brojeva u stupcu, sa prelazom i bez njega. Polja za cifre pomažu da jedinice ostanu ispod jedinica, a zadaci sa skrivenim ciframa traže razmišljanje.',
  },
  mathNumberPatterns: {
    age: '2–4. razred',
    text: 'Osam nizova koji rastu, opadaju, udvostručuju se ili mijenjaju korak. Dijete ne traži samo sljedeći broj, nego i pravilo koje može da objasni.',
  },
  mathRemainders: {
    age: '3–4. razred',
    text: 'Od zaokruživanja tačkica do računa: dijete vidi odakle dolazi ostatak, vježba dijeljenje i rješava dva zadatka u kojima ostatak ima različito značenje.',
  },
  mathCoordinates: {
    age: '3–5. razred',
    text: 'Dijete čita i zapisuje položaj pomoću dva broja: prvo desno, pa gore. Uvod u koordinatni sistem kroz sličice i crtež koji nastaje spajanjem tačaka.',
  },
  langSyllables: {
    age: '1–2. razred',
    text: 'Rastavljanje riječi na slogove uz pljeskanje i bojenje kružića, a zatim sastavljanje riječi od izmiješanih slogova. Jedna strana je latinicom, a druga ćirilicom.',
  },
  langWordTypes: {
    age: '2–4. razred',
    text: 'Osamnaest riječi treba obojiti i razvrstati u imenice, glagole i pridjeve, a zatim upotrijebiti u rečenici. List se štampa latinicom i ćirilicom.',
  },
  langSentenceOrder: {
    age: '1–3. razred',
    text: 'Pet izmiješanih rečenica za slaganje i jedna kratka rečenica za proširivanje. Dijete vježba red riječi, veliko slovo i tačku, na latinici i ćirilici.',
  },
  langCapitalMarks: {
    age: '2–3. razred',
    text: 'Vježba pravopisa: veliko slovo na početku rečenice, u imenima ljudi, mjesta, rijeka i planina, i znak na kraju. List ima stranu latinicom i stranu ćirilicom.',
  },
  langOpposites: {
    age: '2–4. razred',
    text: 'Antonimi i sinonimi kroz spajanje, biranje riječi i mijenjanje rečenica. Bogati rječnik i pomaže djetetu da u sastavu ne ponavlja istu riječ. Latinica i ćirilica.',
  },
  langGenderNumber: {
    age: '2–4. razred',
    text: 'Osam imenica za određivanje roda i množine i šest za vraćanje u jedninu, među njima i one nepravilne, kao „djeca“ i „ljudi“. Strana latinicom i strana ćirilicom.',
  },
  langIjeJe: {
    age: '2–5. razred',
    text: 'Jedna od najtežih pravopisnih tema za djecu koja pišu ijekavicom. List vodi od slušanja riječi, preko srodnih riječi, do pronalaženja grešaka. Latinica i ćirilica.',
  },
  langReading: {
    age: '2–3. razred',
    text: 'Kratka topla priča o izgubljenoj rukavici, sa pitanjima koja traže i pronalaženje podatka i zaključivanje. Tekst je na latinici i ćirilici, pa može poslužiti za vježbu oba pisma.',
  },
  langStoryPlan: {
    age: '2–4. razred',
    text: 'Predložak za prve sastave: tri dijela sa pitanjima, mjestom za crtež i listom za provjeru. Pomaže djetetu koje kaže „ne znam šta da pišem“. Latinica i ćirilica.',
  },
  langCrossword: {
    age: '1–3. razred',
    text: 'Dvije male ukrštenice: prva sa sličicama, druga sa opisima. U osjenčenoj koloni se krije riječ, pa dijete samo provjerava da li je pisalo tačno. Latinica i ćirilica.',
  },
  artColorWheel: {
    age: '1–4. razred',
    text: 'Kroz krug boja dijete otkriva kako od crvene, žute i plave nastaju narandžasta, zelena i ljubičasta, a zatim jednu boju posvjetljuje i potamnjuje. Najbolje radi sa temperama ili vodenim bojama.',
  },
  artWarmCool: {
    age: '1–4. razred',
    text: 'Dva ista crteža, a potpuno različito raspoloženje. Dijete na jednostavan način vidi koliko boja utiče na sliku i kako se osjećamo dok je gledamo.',
  },
  artLineKinds: {
    age: '1–3. razred',
    text: 'Ravna, isprekidana, cik-cak, talasasta i spiralna linija: dijete ih prati, crta i koristi kao ukras. Razvija preciznost ruke i osjećaj za ritam u crtežu.',
  },
  artSelfPortrait: {
    age: '1–5. razred',
    text: 'Okvir za portret sa pomoćnim linijama za oči, nos i usta. Dijete uči da posmatra svoje lice i da nacrta ono što vidi, a ne ono što misli da zna.',
  },
  artMandala: {
    age: '2–5. razred',
    text: 'Mandala sa krugovima, laticama i tačkama za mirno bojenje. Dobra je za početak dana, za opuštanje poslije kontrolnog ili kao vježba ponavljanja boja.',
  },
  artKilim: {
    age: '2–5. razred',
    text: 'Tri šare sa ćilima, rombovi, cik-cak i stepenice, koje dijete nastavlja brojeći kvadratiće. Spaja likovnu kulturu, matematiku i tradiciju našeg kraja.',
  },
  artFinishDrawing: {
    age: '1–5. razred',
    text: 'Šest okvira sa krugom, linijom ili tačkama koje čekaju ideju. Nema tačnog rješenja, pa je list odličan za maštu, zagrijavanje i djecu koja kažu da ne znaju da crtaju.',
  },
  artLightDark: {
    age: '3–5. razred',
    text: 'Prvi koraci u sjenčenju: skala od bijelog do najtamnijeg, četiri vrste šrafure i tri tijela osvijetljena lampom. Treba samo obična olovka.',
  },
  artTextures: {
    age: '2–5. razred',
    text: 'Šest uzoraka površina za precrtavanje i tri polja za otiske pravih predmeta. Dijete uči da linijom pokaže da je nešto hrapavo, meko ili glatko.',
  },
  artMask: {
    age: '2–5. razred',
    text: 'Polovina maske na kvadratnoj mreži koju dijete dovršava kao u ogledalu, boji i kojoj daje ime i moć. Dobra je za maskenbal i dramske igre.',
  },
  musicNotes: {
    age: '3–5. razred',
    text: 'Osam tonova od nižeg do višeg C, slovima i solmizacijom. Dijete prvo gleda, zatim čita, a na kraju samo upisuje note u linijski sistem.',
  },
  musicTrebleClef: {
    age: '2–5. razred',
    text: 'Veliki ključ za praćenje prstom i olovkom, brojanje linija i dva reda za pisanje. Lijepa vježba za ruku i prvi korak u notnom pismu.',
  },
  musicNoteValues: {
    age: '3–5. razred',
    text: 'Trajanje nota objašnjeno brojanjem doba. Dijete sabira note kao brojeve i dopunjava takt do četiri dobe, pa muzika pomaže matematici i obrnuto.',
  },
  musicRhythm: {
    age: '1–4. razred',
    text: 'Četiri kratka ritma za čitanje i pljeskanje i prazan red za sopstveni ritam. Ne traži znanje nota ni instrumente, pa može i kao mala pauza na svakom času.',
  },
  musicInstruments: {
    age: '1–4. razred',
    text: 'Devet instrumenata za razvrstavanje na žičane, duvačke, udaraljke i instrumente sa dirkama. Dijete razmišlja kako nastaje zvuk, a ne samo kako se instrument zove.',
  },
  musicLoudSoft: {
    age: '1–4. razred',
    text: 'Od zvukova iz svakodnevnog života do muzičkih znakova za jačinu. Dijete sluša, poredi i izvodi postepeno pojačavanje i stišavanje.',
  },
  musicHighLow: {
    age: '2–4. razred',
    text: 'Dijete uči da nota koja stoji više zvuči više, strelicama prati melodiju i poredi glasove životinja. Povezuje ono što čuje sa onim što vidi na linijama.',
  },
  musicKeyboard: {
    age: '1–5. razred',
    text: 'Klavijatura sa imenima tonova i melodija zapisana slovima u krugovima. Dijete može odmah da svira na klaviru, sintisajzeru, metalofonu ili u aplikaciji, bez znanja nota.',
  },
  musicListening: {
    age: '1–5. razred',
    text: 'List za svako slušanje, bez obzira na kompoziciju. Dijete bilježi tempo, jačinu, raspoloženje i instrumente, crta dok sluša i obrazlaže svoju ocjenu.',
  },
  musicWords: {
    age: '2–5. razred',
    text: 'Mreža sa skrivenim riječima o muzici, vodoravno i uspravno, i tri rečenice koje traže da dijete zna i značenje, a ne samo da pronađe riječ.',
  },
  worldSenses: {
    age: '1–2. razred',
    text: 'Dijete povezuje dijelove tijela sa čulima, razmišlja kojim čulima upoznaje jabuku, zvono ili mačku i na kraju samo sluša i miriše zatvorenih očiju.',
  },
  worldBody: {
    age: '1–3. razred',
    text: 'Crtež dječaka sa osam linija za upisivanje, zadatak o tome čemu služe dijelovi tijela i mjesto za tri zdrave navike.',
  },
  worldPlantParts: {
    age: '1–4. razred',
    text: 'Crtež biljke od korijena do cvijeta, spajanje dijela sa zadatkom i pitanje koje iznenadi: jedemo korijen, list, plod i sjeme.',
  },
  worldPlantGrowth: {
    age: '1–4. razred',
    text: 'Pravi mali ogled: zrno pasulja na vlažnoj vati. Dijete dvije sedmice mjeri, crta i zapisuje, pa na kraju iz svojih bilješki izvodi zaključak.',
  },
  worldAnimalYoung: {
    age: '1–2. razred',
    text: 'Sedam životinja i njihovi mladunci, zatim razvrstavanje deset životinja na domaće i divlje i kratko pisanje o tome šta nam domaće životinje daju.',
  },
  worldLivingNature: {
    age: '1–3. razred',
    text: 'Dvanaest sličica za razvrstavanje, osobine živih bića među kojima ima i zamki i zadatak za posmatranje u dvorištu ili kroz prozor.',
  },
  worldWaterCycle: {
    age: '2–4. razred',
    text: 'Crtež na kojem voda isparava, pravi oblake, pada i rijekom se vraća u more. Dijete upisuje korake, razlikuje tri stanja vode i razmišlja kako da je štedi.',
  },
  worldWeatherDiary: {
    age: '1–4. razred',
    text: 'Tabela za jednu sedmicu: crtež vremena, temperatura i odjeća. Na kraju dijete iz svojih podataka zaključuje i daje prognozu za sutra.',
  },
  worldCompass: {
    age: '2–4. razred',
    text: 'Kompas i jednostavan plan sa školom, parkom i jezerom. Dijete određuje šta je sjeverno, a šta istočno, i prati upute od polja do polja.',
  },
  worldFloatSink: {
    age: '1–4. razred',
    text: 'Jednostavan ogled sa predmetima iz učionice i kuće. Dijete pogađa, provjerava i poredi pretpostavku sa rezultatom, baš kao pravi istraživač.',
  },
  mathBigNumbers: {
    age: '4–5. razred',
    text: 'Mjesna vrijednost cifre u brojevima do milion: tabela, zapisivanje brojeva, upoređivanje, prethodnik i sljedbenik i zaokruživanje.',
  },
  mathLongMultiply: {
    age: '4–5. razred',
    text: 'Šest zadataka množenja i tri dijeljenja, sa kvadratićima za uredno potpisivanje, i tekstualni zadatak u dva koraka.',
  },
  mathEquations: {
    age: '4–5. razred',
    text: 'Redoslijed računskih operacija, šest jednačina sa mjestom za provjeru, dvije nejednačine i zadatak u kojem se jednačina prvo zapisuje.',
  },
  mathDivisibility: {
    age: '5. razred',
    text: 'Eratostenovo sito do 50, pravila djeljivosti sa 2, 3, 5, 9 i 10, NZD i NZS i rastavljanje na proste činioce.',
  },
  mathFractionOps: {
    age: '5. razred',
    text: 'Proširivanje i skraćivanje, mješoviti brojevi i sabiranje i oduzimanje razlomaka jednakih i različitih nazivnika, uz zadatak o torti.',
  },
  mathDecimals: {
    age: '5. razred',
    text: 'Veza razlomaka i decimalnih brojeva, čitanje sa brojevne prave, poređenje, zaokruživanje, račun i zadatak iz prodavnice.',
  },
  mathVolume: {
    age: '4–5. razred',
    text: 'Zapremina se prvo broji kockicama, a zatim računa. Tu su i strane, ivice i tjemena, površina kvadra i mreže kocke.',
  },
  langSentenceParts: {
    age: '4–5. razred',
    text: 'Dijete pitanjima otkriva članove rečenice, a zatim samo proširuje kratku rečenicu. List se štampa latinicom i ćirilicom.',
  },
  langCases: {
    age: '5. razred',
    text: 'Tabela sa svih sedam padeža za dvije imenice, određivanje padeža i upotreba pravog oblika. Latinica i ćirilica.',
  },
  langVerbTenses: {
    age: '3–5. razred',
    text: 'Prošlo, sadašnje i buduće vrijeme, lice i broj glagola i infinitiv na -ti i -ći. Strana latinicom i strana ćirilicom.',
  },
  worldRivers: {
    age: '4–5. razred',
    text: 'Crnomorski i jadranski sliv, gradovi na rijekama i pojmovi izvor, pritoka i ušće. Najbolje se radi uz geografsku kartu.',
  },
  worldSolarSystem: {
    age: '5. razred',
    text: 'Osam planeta po udaljenosti od Sunca, dan i noć, Zemljino kretanje i Mjesec, uz crtež na kojem se sjenči noćna strana.',
  },
  worldFoodChain: {
    age: '4–5. razred',
    text: 'Tri lanca ishrane, podjela na proizvođače, biljojede, mesojede i svaštojede i životne zajednice u kojima žive.',
  },
  ...sport.about,
  ...musicLab.about,
  ...artStudio.about,
  ...digital.about,
  ...worldPractice.about,
  ...languagePractice.about,
  ...mathPractice.about,
  ...mathThousand.about,
  ...languageLessonAbout,
};
