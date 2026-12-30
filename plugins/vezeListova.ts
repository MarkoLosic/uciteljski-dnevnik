// Veze priprema i radnih listova, u oba smjera, iz jednog spiska pravila:
//   priprema → listovi: statična stranica pripreme i prozor pripreme u biblioteci (/pripreme/veze.js)
//   list → pripreme:    stranica radnog lista (/pripreme/listovi/<id>.json i statični HTML)
// Pravilo važi za naziv časa (ne za cjelinu, jer je ona preširoka) i samo za razrede kojima je list namijenjen.
import { worksheetTextsSr } from '../src/i18n/worksheetTexts/sr';
import { WORKSHEET_IDS, type WorksheetId } from '../src/games/ids';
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

const PRAVILA: Record<string, Pravilo[]> = {
  Matematika: [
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
    [[3], /rimski/, ['mathRomanNumerals']],
    [[3, 4], /pismeno (sabiranje|oduzimanje)|gradiva iz 3\. razreda|^ponavljanje gradiva – .* do 1000$/, ['mathColumn']],
    [[3], /dijeljenje sa ostatkom/, ['mathRemainders']],
    [[4], /i sa ostatkom|gradiva iz 3\. razreda/, ['mathRemainders']],
    [[3, 4, 5], /^razlomci|upoređivanje razlomaka/, ['mathFractions']],
    [[3], /jedinice za dužinu/, ['mathMeasuring']],
    [[3, 4, 5], /^obim|obima trougla|pojam površine|površina pravougaonika|površine pravougaonika|površine složenih/, ['mathPerimeterArea']],
    [[5], /osna simetrija/, ['artMask']],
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
    [[1], /upoznavanje, predstavljanje|polasku u školu/, ['coloringClassroom', 'coloringFamily']],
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
    [[4], /^glagoli/, ['langVerbTenses']],
    [[5], /^glagolski oblici/, ['langVerbTenses']],
    // Pisana slova: ono pismo koje se na tom času uči.
    [[2, 3], /pisan(og|a) slov.*latinic|pisanim slovima latinice/, ['langWrittenLatin']],
    [[2, 3], /pisan(og|a) slov.*ćirilic|pisanim slovima ćirilice/, ['langWrittenCyrillic']],
    // Obrada teksta: listovi vode kroz bilo koje djelo te vrste, a vrsta se čita iz naziva časa.
    [[1], /interpretacija (basne|narodne|priče)|obrada (basne|narodne|priče|lektire)|^lektira/, ['langPictureStory']],
    [[2, 3], /basne/, ['langFable']],
    [[2, 3, 4], /bajka|braća grim/, ['langFairyTale']],
    [[2, 3, 4, 5], /pjesm|poezij|poema|sevdalink|lirika/, ['langPoem']],
    [[3, 4, 5], /^lektira|pripovijetk|sistematizacija književnosti/, ['langBookReport']],
    // Nazivi u kojima piše samo pisac i djelo.
    [[2, 3, 4, 5], /dohvati mi, tata|ciganin hvali|domovina se brani|voćka poslije|pokošena livada|vrbaska uspavanka|zimsko jutro|modra rijeka|đački rastanak|ostajte ovdje|opomena|plava zvezda/, ['langPoem']],
    [[4, 5], /pohod na mjesec|bašta sljezove|magareće godine|velmar-janković|selimović|kroz mećavu/, ['langBookReport']],
    [[2], /^lektira/, ['langPictureStory']],
    [[2, 3, 4, 5], /dramski tekst/, ['langDrama']],
    [[2, 3, 4, 5], /opisivanje|portret/, ['langDescription']],
    [[2, 3, 4, 5], /medijska kultura/, ['langMedia']],
    [[2], /samoglasnici/, ['langVowels']],
    [[2, 3, 4], /riječc[ea] ne /, ['langNegation']],
    [[3, 4], /dvotačka|upravn(i|og) govor/, ['langDirectSpeech']],
    [[3], /umanjenice/, ['langDiminutives']],
    [[4, 5], /komparacij|komparativa/, ['langComparison']],
  ],
  'Moja okolina / Priroda i društvo': [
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
  const opsti = [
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
