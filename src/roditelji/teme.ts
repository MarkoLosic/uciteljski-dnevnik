import type { WorksheetId } from '../games/ids';
import type { Tema } from './types';

const RS_PROGRAM = 'https://rpz-rs.org/np-os-redovna-nastava/';
const RS_2014 =
  'https://www.ossokolac.edu.ba/wp-content/uploads/2014/12/%D0%9D%D0%B0%D1%81%D1%82%D0%B0%D0%B2%D0%BD%D0%B8-%D0%BF%D0%BB%D0%B0%D0%BD-%D0%B8-%D0%BF%D1%80%D0%BE%D0%B3%D1%80%D0%B0%D0%BC-%D0%B7%D0%B0-%D0%BE%D1%81%D0%BD%D0%BE%D0%B2%D0%BD%D1%83-%D1%88%D0%BA%D0%BE%D0%BB%D1%83-2014.pdf';
const KS_MATEMATIKA = 'https://mo.ks.gov.ba/sites/mo.ks.gov.ba/files/2024-08/Matematika.pdf';

const sastavPriprema = (broj: number, rep = `obrada-broja-i-cifre-${broj}-i-sastav-broja-${broj}`) => ({
  naziv: `Sastav broja ${broj}`,
  rs: `1-razred-rs-matematika-${rep}`,
  fbih: `1-razred-fbih-matematika-${rep}`,
});

const SADRZAJ: Tema[] = [
  {
    slug: 'sastav-broja-do-10',
    razred: 1,
    predmet: 'Matematika',
    naslov: 'Kako objasniti djetetu sastav broja do 10',
    kratko: 'Sastav broja do 10',
    opis: 'Kako da djetetu za pet minuta pokažete da je 7 isto što i 5 i 2: šta reći, česta greška i pet zadataka sa rješenjima. Za 1. razred.',
    uci: 'Dijete uči da se svaki broj do 10 može rastaviti na dva manja: 7 je 5 i 2, ali i 4 i 3. Ko to vidi, kasnije lakše sabira i oduzima, jer ne mora svaki put da broji od jedan.',
    program: [
      { naziv: 'Republika Srpska: Nastavni plan i program (2014), 1. razred, „Prirodni brojevi do 10 i 0“, str. 21', url: RS_2014 },
      { naziv: 'Kanton Sarajevo: Kurikulum za matematiku (2024), 1. razred, „rastavom na zbir ili razliku dva broja“, str. 8', url: KS_MATEMATIKA },
    ],
    provjeri: {
      pitanje: 'Stavite na sto 5 dugmadi. Dva poklopite rukom i pitajte: „Bilo ih je pet. Vidiš tri. Koliko ih je pod mojom rukom?“',
      ako: 'Ako dijete odmah kaže dva, probajte isto sa 7 ili 8 dugmadi. Ako pogađa ili broji ispočetka, krenite od objašnjenja ispod.',
    },
    objasni: {
      treba: '7 dugmadi (ili zrna graha) i dvije zdjelice',
      koraci: [
        {
          uradi: 'Izbrojte zajedno 7 dugmadi. Stavite 5 u jednu zdjelicu, a 2 u drugu.',
          reci: 'Imamo sedam dugmadi. Ovdje je pet, a ovdje dva. Znači, sedam je pet i dva.',
        },
        {
          uradi: 'Premjestite jedno dugme iz pune zdjelice u drugu.',
          reci: 'Sad je ovdje četiri, a ovdje tri. Koliko ih je ukupno? Opet sedam. Ništa nismo dodali ni uzeli.',
        },
        {
          uradi: 'Dajte zdjelice djetetu.',
          reci: 'Sad ti nađi još jedan način da rasporediš sedam dugmadi.',
        },
      ],
    },
    crtez: { grupe: [5, 2], opis: '7 je 5 i 2' },
    skola: {
      koraci: [
        'Djeca dijele žetone u dvije kutijice i traže sve parove.',
        'Parove upisuju u „kućicu broja“: na krovu je broj, a u svakom redu dva broja koja ga čine.',
        'Broj 10 pokazuju i prstima: 7 ispruženih i 3 skupljena.',
        'Na kraju par zapišu kao račun: 7 + 3 = 10.',
      ],
    },
    greske: [
      {
        kako: 'Dijete svaki put broji sve ispočetka, od jedan.',
        ispravi: 'To je na početku u redu. Pokažite na jednu zdjelicu i recite: „Ovdje je pet, to već znamo. Nastavi: šest, sedam.“',
      },
      {
        kako: 'Dijete misli da su 4 i 3 i 3 i 4 dva različita broja.',
        ispravi: 'Pred njim zamijenite mjesta zdjelicama i pitajte: „Da li se broj dugmadi promijenio?“',
      },
    ],
    zadaci: [
      { tekst: 'U jednoj zdjelici su 3 dugmeta, a u drugoj 2. Koliko ih je ukupno?', rjesenje: '5' },
      { tekst: '6 je 4 i koliko?', rjesenje: '2' },
      { tekst: 'Nađi tri načina da rastaviš broj 8.', rjesenje: 'Na primjer: 7 i 1, 6 i 2, 5 i 3. Tačno je i 4 i 4.' },
      { tekst: 'U korpi je 9 jabuka. Pet je crvenih, a ostale su zelene. Koliko je zelenih?', rjesenje: '4, jer je 9 isto što i 5 i 4.' },
      {
        tekst: 'Mila i Vuk zajedno imaju 10 kestena. Mila ima 4 više nego Vuk. Koliko ima Mila, a koliko Vuk?',
        rjesenje: 'Mila 7, Vuk 3. Zajedno 10, a razlika je 4.',
      },
    ],
    stani: [
      'Dijete pogađa bilo koji broj, vrpolji se ili se ljuti.',
      'Prošlo je desetak minuta, makar niste stigli do kraja.',
      'Ako ni uz dugmad ne vidi da je pet i dva isto što i sedam, sutra probajte sa brojevima do 5. Ako tako ostane nekoliko dana, javite učitelju šta ste primijetili.',
    ],
    veceras: {
      pitaj: 'Poklopite 2 od 5 dugmadi: „Koliko ih je pod mojom rukom?“',
      pokazi: 'Podijelite 7 dugmadi u dvije zdjelice: 5 i 2. Premjestite jedno.',
      reci: 'Sad je četiri i tri. Opet sedam, jer ništa nismo dodali ni uzeli.',
      zadaci: [
        { tekst: '6 je 4 i koliko?', rjesenje: '2' },
        { tekst: '10 je 7 i koliko?', rjesenje: '3' },
        { tekst: 'Nađi dva načina da rastaviš broj 8.', rjesenje: 'npr. 5 i 3, 6 i 2' },
      ],
    },
    listovi: ['mathHouses', 'mathAdd10'],
    pripreme: [
      sastavPriprema(5),
      sastavPriprema(6),
      sastavPriprema(7),
      sastavPriprema(8),
      sastavPriprema(9),
      sastavPriprema(10, 'obrada-broja-10-pojam-desetice-i-sastav-broja-10'),
    ],
  },
  {
    slug: 'sta-je-mnozenje',
    razred: 3,
    predmet: 'Matematika',
    naslov: 'Kako objasniti djetetu šta je množenje',
    kratko: 'Šta je množenje',
    opis: 'Množenje objašnjeno sa tri tanjira i malo graha: šta reći djetetu, kako se radi u školi, česta greška i pet zadataka sa rješenjima. Za 3. razred.',
    uci: 'Dijete uči da je množenje kraći zapis za sabiranje jednakih brojeva: umjesto 4 + 4 + 4 pišemo 3 · 4. Tablica množenja dolazi poslije, kad mu je ovo jasno.',
    program: [
      { naziv: 'Republika Srpska: Nastavni program za matematiku, 3. razred, „Množenje – zbir jednakih sabiraka“, str. 6', url: RS_PROGRAM },
      { naziv: 'Kanton Sarajevo: Kurikulum za matematiku (2024), 3. razred, „Množenje i dijeljenje do 100“, str. 14', url: KS_MATEMATIKA },
    ],
    provjeri: {
      pitanje: 'Pitajte: „Imamo 3 tanjira i na svakom 4 jagode. Kako bi saznao koliko ih je ukupno?“',
      ako: 'Ako dijete sabere 4 + 4 + 4, već zna ono najvažnije i treba mu samo novi zapis. Ako sabere 3 + 4, krenite od tanjira.',
    },
    objasni: {
      treba: '3 tanjira i 12 zrna graha',
      koraci: [
        {
          uradi: 'Na svaki tanjir stavite po 4 zrna.',
          reci: 'Na svakom tanjiru je isto: po četiri zrna.',
        },
        {
          uradi: 'Pokazujte prstom tanjir po tanjir.',
          reci: 'Četiri, pa još četiri, pa još četiri. To je dvanaest. Četvorku smo uzeli tri puta.',
        },
        {
          uradi: 'Napišite 4 + 4 + 4 = 12, a ispod toga 3 · 4 = 12.',
          reci: 'Ovo znači isto, samo je kraće. Čitamo: tri puta četiri jednako je dvanaest.',
        },
      ],
    },
    crtez: { grupe: [4, 4, 4], opis: '3 · 4 = 12: tri tanjira, na svakom četiri zrna' },
    skola: {
      koraci: [
        'Učitelj pokaže jednake grupe, na primjer 3 tanjira sa po 4 jabuke.',
        'Djeca prvo zapišu zbir: 4 + 4 + 4 = 12.',
        'Zatim isti račun zapišu kraće: 3 · 4 = 12.',
        'Nauče nazive: 3 i 4 su činioci (faktori), a 12 je proizvod.',
      ],
      napomena:
        'Ovdje prvi broj kaže koliko ima grupa, a drugi koliko je u svakoj. Ako je u udžbeniku vašeg djeteta obrnuto, držite se udžbenika. Rezultat je isti.',
    },
    greske: [
      {
        kako: 'Dijete sabere brojeve iz zadatka: 3 i 4 je 7.',
        ispravi: 'Vratite se na tanjire i pitajte: „Koliko je na ovom tanjiru? A na ovom?“ Neka izbroji sva zrna, pa uporedi sa 7.',
      },
      {
        kako: 'Dijete množi i kad grupe nisu jednake.',
        ispravi: 'Sa jednog tanjira sklonite zrno i pitajte: „Da li je sada svuda isto?“ Množimo samo kad je u svakoj grupi jednako.',
      },
    ],
    zadaci: [
      { tekst: 'Zapiši kraće: 5 + 5 + 5.', rjesenje: '3 · 5 = 15' },
      { tekst: 'Na stolu su 4 autića. Svaki ima 4 točka. Koliko je to točkova?', rjesenje: '4 · 4 = 16' },
      { tekst: 'U svakoj od 5 kesa je po 6 jabuka. Koliko je jabuka ukupno?', rjesenje: '5 · 6 = 30' },
      {
        tekst: 'Da li se 3 + 4 + 5 može odmah zapisati kao množenje, kao u prvom zadatku? Zašto?',
        rjesenje: 'Ne, jer sabirci nisu jednaki.',
      },
      {
        tekst: 'Nacrtaj 2 · 5 i 5 · 2. Šta je isto, a šta je drugačije?',
        rjesenje: 'Rezultat je isti, 10. Crtež je drugačiji: dvije grupe po pet i pet grupa po dva.',
      },
    ],
    stani: [
      'Dijete nabraja brojeve bez razmišljanja ili gleda u vas da pogodi odgovor.',
      'Prošlo je desetak minuta, makar niste stigli do kraja.',
      'Ako ni uz tanjire ne vidi jednake grupe, nastavite sutra. Ako tako ostane nekoliko dana, javite učitelju gdje zapinje.',
    ],
    veceras: {
      pitaj: '„3 tanjira, na svakom 4 jagode. Kako bi saznao koliko ih je?“',
      pokazi: 'Na 3 tanjira stavite po 4 zrna graha. Napišite 4 + 4 + 4, pa 3 · 4.',
      reci: 'Četvorku smo uzeli tri puta. To kraće pišemo: tri puta četiri.',
      zadaci: [
        { tekst: 'Zapiši kraće: 5 + 5 + 5.', rjesenje: '3 · 5 = 15' },
        { tekst: '4 autića, svaki ima 4 točka. Koliko točkova?', rjesenje: '4 · 4 = 16' },
        { tekst: 'Nacrtaj 2 · 6 i izračunaj.', rjesenje: 'dvije grupe po 6, ukupno 12' },
      ],
    },
    listovi: ['mathMultiplicationGrid', 'mathMultiply'],
    pripreme: [
      {
        naziv: 'Pojam množenja kao zbira jednakih sabiraka',
        rs: '2-razred-rs-matematika-pojam-mnozenja-kao-zbira-jednakih-sabiraka-znak-cinioci-faktori-i-pr',
        fbih: '2-razred-fbih-matematika-pojam-mnozenja-kao-zbira-jednakih-sabiraka-znak-cinioci-faktori-i-pr',
      },
    ],
  },
  {
    slug: 'dijeljenje-s-ostatkom',
    razred: 4,
    predmet: 'Matematika',
    naslov: 'Kako objasniti djetetu dijeljenje s ostatkom',
    kratko: 'Dijeljenje s ostatkom',
    opis: 'Dijeljenje s ostatkom objašnjeno sa 17 keksa i 5 tanjira: šta reći djetetu, kako se provjerava račun, česta greška i pet zadataka. Za 4. razred.',
    uci: 'Dijete uči šta da radi kad se nešto ne može podijeliti do kraja: 17 keksa na 5 tanjira je po 3, a 2 ostanu. Prije toga treba da zna tablicu množenja.',
    program: [
      { naziv: 'Republika Srpska: Nastavni program za matematiku, 4. razred, „Dijeljenje sa ostatkom“, str. 6', url: RS_PROGRAM },
      { naziv: 'Kanton Sarajevo: Kurikulum za matematiku (2024), 4. razred, „demonstrirati dijeljenje s ostatkom“, str. 17', url: KS_MATEMATIKA },
    ],
    provjeri: {
      pitanje: 'Pitajte: „Koliko je 15 podijeljeno sa 5? A kako znaš?“',
      ako: 'Ako dijete kaže 3 i objasni da je 3 · 5 = 15, spremno je. Ako ne zna, večeras vježbajte tablicu sa 5, a ostatak ostavite za drugi dan.',
    },
    objasni: {
      treba: '17 keksa (ili zrna graha) i 5 tanjira',
      koraci: [
        {
          uradi: 'Dijelite keks po keks, redom na svih 5 tanjira, dok može svima jednako.',
          reci: 'Dijelimo pošteno: svakom tanjiru jednako.',
        },
        {
          uradi: 'Stanite kad u ruci ostanu 2 keksa.',
          reci: 'Na svakom tanjiru su tri. Ostala su dva. Ne mogu na pet tanjira, a da svi dobiju jednako.',
        },
        {
          uradi: 'Napišite 17 : 5 = 3 i ostatak 2.',
          reci: 'Sedamnaest podijeljeno sa pet je tri, a ostatak je dva.',
        },
        {
          uradi: 'Provjerite zajedno: 3 · 5 + 2 = 17.',
          reci: 'Pet tanjira po tri je petnaest, i još dva što su ostala. Sedamnaest, tačno.',
        },
      ],
    },
    crtez: { grupe: [3, 3, 3, 3, 3], ostatak: 2, opis: '17 : 5 = 3 i ostatak 2' },
    skola: {
      koraci: [
        'Za 29 : 4 dijete u tablici traži najveći proizvod sa 4 koji nije veći od 29. To je 7 · 4 = 28.',
        'Količnik je 7. Ostatak je ono što nedostaje do 29: 29 − 28 = 1.',
        'Zapiše: 29 : 4 = 7 i ostatak 1.',
        'Provjeri: 7 · 4 + 1 = 29. Ostatak mora biti manji od broja kojim dijelimo.',
      ],
    },
    greske: [
      {
        kako: 'Ostatak je prevelik: 17 : 5 = 2 i ostatak 7.',
        ispravi: 'Stavite 7 keksa ispred djeteta i pitajte: „Može li svaki tanjir dobiti još po jedan?“ Neka podijeli dalje i samo ispravi račun.',
      },
      {
        kako: 'Dijete zaboravi ostatak i napiše samo 17 : 5 = 3.',
        ispravi: 'Zamolite ga da provjeri: „Tri puta pet je petnaest. Gdje su još dva keksa?“',
      },
    ],
    zadaci: [
      { tekst: '13 : 4', rjesenje: '3 i ostatak 1 (3 · 4 + 1 = 13)' },
      { tekst: 'Tri druga dijele 20 klikera, svakom jednako. Koliko dobije svaki, a koliko ostane?', rjesenje: 'Po 6, a ostanu 2 (6 · 3 + 2 = 20)' },
      { tekst: '38 : 6', rjesenje: '6 i ostatak 2 (6 · 6 + 2 = 38)' },
      { tekst: 'Koji sve ostaci mogu ostati kad dijelimo sa 4?', rjesenje: '0, 1, 2 i 3. Da ostanu 4, svako bi dobio još po jedan.' },
      {
        tekst: 'Na izlet ide 26 djece. U jedan auto stanu 4 djeteta. Koliko auta treba?',
        rjesenje: '7 auta. 26 : 4 = 6 i ostatak 2, a i to dvoje djece mora negdje da sjedne.',
      },
    ],
    stani: [
      'Dijete zapinje na tablici množenja, a ne na ostatku. Tada vježbajte tablicu, a ovo ostavite za drugi dan.',
      'Dijete je umorno ili se ljuti, ili je prošlo desetak minuta.',
      'Ako ni uz tanjire nije jasno zašto nešto ostane, javite učitelju gdje dijete zapinje.',
    ],
    veceras: {
      pitaj: '„Koliko je 15 : 5? Kako znaš?“',
      pokazi: 'Podijelite 17 keksa na 5 tanjira. Na svakom su 3, a ostanu 2.',
      reci: 'Pišemo 17 : 5 = 3 i ostatak 2. Provjera: 3 · 5 + 2 = 17.',
      zadaci: [
        { tekst: '13 : 4', rjesenje: '3 i ostatak 1' },
        { tekst: '20 klikera na 3 druga', rjesenje: 'po 6, ostanu 2' },
        { tekst: '38 : 6', rjesenje: '6 i ostatak 2' },
      ],
    },
    listovi: ['mathRemainders', 'mathDivide'],
    pripreme: [
      {
        naziv: 'Dijeljenje sa ostatkom',
        rs: '3-razred-rs-matematika-dijeljenje-sa-ostatkom-17-5-3-i-ostatak-2-provjera-d-k-dj-r',
        fbih: '3-razred-fbih-matematika-dijeljenje-sa-ostatkom-17-5-3-i-ostatak-2-provjera-d-k-dj-r',
      },
    ],
  },
];

// Račun se ne smije prelomiti u dva reda („7“ pa „· 4 = 28“), zato su razmaci oko znakova neprelomivi.
const bezPreloma = (tekst: string) => tekst.replace(/(\d) ([·:+−=]) (?=\d)/g, '$1\u00a0$2\u00a0');
export const TEME = JSON.parse(bezPreloma(JSON.stringify(SADRZAJ))) as Tema[];

for (const tema of TEME) {
  if (tema.zadaci.length !== 5 || tema.veceras.zadaci.length !== 3) {
    throw new Error(`Tema za roditelje „${tema.kratko}“ mora imati 5 zadataka i 3 za „Pomoć za večeras“`);
  }
}

export const temaPoSlugu = (slug: string | null | undefined) => TEME.find((t) => t.slug === slug);
export const temeZaList = (id: WorksheetId) => TEME.filter((t) => t.listovi.includes(id));
export const temaZaPripremu = (slug: string) => TEME.find((t) => t.pripreme.some((p) => p.rs === slug || p.fbih === slug));
