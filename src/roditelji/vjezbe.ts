import type { WorksheetId } from '../games/ids';
import { TEME } from './teme';

type Kviz = [pitanje: string, odgovori: [string, string, string], tacno: number, trag: string];
type Par = [string, string];
function vjezba(
  slug: string,
  kratko: string,
  list: WorksheetId,
  pitaj: string,
  pokazi: string,
  reci: string,
  greska: string,
  zadaci: [Par, Par, Par],
  kviz: Kviz,
) {
  return {
    slug,
    kratko,
    list,
    greska,
    kviz,
    veceras: { pitaj, pokazi, reci, zadaci: zadaci.map(([tekst, rjesenje]) => ({ tekst, rjesenje })) },
  };
}

// Kućne vježbe nemaju dodijeljen razred ni oznaku službenog programa.
export const matematika = [
  vjezba(
    'tablica',
    'Tablica množenja',
    'mathMultiplicationGrid',
    'Ako jedna rukavica ima pet prstiju, koliko ih imaju tri?',
    'Nacrtajte četiri reda po pet tačaka. Pokrijte jedan red pa ga otkrijte.',
    'Tri petice su 15. Dodamo još pet i dobijemo četiri petice, odnosno 20.',
    'Ako dijete sabira 4 i 5, neka prstom pokaže svaku od četiri grupe po pet.',
    [
      ['2 · 5', '10'],
      ['6 · 5', '30'],
      ['Koliko je 7 · 5 ako je 6 · 5 = 30?', '35, dodaj još 5.'],
    ],
    ['Koliko je osam petica?', ['35', '40', '45'], 1, 'Sedam petica je 35. Dodaj još jednu peticu.'],
  ),
  vjezba(
    'prelaz',
    'Oduzimanje preko desetice',
    'mathAddSub20',
    'Koliko treba oduzeti od 13 da ostane 10?',
    'Od 13 zrna sklonite prvo 3, pa još 2. Pitajte koliko ste ukupno sklonili.',
    'Pet smo rastavili na tri i dva. Od 13 do 10 idemo tri koraka, pa još dva do 8.',
    'Ako dijete nakon 3 oduzme svih 5, odvojite unaprijed pet zrna koja treba skloniti.',
    [
      ['12 − 4', '8'],
      ['15 − 7', '8'],
      ['Od 14 jabuka pojeli smo 6. Koliko je ostalo?', '8'],
    ],
    ['Koliko je 16 − 9?', ['6', '8', '7'], 2, 'Do 10 oduzmi 6. Od devet su ostala još tri koraka.'],
  ),
  vjezba(
    'pisano-dijeljenje',
    'Pisano dijeljenje',
    'mathDivide',
    'Kako bi podijelio 84 štapića u tri jednake grupe?',
    'Nacrtajte 8 desetica i 4 jedinice. Podijelite po 2 desetice. Dvije preostale zamijenite za 20 jedinica.',
    'Pišemo 2 na mjesto desetica. Sada dijelimo 24 jedinice na tri dijela. Pišemo 8 uz 2. Provjera je 28 · 3 = 84.',
    'Ako dijete zaboravi ostatak, zaokružite nepodijeljene desetice prije spuštanja sljedeće cifre.',
    [
      ['63 : 3', '21'],
      ['72 : 3', '24'],
      ['Kako provjeriti 96 : 4?', '24 · 4 = 96'],
    ],
    [
      'Koliko je 75 : 3?',
      ['25', '23', '35'],
      0,
      'Poslije podjele šest desetica ostaje još jedna desetica i pet jedinica.',
    ],
  ),
  vjezba(
    'sat',
    'Gledanje na sat',
    'timeClockRead',
    'Gdje stoji velika kazaljka kada je tačno tri sata?',
    'Na papiru nacrtajte sat. Postavite dvije olovke kao kazaljke za 3:00 pa pokažite 3:30. Pomjerite i kratku kazaljku.',
    'Velika kazaljka broji minute. Do šestice pređe šest puta po pet minuta. Mala je sada na pola puta do četiri.',
    'Ako dijete pročita 3:06, brojite po pet od broja 1 do broja 6.',
    [
      ['Koliko minuta ima sat?', '60'],
      ['Gdje je velika kazaljka u 5:15?', 'Na 3.'],
      ['Koliko je pola osam?', '7:30'],
    ],
    ['Koliko minuta pokazuje velika kazaljka na 9?', ['9', '45', '50'], 1, 'Broji devet puta po pet.'],
  ),
  vjezba(
    'tekstualni',
    'Tekstualni zadaci',
    'mathWordProblems',
    'Mila ima 8 klikera. Vuk ima 3 više. Šta treba saznati da bismo znali koliko ima Vuk?',
    'Nacrtajte dva jednaka reda po osam kružića. Vuku dodajte tri.',
    'Prvo reci čiji broj tražimo. Pokaži duži red i objasni zašto je duži.',
    'Riječ „više“ može navesti na pogrešan račun. Pitajte čijih je klikera manje prije izbora znaka.',
    [
      ['Koliko ima Vuk?', '11'],
      ['Koliko imaju zajedno?', '19'],
      ['Vuk ima 11, tri više od Mile. Koliko ima Mila?', '8'],
    ],
    [
      'Ana ima 9 bojica, dvije manje od Ive. Koliko ima Iva?',
      ['7', '9', '11'],
      2,
      'Iva ima duži red. Dodaj dvije bojice na Anin red.',
    ],
  ),
];
export const jezik = [
  vjezba(
    'slogovi',
    'Spajanje slova u riječ',
    'langSyllables',
    'Koji glas čuješ na početku riječi mama?',
    'Napišite M i A na kartice. Primaknite ih dok izgovarate glasove spojeno. Dodajte još jedan par.',
    'Slušaj kako glasovi klize jedan u drugi. Mmm-a, ma. Dva puta ma daje mama.',
    'Ako dijete izgovara nazive slova, pokažite glas m bez dodatnog samoglasnika.',
    [
      ['Spoji s i a.', 'sa'],
      ['Spoji ma i ma.', 'mama'],
      ['Pročitaj vo i da zajedno.', 'voda'],
    ],
    [
      'Koji slog nedostaje u ri__ da dobijemo riječ riba?',
      ['ba', 'ma', 'pa'],
      0,
      'Izgovori riječ polako i poslušaj njen kraj.',
    ],
  ),
  vjezba(
    'razumijevanje',
    'Razumijevanje pročitanog',
    'langReading',
    'Pročitajte zajedno. „Lea je vidjela tamne oblake. U torbu je stavila kišobran.“ Šta je Lea ponijela?',
    'Pokrijte drugu rečenicu. Neka dijete predvidi šta će se dogoditi i objasni zašto.',
    'Pokaži mi riječ koja ti govori kakvo je vrijeme. Šta možemo zaključiti, a šta sigurno znamo?',
    'Ako dijete kaže da je kiša već padala, zajedno potražite rečenicu koja to potvrđuje.',
    [
      ['Ko je gledao oblake?', 'Lea.'],
      ['Gdje je kišobran?', 'U torbi.'],
      ['Zašto ga je ponijela?', 'Vjerovatno je očekivala kišu.'],
    ],
    [
      'Šta sigurno znamo?',
      ['Padala je kiša.', 'Lea je nosila torbu u školu.', 'Oblaci su bili tamni.'],
      2,
      'Vrati se na prvu rečenicu.',
    ],
  ),
  vjezba(
    'diktat',
    'Diktat bez žurbe',
    'langCapitalMarks',
    'Šta označava početak rečenice, a šta njen kraj?',
    'Pročitajte „Mila hrani mačku.“ Dijete neka ponovi rečenicu, napiše je i tek onda uporedi s vašim zapisom.',
    'Provjerimo prvo veliko slovo, zatim razmake i na kraju znak. Koji dio želiš samostalno popraviti?',
    'Ako se dijete izgubi, ponovite cijelu kratku rečenicu umjesto slovkanja.',
    [
      ['Ispravi „ana trči.“', 'Ana trči.'],
      ['Dopuni „Gdje je pas“', 'Gdje je pas?'],
      ['Zapiši po diktatu „Moj brat je Luka.“', 'Moj brat je Luka.'],
    ],
    [
      'Koja je rečenica pravilno napisana?',
      ['Gdje je Ana.', 'Gdje je Ana?', 'gdje je Ana?'],
      1,
      'Pogledaj početno slovo i znak za pitanje.',
    ],
  ),
  vjezba(
    'sastav',
    'Prvi sastav',
    'langStoryPlan',
    'Koji događaj iz današnjeg dana bi vrijedilo prepričati?',
    'Presavijte papir na tri dijela. Neka dijete nacrta početak, najvažniji trenutak i kraj.',
    'Zamisli da nisam bio tamo. Gdje se sve dogodilo? Šta te iznenadilo? Kako se završilo?',
    'Ako dijete nabraja nepovezane događaje, vratite se na jednu sliku i pitajte šta se tada promijenilo.',
    [
      ['Predstavi mjesto i lik.', 'Na primjer, Ena je bila u parku.'],
      ['Dodaj iznenađenje.', 'Iza klupe je čula mjaukanje.'],
      ['Kako se priča završila?', 'Našla je mače i pozvala mamu.'],
    ],
    [
      'Koji naslov odgovara priči iz primjera?',
      ['Mače iza klupe', 'Izlet na more', 'Snježni dan'],
      0,
      'Šta je Ena pronašla?',
    ],
  ),
  vjezba(
    'pisanje',
    'Pisanje slova',
    'langWrittenLatin',
    'Koje slovo iz svog imena želiš danas vježbati?',
    'Uzmite školsku svesku kao uzor. Prstom pratite slovo, nacrtajte ga u vazduhu, pa napišite tri puta na papiru.',
    'Pokaži gdje olovka kreće i gdje staje. Izaberi slovo koje najviše liči na uzor i reci zašto.',
    'Ako dijete mijenja smjer, označite početak tačkom. Ponovite pokret polako prije novog pokušaja.',
    [
      ['Nađi prvo slovo u riječi sunce.', 's'],
      ['Napiši ga veliko.', 'S'],
      ['Prepiši riječ i provjeri redoslijed.', 'sunce'],
    ],
    [
      'Koja riječ počinje istim glasom kao sunce?',
      ['more', 'sat', 'list'],
      1,
      'Izgovori početak svake riječi malo duže.',
    ],
  ),
];
const kvizovi: Record<string, Kviz> = {
  'sastav-broja-do-10': [
    'Koliko nedostaje do 10 ako imaš 6?',
    ['3', '4', '5'],
    1,
    'Broji od šest do deset na prste.',
  ],
  'sta-je-mnozenje': ['Koliko su tri grupe po četiri?', ['7', '16', '12'], 2, 'Saberi 4 + 4 + 4.'],
  'dijeljenje-s-ostatkom': [
    'Koliki je ostatak kada 14 podijeliš sa 4?',
    ['2', '3', '4'],
    0,
    'Tri puta četiri je dvanaest. Koliko je ostalo?',
  ],
};
export const vjezbe = [...matematika, ...jezik];
export const izborTema: (ReturnType<typeof vjezba> & { razred?: number })[] = [
  ...TEME.map((t) => ({ ...t, list: t.listovi[0], greska: t.greske[0].ispravi, kviz: kvizovi[t.slug] })),
  ...vjezbe,
];
