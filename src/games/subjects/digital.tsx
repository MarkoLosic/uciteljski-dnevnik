// Vježbe se mogu odigrati na papiru prije rada za računarom.
import { BookOpen, Bot, Camera, Clock, FileText, Flag, Headphones, Keyboard, Mail, Map, Mic, Mouse, Paintbrush, Pencil, Printer, Smartphone, Tablet, Trash2, Tv } from 'lucide-react';
import { DIGITAL_IDS, type DigitalId } from '../ids';
import { Cell, Grid, GUIDE, INK, MUTED, Pic, Rules, Txt } from '../sheetParts';
import { decide, match, note, pictures } from './activityParts';
import { solutions, worksheet, type Section, type Sections } from './practiceParts';

export const mazes = {
  first: ['##...F', '...###', '.#..##', '.##.##', 'R.#.##'],
  second: ['R..#..', '##.#.#', '...#.#', '.#...F', '.##.##'],
  repair: ['######', '###..F', '###.##', '#R..##', '######'],
  stairs: ['####F#', '###..#', '##..##', '#..###', 'R.####'],
} as const;

// Crna polja su zidovi. Za svaki lavirint test prelazi put iz ključa do zastavice.
function maze(heading: string, grid: readonly string[], hints: string[], answer: string): Section {
  const side = 32;
  return {
    heading, items: [answer], cols: 1,
    drawing: <>
      {grid.map((row, r) => [...row].map((cell, c) => (
        <g key={r + '-' + c} transform={`translate(${6 + c * side} ${6 + r * side})`}>
          <rect width={side} height={side} fill={cell === '#' ? INK : '#fff'} stroke={MUTED} />
          {cell === 'R' && <Pic Icon={Bot} size={25} x={16} y={16} />}
          {cell === 'F' && <Pic Icon={Flag} size={22} x={16} y={16} />}
        </g>
      )))}
      {hints.map((hint, i) => <Txt key={i} x={283} y={20 + i * 28} size={15}>{hint}</Txt>)}
      <Rules x1={283} x2={595} y={118} n={2} gap={40} />
    </>,
  };
}

// Tri kartice za slaganje programa ili plana rada. Redoslijed se dobije iz permutacije.
function order(heading: string, steps: [string, string, string], positions: [number, number, number]): Section {
  return {
    heading, items: [steps.join(' → '), 'Brojevi odozgo prema dolje – ' + positions.join(', ') + '.'], cols: 1,
    drawing: positions.map((n, i) => <g key={n} transform={`translate(6 ${6 + i * 56})`}>
      <Cell x={0} y={0} w={42} h={42} r={9} />
      <rect x={56} width={528} height={42} rx={8} fill="#eff3f6" />
      <Txt x={70} y={21} size={15}>{steps[n - 1]}</Txt>
    </g>),
  };
}

function program(heading: string, code: string[], prompts: string[], answer: string): Section {
  return {
    heading, cols: 1, items: [answer],
    drawing: <>
      {code.map((block, i) => <g key={i} transform={`translate(${block.startsWith(' ') ? 24 : 6} ${6 + i * 41})`}>
        <path d="M0 0h23l6 5h20l6-5h207v37H55l-6 5H29l-6-5H0Z" fill={i === 0 ? GUIDE : '#fff'} stroke={INK} strokeWidth={1.3} />
        <Txt x={10} y={20} size={14} weight={600}>{block.trim()}</Txt>
      </g>)}
      {prompts.map((line, i) => <Txt key={i} x={301} y={19 + i * 24} size={14.5}>{line}</Txt>)}
      <Rules x1={301} x2={592} y={107} n={3} gap={27} />
    </>,
  };
}

function frames(heading: string, labels: string[], answer: string): Section {
  const w = 588 / labels.length;
  return {
    heading, items: [answer], cols: 1,
    drawing: labels.map((label, i) => <g key={label} transform={`translate(${8 + w * i} 5)`}>
      <Cell x={0} y={0} w={w - 8} h={160} />
      <Txt x={(w - 8) / 2} y={19} size={14} weight={700} anchor="middle">{label}</Txt>
      <path d={`M0 35h${w - 8}`} stroke={MUTED} />
    </g>),
  };
}

// Provjere imaju po dva nezavisna odgovora ili dva kriterija u svakoj cjelini.
const sheets: Record<DigitalId, () => Sections> = {
  digitalDevices: () => [
    pictures('Zaokruži digitalni uređaj kojim možeš snimiti glas.', [
      [BookOpen, 'knjiga'], [Tablet, 'tablet'], [Pencil, 'olovka'],
    ], 'Tablet s mikrofonom.'),
    match('Spoji opremu i zadatak.', [
      ['mikrofon', 'snimam glas'], ['slušalice', 'slušam priču'], ['tastatura', 'pišem naslov'],
    ]),
    note('Nacrtaj uređaj koji ti pomaže u školi.', ['Dodaj strelicu do dijela koji koristiš i napiši čemu služi.'],
      'Primjer je tablet sa strelicom do ekrana. Na njemu čitam i biram sliku dodirom.', true),
  ],
  digitalJobs: () => [
    pictures('Koji uređaj fotograf koristi da snimi portret?', [
      [Printer, 'štampač'], [Camera, 'fotoaparat'], [Mouse, 'miš'],
    ], 'Fotoaparat.'),
    match('Pronađi alat za svaki posao.', [
      ['vozač traži put', 'navigacija'], ['prodavač sabira cijene', 'kasa'], ['učitelj prikazuje film', 'projektor'],
    ]),
    note('Smisli zagonetku o jednom uređaju.', ['Napiši šta radi i ko ga koristi. Sakrij naziv dok drugi pogađaju.'],
      'Primjer je „Ostavljam slova na papiru. Učitelj me koristi za radne listove.“ Odgovor je štampač.'),
  ],
  digitalBooks: () => [
    pictures('Na čemu možeš pokrenuti snimak iz digitalnog udžbenika?', [
      [Map, 'karta na papiru'], [BookOpen, 'štampana knjiga'], [Tablet, 'tablet'],
    ], 'Na tabletu.'),
    decide('Zaokruži DA ili NE za svaku tvrdnju.', [
      ['Obje vrste knjiga mogu imati slike.', true], ['Papirnoj knjizi treba baterija.', false], ['Na tabletu mogu nacrtati lik iz priče.', true],
    ]),
    note('Osmisli digitalnu stranicu o šumi.', ['Nacrtaj jednu životinju i dugme za slušanje. Koji zvuk se čuje?'],
      'Primjer je ptica kraj dugmeta sa znakom zvučnika. Dodirom se čuje cvrkut.', true),
  ],
  digitalMessage: () => [
    pictures('Zaokruži simbol za elektronsku poštu.', [
      [Clock, 'sat'], [Mail, 'koverta'], [Camera, 'kamera'],
    ], 'Koverta.'),
    match('Spoji namjeru i način komunikacije.', [
      ['čuti glas odmah', 'telefonski poziv'], ['poslati list papira', 'pismo poštom'], ['vidjeti lice uživo', 'video-poziv'],
    ]),
    note('Pitaj učiteljicu kako naći podatke o hrani ježa.', ['Počni pozdravom. Predloži dvije riječi za pretragu.'],
      'Primjer je „Dobar dan! Da li da zajedno potražimo riječi jež i ishrana?“'),
  ],
  digitalTime: () => [
    pictures('Šta možeš koristiti da označiš početak pauze?', [
      [Clock, 'sat s alarmom'], [Mouse, 'miš'], [Headphones, 'slušalice'],
    ], 'Sat s alarmom.'),
    order('Upiši 1, 2 i 3. Poslije zadatka napravi pauzu.', [
      'Pripremam sto i pribor za rad.', 'Rješavam zadatak na uređaju.', 'Odlažem uređaj i igram se loptom.',
    ], [2, 3, 1]),
    frames('Nacrtaj svoj raspored. Dodaj vrijeme početka ako znaš.', ['Prije rada', 'Za vrijeme rada', 'Pauza'],
      'Primjer je 10.00 – pripremam sto, 10.05 – crtam na tabletu, 10.15 – igram se u dvorištu. Prihvatiti i crteže.'),
  ],
  digitalPrivacy: () => [
    pictures('Koji podatak iz priče robot ne treba slati neznancu?', [
      [Pencil, 'boja olovke'], [BookOpen, 'naslov bajke'], [Map, 'kućna adresa'],
    ], 'Kućnu adresu. Ne šalje je nepoznatoj osobi.'),
    decide('Pomažeš robotu. Je li ovo dobar izbor? Označi DA ili NE.', [
      ['Nepoznatoj osobi šalje broj telefona.', false], ['Traži dozvolu prije dijeljenja tuđe slike.', true], ['Pokazuje čudnu poruku roditelju.', true],
    ]),
    note('Kako bi robot zatražio pomoć?', ['Dobio je poruku „Pošalji adresu da dobiješ poklon!“', 'Napiši šta bi robot rekao odrasloj osobi kojoj vjeruje.'],
      'Primjer je „Neko traži moju adresu. Nisam odgovorio. Možemo li zajedno pogledati poruku?“'),
  ],
  digitalMaze: () => [
    maze('Pronađi put do zastavice. Crna polja su zidovi.', mazes.first, ['Idi samo po bijelim poljima.', 'Koristi ↑ ↓ ← → bez dijagonala.', 'Nacrtaj put i zapiši strelice.'], '↑ ↑ ↑ → → ↑ → → →'),
    maze('U novom lavirintu pronađi najkraći put.', mazes.second, ['Počni kod robota.', 'Koliko je koraka potrebno?', 'Zapiši strelice pa broj koraka.'], '→ → ↓ ↓ ↓ → → →. Ukupno 8 koraka.'),
    note('Zamijeni uloge s drugim učenikom.', ['Kako se iz drugog lavirinta vraćaš od zastavice do robota?', 'Prati isti put unazad. Napiši suprotne strelice obrnutim redom.'],
      '← ← ← ↑ ↑ ↑ ← ←. Povratak ima isti broj koraka.'),
  ],
  digitalCheck2: () => [
    note('Odaberi dva alata. Svaki tačan izbor nosi jedan bod.', ['Na raspolaganju su mikrofon, štampač i miš.', 'Čime snimaš glas? Čime prenosiš crtež na papir?'],
      'Glas snimam mikrofonom (1 bod). Crtež na papir prenosim štampačem (1 bod).'),
    note('Kako štitiš podatke izmišljenog lika?', ['Nepoznata osoba pita gdje lik stanuje.', 'Šta ne treba poslati? Kome može pokazati poruku?'],
      'Ne šalje adresu (1 bod). Poruku pokazuje odrasloj osobi kojoj vjeruje (1 bod).'),
    maze('Precrtaj pogrešnu strelicu i iznad nje upiši ispravnu.', mazes.repair, ['Crna polja su zidovi.', '→   →   ↓   ↑   →   →', 'Prepiši ispravan niz.'], '→ → ↑ ↑ → →. Treća strelica je pogrešna (1 bod). Umjesto ↓ treba ↑ (1 bod).'),
  ],
  digitalClass: () => [
    order('Označi korake brojevima od 1 do 3.', [
      'Čitam uputstvo uz zadatak.', 'Biram i prilažem traženi rad.', 'Predajem rad i provjeravam potvrdu.',
    ], [3, 1, 2]),
    pictures('Zadatak traži fotografiju lista drveta. Šta ćeš priložiti?', [
      [Mic, 'glas.mp3'], [Camera, 'list.jpg'], [FileText, 'pjesma.txt'],
    ], 'Datoteku list.jpg, nakon što provjerim da se na fotografiji vidi list drveta.'),
    note('Primijeti šta nedostaje.', ['Uz rad piše „Nacrt“. Nema potvrde o predaji.', 'Šta prvo provjeravaš i kome se obraćaš ako ne uspiješ?'],
      'Provjeravam prilog i da li je rad predat. Ako ne mogu završiti predaju, pitam učitelja.'),
  ],
  digitalDrawing: () => [
    pictures('Odaberi alat za slikanje širokih poteza.', [
      [Paintbrush, 'četkica'], [Keyboard, 'tastatura'], [Trash2, 'korpa'],
    ], 'Četkica.'),
    frames('Nacrtaj ikonu sunca pa promijeni samo oblik zraka.', ['Prvi crtež', 'Drugi crtež'],
      'Krug je na istom mjestu, a ravne zrake u drugom crtežu mogu postati valovite.'),
    note('Sačuvaj obje verzije crteža.', ['Prvi crtež se zove sunce1.png. Kako ćeš nazvati drugi?', 'Kako čuvaš izmjenu bez gubitka prvog crteža?'],
      'Primjer je sunce2.png. Biram čuvanje pod novim nazivom ili pravim kopiju prije izmjene.'),
  ],
  digitalFrames: () => [
    frames('Nacrtaj istu kosinu u sva polja. Lopta se spušta niz nju.', ['1. Vrh', '2. Spust', '3. Niže', '4. Dno'],
      'Kosina miruje. Središte lopte je u svakom sljedećem kadru malo niže, uz istu kosinu.'),
    decide('Označi DA ili NE za prikazani pokret.', [
      ['Lopta mora promijeniti boju.', false], ['Redoslijed kadrova mijenja smjer kretanja.', true], ['Pozadina može ostati ista.', true],
    ]),
    note('Produži posljednji trenutak.', ['Svaki kadar traje jednako dugo. Kako bi bez novog crteža', 'prikazao da lopta još malo miruje na dnu?'],
      'Ponovim posljednji kadar s loptom na dnu.'),
  ],
  digitalConnect: () => [
    pictures('Koji uređaj prima tvoj glas pri snimanju poruke?', [
      [Mic, 'mikrofon'], [Printer, 'štampač'], [Tv, 'televizor'],
    ], 'Mikrofon.'),
    order('Brojevima od 1 do 3 označi put snimka.', [
      'Mikrofon prima glas.', 'Tablet čuva snimak glasa.', 'Slušalice prenose zvuk sa snimka do uha.',
    ], [2, 1, 3]),
    decide('Označi DA ili NE.', [
      ['Slušalice se mogu spojiti kablom.', true], ['Svaka veza uređaja zahtijeva internet.', false], ['Isti snimak mogu pustiti više puta.', true],
    ]),
  ],
  digitalPasswords: () => [
    note('Razlikuj nadimak i lozinku.', ['Lik Pčelica ima javni nadimak i tajnu lozinku za ulazak.', 'Koji podatak smije biti prikazan pored njenog crteža?'],
      'Javni nadimak Pčelica. Lozinka se ne prikazuje.'),
    decide('Kako Pčelica postupa? Označi DA ili NE za dobar izbor.', [
      ['Dijeli lozinku u grupnom razgovoru.', false], ['Odbija dati lozinku za nagradu u igri.', true], ['Po završetku se odjavljuje s naloga.', true],
    ]),
    note('Pomozi Pčelici da završi rad u učionici.', ['Svoj crtež još nije sačuvala. Uskoro dolazi drugi učenik.', 'Šta treba uraditi prije nego što prepusti uređaj?'],
      'Prvo sačuva crtež. Potom se odjavi i provjeri da njen nalog više nije otvoren.'),
  ],
  digitalWaste: () => [
    pictures('Šta od ovoga postaje elektronski otpad kad se odbaci?', [
      [Pencil, 'olovka'], [Smartphone, 'telefon'], [BookOpen, 'knjiga'],
    ], 'Telefon.'),
    match('Poveži predmet i mogući sljedeći korak odrasle osobe.', [
      ['ispravan višak', 'pokloniti za korišćenje'], ['uređaj s kvarom', 'pitati servis za popravku'], ['uređaj za otpis', 'predati na mjesto za otpad'],
    ]),
    note('Nacrtaj znak za razredni plakat.', ['Prikaži stari telefon i poruku o posebnom prikupljanju.', 'Radi samo na papiru.'],
      'Na primjer crtež telefona i natpis „Odrasli predaju stare telefone na mjesto za elektronski otpad.“', true),
  ],
  digitalLoops: () => [
    maze('Robot ide uz stepenice. Crna polja su zidovi.', mazes.stairs, ['Koristi samo → i ↑.', 'Zapiši sve korake pa zaokruži', 'najkraći dio koji se ponavlja.'], '→ ↑ → ↑ → ↑ → ↑. Par → ↑ ponavlja se četiri puta.'),
    program('Pročitaj petlju i ispiši korake bez skraćivanja.', ['Ponovi 3 puta', ' Pomjeri se desno', ' Pomjeri se gore'],
      ['Koliko je pomjeranja u krugu?', 'Koliko ih je ukupno?', 'Napiši niz strelica.'], 'Dva pomjeranja u jednom krugu, ukupno šest. → ↑ → ↑ → ↑'),
    note('Ispravi broj ponavljanja.', ['Robot treba stići do zastavice iz prvog zadatka.', 'U petlji iz drugog zadatka promijeni samo jedan broj.'],
      'Broj 3 zamijenim brojem 4. Četiri para daju osam koraka.'),
  ],
  digitalScratch: () => [
    order('Upiši 1, 2 i 3. Lik treba ići udesno nakon klika na zastavicu.', [
      'Kada je kliknuta zelena zastavica', 'Usmjeri se u smjeru 90° (desno)', 'Idi 10 koraka',
    ], [3, 1, 2]),
    program('Dodaj drugi niz blokova za upravljanje tipkom.', ['Kada pritisnem razmaknicu', 'Promijeni x za 10'],
      ['Lik kreće iz x = 0.', 'Koji je x nakon jednog, dva', 'i tri pritiska razmaknice?'], 'Nakon pritisaka x je redom 10, 20 i 30. Svaki pritisak pomjera lik udesno.'),
    note('U Scratchu isprobaj novi smjer ili ga prikaži strelicom.', ['Umjesto 10 stavi −10 u blok za promjenu x.', 'Iz sredine pozornice pritisni razmaknicu dvaput. Šta se desi?'],
      'Lik se pomjera ulijevo. Od x = 0 stiže do x = −20.'),
  ],
  digitalCheck3: () => [
    note('Učionica priprema glasovnu poruku.', ['Ponuđeni su miš, mikrofon i slušalice. Napiši čime snimaš', 'glas i čime slušaš snimak bez ometanja ostalih.'],
      'Mikrofon za snimanje (1 bod). Slušalice za slušanje (1 bod).'),
    note('U grupi je neko pogriješio u zadatku.', ['Napiši pristojnu poruku koja nudi pomoć.', 'Navedi jedan podatak koji ne treba slati u grupu.'],
      'Primjer je „Hoćemo li zajedno provjeriti drugi korak?“ (1 bod). Ne dijelim lozinku ili adresu (1 bod).'),
    program('Izvrši naredbe na papiru.', ['Ponovi 3 puta', ' Nacrtaj krug', ' Nacrtaj kvadrat'],
      ['Napiši koliko ima krugova', 'i koliko je svih oblika zajedno.'], 'Tri kruga (1 bod). Ukupno šest oblika (1 bod).'),
  ],
  digitalText: () => [
    match('Spoji tipku i promjenu u tekstu.', [
      ['Enter', 'novi odlomak'], ['razmaknica', 'razmak između riječi'], ['Backspace', 'briše znak lijevo'],
    ]),
    note('Prepiši vijest. Popravi razmake i veliko slovo.', ['utorak je danza čitanje .U školu dolazi pisac.', 'Napiši prvu rečenicu u jedan, a drugu u novi red.'],
      'Utorak je dan za čitanje. U školu dolazi pisac. Druga rečenica počinje u novom redu.'),
    note('Imenuj i sačuvaj uređeni dokument.', ['Predloži naslov za čitaoce i kratak naziv datoteke.', 'Šta bi provjerio nakon ponovnog otvaranja?'],
      'Primjer naslova je „Pisac u našoj školi“, a datoteke pisac.docx. Provjeravam da su ispravke sačuvane.'),
  ],
  digitalCaption: () => [
    pictures('Izaberi sliku za obavještenje o radionici slikanja.', [
      [Keyboard, 'tastatura'], [Paintbrush, 'četkica'], [Mic, 'mikrofon'],
    ], 'Četkica najjasnije pokazuje čime se radi na radionici.'),
    frames('Skiciraj poziv. Dodaj naslov i sliku četkice u oba okvira.', ['Naslov na slici', 'Naslov iznad slike'],
      'Naslov „Radionica slikanja“ na praznom dijelu slike u prvom okviru, u drugom iznad slike. Važni detalji ostaju vidljivi.'),
    note('Napiši opis za dokument i predloži mjesto slike.', ['Radionica je u petak u 10 sati u učionici.', 'Dodaj opis ispod slike. Kako izbjegavaš prekrivanje teksta?'],
      '„Radionica slikanja, petak u 10 sati u učionici.“ Sliku stavljam u poseban red iznad opisa i prilagođavam joj veličinu.'),
  ],
  digitalSearch: () => [
    note('Izdvoji tri riječi koje najbolje opisuju pitanje.', ['Kako lastavica gradi gnijezdo?', 'Odaberi među riječima kako, gradi, ptica, gnijezdo, lastavica.'],
      'Lastavica, gradi, gnijezdo. Prihvatiti i isti izbor drugim redom.'),
    note('Koji naslov najviše obećava? Objasni izbor.', ['A. Lastavice u letu     B. Gradnja gnijezda lastavice', 'C. Gnijezda roda na krovu'],
      'B govori i o pravoj ptici i o gradnji. A ne spominje gradnju, a C govori o drugoj ptici.'),
    note('Suzi pretragu na slike materijala za gradnju.', ['Prethodni upit bio je „lastavica gnijezdo“.', 'Dodaj riječi za vrstu prikaza i ono što želiš vidjeti.'],
      'Primjer upita je „lastavica gnijezdo materijal fotografija“. Provjerim opis slike i izvor.'),
  ],
  digitalFootprint: () => [
    note('Na slici se vidi više nego što želiš pokazati.', ['Ema želi podijeliti crtež svog druga. Uz crtež je papirić', 's adresom. Navedi dvije stvari koje mora prvo riješiti.'],
      'Pita autora za dozvolu i uklanja adresu iz prikaza. Bez dozvole ne dijeli crtež.'),
    decide('Zaokruži DA ili NE.', [
      ['Objavu neko može sačuvati kao sliku.', true], ['Brisanje objave uklanja sve tuđe kopije.', false], ['Prije slanja provjeravam ko vidi poruku.', true],
    ]),
    note('Predloži obazriv način da pokažeš svoj rad.', ['Razred želi vidjeti tvoj crtež, ali ne želiš javnu objavu.', 'Napiši prijedlog i objasni zašto ti odgovara.'],
      'Primjer je pokazati papir u učionici. Tako crtež mogu vidjeti prisutni bez javnog dijeljenja.'),
  ],
  digitalRatings: () => [
    note('Pročitaj oznake uzrasta. PEGI 7 znači od sedam godina.', ['Zamišljene igre su Most (PEGI 7), Oblak (PEGI 3) i Put (PEGI 12).', 'Koje oznake odgovaraju grupi djece od devet godina?'],
      'Po oznaci uzrasta odgovaraju Most i Oblak. Put je označen za uzrast od 12 godina.'),
    decide('Označi DA ili NE.', [
      ['Veći broj uvijek znači težu igru.', false], ['Oznaka se odnosi na prikladnost sadržaja.', true], ['Prije izbora mogu pitati odraslu osobu.', true],
    ]),
    note('Objasni zašto je važno ko je najmlađi u grupi.', ['Grupi se pridružuje dijete od šest godina.', 'Koja od ponuđenih igara odgovara svima po oznaci?'],
      'Oblak nosi oznaku PEGI 3. Šest godina je manje od sedam i dvanaest pa preostale dvije oznake ne odgovaraju cijeloj grupi.'),
  ],
  digitalSupport: () => [
    note('Prepoznaj problem u izmišljenom razgovoru.', ['Nekoliko dana grupa šalje uvredljive poruke o jednom liku.', 'Lik je zamolio da prestanu. Koji detalji traže reakciju?'],
      'Uvrede se ponavljaju i nastavljaju se uprkos molbi. Pomoć se može tražiti već pri prvoj uvredi.'),
    decide('Pomaže li ovaj postupak? Zaokruži DA ili NE.', [
      ['Prosljeđujem uvredu drugoj grupi.', false], ['Tražim pomoć odrasle osobe kojoj vjerujem.', true], ['Privatno nudim podršku tom djetetu.', true],
    ]),
    note('Napiši dvije kratke poruke bez imena.', ['Prvom pokaži djetetu da nije samo.', 'Drugom zatraži pomoć odrasle osobe bez ponavljanja uvrede.'],
      '„Uz tebe sam. Možemo zajedno po pomoć.“ i „U grupi se ponavljaju uvrede. Možemo li razgovarati nasamo?“'),
  ],
  digitalSquare: () => [
    program('Prati petlju u Scratchu. Lik na početku gleda desno.', ['Ponovi 4 puta', ' Idi 30 koraka', ' Okreni se udesno za 90°'],
      ['Povuci liniju za svaki pomak.', 'Nacrtaj putanju s početkom', 'u gornjem lijevom uglu.'], 'Kvadrat. Lik ide desno, dolje, lijevo i gore. Na kraju je na početku i gleda desno.'),
    note('Prebroj pomake i okrete.', ['Koliko koraka lik ukupno pređe? Koliko puta se okrene?', 'Računaj i završni okret.'],
      'Četiri puta po 30 je 120 koraka. Lik se okrene četiri puta.'),
    note('Promijeni samo dužinu stranice.', ['Novi kvadrat treba imati dvostruko duže stranice.', 'Napiši izmijenjeni blok i objasni šta ostaje isto.'],
      '„Idi 60 koraka“. Ostaju četiri ponavljanja i okret udesno za 90°. Za probu u Scratchu poslije pomaka dodaj kratku pauzu.'),
  ],
  digitalBranch: () => [
    program('Prati grananje u Scratchu. Svaki put izaberi jednu granu.', ['Ako je broj bodova > 5', ' Reci „Dalje“', 'Inače', ' Reci „Pokušaj ponovo“'],
      ['Koju poruku vidi igrač', 'sa 4, sa 5 i sa 6 bodova?', 'Odgovori redom.'], '4 – Pokušaj ponovo. 5 – Pokušaj ponovo. 6 – Dalje.'),
    note('Pomjeri granicu za jedan bod.', ['Igrač sa 5 bodova sada treba proći. Igrač sa 4 ne prolazi.', 'Koristi znak > i cijeli broj. Koji je novi uslov?'],
      'Broj bodova > 4. Pet je veće od četiri, a četiri nije.'),
    note('Sastavi primjer s tipkom za razmak.', ['Ako je razmaknica pritisnuta, lik skače. Inače miruje.', 'Koja dva slučaja treba isprobati u programu?'],
      'Pri provjeri s pritisnutom razmaknicom očekujem skok. Pri provjeri bez pritiska očekujem mirovanje.'),
  ],
  digitalCheck4: () => [
    note('Prije objave provjeri sliku.', ['Na fotografiji je tuđi crtež, a uz njega broj telefona.', 'Navedi dvije potrebne mjere prije dijeljenja.'],
      'Tražim dozvolu autora (1 bod). Uklanjam broj telefona iz prikaza (1 bod).'),
    note('Izradi kratak plan rada.', ['Od 16.00 do 16.30 planiraš 20 minuta crtanja na tabletu.', 'Koliko minuta preostaje? Predloži aktivnost bez ekrana.'],
      'Preostaje 10 minuta (1 bod). Primjer je igra loptom (1 bod).'),
    program('Odaberi poruke prema planu iz programa.', ['Ako je vrijeme < 20 min', ' Reci „Crtaj“', 'Inače', ' Reci „Pauza“'],
      ['Šta program kaže nakon', '19 minuta crtanja?', 'A nakon tačno 20 minuta?'], 'Nakon 19 minuta „Crtaj“ (1 bod). Nakon 20 minuta „Pauza“ (1 bod).'),
  ],
  digitalSlides: () => [
    order('Poredaj sadržaj za tri slajda brojevima od 1 do 3.', [
      'Pitanje – koliko je narasla biljka?', 'Podaci – u ponedjeljak 4 cm, u petak 7 cm.', 'Zaključak – biljka je narasla 3 cm.',
    ], [2, 3, 1]),
    frames('Skiciraj tri slajda s kratkim naslovima.', ['Pitanje', 'Mjerenje', 'Zaključak'],
      'Primjer su crtež biljke s upitnikom, dvije visine uz ravnalo i razlika od 3 cm.'),
    note('Pripremi izlaganje uz srednji slajd.', ['Napiši jednu rečenicu koju ćeš reći publici.', 'Koji podatak treba da bude posebno vidljiv?'],
      '„Visinu iste biljke mjerili smo dva puta.“ Istaknuti dane i vrijednosti 4 cm i 7 cm.'),
  ],
  digitalTeam: () => [
    match('Poveži ulogu sa zadatkom u zajedničkom dokumentu.', [
      ['autor teksta', 'piše prvu verziju'], ['ilustrator', 'priprema crtež'], ['urednik', 'provjerava cjelinu'],
    ]),
    note('Predloži izmjenu pomoću komentara.', ['U tekstu piše „U petak smo brojali papir“, a u tabeli je srijeda.', 'Napiši pitanje autoru prije nego što promijeniš podatak.'],
      '„U tabeli piše srijeda. Možemo li zajedno provjeriti bilješke prije izmjene dana?“'),
    order('Upiši redoslijed dogovorene izmjene od 1 do 3.', [
      'U komentaru predlažemo ispravku.', 'Nakon dogovora urednik mijenja tekst.', 'Ponovo otvaramo rad i provjeravamo promjenu.',
    ], [3, 1, 2]),
  ],
  digitalPlan: () => [
    note('Postavi pitanje koje možeš provjeriti brojanjem.', ['U razredu postoji kutija za papir koji se može opet koristiti.', 'Šta bi tvoja grupa mogla pratiti tri dana?'],
      'Primjer je „Koliko novih listova za ponovnu upotrebu dodamo u kutiju svakog od tri dana?“'),
    frames('Podijeli posao u grupi. Upiši po jedan zadatak za svaku ulogu.', ['Ko broji?', 'Ko bilježi?', 'Ko provjerava?'],
      'Prvi član broji nove listove, drugi bilježi datum i broj, treći provjerava zapis i odvaja već prebrojane listove.'),
    note('Nacrtaj praznu tabelu za prikupljanje podataka.', ['Označi dane i objasni kako izbjegavaš dvostruko brojanje.'],
      'Tabela ima zaglavlja Dan i Broj novih listova te tri reda za dane. Svaki dan već prebrojane listove odvojiti od novih.', true),
  ],
  digitalSources: () => [
    note('Koji izvor možeš bolje provjeriti? Navedi dva razloga.', ['A. Grupa Bor, 3. maja. U kutiju smo danas dodali 8 listova.', 'B. Nepotpisana objava. „Uvijek ima barem 20 listova!“'],
      'A navodi grupu, datum i šta se broji. Izvor B nema datum niti objašnjava kako je broj dobijen.'),
    note('Napiši podatak svojim riječima i navedi izvor.', ['Zapis A ima naslov „Dnevnik kutije“. Navedi grupu, naslov', 'i datum uz podatak o dodanim listovima.'],
      'U kutiju je 3. maja dodano osam listova. Izvor je grupa Bor, „Dnevnik kutije“, 3. maja.'),
    note('Da li se tvrdnje nužno međusobno isključuju?', ['Razlikuj broj novih listova i ukupan broj listova u kutiji.', 'Šta još treba provjeriti prije zaključka?'],
      'Ne. Ako je u kutiji bilo 12 listova, dodavanjem 8 može ih biti 20. Provjeriti datum, početni broj i eventualno uzete listove.'),
  ],
  digitalPresent: () => [
    {
      heading: 'Nacrtaj stupce. Jedno polje u visinu znači jedan novi list.',
      drawing: <>
        <Txt x={6} y={14} size={15}>U kutiju su dodana 4 lista u ponedjeljak, 6 u utorak i 3 u srijedu.</Txt>
        <Grid x={141} y={35} cols={15} rows={6} cell={20} />
        <path d="M141 35v120h300" fill="none" stroke={INK} strokeWidth={1.5} />
        {[0, 2, 4, 6].map(n => <Txt key={n} x={125} y={155 - n * 20} anchor="middle">{n}</Txt>)}
        {['Pon.', 'Uto.', 'Sri.'].map((day, i) => <Txt key={day} x={191 + i * 100} y={169} anchor="middle">{day}</Txt>)}
      </>,
      cols: 1, items: ['Stupci počinju od nule i visoki su redom 4, 6 i 3 polja.'],
    },
    note('Napiši dvije tvrdnje koje možeš pokazati na grafikonu.', ['Kada je dodano najviše listova? Koliko je listova dodano ukupno?', 'Račun prikaži uz odgovor.'],
      'Najviše je dodano u utorak, šest listova. Ukupno je dodano 4 + 6 + 3 = 13 listova.'),
    note('Pripremi kratko predstavljanje projekta.', ['Reci šta ste brojali i predloži sljedeće pitanje.', 'Može li se iz grafikona zaključiti zašto se broj promijenio?'],
      '„Pratili smo broj novih listova tri dana. Koliko ih kasnije iskoristimo?“ Brojevi sami ne objašnjavaju uzrok promjene.'),
  ],
  digitalOperators: () => [
    program('Izračunaj broj bodova u Scratchu.', ['Postavi zvijezde na 4', 'Postavi bonus na 3', 'Reci (zvijezde × 2) + bonus'],
      ['Svaka zvijezda vrijedi 2 boda.', 'Koji broj lik izgovara?', 'Šta ako je bonus nula?'], 'S bonusom je rezultat 4 × 2 + 3 = 11. Bez bonusa rezultat je 8.'),
    note('Oba uslova moraju vrijediti da se vrata otvore.', ['Pravilo je (bodovi > 8) I (ključevi > 0).', 'A ima 9 bodova i 0 ključeva. B ima 9 bodova i 1 ključ. Ko prolazi?'],
      'Prolazi samo B. Igrač A ispunjava samo prvi uslov.'),
    note('Promijeni operator I u ILI.', ['Sada je dovoljan barem jedan ispunjen uslov. Ko prolazi od A i B?', 'Izmisli treći primjer koji ni sada ne prolazi.'],
      'Oba igrača prolaze. Primjer koji ne prolazi je 8 bodova i 0 ključeva.'),
  ],
  digitalScore: () => [
    program('U Scratchu napravi promjenljivu Bodovi i prati petlju.', ['Kada kliknem na zastavicu', 'Postavi Bodovi na 0', 'Ponovi 3 puta', ' Promijeni Bodovi za 2'],
      ['Koliko bodova ima lik', 'poslije svakog ponavljanja?', 'Upiši sva tri stanja.'], 'Poslije prvog ponavljanja 2, poslije drugog 4, poslije trećeg 6.'),
    frames('Počni sa 6 bodova. Upiši stanje poslije svakog događaja.', ['Dodaj 3', 'Oduzmi 1', 'Postavi na 0'],
      'Redom 9, 8 i 0 bodova. Posljednja naredba postavlja novu vrijednost.'),
    note('Pronađi grešku u novoj verziji petlje.', ['Na početku svakog ponavljanja neko je dodao „Postavi Bodovi na 0“.', 'Koliki je sada završni broj bodova? Kako popravljaš program?'],
      'Svaki krug počinje nulom pa na kraju ostaju samo 2 boda. Postavljanje na nulu ostavljam samo prije petlje.'),
  ],
  digitalQuiz: () => [
    note('Napravi prvo pitanje za kviz u Scratchu.', ['Neka odgovor bude jedan broj. Zapiši pitanje, tačan odgovor', 'i dvije različite poruke za uspješan i neuspješan pokušaj.'],
      'Na primjer „Koliko je 3 + 4?“ Odgovor je 7. Poruke mogu biti „Bravo!“ i „Saberi još jednom.“'),
    program('Prije pitanja postavi Bodovi na 0. Dopuni grananje.', ['Pitaj i čekaj odgovor', 'Ako je odgovor = ___', ' Promijeni Bodovi za 1', 'Inače reci ___'],
      ['Upiši vrijednost za poređenje', 'i poruku za pogrešan odgovor.', 'Gdje stavljaš poruku za uspjeh?'],
      'Za dati primjer upiši 7 i „Saberi još jednom.“ U prvu granu iza dodavanja boda stavi blok za poruku „Bravo!“'),
    frames('Isprobaj dva odvojena pokretanja. Zapiši unos, poruku i bodove.', ['Tačan odgovor', 'Pogrešan odgovor'],
      'Za primjer s računom 3 + 4, unos 7 daje „Bravo!“ i 1 bod. U novoj igri unos 6 daje „Saberi još jednom.“ i 0 bodova.'),
  ],
  digitalCheck5: () => [
    note('Procijeni izvor za projekat.', ['Uz grafikon piše samo „Rezultat našeg mjerenja“.', 'Koja dva podatka nedostaju da znaš ko je mjerio i kada?'],
      'Ime grupe ili autora (1 bod) i datum mjerenja (1 bod).'),
    program('Prati promjenljivu u Scratchu.', ['Postavi Bodovi na 1', 'Ponovi 3 puta', ' Promijeni Bodovi za 2'],
      ['Kolika je vrijednost nakon', 'prvog ponavljanja?', 'Kolika je na kraju petlje?'], 'Nakon prvog ponavljanja 3 boda (1 bod). Na kraju 7 bodova (1 bod).'),
    note('Provjeri uslov za prolaz.', ['Pravilo je (bodovi > 6) I (pokušaji > 0). Napiši DA ili NE.', 'A ima 7 bodova i 0 pokušaja. B ima 7 bodova i 1 pokušaj.'],
      'A – NE, nema preostalih pokušaja (1 bod). B – DA, oba uslova vrijede (1 bod).'),
  ],
};

export const digitalSheets = Object.fromEntries(
  DIGITAL_IDS.map(id => [id, () => worksheet(id, sheets[id]())]),
) as Record<DigitalId, () => ReturnType<typeof worksheet>>;

export const digitalAnswers = (id: DigitalId) => solutions(sheets[id]());
