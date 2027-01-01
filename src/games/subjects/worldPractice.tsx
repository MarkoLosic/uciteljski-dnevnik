import type { LucideIcon } from 'lucide-react';
import { Apple, Armchair, Bath, Bed, Bell, Bike, Bird, BookOpen, BottleWine, Bus, Cable, Carrot, Castle, Cat, Cherry, Clock, Cloud, CloudLightning, Coins, Compass, CookingPot, Droplets, Ear, Eye, Factory, Fish, Flashlight, Flower2, Globe, Heart, House, Lamp, Landmark, Laptop, Leaf, Library, Magnet, Map, Mountain, Newspaper, Pencil, Pickaxe, Rabbit, Radio, Refrigerator, School, Scroll, Ship, Shirt, Snowflake, SoapDispenserDroplet, Sprout, Store, Sun, TrainFront, TreePine, Trees, Truck, Tv, Utensils, Vote, Waves, Wheat, Wind } from 'lucide-react';
import { WORLD_PRACTICE_IDS, type WorldPracticeId } from '../ids';
import { Cell, GUIDE, INK, MUTED, Pic, Rule, Rules, Txt } from '../sheetParts';
import { solutions, worksheet, type Section, type Sections } from './practiceParts';

type Picture = [LucideIcon, string];
type Pair = [string, string];

// Učenik može zaokružiti sliku ili odgovor zapisati na liniji ispod slika.
function pictures(heading: string, images: [Picture, Picture, Picture], answer: string): Section {
  return {
    heading, items: [answer], cols: 1,
    drawing: <>
      {images.map(([Icon, name], i) => <g key={name} transform={`translate(${i * 200} 0)`}>
        <Cell x={8} y={5} w={184} h={115} r={14} />
        <Pic Icon={Icon} x={100} y={50} size={62} />
        <Txt x={100} y={98} anchor="middle" size={15} weight={600}>{name}</Txt>
      </g>)}
      <Rule x1={8} x2={592} y={166} />
    </>,
  };
}

function match(heading: string, pairs: [Pair, Pair, Pair]): Section {
  const order = pairs[0][0].length % 2 ? [2, 0, 1] : [1, 2, 0];
  return {
    heading, items: pairs.map(([a, b]) => a + ' – ' + b), cols: 1,
    drawing: pairs.map(([a], i) => <g key={a} transform={`translate(0 ${33 + 54 * i})`}>
      <Txt x={192} y={0} anchor="end" size={15} weight={600}>{a}</Txt>
      <circle cx={211} r={4} fill={INK} /><circle cx={344} r={4} fill={INK} />
      <Txt x={364} y={0} size={15}>{pairs[order[i]][1]}</Txt>
    </g>),
  };
}

function decide(heading: string, statements: [[string, boolean], [string, boolean], [string, boolean]]): Section {
  return {
    heading, items: statements.map(([s, yes]) => (yes ? 'DA' : 'NE') + ' – ' + s), cols: 1,
    drawing: statements.map(([s], i) => <g key={s} transform={`translate(0 ${31 + i * 54})`}>
      <Txt x={6} y={0} size={15}>{s}</Txt>
      {['DA', 'NE'].map((a, k) => <g key={a}>
        <Cell x={470 + k * 65} y={-17} w={53} h={34} r={10} />
        <Txt x={496 + k * 65} y={0} size={15} weight={700} anchor="middle">{a}</Txt>
      </g>)}
    </g>),
  };
}

function note(heading: string, lines: string[], answer: string, draw = false): Section {
  const h = lines.length * 25 + 16;
  return {
    heading, items: [answer], cols: 1,
    drawing: <>
      <rect x={4} y={3} width={592} height={h} rx={9} fill="#eff3f6" />
      {lines.map((s, i) => <Txt key={i} x={16} y={23 + i * 25} size={15}>{s}</Txt>)}
      {draw ? <Cell x={4} y={h + 12} w={592} h={160 - h} dash />
        : <Rules x1={5} x2={595} n={lines.length === 1 ? 4 : 3} y={h + 30} gap={27} />}
    </>,
  };
}

function record(heading: string, rows: [string, string], answer: string): Section {
  return {
    heading, items: [answer], cols: 1,
    drawing: <>
      <rect x={4} y={6} width={592} height={42} fill={GUIDE} />
      <path d="M4 6H596V165H4Z M4 48H596 M4 106H596 M174 6V165 M380 6V165" fill="none" stroke={MUTED} />
      {['Uslov', 'Predviđam', 'Zapažam'].map((s, i) => <Txt key={s} x={[89, 277, 488][i]} y={27} size={15} weight={700} anchor="middle">{s}</Txt>)}
      {rows.map((s, i) => <Txt key={s} x={89} y={77 + 58 * i} size={15} anchor="middle">{s}</Txt>)}
    </>,
  };
}

const sheets: Record<WorldPracticeId, () => Sections> = {
  worldClassroom: () => [
    pictures('Zaokruži predmet kojim pišeš u učionici.', [
      [Pencil, 'olovka'], [Bell, 'zvono'], [BookOpen, 'knjiga'],
    ], 'Olovka.'),
    match('Spoji osobu s poslom koji obavlja.', [
      ['učitelj', 'vodi nastavu'], ['bibliotekar', 'posuđuje knjige'], ['domar', 'popravlja klupu'],
    ]),
    decide('Kako se ponašamo u razredu? Označi DA ili NE.', [
      ['Slušam dok drugi govore.', true], ['Uzimam tuđu olovku bez pitanja.', false], ['Vraćam knjigu na mjesto.', true],
    ]),
  ],
  worldFamily: () => [
    pictures('U kojoj prostoriji obično pripremamo ručak?', [
      [Bed, 'spavaća soba'], [CookingPot, 'kuhinja'], [Bath, 'kupatilo'],
    ], 'U kuhinji.'),
    note('Ko je Eni Sara? Ko je Eni Dino?', [
      'Ena i Dino su brat i sestra. Njihova mama je Mia.', 'Sara je Mijina mama.',
    ], 'Sara je Enina baka, a Dino je Enin brat.'),
    match('Spoji prostoriju s odgovarajućim poslom.', [
      ['spavaća soba', 'namjestiti krevet'], ['kuhinja', 'složiti kašike'], ['kupatilo', 'objesiti peškir'],
    ]),
  ],
  worldHome: () => [
    pictures('Zaokruži uređaj kojem je za rad potrebna struja.', [
      [Utensils, 'pribor za jelo'], [Armchair, 'fotelja'], [Refrigerator, 'frižider'],
    ], 'Frižider.'),
    match('Spoji uređaj s njegovom namjenom.', [
      ['frižider', 'hladi namirnice'], ['usisivač', 'uklanja prašinu'], ['pegla', 'ravna odjeću'],
    ]),
    decide('Šta radim ako vidim oštećen kabl? Označi DA ili NE.', [
      ['Dodirujem ga da provjerim kvar.', false], ['Udaljim se od kabla.', true], ['Odmah kažem odrasloj osobi.', true],
    ]),
  ],
  worldStreet: () => [
    pictures('Koje vozilo putuje prugom?', [
      [Bus, 'autobus'], [TrainFront, 'voz'], [Ship, 'brod'],
    ], 'Voz.'),
    match('Spoji pojam s mjestom ili porukom.', [
      ['zebra', 'prelaz za pješake'], ['crveno za pješake', 'čekam na trotoaru'], ['autobuska stanica', 'čekam autobus'],
    ]),
    decide('Označi DA ili NE za ponašanje putnika.', [
      ['Prvo puštam ljude da izađu.', true], ['Guram se prema vratima.', false], ['Ustupam mjesto osobi kojoj treba.', true],
    ]),
  ],
  worldHabits: () => [
    pictures('Šta koristimo pri pranju ruku uz vodu?', [
      [Shirt, 'majica'], [SoapDispenserDroplet, 'sapun'], [Apple, 'jabuka'],
    ], 'Sapun.'),
    match('Poveži predmet i njegovu namjenu.', [
      ['četkica za zube', 'čišćenje zuba'], ['peškir', 'sušenje ruku'], ['kabanica', 'zaštita od kiše'],
    ]),
    note('Sastavi užinu od tri ponuđene namirnice.', [
      'Izaberi jedno voće, jedan mliječni proizvod i hljeb.', 'jabuka, jogurt, kruška, hljeb',
    ], 'Npr. jabuka, jogurt i hljeb. Umjesto jabuke može i kruška.'),
  ],
  worldSeasons: () => [
    pictures('Koja slika najviše podsjeća na zimu?', [
      [Flower2, 'cvijet'], [Snowflake, 'pahulja'], [Cherry, 'trešnje'],
    ], 'Pahulja.'),
    match('Spoji prizor s godišnjim dobom u kojem je uobičajen.', [
      ['cvjetanje trešnje', 'proljeće'], ['dugi topli dani', 'ljeto'], ['opadanje lišća', 'jesen'],
    ]),
    note('Nacrtaj dvije krošnje istog stabla jabuke.', [
      'Lijevo prikaži proljeće, a desno jesen.',
    ], 'Npr. u proljeće se vide cvjetovi, a u jesen jabuke ili lišće koje mijenja boju.', true),
  ],
  worldOrchard: () => [
    pictures('Koji od ovih plodova raste na drvetu u voćnjaku?', [
      [Carrot, 'mrkva'], [Wheat, 'pšenica'], [Apple, 'jabuka'],
    ], 'Jabuka.'),
    match('Spoji biljku s uobičajenim mjestom uzgoja.', [
      ['pšenica', 'njiva'], ['kruška', 'voćnjak'], ['kupus', 'povrtnjak'],
    ]),
    note('Upiši brojeve od 1 do 3 prema redoslijedu poslova.', [
      'pečenje hljeba   ·   žetva pšenice   ·   mljevenje zrna',
    ], 'Slijeva nadesno upiši 3, 1, 2. Prvo žetva, zatim mljevenje i pečenje.'),
  ],
  worldWild: () => [
    pictures('Koja životinja ima perje?', [
      [Rabbit, 'zec'], [Bird, 'ptica'], [Fish, 'riba'],
    ], 'Ptica.'),
    match('Spoji životinju s opisom njenog ponašanja zimi.', [
      ['lastavica', 'seli u toplije krajeve'], ['vrabac', 'ostaje u našem kraju'], ['jež', 'spava zimski san'],
    ]),
    decide('Kako brinemo o psu? Zaokruži DA ili NE.', [
      ['Osiguramo mu svježu vodu.', true], ['Ostavljamo ga bez hrane.', false], ['S odraslom osobom vodimo ga u šetnju.', true],
    ]),
  ],
  worldClean: () => [
    pictures('Šta možemo ponovo napuniti vodom za izlet?', [
      [BottleWine, 'boca za vodu'], [Newspaper, 'novine'], [Pencil, 'olovka'],
    ], 'Boca za vodu.'),
    match('Šta se prvo zagađuje u svakom primjeru?', [
      ['dim iz dimnjaka', 'vazduh'], ['otpad u potoku', 'voda'], ['plastika na njivi', 'zemljište'],
    ]),
    note('Predloži način da razred baca manje papira.', [
      'List je ispisan samo s jedne strane. Kako ga iskoristiti?',
    ], 'Npr. na praznoj strani mogu nacrtati skicu ili zapisati račun.'),
  ],
  worldFirstCheck: () => [
    pictures('Čime pišemo po papiru? Jedan bod.', [
      [BookOpen, 'knjiga'], [Pencil, 'olovka'], [Bell, 'zvono'],
    ], 'Olovka. Jedan bod.'),
    match('Spoji tri para. Svaki par vrijedi jedan bod.', [
      ['snjegović', 'zima'], ['berba jabuka', 'jesen'], ['cvjetanje trešnje', 'proljeće'],
    ]),
    decide('Zaokruži DA ili NE. Svaki odgovor vrijedi jedan bod.', [
      ['Prije jela perem ruke.', true], ['Bacam papir na travu.', false], ['Slušam kad drugi govore.', true],
    ]),
  ],
  worldTown: () => [
    pictures('Gdje kupujemo namirnice?', [
      [School, 'škola'], [Store, 'prodavnica'], [Library, 'biblioteka'],
    ], 'U prodavnici.'),
    match('Spoji zanimanje i posao.', [
      ['vozač', 'prevozi proizvode'], ['zidar', 'gradi kuće'], ['prodavač', 'prodaje robu'],
    ]),
    note('Opiši put mlijeka od sela do grada.', [
      'Poredaj mjesta. Šta povezuje selo i grad?', 'prodavnica   ·   farma   ·   mljekara',
    ], 'Farma, mljekara, prodavnica. Povezuju ih npr. cesta i prevoz robe.'),
  ],
  worldHills: () => [
    pictures('Koji znak prikazuje uzvišenje?', [
      [Waves, 'rijeka'], [Mountain, 'planina'], [Trees, 'šuma'],
    ], 'Planina.'),
    match('Spoji oblik reljefa s opisom.', [
      ['ravnica', 'prostran ravan kraj'], ['planina', 'visoko uzvišenje'], ['kotlina', 'niži kraj među brdima'],
    ]),
    note('Nacrtaj brdo, potok i ravnicu. Dodaj kuću uz potok.', [
      'Zaokruži oblik reljefa koji viđaš u svom kraju.',
    ], 'Na crtežu treba razlikovati uzvišenje i ravan dio. Potok je voda, a kuća je građevina.', true),
  ],
  worldAir: () => [
    note('Pripremi tanku papirnu traku i lepezu od papira.', [
      'Drži traku za vrh. Prvo miruj, zatim mahni lepezom pored nje.', 'Šta bi se moglo promijeniti?',
    ], 'Predviđanje može biti različito. Prati položaj slobodnog kraja trake.'),
    record('Prvo upiši pretpostavku pa zabilježi šta vidiš.', [
      'bez mahanja', 'uz mahanje',
    ], 'U mirnoj sobi traka visi. Kad lepeza pokrene vazduh, traka se pomjera.'),
    decide('Vrijeme i klima. Zaokruži DA ili NE.', [
      ['Vjetar je kretanje vazduha.', true], ['Jedan kišni dan opisuje klimu cijelog kraja.', false], ['Klimu proučavamo tokom mnogo godina.', true],
    ]),
  ],
  worldShadow: () => [
    pictures('Pronađi dva izvora svjetlosti.', [
      [Sun, 'Sunce'], [BookOpen, 'knjiga'], [Flashlight, 'upaljena lampa'],
    ], 'Sunce i upaljena lampa.'),
    note('Postavi karton između lampe i zida. Gdje nastaje sjenka?', [
      'Usmjeri lampu prema zidu. Karton ostavi na istom mjestu.', 'Pomjeri samo lampu bliže kartonu.',
    ], 'Na zidu iza kartona, gdje karton zaklanja svjetlost.'),
    record('Uporedi širinu sjenke pri oba položaja lampe.', [
      'dalja lampa', 'bliža lampa',
    ], 'Kod malog izvora svjetlosti sjenka je obično šira kad je lampa bliže kartonu. Upiši svoja opažanja.'),
  ],
  worldPower: () => [
    pictures('Koja slika prikazuje električnu pojavu u prirodi?', [
      [CloudLightning, 'munja'], [Cable, 'kabl'], [Lamp, 'svjetiljka'],
    ], 'Munja.'),
    match('Spoji primjer s njegovim opisom.', [
      ['bakar', 'provodnik'], ['plastika', 'izolator'], ['baterija', 'izvor za džepnu lampu'],
    ]),
    decide('Razmisli i označi DA ili NE. Sve radi na papiru.', [
      ['U kablu metal provodi struju.', true], ['Oštećen kabl mogu popraviti sam.', false], ['Oštećenje prijavljujem odrasloj osobi.', true],
    ]),
  ],
  worldFields: () => [
    pictures('Koji dio biljke učvršćuje zemljište?', [
      [Leaf, 'list'], [Flower2, 'cvijet'], [Sprout, 'korijen mlade biljke'],
    ], 'Korijen.'),
    match('Spoji pojam s opisom.', [
      ['humus', 'razgrađeni organski ostaci'], ['erozija', 'odnošenje zemljišta'], ['stijena', 'može sadržati minerale'],
    ]),
    note('Na kojoj padini voda lakše odnosi površinski sloj?', [
      'Padine imaju jednak nagib i primaju istu količinu kiše.', 'Prva je gola, druga prekrivena travom. Objasni razliku.',
    ], 'Na goloj padini. Na drugoj travnati pokrivač i korijenje usporavaju odnošenje zemljišta.'),
  ],
  worldSpeed: () => [
    note('Pripremi dva jednaka lista papira. Jedan zgužvaj.', [
      'Pusti ih istovremeno s iste visine. Ponovi tri puta.', 'Šta treba biti jednako pri svakom pokušaju?',
    ], 'Ista vrsta i veličina papira, visina i trenutak puštanja. Mijenja se oblik.'),
    record('Upiši koji list očekuješ prvi. Zatim zabilježi redoslijed.', [
      'ravan list', 'zgužvan list',
    ], 'Zgužvan list obično stigne prvi. Zabilježi i pokušaj koji se razlikuje.'),
    note('Objasni rezultat i odredi koji se list kretao brže.', [
      'Oba lista prelaze istu visinu. Koji je stigao za manje vremena?', 'Kako vazduh djeluje na raširen list?',
    ], 'Za istu visinu manje vremena znači veću prosječnu brzinu pada. Vazduh obično jače usporava raširen list.'),
  ],
  worldFarm: () => [
    pictures('Koja životinja pripada živini?', [
      [Bird, 'kokoška'], [Cat, 'mačka'], [Rabbit, 'kunić'],
    ], 'Kokoška.'),
    match('Pronađi grupu kojoj pripada svaka životinja.', [
      ['konj', 'kopitari'], ['krava', 'papkari'], ['patka na imanju', 'živina'],
    ]),
    decide('Provjeri tvrdnje o pticama. Zaokruži DA ili NE.', [
      ['Ptice imaju perje.', true], ['Sve ptice dobro lete.', false], ['Vrabac i kokoška imaju kljun.', true],
    ]),
  ],
  worldHabitats: () => [
    pictures('Koju površinu ljudi obrađuju radi uzgoja pšenice?', [
      [Trees, 'šuma'], [Wheat, 'njiva'], [Waves, 'bara'],
    ], 'Njivu.'),
    match('Spoji stanište i njegov opis.', [
      ['šuma', 'prevladava drveće'], ['livada', 'prevladavaju trave'], ['voćnjak', 'uzgoj voćaka'],
    ]),
    note('Složi lanac ishrane. Počni od biljke.', [
      'lisica   ·   trava   ·   zec', 'Kako bi manje trave moglo uticati na zeca?',
    ], 'Trava → zec → lisica. Zec bi na toj livadi imao manje hrane.'),
  ],
  worldOrgans: () => [
    pictures('Koji organ potiskuje krv kroz tijelo?', [
      [Heart, 'srce'], [Eye, 'oko'], [Ear, 'uho'],
    ], 'Srce.'),
    match('Poveži organ ili dio tijela s ulogom.', [
      ['pluća', 'razmjena gasova'], ['želudac', 'varenje hrane'], ['mišići', 'pokretanje kostiju'],
    ]),
    note('Strelicama prikaži put vazduha pri udisanju kroz nos.', [
      'Upotrijebi sva četiri naziva na pojednostavljenoj skici.', 'pluća   ·   nos   ·   dušnik   ·   bronhije',
    ], 'Nos → dušnik → bronhije → pluća. Prikazani su samo odabrani dijelovi puta.', true),
  ],
  worldBalance: () => [
    pictures('Koja slika pokazuje vrijeme za kretanje?', [
      [BookOpen, 'čitanje'], [Bike, 'vožnja bicikla'], [Bed, 'spavanje'],
    ], 'Vožnja bicikla.'),
    note('U plan poslije škole uvrsti ručak, kretanje i odmor.', [
      'Amar je planirao samo učenje i gledanje televizije.', 'Napiši drugačiji raspored koji uključuje i učenje.',
    ], 'Npr. ručak, odmor, učenje pa šetnja. Mogući su i drugi rasporedi.'),
    note('Drug je zabrinut zbog nastupa. Šta mu možeš reći?', [
      'Ponudi mu razgovor ili pomoć pri vježbanju.', 'Kome se u školi može obratiti za podršku?',
    ], 'Npr. „Želiš li da zajedno uvježbamo tekst?“ Može razgovarati s učiteljem ili drugom odraslom osobom od povjerenja.'),
  ],
  worldMapKey: () => [
    pictures('U ovoj legendi zaokruži znak za vodu.', [
      [School, 'škola'], [Trees, 'šuma'], [Waves, 'rijeka'],
    ], 'Talasaste linije predstavljaju rijeku.'),
    note('Nacrtaj plan prema opisu. Sjever je gore.', [
      'Škola je u sredini. Šuma je istočno od škole.', 'Rijeka je sjeverno od škole. Upotrijebi znakove iz legende.',
    ], 'Šuma je desno od škole, a rijeka iznad nje.', true),
    note('Napiši dva smjera za opisani put.', [
      'Od rijeke idi do škole pa od škole do šume.',
    ], 'Prvo na jug, zatim na istok.'),
  ],
  worldHeritage: () => [
    pictures('Koji znak na planu može označavati muzej?', [
      [Landmark, 'muzej'], [TrainFront, 'stanica'], [School, 'škola'],
    ], 'Zgrada sa stubovima označena riječju muzej.'),
    match('Odredi vrstu izvora.', [
      ['stari ćup', 'materijalni izvor'], ['pismo', 'pisani izvor'], ['ispričani običaj', 'usmeni izvor'],
    ]),
    note('Napiši kratak muzejski natpis o predmetu iz svog kraja.', [
      'Navedi naziv, namjenu i jedno pitanje o prošlosti predmeta.',
    ], 'Npr. drvena kašika za miješanje jela. Ko je napravio kašiku? Prihvati i druge predmete.'),
  ],
  worldRights: () => [
    pictures('Pronađi sliku koja predstavlja glasanje.', [
      [Vote, 'glasačka kutija'], [Bell, 'zvono'], [Clock, 'sat'],
    ], 'Glasačka kutija.'),
    note('Koja tema ima više glasova i za koliko?', [
      'Za igre je glasalo 8 učenika, a za običaje 12.', 'Predloži kako da obje teme dobiju mjesto na izložbi.',
    ], 'Običaji imaju četiri glasa više. Npr. uz priču o običaju može se prikazati igra.'),
    decide('Poštujemo li prava drugih? Zaokruži DA ili NE.', [
      ['Svako dijete može iznijeti mišljenje.', true], ['Svi moraju imati iste običaje.', false], ['Saslušamo i one koji misle drugačije.', true],
    ]),
  ],
  worldEconomy: () => [
    pictures('Koji simbol predstavlja poljoprivredu?', [
      [Factory, 'fabrika'], [Wheat, 'uzgoj žita'], [Truck, 'prevoz'],
    ], 'Uzgoj žita.'),
    match('Spoji djelatnost s primjerom.', [
      ['rudarstvo', 'vađenje rude'], ['industrija', 'proizvodnja u fabrici'], ['turizam', 'smještaj gostiju'],
    ]),
    note('Poredaj korake na putu od drveta do školske klupe.', [
      'prevoz klupe do škole   ·   izrada klupe   ·   rezanje dasaka', 'Ko oblikuje daske u namještaj?',
    ], 'Rezanje dasaka, izrada klupe pa prevoz do škole. Daske može oblikovati stolar.'),
  ],
  worldLocalCheck: () => [
    pictures('U legendi pronađi znak za šumu. Jedan bod.', [
      [Trees, 'šuma'], [Waves, 'rijeka'], [School, 'škola'],
    ], 'Šuma. Jedan bod.'),
    match('Spoji tri para. Svaki par vrijedi jedan bod.', [
      ['voćar', 'uzgaja voće'], ['stolar', 'izrađuje namještaj'], ['vozač', 'prevozi ljude'],
    ]),
    decide('Zaokruži DA ili NE. Svaki odgovor vrijedi jedan bod.', [
      ['Istok i zapad su suprotne strane svijeta.', true], ['Livada je obrasla uglavnom drvećem.', false], ['Rijeka je tekuća voda.', true],
    ]),
  ],
  worldRegion: () => [
    pictures('Odaberi simbol za Kozaru i Jahorinu.', [
      [Waves, 'rijeka'], [Mountain, 'planina'], [House, 'naselje'],
    ], 'Planina.'),
    match('Spoji grad i rijeku uz koju leži.', [
      ['Banja Luka', 'Vrbas'], ['Zvornik', 'Drina'], ['Trebinje', 'Trebišnjica'],
    ]),
    note('Nacrtaj zastavu Republike Srpske i označi tri boje.', [
      'Ispod crteža upiši jednu ravnicu koju vidiš na karti.',
    ], 'Vodoravne pruge odozgo prema dolje su crvena, plava i bijela. Npr. Semberija.', true),
  ],
  worldLandmarks: () => [
    pictures('Koji znak iz legende najbolje predstavlja Maglić?', [
      [Mountain, 'planina'], [Waves, 'rijeka'], [Trees, 'šuma'],
    ], 'Maglić je planina.'),
    note('Izdvoji tri susjedne države Bosne i Hercegovine.', [
      'Hrvatska   ·   Austrija   ·   Srbija   ·   Crna Gora   ·   Italija', 'Uz kartu navedi oba entiteta i naziv distrikta u BiH.',
    ], 'Hrvatska, Srbija i Crna Gora. Entiteti su Federacija BiH i Republika Srpska. Brčko distrikt BiH.'),
    note('Gdje očekuješ nižu temperaturu u sličnim uslovima?', [
      'Uporedi vrh Maglića s ravnicom Semberije.', 'Objasni zašto je važna nadmorska visina.',
    ], 'Na vrhu Maglića. Temperatura vazduha obično opada s porastom nadmorske visine.'),
  ],
  worldPark: () => [
    pictures('Pronađi ono što je u parku napravio čovjek.', [
      [Cloud, 'oblak'], [TreePine, 'drvo'], [Armchair, 'sjedište'],
    ], 'Sjedište za odmor.'),
    note('Nacrtaj list biljke koju vidiš. Prikaži oblik i žile.', [
      'Dodaj mjesto i datum opažanja. Naziv provjeri u knjizi.',
    ], 'Crteži se razlikuju. Provjeri oblik lista, raspored žila, mjesto i datum.', true),
    note('Zašto je važno sačuvati stanište endemske vrste?', [
      'Takva vrsta prirodno živi samo na ograničenom području.', 'Primjer je Pančićeva omorika.',
    ], 'Gubitkom tog staništa vrsta može ostati bez mjesta za život. Primjer zaštite je očuvanje šume.'),
  ],
  worldMedia: () => [
    pictures('Zaokruži štampani medij.', [
      [Radio, 'radio'], [Newspaper, 'novine'], [Tv, 'televizija'],
    ], 'Novine.'),
    match('Poveži način komunikacije i primjer.', [
      ['bez riječi', 'mahanje'], ['usmeno', 'telefonski razgovor'], ['pisano', 'pismo'],
    ]),
    decide('Označi DA ili NE za objave i poruke.', [
      ['Svoju lozinku šaljem cijeloj grupi.', false], ['Za objavu tuđe slike tražim dozvolu.', true], ['Neugodnu poruku pokažem odrasloj osobi.', true],
    ]),
  ],
  worldResources: () => [
    pictures('Koja dva znaka predstavljaju obnovljive izvore?', [
      [Wind, 'vjetar'], [Sun, 'Sunce'], [Pickaxe, 'ugalj'],
    ], 'Vjetar i Sunce.'),
    match('Spoji uređaj s učinkom koji koristimo.', [
      ['sijalica', 'svjetlost'], ['zvučnik', 'zvuk'], ['grijalica', 'toplota'],
    ]),
    note('Objasni kako vjetar pomaže u proizvodnji struje.', [
      'Poredaj pojmove. Šta se mijenja kada vjetar oslabi?', 'generator   ·   vjetar   ·   okretanje lopatica',
    ], 'Vjetar okreće lopatice. One pokreću generator. Slabiji vjetar može smanjiti proizvodnju struje.'),
  ],
  worldPast: () => [
    pictures('Koji predmet bi istraživač antičkog grada mogao pronaći?', [
      [Laptop, 'laptop'], [Coins, 'rimski novac'], [Radio, 'radio'],
    ], 'Rimski novac.'),
    match('Spoji jedinicu vremena i broj godina.', [
      ['decenija', '10 godina'], ['vijek', '100 godina'], ['milenijum', '1000 godina'],
    ]),
    note('Poredaj razdoblja od najstarijeg do najmlađeg.', [
      'srednji vijek   ·   praistorija   ·   antičko doba', 'Koje je od njih najbliže našem vremenu?',
    ], 'Praistorija, antičko doba, srednji vijek. Od navedenih je najbliži srednji vijek.'),
  ],
  worldEarly: () => [
    pictures('Šta bi stanovnicima ranog naselja davalo vodu za usjeve?', [
      [Waves, 'rijeka'], [Castle, 'tvrđava'], [Scroll, 'povelja'],
    ], 'Rijeka. Blizina vode bila je važna za naselja starih Slovena.'),
    match('Poveži srednjovjekovni trag s opisom.', [
      ['povelja', 'pisani dokument'], ['stećak', 'nadgrobni spomenik'], ['tvrđava', 'utvrđeno mjesto'],
    ]),
    note('Poredaj tri događaja od ranijeg prema kasnijem.', [
      'Dušan postaje car 1346. godine. Srbija postaje kraljevina 1217.', 'Sloveni se na Balkan doseljavaju u 6. i 7. vijeku.',
    ], 'Doseljavanje Slovena, proglašenje kraljevine pa proglašenje carstva.'),
  ],
  worldRule: () => [
    pictures('Koji simbol označava željeznicu?', [
      [TrainFront, 'voz'], [Ship, 'brod'], [Bike, 'bicikl'],
    ], 'Voz. U vrijeme austrougarske uprave gradile su se željezničke pruge.'),
    match('Poveži godinu i događaj u Bosni i Hercegovini.', [
      ['1463.', 'pad Bosne pod Osmanlije'], ['1875.', 'ustanak u Hercegovini'], ['1878.', 'dolazak Austrougarske'],
    ]),
    note('Objasni jedan razlog nezadovoljstva seljaka.', [
      'U udžbeniku pronađi opis poreza ili uslova života.', 'Navedi i jednu građevinu iz osmanskog perioda.',
    ], 'Npr. visoki porezi otežavali su život porodicama. Primjer građevine je Stari most u Mostaru.'),
  ],
  worldCentury: () => [
    note('Koja godina označava početak Prvog svjetskog rata?', [
      'Izaberi između 1914. i 1918. godine.', 'Koje godine završava taj rat?',
    ], 'Prvi svjetski rat počeo je 1914. i završio 1918. godine.'),
    match('Poveži godinu s događajem.', [
      ['1918.', 'nastanak Kraljevine SHS'], ['1929.', 'ime Kraljevina Jugoslavija'], ['1941.', 'napad na Jugoslaviju'],
    ]),
    note('Nacrtaj lentu i na njoj označi pet godina s lista.', [
      'Dodaj 1945. godinu kao kraj Drugog svjetskog rata.', 'Napiši puno ime Kraljevine SHS.',
    ], '1914, 1918, 1929, 1941, 1945. Kraljevina Srba, Hrvata i Slovenaca.'),
  ],
  worldMemory: () => [
    note('Napiši jedno pravilo ponašanja na mjestu sjećanja.', [
      'Razred odaje poštu Srbima, Jevrejima, Romima i drugim', 'žrtvama Drugog svjetskog rata. Kako pokazati poštovanje?',
    ], 'Npr. mirno saslušati vodiča i čuvati spomenik. Ne traže se lična iskustva.'),
    note('Koliko je republika imala SFRJ? Izdvoji dvije iz niza.', [
      'Italija   ·   Bosna i Hercegovina   ·   Slovenija   ·   Austrija',
    ], 'Šest republika. Iz niza izdvajamo Bosnu i Hercegovinu i Sloveniju.'),
    note('Poredaj događaje i upiši godine rata u BiH.', [
      'Dejtonski mirovni sporazum, početak raspada SFRJ,', 'početak rata u Bosni i Hercegovini.',
    ], 'Početak raspada SFRJ, početak rata u BiH, Dejtonski mirovni sporazum. Rat u BiH trajao je od 1992. do 1995. godine.'),
  ],
  worldPlanet: () => [
    note('Nacrtaj presjek Zemlje kao tri kruga jedan u drugom.', [
      'Označi koru, omotač i jezgro. Debljine nisu u razmjeri.',
    ], 'Od površine prema sredini idu kora, omotač i jezgro.', true),
    match('Poveži pojam i značenje.', [
      ['zemljotres', 'podrhtavanje tla'], ['magma', 'rastopljena stijena u dubini'], ['lava', 'magma na površini'],
    ]),
    decide('Zaokruži DA ili NE.', [
      ['Jezgro je spoljašnji sloj Zemlje.', false], ['Vulkan može izbacivati pepeo.', true], ['Na Zemljinoj kori nalaze se planine.', true],
    ]),
  ],
  worldMixtures: () => [
    note('Pomiješaj velike i male komadiće papira na tacni.', [
      'Upotrijebi sito čiji su otvori širi samo od malih komada.', 'Lagano ga pomjeri iznad tacne. Šta ostaje na situ?',
    ], 'Veliki komadi ostaju na situ. Mali mogu proći kroz otvore.'),
    record('Prije ogleda predvidi, a zatim upiši šta je prošlo.', [
      'mali komadi', 'veliki komadi',
    ], 'Mali prolaze, veliki ostaju. Ako neki mali ostane, provjeri je li ga prekrio veći komad.'),
    match('Spoji smjesu i postupak razdvajanja.', [
      ['pijesak i kamenčići', 'prosijavanje'], ['so rastvorena u vodi', 'isparavanje vode'], ['crveni i plavi papir', 'ručno izdvajanje'],
    ]),
  ],
  worldForces: () => [
    pictures('Koji predmet može privući čeličnu spajalicu?', [
      [Magnet, 'magnet'], [BookOpen, 'knjiga'], [Pencil, 'olovka'],
    ], 'Magnet privlači spajalicu od običnog čelika.'),
    match('Poveži pojavu i silu.', [
      ['pad jabuke', 'gravitacija'], ['usporavanje na tepihu', 'trenje'], ['povratak opruge', 'elastična sila'],
    ]),
    note('Koja kocka ima veću gustinu? Objasni.', [
      'Obje imaju istu zapreminu. Masa prve je 40 g, a druge 60 g.', 'Koja veličina je jednaka u oba primjera?',
    ], 'Druga kocka ima veću gustinu jer pri istoj zapremini ima veću masu.'),
  ],
  worldCells: () => [
    pictures('Pronađi životinju među tri prikazana živa bića.', [
      [Sprout, 'biljka'], [Rabbit, 'zec'], [TreePine, 'bor'],
    ], 'Zec.'),
    match('Poveži dio ćelije i ulogu na slici iz udžbenika.', [
      ['ćelijska membrana', 'reguliše prolazak tvari'], ['jedro', 'sadrži nasljedni materijal'], ['hloroplast', 'mjesto fotosinteze'],
    ]),
    note('Razvrstaj primjere na biljke, životinje i gljive.', [
      'vrganj   ·   pastrmka   ·   hrast', 'Koji dio zelene biljne ćelije obavlja fotosintezu?',
    ], 'Hrast je biljka, pastrmka životinja, a vrganj gljiva. Fotosinteza se odvija u hloroplastima.'),
  ],
  worldBotany: () => [
    pictures('U kojem se prikazanom dijelu najviše odvija fotosinteza?', [
      [Leaf, 'zeleni list'], [Flower2, 'cvijet'], [Apple, 'plod'],
    ], 'U zelenom listu.'),
    match('Poveži proces i njegov opis.', [
      ['oprašivanje', 'prenos polena'], ['transpiracija', 'gubitak vode kao pare'], ['fotosinteza', 'stvaranje šećera uz svjetlost'],
    ]),
    note('Kako voda stiže do lista i šta još treba za fotosintezu?', [
      'U odgovoru upotrijebi riječi korijen, stabljika, svjetlost', 'i ugljen-dioksid.',
    ], 'Korijen upija vodu koja kroz stabljiku stiže do lista. Biljka uz svjetlost od vode i ugljen-dioksida stvara šećere.'),
  ],
  worldEurope: () => [
    pictures('Odaberi model koji prikazuje oblik Zemlje.', [
      [Map, 'karta'], [Globe, 'globus'], [Compass, 'kompas'],
    ], 'Globus.'),
    match('Poveži pojam s opisom.', [
      ['Ekvator', 'razdvaja dvije polulopte'], ['meridijan', 'spaja polove'], ['paralela', 'prati smjer Ekvatora'],
    ]),
    note('U kojem dijelu Evrope je Balkan? Navedi susjede BiH.', [
      'Na karti pronađi Jadransko more i Bosnu i Hercegovinu.', 'Koje dvije susjedne države BiH imaju jadransku obalu?',
    ], 'Balkan je na jugoistoku Evrope. Susjedi su Hrvatska, Srbija i Crna Gora. Hrvatska i Crna Gora imaju jadransku obalu.'),
  ],
  worldReview: () => [
    pictures('Pronađi proizvođača u lancu ishrane. Jedan bod.', [
      [Rabbit, 'zec'], [Sprout, 'trava'], [Bird, 'sova'],
    ], 'Trava. Jedan bod.'),
    match('Spoji tri para. Svaki par vrijedi jedan bod.', [
      ['Semberija', 'ravnica'], ['Maglić', 'planina'], ['Neretva', 'rijeka'],
    ]),
    decide('Zaokruži DA ili NE. Svaki odgovor vrijedi jedan bod.', [
      ['Jedan vijek traje sto godina.', true], ['Ugalj je obnovljivi izvor energije.', false], ['Staro pismo je pisani izvor.', true],
    ]),
  ],
  worldFire: () => [
    pictures('Koji od prikazanih materijala lako gori?', [
      [Newspaper, 'papir'], [Droplets, 'voda'], [Mountain, 'kamen'],
    ], 'Papir. Odgovaramo samo na osnovu slike.'),
    decide('Označi DA ili NE. Ništa ne isprobavaj.', [
      ['Šibice su igračka.', false], ['Oštećen uređaj prijavljujem odraslima.', true], ['Prostor ispred izlaza treba biti slobodan.', true],
    ]),
    note('Uz učitelja pronađi znak za izlaz na planu škole.', [
      'Precrtaj oznaku i strelicu s plana. Objasni šta pokazuju.',
    ], 'Provjeriti prema planu škole. Strelica pokazuje smjer kretanja prema izlazu.', true),
  ],
};

export const worldPracticeSheets = Object.fromEntries(
  WORLD_PRACTICE_IDS.map(id => [id, () => worksheet(id, sheets[id]())]),
) as Record<WorldPracticeId, () => ReturnType<typeof worksheet>>;

export const worldPracticeAnswers = (id: WorldPracticeId) => solutions(sheets[id]());
