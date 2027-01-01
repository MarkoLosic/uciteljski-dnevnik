import { sport } from './sportTexts';
import { musicLab } from './musicLabTexts';
import { artStudio } from './artStudioTexts';
import { digital } from './digitalTexts';
import { worldPractice } from './worldPracticeTexts';
import { languagePractice } from './languagePracticeTexts';
import { mathPractice } from './mathPracticeTexts';
import { mathThousand } from './mathThousandTexts';
import { languageLessonTitles } from './languageLessonTexts';
// Naslov i uputstvo listova po predmetima (src/games/subjects/). Srpski i bosanski tekst; hrvatski je u subjectSheetsHr.ts
// (WORKSHEET_LOCALES), pa je tekst zajednički, a ostali rječnici ga uključuju samo zbog tipa.
export const subjectSheets = {
  mathTensOnes: {
    title: 'Desetice i jedinice',
    text: 'Prebroj štapiće i kockice, rastavi i sastavi brojeve do 100, pa ih poredaj po veličini.',
  },
  mathColorResult: {
    title: 'Oboji po rezultatu',
    text: 'Izračunaj svako polje i oboji ga bojom rezultata. Kad završiš, pojaviće se skrivena slika.',
  },
  mathMagicSquares: {
    title: 'Magični kvadrati',
    text: 'Zbir u svakom redu, koloni i dijagonali mora biti isti. Pronađi brojeve koji nedostaju.',
  },
  mathPerimeterArea: {
    title: 'Obim i površina na mreži',
    text: 'Odredi obim i površinu figura na kvadratnoj mreži, pa nacrtaj svoje pravougaonike.',
  },
  mathMeasuring: {
    title: 'Mjerenje dužine',
    text: 'Pročitaj dužinu na lenjiru, pretvori mjerne jedinice i nacrtaj duži.',
  },
  mathBarChart: {
    title: 'Čitam i crtam grafikon',
    text: 'Pročitaj grafikon o voću, a zatim sam nacrtaj stupce prema tabeli.',
  },
  mathColumn: {
    title: 'Pismeno sabiranje i oduzimanje',
    text: 'Izračunaj u stupcu do 1000, otkrij cifre koje nedostaju i riješi zadatak.',
  },
  mathNumberPatterns: {
    title: 'Brojevni nizovi',
    text: 'Otkrij pravilo niza, nastavi ga i zapiši pravilo svojim riječima.',
  },
  mathRemainders: {
    title: 'Dijeljenje sa ostatkom',
    text: 'Zaokruži jednake grupe, izračunaj količnik i ostatak i razmisli šta ostatak znači.',
  },
  mathCoordinates: {
    title: 'Koordinatna mreža',
    text: 'Odredi gdje se nalazi svaka sličica, a zatim spoji tačke i otkrij crtež.',
  },
  langSyllables: {
    title: 'Slogovi',
    text: 'Pljeskaj slogove, razdvoji riječi i složi izmiješane slogove u riječ.',
  },
  langWordTypes: {
    title: 'Imenice, glagoli i pridjevi',
    text: 'Prepoznaj vrste riječi, razvrstaj ih u kolone i dopuni rečenice.',
  },
  langSentenceOrder: {
    title: 'Složi rečenicu',
    text: 'Poredaj riječi u rečenicu, a zatim kratku rečenicu proširi.',
  },
  langCapitalMarks: {
    title: 'Veliko slovo i znak na kraju',
    text: 'Prepiši rečenice pravilno i upiši tačku, upitnik ili uzvičnik.',
  },
  langOpposites: {
    title: 'Suprotne i slične riječi',
    text: 'Spoji riječi suprotnog značenja i pronađi riječi koje znače isto ili slično.',
  },
  langGenderNumber: {
    title: 'Rod i broj imenica',
    text: 'Odredi rod pomoću riječi taj, ta i to, a zatim napiši množinu i jedninu.',
  },
  langIjeJe: {
    title: 'Pišem ije ili je',
    text: 'Upiši ije ili je, pronađi srodne riječi i ispravi greške u rečenici.',
  },
  langReading: {
    title: 'Čitam i razumijem: Crvena rukavica',
    text: 'Pročitaj kratku priču, odgovori na pitanja i nacrtaj svoj omiljeni dio.',
  },
  langStoryPlan: {
    title: 'Plan za moju priču',
    text: 'Smisli početak, sredinu i kraj, nacrtaj svaki dio i provjeri svoju priču.',
  },
  langCrossword: {
    title: 'Ukrštenica sa skrivenom riječi',
    text: 'Upiši nazive sličica i pogodi riječi, a u osjenčenoj koloni otkrij skrivenu riječ.',
  },
  artColorWheel: {
    title: 'Krug boja i miješanje',
    text: 'Oboji osnovne boje, otkrij izvedene i napravi svjetlije i tamnije nijanse.',
  },
  artWarmCool: {
    title: 'Tople i hladne boje',
    text: 'Isti pejzaž oboji dva puta: jednom toplim, a jednom hladnim bojama.',
  },
  artLineKinds: {
    title: 'Vrste linija',
    text: 'Prepoznaj i nacrtaj različite linije, a zatim njima ukrasi ribu.',
  },
  artSelfPortrait: {
    title: 'Moj autoportret',
    text: 'Pogledaj se u ogledalo i nacrtaj sebe u okviru. Pomoćne linije pokazuju gdje je šta.',
  },
  artMandala: {
    title: 'Mandala za bojenje',
    text: 'Oboji mandalu od sredine prema ivici i pazi da se boje pravilno ponavljaju.',
  },
  artKilim: {
    title: 'Ćilim: nastavi šaru',
    text: 'Nastavi tri šare po kvadratićima i oboji ih kao pravi ćilim.',
  },
  artFinishDrawing: {
    title: 'Dovrši crtež',
    text: 'U svakom okviru je samo početak. Od njega nacrtaj šta god želiš i daj mu naziv.',
  },
  artLightDark: {
    title: 'Svijetlo i tamno',
    text: 'Vježbaj sjenčenje olovkom i pokaži odakle dolazi svjetlo.',
  },
  artTextures: {
    title: 'Teksture',
    text: 'Precrtaj kako izgledaju cigla, trava, drvo, voda, krzno i krljušt, pa uzmi prave otiske.',
  },
  artMask: {
    title: 'Maska: druga polovina',
    text: 'Nacrtaj drugu polovinu maske na mreži, oboji je i smisli ko je ona.',
  },
  musicNotes: {
    title: 'Note na linijama',
    text: 'Pjevaj ljestvicu, pročitaj note i nacrtaj ih na pravo mjesto.',
  },
  musicTrebleClef: {
    title: 'Violinski ključ',
    text: 'Pređi veliki ključ, upoznaj linijski sistem i vježbaj pisanje ključa.',
  },
  musicNoteValues: {
    title: 'Koliko traje nota?',
    text: 'Upoznaj cijelu notu, polovinu, četvrtinu i osminu, saberi dobe i dopuni taktove.',
  },
  musicRhythm: {
    title: 'Ritam: ta, ti-ti i pauza',
    text: 'Pročitaj znakove, otpljeskaj svaki red i sastavi svoj ritam.',
  },
  musicInstruments: {
    title: 'Porodice instrumenata',
    text: 'Oboji okvire prema porodici i objasni kako nastaje zvuk.',
  },
  musicLoudSoft: {
    title: 'Glasno i tiho',
    text: 'Procijeni koliko su zvukovi glasni, upoznaj znakove p, mf i f i pljeskaj po krugovima.',
  },
  musicHighLow: {
    title: 'Visoki i duboki tonovi',
    text: 'Zaokruži viši ton, prati kretanje melodije i razvrstaj glasove životinja.',
  },
  musicKeyboard: {
    title: 'Klavir u bojama',
    text: 'Oboji dirke, nauči njihova imena i odsviraj poznatu melodiju.',
  },
  musicListening: {
    title: 'Dnevnik slušanja muzike',
    text: 'Slušaj muziku, zaokruži kakva je i nacrtaj ono što ti priča.',
  },
  musicWords: {
    title: 'Muzička potraga za riječima',
    text: 'Pronađi 11 muzičkih riječi u mreži i dopuni rečenice.',
  },
  worldSenses: {
    title: 'Čula',
    text: 'Poveži oko, uho, nos, jezik i ruku sa čulima i istraži svijet oko sebe.',
  },
  worldBody: {
    title: 'Moje tijelo',
    text: 'Upiši dijelove tijela, poveži ih sa njihovom ulogom i zapiši kako čuvaš zdravlje.',
  },
  worldPlantParts: {
    title: 'Dijelovi biljke',
    text: 'Upiši dijelove biljke, poveži ih sa njihovim zadatkom i otkrij koje jedemo.',
  },
  worldPlantGrowth: {
    title: 'Od sjemena do biljke',
    text: 'Poredaj slike i vodi dnevnik svog ogleda sa pasuljem.',
  },
  worldAnimalYoung: {
    title: 'Životinje i mladunci',
    text: 'Spoji životinje sa mladuncima i razvrstaj domaće i divlje životinje.',
  },
  worldLivingNature: {
    title: 'Živa i neživa priroda',
    text: 'Razvrstaj sličice, zaokruži osobine živih bića i zapiši šta vidiš oko sebe.',
  },
  worldWaterCycle: {
    title: 'Kruženje vode',
    text: 'Prati put vode, upiši šta se događa i odredi u kojem je stanju voda.',
  },
  worldWeatherDiary: {
    title: 'Dnevnik vremena',
    text: 'Sedam dana posmatraj vrijeme, bilježi temperaturu i izvedi zaključak.',
  },
  worldCompass: {
    title: 'Strane svijeta i plan mjesta',
    text: 'Upiši strane svijeta, čitaj plan mjesta i pronađi put.',
  },
  worldFloatSink: {
    title: 'Ogled: pliva ili tone',
    text: 'Prvo pretpostavi, zatim isprobaj u vodi i zapiši šta si otkrio.',
  },
  mathBigNumbers: {
    title: 'Veliki brojevi do milion',
    text: 'Upiši cifre na pravo mjesto, uporedi brojeve i zaokruži ih na najbližu hiljadu.',
  },
  mathLongMultiply: {
    title: 'Pismeno množenje i dijeljenje',
    text: 'Računaj na kvadratićima: jedna cifra u jedan kvadratić, uredno jedna ispod druge.',
  },
  mathEquations: {
    title: 'Izrazi i jednačine',
    text: 'Izračunaj izraze, pronađi nepoznati broj i svako rješenje provjeri.',
  },
  mathDivisibility: {
    title: 'Djeljivost i prosti brojevi',
    text: 'Pronađi proste brojeve, primijeni pravila djeljivosti i odredi NZD i NZS.',
  },
  mathFractionOps: {
    title: 'Računanje sa razlomcima',
    text: 'Proširi, skrati i pretvori razlomke, pa ih saberi i oduzmi.',
  },
  mathDecimals: {
    title: 'Decimalni brojevi',
    text: 'Zapiši, pročitaj, poredaj i izračunaj decimalne brojeve.',
  },
  mathVolume: {
    title: 'Kvadar i kocka',
    text: 'Prebroj kockice, izračunaj površinu i zapreminu i pronađi mrežu kocke.',
  },
  langSentenceParts: {
    title: 'Članovi rečenice',
    text: 'Pronađi subjekat, predikat, objekat, atribut i odredbe pomoću pitanja.',
  },
  langCases: {
    title: 'Padeži imenica',
    text: 'Promijeni imenice po padežima i odredi padež u rečenici.',
  },
  langVerbTenses: {
    title: 'Glagolska vremena',
    text: 'Razvrstaj glagole, promijeni vrijeme u rečenici i odredi lice i broj.',
  },
  worldRivers: {
    title: 'Rijeke Bosne i Hercegovine',
    text: 'Razvrstaj rijeke po slivovima, spoji ih sa gradovima i imenuj dijelove rijeke.',
  },
  worldSolarSystem: {
    title: 'Sunčev sistem',
    text: 'Poredaj planete, objasni dan i noć i dopuni rečenice o Zemlji.',
  },
  worldFoodChain: {
    title: 'Lanci ishrane',
    text: 'Složi lance ishrane, razvrstaj živa bića i razmisli šta ih povezuje.',
  },
  ...sport.titles,
  ...musicLab.titles,
  ...artStudio.titles,
  ...digital.titles,
  ...worldPractice.titles,
  ...languagePractice.titles,
  ...mathPractice.titles,
  ...mathThousand.titles,
  ...languageLessonTitles,
};
