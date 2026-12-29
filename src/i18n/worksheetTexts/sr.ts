import { mathGeneratorSr } from '../mathGenerator/sr';
import { subjectSheets } from '../subjectSheets';
import { worksheetAboutSr } from '../worksheetAbout/sr';
import { worksheetCategoriesSr } from '../worksheetCategories/sr';
import { worksheetGuidesSr } from '../worksheetGuides/sr';
import type { SubjectText } from '../subjectText/types';
import type { WorksheetId } from '../../games/ids';

// Tekst radnih listova. Odvojen je od rječnika (locales/) jer je velik, a treba samo stranicama listova:
// u browseru ga učitava useWorksheetLocale(), a u Node-u ga dictionaries.ts spaja sa rječnikom.
export const worksheetTextsSr = {
  // „O ovom listu“ za roditelje i učitelje.
  about: worksheetAboutSr,
  // Uvodi tematskih stranica (src/games/categories.ts).
  categories: worksheetCategoriesSr,
  // Proširen tekst ispod lista.
  guides: worksheetGuidesSr,
  // Prevod teksta u crtežima listova po predmetima; null = tekst ostaje na srpskom.
  subjectText: null as SubjectText | null,
  // Generator listića iz matematike.
  generator: mathGeneratorSr,
  labels: {
    dayParts: {
      morning: 'Jutro',
      noon: 'Podne',
      evening: 'Veče',
      night: 'Noć',
    },
    routine: {
      wakeUp: 'Budim se',
      breakfast: 'Doručak',
      school: 'Škola',
      lunch: 'Ručak',
      play: 'Igra',
      sleep: 'Spavanje',
    },
    weekdays: ['ponedjeljak', 'utorak', 'srijeda', 'četvrtak', 'petak', 'subota', 'nedjelja'],
    yesterday: 'Juče:',
    today: 'Danas:',
    tomorrow: 'Sutra:',
    months: ['januar', 'februar', 'mart', 'april', 'maj', 'jun', 'jul', 'avgust', 'septembar', 'oktobar', 'novembar', 'decembar'],
    seasons: {
      winter: 'zima',
      spring: 'proljeće',
      summer: 'ljeto',
      autumn: 'jesen',
    },
    year: 'Godina',
    birthday: 'Moj rođendan je u mjesecu:',
    handWash: {
      wet: 'Pokvasi ruke',
      soap: 'Nasapunjaj',
      rub: 'Trljaj ruke',
      dry: 'Isperi i obriši',
    },
    traffic: {
      stop: 'STANI!',
      wait: 'PAZI!',
      go: 'KRENI!',
    },
    food: {
      everyday: 'Svaki dan',
      sometimes: 'Ponekad',
    },
    bins: {
      paper: 'Papir',
      plastic: 'Plastika',
      glass: 'Staklo',
    },
    feelings: {
      happy: 'Sreća',
      sad: 'Tuga',
      angry: 'Ljutnja',
      scared: 'Strah',
      surprised: 'Iznenađenje',
      calm: 'Mir',
    },
    feelToday: 'Danas se osjećam:',
    answer: 'Odgovor:',
    calculation: 'Račun:',
    daysOrder: {
      neighbours: 'Upiši dan koji je prije i dan koji je poslije.',
      missingMonth: 'Upiši mjesec koji nedostaje.',
      monthSeason: 'Spoji mjesec sa godišnjim dobom.',
    },
    calendarTasks: [
      'Koji je dan u sedmici 1. u mjesecu?',
      'Koji je dan 15. u mjesecu?',
      'Zaokruži sve nedjelje. Koliko ih ima u ovom mjesecu?',
      'Oboji žutom bojom sve subote i nedjelje.',
      'Koliko dana ima ovaj mjesec?',
      'Danas je 10. Koji će datum biti tačno za jednu sedmicu?',
      'Koji je datum bio dva dana prije 20.?',
    ],
    wordProblems: [
      'Mia je za užinu pojela 3 jabuke, a Luka 4 banane. Koliko su voćki pojeli zajedno?',
      'Na tanjiru je bilo 12 šargarepa. Djeca su pojela 5. Koliko je šargarepa ostalo na tanjiru?',
      'Sedmica ima 7 dana. Koliko dana imaju 3 sedmice?',
      'Ana trenira 2 puta svake sedmice. Koliko treninga ima za 4 sedmice?',
      'Nastava počinje u 8 sati i traje 4 sata. U koliko sati se nastava završava?',
      'Godina ima 12 mjeseci i 4 godišnja doba. Koliko mjeseci traje jedno godišnje doba?',
      'Razred je skupio 18 plastičnih flaša i 9 staklenih tegli. Koliko su ambalaže skupili ukupno?',
      'Na semaforu je čekalo 15 automobila. Kad se upalilo zeleno svjetlo, prošlo je 9 automobila. Koliko ih je još čekalo?',
      'Ruke peremo najmanje 20 sekundi. Koliko sekundi peremo ruke ako ih tokom dana operemo 3 puta?',
      'Luka je zaspao u 9 sati uveče, a probudio se u 7 sati ujutru. Koliko sati je spavao?',
    ],
    winterPack: {
      day: 'Dan',
      planHeading: 'Moj plan za zimski raspust',
      planHint: 'Redoslijed možeš mijenjati. Važno je da svaki dan uradiš po jedan list.',
      parentsTitle: 'Za roditelje',
      parentsText: 'Jedan list dnevno, 15 do 20 minuta, sasvim je dovoljan. Sjedite pored djeteta, pitajte ga kako je razmišljalo i pohvalite trud, a ne samo tačan odgovor. Paket je za predškolce i prvake (5–7 godina).',
      diplomaTitle: 'Diploma',
      diplomaText: 'Svi listovi su gotovi. Bravo! Upiši ime na liniju i oboji Snješka.',
      diplomaHeading: 'DIPLOMA',
      diplomaFor: 'dodjeljuje se',
      diplomaReason: 'za uspješno završen paket za zimski raspust',
      signature: 'Potpis roditelja',
    },
    wildAnimals: {
      coverTitle: 'Divlje životinje',
      coverSubtitle: 'Bojanka sa 12 životinja iz naših šuma i dalekih zemalja',
      drawTitle: 'Nacrtaj svoju divlju životinju',
      drawName: 'Moja životinja se zove:',
      animals: {
        bear: { name: 'Medvjed', fact: 'Medvjed živi i u šumama Bosne i Hercegovine. Zimu prespava u brlogu.' },
        giraffe: { name: 'Žirafa', fact: 'Žirafa je najviša životinja na svijetu. Lišće bere sa samog vrha drveta.' },
        owl: { name: 'Sova', fact: 'Sova lovi noću. Glavu može da okrene skoro do leđa.' },
        lion: { name: 'Lav', fact: 'Lavovi žive u čoporu. Lavlja rika čuje se kilometrima daleko.' },
        hedgehog: { name: 'Jež', fact: 'Jež ima hiljade bodlji. Kad se uplaši, sklupča se u loptu.' },
        zebra: { name: 'Zebra', fact: 'Svaka zebra ima svoje pruge. Ne postoje dvije iste.' },
        wolf: { name: 'Vuk', fact: 'Vuk živi u čoporu. Zavija da bi se javio ostalim vukovima.' },
        crocodile: { name: 'Krokodil', fact: 'Krokodil satima leži u vodi, a vire mu samo oči i nos.' },
        squirrel: { name: 'Vjeverica', fact: 'Vjeverica u jesen sakriva lješnike i žireve za zimu.' },
        elephant: { name: 'Slon', fact: 'Slon je najveća životinja na kopnu. Surlom pije vodu i tušira se.' },
        penguin: { name: 'Pingvin', fact: 'Pingvin ne leti, ali odlično roni i pliva.' },
        monkey: { name: 'Majmun', fact: 'Majmun spretno skače sa grane na granu.' },
      },
    },
    forestAnimals: {
      bear: { name: 'Medo', fact: 'Medvjedići se rađaju zimi u brlogu i ostaju sa mamom skoro dvije godine.' },
      fox: { name: 'Lisica', fact: 'Lisica ima odličan sluh. Čuje i miša koji se kreće ispod snijega.' },
      hedgehog: { name: 'Jež', fact: 'Jež jede bube i puževe, pa je pravi prijatelj svake bašte.' },
      owl: { name: 'Sova', fact: 'Sova leti potpuno nečujno, jer ima mekano perje.' },
      rabbit: { name: 'Zeko', fact: 'Zec okreće duge uši na sve strane i tako izdaleka čuje opasnost.' },
      fawn: { name: 'Lane', fact: 'Lane ima bijele tačkice na krznu da bi se lakše sakrilo u travi.' },
      squirrel: { name: 'Vjeverica', fact: 'Vjeverica ne pronađe sve plodove koje zakopa, pa iz nekih izrastu nova stabla.' },
      raccoon: { name: 'Rakun', fact: 'Rakun potiče iz Sjeverne Amerike. Hranu često opipava i kvasi u vodi.' },
      frog: { name: 'Žabica', fact: 'Žaba je na početku punoglavac koji živi u vodi, a noge dobije kasnije.' },
    },
    puppies: {
      bone: { title: 'Štene i koska', note: 'Smisli ime za ovo štene i reci ga naglas.' },
      ball: { title: 'Igra s loptom', note: 'Koju igru ti najviše voliš da igraš sa prijateljima?' },
      basket: { title: 'Slatki snovi u korpi', note: 'Štenci spavaju i po 18 sati dnevno. Oboji ćebence toplim bojama.' },
      glasses: { title: 'Štene s naočarima', note: 'Kojim bojama ćeš obojiti naočare, mašnu i cvijeće?' },
      bath: { title: 'Vrijeme za kupanje', note: 'Pse kupamo posebnim šamponom za pse, a ne našim.' },
      rain: { title: 'Šetnja po kiši', note: 'Šta tebi treba kad pada kiša? Nacrtaj to pored šteneta.' },
      swing: { title: 'Na ljuljašci u parku', note: 'Na grani sjedi ptičica. Pronađi je i oboji.' },
      skateboard: { title: 'Vožnja skejtborda', note: 'Štene nosi kacigu. Šta ti nosiš kad voziš bicikl ili rolere?' },
      friends: { title: 'Najbolji prijatelji', note: 'Pas i mačka mogu biti najbolji prijatelji. Ko je tvoj najbolji prijatelj?' },
    },
    cars: {
      car: { title: 'Veseli auto', note: 'Kojom bojom ćeš obojiti auto? Kakve je boje auto koji ti se najviše sviđa?' },
      race: { title: 'Trkaći auto', note: 'Na cilju se maše zastavicom sa crnim i bijelim kvadratićima. Prebroj oblake na nebu.' },
      fire: { title: 'Vatrogasni kamion', note: 'Vatrogasce zovemo na broj 123. Vatrogasni kamion je najčešće crven.' },
      police: { title: 'Policijski auto', note: 'Policiju zovemo na broj 122. Pronađi zvijezdu na vratima i oboji je.' },
      bus: { title: 'Školski autobus', note: 'Kako ti ideš u školu ili vrtić: pješke, autom ili autobusom?' },
      excavator: { title: 'Bager', note: 'Bager kopa zemlju velikom kašikom. Šta bi ti iskopao bagerom?' },
      dumper: { title: 'Kamion kiper', note: 'Kiper prevozi kamenje i pijesak. Pronađi kamenčiće koji se smiju.' },
      tractor: { title: 'Traktor', note: 'Traktor ore njivu i vuče prikolicu. Pronađi sunce i štalu na slici.' },
      jeep: { title: 'Terenski džip', note: 'Džip ima velike točkove za blato i brda. Pronađi sve cvjetiće na livadi.' },
    },
    fruitVeg: {
      friends: { title: 'Voće i povrće', note: 'Koje voće i povrće prepoznaješ na slici? Reci njihova imena naglas.' },
      applePear: { title: 'Voće: Jabuka i kruška', note: 'Jabuka može biti crvena, žuta ili zelena. Kojom bojom ćeš je obojiti?' },
      strawberryCherry: { title: 'Voće: Jagoda i trešnje', note: 'Jagoda ima sjemenke spolja, na kori. Koliko trešanja vidiš?' },
      bananaGrapes: { title: 'Voće: Banana i grožđe', note: 'Grožđe može biti zeleno ili plavo. Prebroj zrna grožđa.' },
      watermelon: { title: 'Voće: Lubenica', note: 'Lubenica je spolja zelena, a iznutra crvena. Prebroj sjemenke na kriški.' },
      tomatoPepper: { title: 'Povrće: Paradajz i paprika', note: 'Paprika može biti zelena, žuta ili crvena. Oboji svaku papriku drugom bojom.' },
      carrotPumpkin: { title: 'Povrće: Mrkva i bundeva', note: 'Bundeve sazrijevaju u jesen. Šta se sve može napraviti od bundeve?' },
      broccoliCabbage: { title: 'Povrće: Brokoli i kupus', note: 'Brokoli liči na malo drvo. Koje povrće ti najviše voliš?' },
      cucumberPeas: { title: 'Povrće: Krastavac i grašak', note: 'Prebroj zrna graška u mahuni.' },
    },
    leaves: {
      sprout: { title: 'Mala biljka', note: 'Biljka raste iz sjemena. Šta joj treba da poraste? Voda, sunce i zemlja!' },
      kinds: { title: 'Hrast, javor, breza, ginko i palma', note: 'Svako drvo ima svoj list. Koje od ovih listova možeš pronaći u parku?' },
      bigLeaf: { title: 'Veliki list sa žilicama', note: 'Kroz žilice list dobija vodu. Oboji svako polje drugom bojom.' },
      mouse: { title: 'Miš ispod lista', note: 'Miš koristi list kao kišobran. Šta ti nosiš kad pada kiša?' },
      caterpillar: { title: 'Gusjenica na listu', note: 'Gusjenica jede lišće, a jednog dana postane leptir.' },
      bird: { title: 'Ptica i gnijezdo', note: 'Ptica nosi list u gnijezdo. Pronađi žireve na grani.' },
      path: { title: 'Jesenja šumska staza', note: 'U jesen lišće postaje žuto, narandžasto, crveno i smeđe. Oboji ga jesenjim bojama.' },
      squirrel: { title: 'Vjeverica na ljuljašci', note: 'Ljuljaška je napravljena od lista. Pronađi pečurke ispod vjeverice.' },
      stream: { title: 'Lišće na potoku', note: 'Prebroj listove koji plove potokom.' },
    },
    numbers: {
      oneTwoThree: { title: '1, 2, 3', note: 'Brojimo zajedno: jedan, dva, tri! Koliko ti imaš godina?' },
      zero: { title: '0 — Nula', note: 'Nula znači da nema ništa. Pronađi na slici još nešto okruglo kao nula.' },
      one: { title: '1 — Jedan', note: 'Na vrhu jedinice raste jedan cvijet. Oboji ga.' },
      two: { title: '2 — Dva', note: 'Pored dvojke lete dva leptira. Pokaži dva prsta.' },
      three: { title: '3 — Tri', note: 'Trojka ima dva balona. Nacrtaj još jedan, da budu tri.' },
      four: { title: '4 — Četiri', note: 'Nacrtaj četiri cvijeta oko četvorke.' },
      five: { title: '5 — Pet', note: 'Ruka ima pet prstiju. Prebroj prste na svojoj ruci.' },
      six: { title: '6 — Šest', note: 'Šestica drži bojicu. Nacrtaj šest tačkica na bojici.' },
      seven: { title: '7 — Sedam', note: 'Sedmica slavi rođendan! Prebroj balone i bombone.' },
      eight: { title: '8 — Osam', note: 'Osmica je u svemiru. Prebroj planete oko nje.' },
      nine: { title: '9 — Devet', note: 'Devetka jede sladoled. Nacrtaj devet tačkica na kornetu.' },
    },
    basketball: {
      shot: { title: 'Šut na koš', note: 'Lopta leti prema košu. Da li će ući? Oboji loptu narandžastom bojom.' },
      dribble: { title: 'Vođenje lopte', note: 'Košarkaš vodi loptu jednom rukom. Koji broj piše na njegovom dresu?' },
      jumpBall: { title: 'Početak utakmice', note: 'Sudija baca loptu uvis, a dva igrača skaču. Kojim bojama ćeš obojiti dresove?' },
      dunk: { title: 'Zakucavanje', note: 'Pronađi broj na dresu. Koliko oblaka vidiš na nebu?' },
      celebration: { title: 'Slavlje poslije koša', note: 'Prijatelji se raduju zajedno. Kako ti pokazuješ drugaru da je bio dobar?' },
      cheerleaders: { title: 'Navijačice', note: 'Navijačice bodre svoj tim. Prebroj pompone.' },
      trophy: { title: 'Pehar za pobjednika', note: 'Pehar je često zlatne boje. Prebroj male lopte oko pehara.' },
    },
    summer: {
      sun: { title: 'Sunce s naočarima', note: 'Sunce nosi naočare za sunce. Šta još nosimo da nas sunce ne opeče?' },
      beach: { title: 'Plaža i palme', note: 'Pronađi raka, morsku zvijezdu i školjke na pijesku.' },
      pool: { title: 'Kupanje u bazenu', note: 'Koliko je djece u bazenu? Voliš li da se kupaš?' },
      iceCream: { title: 'Ljetnji sladoled', note: 'Koji je tvoj omiljeni ukus sladoleda? Oboji kugle tim bojama.' },
      sandCastle: { title: 'Dvorac od pijeska', note: 'Prebroj kule na dvorcu od pijeska. Šta ti voliš da praviš na plaži?' },
      camping: { title: 'Kampovanje u prirodi', note: 'Djeca sjede oko vatre pod zvijezdama. Pronađi mjesec na nebu.' },
      lemonade: { title: 'Štand sa limunadom', note: 'Limunada se pravi od limuna, vode i malo šećera. Prebroj limune.' },
    },
    family: {
      boardGame: { title: 'Društvena igra', note: 'Koju igru vi igrate zajedno kod kuće?' },
      lunch: { title: 'Porodični ručak', note: 'Ko sjedi za stolom? Ko sve ruča sa tobom?' },
      park: { title: 'Šetnja u parku', note: 'Ko vozi bebu u kolicima? Pronađi kucu na stazi.' },
      movieNight: { title: 'Filmsko veče', note: 'Porodica gleda film i jede kokice. Koji crtani film ti najviše voliš?' },
      baking: { title: 'Priprema kolača', note: 'Svako pomaže u kuhinji. Prebroj jaja u kutiji.' },
      picnic: { title: 'Porodični piknik', note: 'Šta biste vi ponijeli na piknik? Pronađi medu i leptire.' },
      school: { title: 'Odlazak u školu', note: 'Roditelji mašu djetetu koje ide u školu. Šta ti nosiš u ranacu?' },
    },
    fathersDay: {
      banner: { title: 'Volimo tatu', note: 'Šta tvoj tata najviše voli? Oboji transparent njegovom omiljenom bojom.' },
      ball: { title: 'Igra loptom sa tatom', note: 'Koju igru najviše voliš da igraš sa tatom?' },
      bedtime: { title: 'Priča za laku noć', note: 'Tata čita priču za laku noć. Koja je tvoja omiljena priča?' },
      bike: { title: 'Vožnja bicikla sa tatom', note: 'Tata i dijete nose kacige. Zašto je kaciga važna kad vozimo bicikl?' },
      shoulders: { title: 'Na tatinim ramenima', note: 'Pronađi pticu i leptira na slici.' },
      treehouse: { title: 'Gradnja kućice na drvetu', note: 'Koji alat vidiš na slici? Pokaži čekić, testeru i metar.' },
      fishing: { title: 'Pecanje sa tatom', note: 'Šta sve treba za pecanje? Pronađi kantu i kutiju.' },
    },
    earth: {
      hello: { title: 'Planeta Zemlja', note: 'Zemlja je naša planeta. More je plavo, a kopno zeleno i smeđe.' },
      hands: { title: 'Čuvajmo našu planetu', note: 'Kako ti možeš čuvati prirodu? Smisli jedan način.' },
      space: { title: 'Zemlja u svemiru', note: 'Pronađi Sunce, Mjesec, raketu i još jednu planetu.' },
      trees: { title: 'Sadimo drveće', note: 'Drveće nam daje kiseonik i hlad. Šta treba mladoj biljci da raste?' },
      recycling: { title: 'Recikliranje otpada', note: 'Papir, plastika i staklo idu u posebne kante. Šta ide u koju kantu?' },
      astronauts: { title: 'Putovanje oko Zemlje', note: 'Astronauti lete u svemir raketom. Prebroj rakete na slici.' },
      friends: { title: 'Prijatelji planete', note: 'Djeca iz cijelog svijeta drže se za ruke. Koliko je djece na slici?' },
    },
    bicycle: {
      mountainBike: { title: 'Brdski bicikl', note: 'Pokaži točkove, pedale, sjedište i volan.' },
      ride: { title: 'Vožnja bicikla', note: 'Šta dječak nosi u korpi? Nacrtaj nešto u njoj.' },
      family: { title: 'Porodična vožnja', note: 'Cijela porodica nosi kacige. Koliko je bicikala na slici?' },
      trainingWheels: { title: 'Bicikl sa pomoćnim točkovima', note: 'Pomoćni točkovi pomažu dok učimo da vozimo. Ko te je naučio da voziš bicikl?' },
      race: { title: 'Biciklistička trka', note: 'Ko je najbliži cilju? Prebroj bicikliste.' },
      oldBike: { title: 'Starinski bicikl', note: 'Nekada su bicikli imali jedan veliki i jedan mali točak. Po čemu se razlikuje od tvog bicikla?' },
      iceCream: { title: 'Sladoled na biciklu', note: 'Sladoledžija prodaje sladoled sa bicikla. Prebroj kornete.' },
    },
    weather: {
      storm: { title: 'Oluja', note: 'Kad sijeva i grmi, sklanjamo se u kuću. Prebroj munje.' },
      sunny: { title: 'Sunčan dan', note: 'Šta voliš da radiš kad je sunčan dan?' },
      rain: { title: 'Kišni oblaci', note: 'Kiša zaliva drveće i cvijeće. Pronađi potok na slici.' },
      windy: { title: 'Vjetrovit dan', note: 'Vjetar nosi lišće i zmajeve. Koliko zmajeva leti na nebu?' },
      snow: { title: 'Snježna zima', note: 'Iz dimnjaka izlazi dim. Prebroj pahulje.' },
      puddles: { title: 'Igra na kiši', note: 'Šta nosimo kad pada kiša? Pronađi žabu kod bare.' },
      rainbow: { title: 'Duga poslije kiše', note: 'Duga se pojavi kad sunce zasija poslije kiše. Oboji je redom: crvena, narandžasta, žuta, zelena, plava.' },
    },
    manners: {
      watering: { title: 'Zalijevanje biljke', note: 'Biljke trebaju vodu, kao i mi. Da li ti brineš o nekoj biljci?' },
      sweeping: { title: 'Čišćenje dvorišta', note: 'Djevojčica skuplja lišće. Kako ti pomažeš kod kuće?' },
      elderly: { title: 'Pomoć starijima', note: 'Dječak pomaže djedu da hoda. Kako možemo pomoći starijima?' },
      kitchen: { title: 'Pomoć u kuhinji', note: 'Dječak pere sudove. Šta ti možeš uraditi u kuhinji?' },
      study: { title: 'Učenje i red', note: 'Na stolu je sve na svom mjestu. Šta ti držiš na svom stolu?' },
      words: { title: 'Lijepe riječi', note: 'Izvini, hvala i molim su čarobne riječi. Kada ih kažemo?' },
      sharing: { title: 'Dijeljenje igračaka', note: 'Kada dijelimo igračke, igra je ljepša. Sa kim ti dijeliš igračke?' },
    },
    tools: {
      wrench: { title: 'Ključ i odvijač', note: 'Ključem se pritežu matice, a odvijačem šarafi. Ko kod vas kući popravlja stvari?' },
      pliers: { title: 'Kliješta', note: 'Kliještima se drži i savija žica. Alat koristimo samo uz odraslu osobu.' },
      shovels: { title: 'Lopata i ašov', note: 'Lopatom i ašovom kopamo zemlju. Šta bismo mogli posaditi u bašti?' },
      roller: { title: 'Valjak za krečenje', note: 'Valjkom se kreče zidovi. Koje boje bi bili zidovi tvoje sobe iz snova?' },
      wheelbarrow: { title: 'Kolica', note: 'U kolicima se prevozi zemlja, pijesak i cigle. Šta još možemo prevesti kolicima?' },
      saw: { title: 'Ručna testera', note: 'Testera ima oštre zupce i njome se reže drvo. Šta je u tvojoj sobi napravljeno od drveta?' },
      hammer: { title: 'Čekić', note: 'Veseli čekić zakucava eksere. Nacrtaj pored njega nekoliko eksera.' },
    },
    flowers: {
      bird: { title: 'Ptičica na rascvjetaloj grani', note: 'Proljeće je stiglo! Koje ptice dolaze u vaše dvorište ili na prozor?' },
      mandala: { title: 'Cvjetna mandala', note: 'Latice istog oblika oboji istom bojom i pogledaj kakav se uzorak pojavi.' },
      vase: { title: 'Vaza sa cvijećem', note: 'U vazi su lale i narcisi. Kome želiš pokloniti ovaj buket?' },
      heart: { title: 'Cvjetno srce', note: 'Srce je napravljeno od ruža, lala i suncokreta. Koji je tvoj omiljeni cvijet?' },
      basket: { title: 'Korpa sa cvijećem', note: 'Koliko različitih cvjetova vidiš u korpi?' },
      bee: { title: 'Pčela iznad cvijeća', note: 'Pčela skuplja nektar iz cvjetova i od njega pravi med. Pronađi lavandu na slici.' },
      wreath: { title: 'Cvjetni vijenac', note: 'Prebroj leptire u vijencu. U sredinu možeš nacrtati sebe ili napisati svoje ime.' },
    },
    insects: {
      bee: { title: 'Pčelica', note: 'Pčelica ima žute i crne pruge. Kakav zvuk pravi pčela?' },
      caterpillar: { title: 'Gusjenica na panju', note: 'Od gusjenice jednog dana nastane leptir. Pronađi leptire na slici.' },
      snailButterfly: { title: 'Puž i leptir', note: 'Puž nosi svoju kućicu na leđima. Ko je brži, puž ili leptir?' },
      butterfly: { title: 'Leptir', note: 'Krila leptira su ista s lijeve i desne strane. Oboji ih istim bojama.' },
      ladybird: { title: 'Bubamara na grani', note: 'Bubamara je crvena s crnim tačkicama. Prebroj tačkice na njenim krilima.' },
      ant: { title: 'Mrav na livadi', note: 'Mravi rade zajedno i nose teret veći od sebe. Prebroj cvjetove oko mrava.' },
      dragonfly: { title: 'Vilin konjic', note: 'Vilin konjic ima četiri prozirna krila i živi pored vode. Oboji cvjetove oko njega.' },
    },
    pizza: {
      slice: { title: 'Parče pice', note: 'Šta ti voliš na pici? Dodaj na parče svoje omiljene dodatke.' },
      board: { title: 'Cijela pica na dasci', note: 'Na koliko je parčadi pica isječena? Prebroj ih.' },
      box: { title: 'Otvorena kutija pice', note: 'Pica je tek stigla i još se puši. Pazi, vruća je!' },
      chef: { title: 'Pica majstor', note: 'Pica majstor peče picu u peći. Šta je potrebno da se umijesi tijesto?' },
      kids: { title: 'Djeca jedu picu', note: 'Koliko je djece za stolom? Ako svako dobije po jedno parče, koliko parčadi treba?' },
      happySlice: { title: 'Veselo parče pice', note: 'Parče pice pleše od sreće. Nacrtaj mu prijatelja.' },
      ingredients: { title: 'Sastojci za picu', note: 'Pečurka, paradajz, sir, bosiljak i paprika. Koji sastojak ti je najdraži?' },
    },
    bunnies: {
      carrot: { title: 'Zečić i šargarepa', note: 'Šta ti voliš da jedeš za užinu? Nacrtaj to pored zečića.' },
      wreath: { title: 'Zečić s cvjetnim vijencem', note: 'Prebroj cvjetove u vijencu i oboji svaki drugom bojom.' },
      basket: { title: 'Zečić u korpi', note: 'Kojom bojom ćeš obojiti mašnu? A korpu?' },
      rainbow: { title: 'Zečić ispod duge', note: 'Duga ima sedam boja. Pokušaj ih poredati: crvena, narandžasta, žuta, zelena, plava, modra, ljubičasta.' },
      garden: { title: 'Zečić u bašti', note: 'Koje povrće vidiš u korpi? Šta raste u vašoj bašti ili na pijaci?' },
      tortoise: { title: 'Zec i kornjača', note: 'Poznaješ li basnu o zecu i kornjači? Ko je pobijedio u trci i zašto?' },
      sleepy: { title: 'Uspavani zečić', note: 'Zečić spava. Pronađi sve leptire i pečurke na slici.' },
      tophat: { title: 'Zečić u cilindru', note: 'Zečić pleše. Uz koju pjesmu ti voliš da plešeš?' },
      family: { title: 'Porodica zečića', note: 'Koliko je zečića na slici? Ko je sve u tvojoj porodici?' },
    },
  },
  sheets: {
    testGrade1: {
      title: 'Diferencirani test za 1. razred (3 nivoa znanja)',
      text: 'Provjera za učenike prvog razreda: I nivo (računanje do 10, prvo slovo riječi, živa priroda), II nivo (sabiranje i oduzimanje do 20, rastavljanje riječi na slogove, godišnja doba), III nivo (tekstualni zadatak i sastavljanje rečenice od datih riječi).',
    },
    testGrade2: {
      title: 'Diferencirani test za 2. razred (3 nivoa znanja)',
      text: 'Provjera za učenike drugog razreda: I nivo (račun do 100 bez prelaza, imenice, domaće i divlje životinje), II nivo (račun sa prelazom, vrste rečenica, strane svijeta), III nivo (tekstualni zadatak u dva koraka i ispravljanje rečenice).',
    },
    testGrade3: {
      title: 'Diferencirani test za 3. razred (3 nivoa znanja)',
      text: 'Provjera za učenike trećeg razreda: I nivo (tablica množenja i dijeljenja, glagoli, oblici reljefa), II nivo (izrazi sa zagradama, rod i broj imenica, tekuće i stajaće vode), III nivo (jednačina, tekstualni zadatak i orijentacija u prirodi).',
    },
    testGrade4: {
      title: 'Diferencirani test za 4. razred (3 nivoa znanja)',
      text: 'Provjera za učenike četvrtog razreda: I nivo (višecifreni brojevi, subjekat i predikat, organi čovjeka), II nivo (pisano množenje i dijeljenje, obim i površina pravougaonika, fotosinteza), III nivo (površina i cijena poda, pouka basne).',
    },
    testGrade5: {
      title: 'Diferencirani test za 5. razred (3 nivoa znanja)',
      text: 'Provjera za učenike petog razreda: I nivo (razlomci jednakih imenilaca, padeži, razmjernik), II nivo (razlomci i decimalni brojevi, služba riječi, građa Zemlje), III nivo (računanje uglova, stilske figure i kratko mišljenje).',
    },
    testMathOperations: {
      title: 'Diferencirani test: Sabiranje i oduzimanje (3 nivoa znanja)',
      text: 'Diferencirana kontrolna vježba iz matematike: I nivo (osnovni račun do 20), II nivo (računanje do 100 sa zagradama i nepoznatim brojem), III nivo (složeni tekstualni zadatak i logički zadatak o tri uzastopna broja).',
    },
    testLanguageGrammar: {
      title: 'Diferencirani test: Srpski jezik i gramatika (3 nivoa znanja)',
      text: 'Diferencirana provjera iz maternjeg jezika: I nivo (vrste rečenica i veliko slovo), II nivo (imenice, glagoli, pridjevi, rod i broj), III nivo (ispravka grešaka i kratak opis sa pridjevima).',
    },
    testNatureSociety: {
      title: 'Diferencirani test: Priroda i društvo — Svijet oko nas (3 nivoa znanja)',
      text: 'Diferencirani test o prirodi: I nivo (staništa, neživa priroda i dijelovi biljke), II nivo (domaće i divlje životinje, kretanje Zemlje i godišnja doba), III nivo (lanac ishrane i štednja vode i manje plastičnog otpada).',
    },
    testReadingComprehension: {
      title: 'Diferencirani test: Čitanje sa razumijevanjem (3 nivoa znanja)',
      text: 'Diferencirani test razumijevanja pročitanog teksta: I nivo (glavni likovi, godišnje doba i činjenice iz priče), II nivo (hronološki redoslijed događaja i uzroci), III nivo (glavna poruka basne i lični stav).',
    },
    ...subjectSheets,
    testMultiplicationDivision: {
      title: 'Diferencirani test: Množenje i dijeljenje (3 nivoa znanja)',
      text: 'Diferencirana provjera operacija: I nivo (osnovni primjeri iz tablice i zbir jednakih sabiraka), II nivo (redoslijed operacija, poređenje i nepoznati broj), III nivo (tekstualni zadatak u dva koraka i logički zadatak).',
    },
    coloringClassroom: {
      title: 'Bojanka: Moja učionica i škola',
      text: 'Oboji veselu učionicu, nasmijanu učiteljicu, đake u klupama, školsku tablu i globus svojim najljepšim bojama.',
    },
    coloringSeasons: {
      title: 'Bojanka: Četiri godišnja doba',
      text: 'Četiri slike prirode na jednom listu: proljeće sa cvjetićima, toplo ljeto sa suncem, jesenje lišće sa vjevericom i snježna zima sa Sneškom Bjelićem.',
    },
    coloringSpring: {
      title: 'Bojanka: Proljeće u cvatu i pčelice',
      text: 'Oboji buđenje prirode, rascvjetalo drveće i proljećno cvijeće, veselu pčelicu, leptira i toplo nasmijano proljećno sunce.',
    },
    coloringSummer: {
      title: 'Bojanka: Ljeto na plaži i dvorac od pijeska',
      text: 'Oboji ljetnje radosti pored mora, veliki dvorac od pijeska sa kulama, suncobran, šarenu loptu i veselog morskog račića.',
    },
    coloringAutumn: {
      title: 'Bojanka: Jesenja šuma i šumske životinje',
      text: 'Oboji jesenje čarolije u šumi: vrijednog ježića sa jabukom na leđima, vjevericu sa žirom, mudru sovu i opalo šareno lišće.',
    },
    coloringWinter: {
      title: 'Bojanka: Zimske radosti i sankanje',
      text: 'Oboji Sneška Bjelića sa kapom i šalom, sanke na snijegu, jelke i pahulje.',
    },
    coloringAnimals: {
      title: 'Bojanka: Domaće životinje na farmi',
      text: 'Oboji veselu kravicu, mekanu ovčicu, štene, petla na ogradi i seosko imanje.',
    },
    coloringSafari: {
      title: 'Bojanka: Safari i divlje životinje',
      text: 'Upoznaj divlji svijet afričke savane: oboji hrabrog lavića sa grivom, visoku žirafu, majmunčića na drvetu i afričko sunce.',
    },
    coloringPets: {
      title: 'Bojanka: Kućni ljubimci',
      text: 'Oboji najdraže kućne ljubimce: razigranu macu sa klupkom vune, vjernog psa sa koskom u travi i zlatnu ribicu u akvarijumu.',
    },
    coloringUnderwater: {
      title: 'Bojanka: Podvodni svijet i morske dubine',
      text: 'Zaroni u morsko plavetnilo i oboji dobroćudnog delfina, morsku kornjaču, hobotnicu, morske zvijezde i školjke.',
    },
    coloringSubmarine: {
      title: 'Bojanka: Podmornica i tajanstveno blago',
      text: 'Zaroni žutom podmornicom na samo dno okeana, istraži staru škrinju sa blagom i oboji jata svjetlećih ribica.',
    },
    coloringVehicles: {
      title: 'Bojanka: Saobraćaj i prevozna sredstva',
      text: 'Oboji parnu lokomotivu na šinama, avion visoko na nebu, jedrenjak na talasima i auto na drumu.',
    },
    coloringConstruction: {
      title: 'Bojanka: Građevinske mašine i radovi',
      text: 'Oboji velika vozila na gradilištu: snažni bager koji kopa zemlju, kamion kiper pun pijeska i visoku građevinsku dizalicu.',
    },
    coloringDino: {
      title: 'Bojanka: Dinosaurusi i praistorija',
      text: 'Oboji dobroćudnog dinosaurusa dugog vrata, triceratopsa i slatku bebu dinosaurusa koja tek izviruje iz jajeta.',
    },
    coloringCastle: {
      title: 'Bojanka: Bajkoviti dvorac i zmaj',
      text: 'Oboji čarobni dvorac sa kulama i zastavicama, veselog zmaja sa cvjetićem i dugu na nebu.',
    },
    coloringSpace: {
      title: 'Bojanka: Kosmos, raketa i astronaut',
      text: 'Oboji malog astronauta koji lebdi u svemiru, svemirsku raketu, planete sa prstenom i prijateljskog vanzemaljca.',
    },
    coloringProfessions: {
      title: 'Bojanka: Zanimanja i profesije',
      text: 'Ko želiš da budeš kad porasteš? Oboji hrabrog vatrogasca sa šmrkom, doktora sa stetoskopom i veselog kuvara sa kapom.',
    },
    coloringSports: {
      title: 'Bojanka: Sport i rekreacija za djecu',
      text: 'Oboji sportski dan u parku: djevojčicu na biciklu, dječaka koji šutira fudbalsku loptu, gol, vijaču i pobjednički pehar.',
    },
    coloringMusic: {
      title: 'Bojanka: Muzički orkestar i instrumenti',
      text: 'Zasviraj u bojama: oboji akustičnu gitaru, dirke klavira, bubanj i raspjevane note koje lebde u vazduhu.',
    },
    coloringBakery: {
      title: 'Bojanka: Slatka pekara i kolačići',
      text: 'Oboji najslađe đakonije iz pekare: rođendansku tortu sa svjećicama, krofnu sa posipom i kolačić sa trešnjom.',
    },
    coloringLatin: {
      title: 'Bojanka slova — latinica (A–Ž)',
      text: 'Oboji velika i mala šuplja slova abecede i sličicu uz svako slovo, a zatim na liniji ispod pređi preko sivih slova i napiši ih samostalno.',
    },
    coloringCyrillic: {
      title: 'Бојанка слова — ћирилица (А–Ш)',
      text: 'Обоји велика и мала шупља слова азбуке и сличицу уз свако слово, прочитај ријеч, а затим на линији испод вјежбај писање слова.',
    },
    colorByNumber: {
      title: 'Bojanka po brojevima (1–6)',
      text: 'Pogledaj na vrhu koji broj označava koju boju, pa oboji svako polje na slici odgovarajućom bojom.',
    },
    coloringScenes: {
      title: 'Velika bojanka — priroda, životinje i svemir',
      text: 'Izaberi omiljene drvene bojice i oboji veselu prirodu sa životinjama, svemirsku raketu sa planetama i morski svijet.',
    },
    coloringHandWash: {
      title: 'Bojanka: Perem ruke',
      text: 'Prije jela i poslije igre peremo ruke. Oboji sve četiri slike i ispričaj redom kako se pravilno peru ruke.',
    },
    coloringTraffic: {
      title: 'Bojanka: Semafor i pješački prelaz',
      text: 'Oboji svjetla na semaforu pravim bojama: gore crveno, u sredini žuto, dole zeleno. Ulicu prelazimo samo na pješačkom prelazu, kad je zeleno.',
    },
    coloringFood: {
      title: 'Bojanka: Zdrava hrana',
      text: 'Oboji zdravu hranu na velikom tanjiru — ona nam daje snagu svaki dan. U donjem polju su slatkiši koje jedemo samo ponekad: zaokruži onaj koji najviše voliš.',
    },
    coloringRecycle: {
      title: 'Bojanka: Čuvam prirodu — razvrstaj otpad',
      text: 'Linijom spoji svaku stvar sa kantom u koju je bacamo. Oboji kantu za papir plavo, za plastiku žuto, a za staklo zeleno.',
    },
    coloringFeelings: {
      title: 'Bojanka: Kako se osjećam?',
      text: 'Pogledaj lica i pokaži kako izgleda svako osjećanje. Oboji ih, pa u velikom krugu na dnu nacrtaj kako se ti danas osjećaš.',
    },
    coloringCircus: {
      title: 'Bojanka: Cirkus i mađioničar',
      text: 'Veseli cirkuski svijet: velika šatra sa zastavicama, slončić koji balansira na šarenoj lopti, zeka koji viri iz mađioničarskog šešira i nasmijani klovn sa balonima.',
    },
    coloringJungle: {
      title: 'Bojanka: Tropska prašuma i papagaj',
      text: 'Egzotična prašuma: tukan sa velikim kljunom na grani, šareni papagaj ara, tropski cvjetovi orhideja, lijane i veseli leptirić.',
    },
    coloringRobot: {
      title: 'Bojanka: Prijateljski robot i svemirski drugari',
      text: 'Budućnost i tehnologija: slatki retro robot sa antenicom i ekranom na grudima, leteći mali dron pomagač, zvjezdice i planeta Saturn sa prstenom.',
    },
    coloringGarden: {
      title: 'Bojanka: Veseli vrt i povrtnjak',
      text: 'Život u bašti: nasmijano baštensko strašilo sa slamnatim šeširom, gredica sa sočnim šargarepama i debelom bundevom, suncokret i kanta za zalivanje.',
    },
    coloringPirates: {
      title: 'Bojanka: Gusarski brod i ostrvo sa blagom',
      text: 'Morska pustolovina: veliki jedrenjak sa razapetim jedrima na talasima, pusto pješčano ostrvo sa palmom, leteći galebovi i otvorena škrinja puna blaga.',
    },
    coloringFair: {
      title: 'Bojanka: Zabavni park i vrteška',
      text: 'Praznik radosti i igre: veliki panoramski točak sa kabinama za posjetioce, šareni ringišpil sa konjićima, štand sa šećernom vunom i balonima.',
    },
    timeSequence: {
      title: 'Šta je bilo prvo? Redoslijed događaja',
      text: 'Pogledaj sličice u svakom redu. U kvadratić ispod upiši 1 za ono što se desilo prvo, pa 2, 3 i 4. Zatim oboji sličice.',
    },
    timeDayParts: {
      title: 'Dijelovi dana: jutro, podne, veče i noć',
      text: 'Oboji šta radiš ujutru, u podne, uveče i noću. Pokaži prstom gdje je sunce ujutru, a gdje u podne. Šta radiš kad izađe mjesec?',
    },
    timeRoutine: {
      title: 'Moj dan i sat',
      text: 'Oboji sličice redom kako ide tvoj dan. Na satu pored svake sličice nacrtaj kazaljke — u koliko sati se budiš, ručaš i ideš na spavanje?',
    },
    timeClock: {
      title: 'Koliko je sati? Učimo sat',
      text: 'Na prvoj strani oboji veliki sat, pa ispod svakog malog sata napiši koliko je sati. Na drugoj strani nacrtaj kazaljke: kratku za sate, dugu za minute.',
    },
    timeWeek: {
      title: 'Dani u sedmici — gusjenica',
      text: 'Oboji gusjenicu: dane kad ideš u školu jednom bojom, a vikend drugom. Pročitaj dane redom, pored svakog nacrtaj ili napiši šta tada radiš, pa dopuni juče, danas i sutra.',
    },
    timeYear: {
      title: 'Godina: mjeseci i godišnja doba',
      text: 'Oboji zimske mjesece plavo, proljećne zeleno, ljetnje žuto, a jesenje narandžasto. Pronađi mjesec svog rođendana, nacrtaj u njemu srce i dopuni rečenicu.',
    },
    timeClockRead: {
      title: 'Čitam sat: puni sati i pola sata',
      text: 'Na prvoj strani pogledaj kazaljke i upiši koliko je sati (npr. 6:30). Na drugoj strani linijom spoji svaki sat sa tačnim vremenom.',
    },
    timeClockMath: {
      title: 'Računam sa satom: koliko će biti sati?',
      text: 'Pogledaj koliko je sati na prvom satu i koliko sati treba dodati ili oduzeti. Na drugom satu nacrtaj kazaljke i upiši novo vrijeme.',
    },
    timeDaysOrder: {
      title: 'Dani i mjeseci redom',
      text: 'Upiši dan prije i poslije zadatog dana, dopuni mjesece koji nedostaju i linijom spoji svaki mjesec sa godišnjim dobom kome pripada.',
    },
    timeCalendar: {
      title: 'Čitam kalendar',
      text: 'Pogledaj kalendar jednog mjeseca i odgovori na pitanja ispod njega. U prvom redu kalendara su skraćeni nazivi dana.',
    },
    mathNumberLine: {
      title: 'Brojevna prava: skokovi',
      text: 'Upiši brojeve koji nedostaju na brojevnoj pravoj. Luk pokazuje skok naprijed (+) ili nazad (−) — izračunaj gdje skok završava.',
    },
    mathHouses: {
      title: 'Kućice brojeva — rastavljanje broja',
      text: 'Broj na krovu je zbir dva broja na svakom spratu. Upiši broj koji nedostaje da zajedno daju broj sa krova.',
    },
    mathAdd10: {
      title: 'Sabiranje do 10 (96 zadataka)',
      text: 'Saberi brojeve i upiši zbir u kvadratić. Dvije strane po 48 zadataka — radi polako i provjeri na prstima ili sličicama.',
    },
    mathSub10: {
      title: 'Oduzimanje do 10 (96 zadataka)',
      text: 'Oduzmi i upiši razliku u kvadratić. Dvije strane po 48 zadataka.',
    },
    mathMissing: {
      title: 'Koji broj nedostaje? (do 10 i do 20)',
      text: 'Upiši broj koji nedostaje da jednakost bude tačna. Prva strana do 10, druga do 20.',
    },
    mathAddSub20: {
      title: 'Sabiranje i oduzimanje do 20',
      text: 'Prva strana: bez prelaza preko desetice. Druga strana: sa prelazom preko desetice (npr. 8 + 5, 14 − 6).',
    },
    mathPyramids: {
      title: 'Brojevne piramide',
      text: 'Svaka cigla je zbir dvije cigle ispod nje. Popuni prazne cigle. Prva strana do 20, druga do 100.',
    },
    mathAddSub100: {
      title: 'Sabiranje i oduzimanje do 100',
      text: 'Prva strana: bez prelaza preko desetice. Druga strana: sa prelazom (npr. 37 + 25, 62 − 18). Računaj prvo desetice, pa jedinice.',
    },
    mathMultiply: {
      title: 'Tablica množenja (96 zadataka)',
      text: 'Prva strana: množenje brojevima od 1 do 5. Druga strana: od 6 do 10. Upiši proizvod u kvadratić.',
    },
    mathDivide: {
      title: 'Dijeljenje (96 zadataka)',
      text: 'Prva strana: dijeljenje brojevima od 1 do 5. Druga strana: od 6 do 10. Pomozi se tablicom množenja.',
    },
    writingHandbookLatin: {
      title: 'Kako nastaje priča — priručnik za mlade pisce (latinica)',
      text: 'Za 3, 4. i 5. razred: 12 tema sa pravilima kojih se drže pisci (ideja, junak, mjesto i vrijeme radnje, početak, zaplet, vrhunac, dijalog, pripovjedač, kraj, prepravljanje), primjeri, preporuke za čitanje, vježbe, plan priče i lista za provjeru.',
    },
    writingHandbookCyrillic: {
      title: 'Како настаје прича — приручник за младе писце (ћирилица)',
      text: 'За 3, 4. и 5. разред: 12 тема са правилима којих се држе писци (идеја, јунак, мјесто и вријеме радње, почетак, заплет, врхунац, дијалог, приповједач, крај, преправљање), примјери, препоруке за читање, вјежбе, план приче и листа за провјеру.',
    },
    coloringCars: {
      title: 'Bojanka: Auta (9 strana)',
      text: 'Oboji brze trkaće automobile i vrijedna radna vozila bojicama, flomasterima ili vodenim bojama. Ispod svake slike je pitanje ili zadatak za razgovor.',
    },
    coloringFruitVeg: {
      title: 'Bojanka: Voće i povrće (9 strana)',
      text: 'Oboji ukusno voće i zdravo povrće bojicama, flomasterima ili vodenim bojama. Ispod svake slike je pitanje ili zadatak za razgovor.',
    },
    coloringLeaves: {
      title: 'Bojanka: Lišće (9 strana)',
      text: 'Oživi šumsko lišće i prirodu bojicama, flomasterima ili vodenim bojama. Ispod svake slike je pitanje ili zadatak za razgovor.',
    },
    coloringNumbers: {
      title: 'Bojanka: Brojevi (11 strana)',
      text: 'Upoznaj brojeve od 0 do 9 kroz igru i bojenje. Ispod svake slike je mali zadatak sa brojanjem.',
    },
    coloringBasketball: {
      title: 'Bojanka: Košarka (7 strana)',
      text: 'Oboji male košarkaše na utakmici, od šuta na koš do pehara. Ispod svake slike je pitanje ili zadatak za razgovor.',
    },
    coloringSummerDays: {
      title: 'Bojanka: Ljeto (7 strana)',
      text: 'More, sladoled, kampovanje i bezbrižna igra: oboji ljetne prizore svojim bojama. Ispod svake slike je pitanje ili zadatak za razgovor.',
    },
    coloringFamily: {
      title: 'Bojanka: Porodica (7 strana)',
      text: 'Oboji porodicu dok igra igre, ruča, šeta, gleda film i pravi kolače. Ispod svake slike je pitanje za razgovor o tvojoj porodici.',
    },
    coloringFathersDay: {
      title: 'Bojanka: Dan očeva (7 strana)',
      text: 'Oboji trenutke sa tatom: igru, priču za laku noć, vožnju bicikla i pecanje. Ispod svake slike je pitanje ili zadatak za razgovor.',
    },
    coloringEarth: {
      title: 'Bojanka: Planeta Zemlja (7 strana)',
      text: 'Oboji našu planetu i djecu koja je čuvaju: sade drveće, recikliraju i putuju u svemir. Ispod svake slike je pitanje ili zadatak za razgovor.',
    },
    coloringBicycle: {
      title: 'Bojanka: Bicikl (7 strana)',
      text: 'Oboji bicikle i vesele bicikliste: porodičnu vožnju, trku, starinski bicikl i sladoled na biciklu. Ispod svake slike je pitanje ili zadatak za razgovor.',
    },
    coloringWeather: {
      title: 'Bojanka: Vrijeme (7 strana)',
      text: 'Sunce, kiša, vjetar, snijeg i duga: oboji kakvo sve vrijeme može biti. Ispod svake slike je pitanje ili zadatak za razgovor.',
    },
    coloringManners: {
      title: 'Bojanka: Lijepo ponašanje (7 strana)',
      text: 'Oboji djecu koja pomažu, uče, dijele i govore lijepe riječi. Ispod svake slike je pitanje za razgovor o lijepim navikama.',
    },
    coloringTools: {
      title: 'Bojanka: Alati (7 strana)',
      text: 'Oboji ključ i odvijač, kliješta, lopatu, valjak, kolica, testeru i veselog čekića. Ispod svake slike je kratko pitanje o tome čemu alat služi.',
    },
    coloringFlowers: {
      title: 'Bojanka: Cvijeće (7 strana)',
      text: 'Oboji ptičicu na rascvjetaloj grani, cvjetnu mandalu, vazu, srce, korpu i vijenac od cvijeća. Ispod svake slike je pitanje ili mali zadatak.',
    },
    coloringInsects: {
      title: 'Bojanka: Insekti (7 strana)',
      text: 'Oboji pčelicu, gusjenicu, puža i leptira, bubamaru, mrava i vilinog konjica. Ispod svake slike je zanimljivost ili pitanje o malim stanovnicima livade.',
    },
    coloringPizza: {
      title: 'Bojanka: Pica (7 strana)',
      text: 'Oboji parče pice, picu na dasci i u kutiji, pica majstora, djecu za stolom i sastojke za picu. Ispod svake slike je pitanje ili zadatak.',
    },
    coloringBunnies: {
      title: 'Bojanka: Zečići (9 strana)',
      text: 'Oboji vesele zečiće bojicama, flomasterima ili vodenim bojama. Ispod svake slike je pitanje ili zadatak za razgovor.',
    },
    coloringPuppies: {
      title: 'Bojanka: Štenci (9 strana)',
      text: 'Oboji razigrane štence bojicama, flomasterima ili vodenim bojama. Ispod svake slike je pitanje ili zadatak za razgovor.',
    },
    coloringForestAnimals: {
      title: 'Bojanka: Šumske životinje (9 strana)',
      text: 'Oboji šumske prijatelje bojicama, flomasterima ili vodenim bojama. Ispod svake slike je zanimljivost o životinji.',
    },
    coloringWildAnimals: {
      title: 'Bojanka: Divlje životinje (14 strana)',
      text: 'Oboji životinje kako želiš. Ispod svake slike pročitaj zanimljivost o njoj, a na kraju nacrtaj svoju životinju.',
    },
    winterBreakPack: {
      title: 'Paket za zimski raspust: 12 dana igre i vježbe',
      text: 'Svaki dan uradi jedan list. Kad ga završiš, oboji pahuljicu pored njega u planu. Na kraju te čeka diploma.',
    },
    homeWorkbookMath2: {
      title: 'Vježbam kod kuće — matematika, 2. razred (vježbanka)',
      text: 'Svaki dan po jedna strana: sabiranje i oduzimanje do 100, zamjena mjesta i združivanje sabiraka, veće i manje, množenje, sat i kalendar, novac (KM) i grafikoni. Na kraju su veliki izazov, diploma i rješenja za roditelje.',
    },
    mathWordProblems: {
      title: 'Tekstualni zadaci: hrana, vrijeme, saobraćaj i priroda',
      text: 'Pažljivo pročitaj zadatak, napiši račun i odgovor cijelom rečenicom. Zadaci su vezani za lekcije o zdravoj hrani, satu, danima, saobraćaju i čuvanju prirode.',
    },
    mathFractions: {
      title: 'Matematika: Razlomci i dijelovi cjeline',
      text: 'Učimo razlomke kroz igru i bojenje: oboji polovine (1/2), trećine (1/3), četvrtine (1/4) i šestine (1/6) na geometrijskim oblicima, zapiši razlomke i uporedi ih.',
    },
    mathGeometry: {
      title: 'Matematika: Geometrijske figure i tijela',
      text: 'Upoznaj oblike i tijela: prebroj stranice i tjemena trougla, kvadrata i pravougaonika, prepoznaj kocku, kvadar, valjak i kuglu i spoji ih sa predmetima iz života.',
    },
    mathEvenOdd: {
      title: 'Matematika: Parni i neparni brojevi',
      text: 'Pravilo parnosti: oboji parne brojeve plavom, a neparne žutom bojom na šarenim balonima, spoji sličice u parove i dopuni nizove brojeva koji nedostaju.',
    },
    mathMoney: {
      title: 'Matematika: Novac, kupovina i kusur',
      text: 'Mala prodavnica: prebroj kovanice i novčanice, saberi cijene kupljenog školskog pribora i izračunaj tačan kusur koji kasir treba da vrati.',
    },
    mathRomanNumerals: {
      title: 'Matematika: Rimski brojevi (I–XX)',
      text: 'Nauči rimske cifre: poveži arapske i rimske brojeve, zapiši brojeve rimskim ciframa i riješi jednostavne matematičke zadatke sa rimskim ciframa.',
    },
    mathMultiplicationGrid: {
      title: 'Matematika: Množenje i pravougaona mreža',
      text: 'Množenje kao zbir jednakih sabiraka: izračunaj proizvod pomoću mreže tačkica i zvjezdica, dopuni ilustrovane grupe i popuni mini tablicu množenja.',
    },
    trace: {
      title: 'Prati stazu',
      text: 'Olovkom ili bojicom prati isprekidanu liniju od bube do cvijeta. Ne žuri i pokušaj da ostaneš na sivoj stazi.',
    },
    dots: {
      title: 'Spoji tačke',
      text: 'Spoji tačke redom, od 1 do posljednjeg broja, pa se vrati na 1. Zatim oboji sliku.',
    },
    maze: {
      title: 'Zeka u lavirintu',
      text: 'Nacrtaj put kojim zeka stiže do šargarepe. Kroz ogradu ne može.',
    },
    numbers: {
      title: 'Pišemo brojeve',
      text: 'Prvo pogledaj crni broj, pa olovkom pređi preko svakog sivog. Kreni odozgo. Na praznom dijelu reda napiši broj bez pomoći.',
    },
    latin: {
      title: 'Pišemo slova — latinica',
      text: 'Pređi olovkom preko sivih slova, pa na kraju reda napiši slovo samostalno. Velika slova dodiruju gornju liniju, mala isprekidanu srednju.',
    },
    cyrillic: {
      title: 'Pišemo slova — ćirilica',
      text: 'Pređi olovkom preko sivih slova, pa na kraju reda napiši slovo samostalno. Velika slova dodiruju gornju liniju, mala isprekidanu srednju.',
    },
    initialLetterLatin: {
      title: 'Početno slovo — latinica',
      text: 'Imenuj svaku sličicu, zaokruži tačno početno slovo među tri ponuđena i napiši ga na crti ispred ostatka riječi.',
    },
    initialLetterCyrillic: {
      title: 'Почетно слово — ћирилица',
      text: 'Именуј сваку сличицу, заокружи тачно почетно слово међу три понуђена и напиши га на црти испред остатка ријечи.',
    },
    letterMatchLatin: {
      title: 'Spoji velika i mala slova — latinica',
      text: 'U gornjem dijelu spoji linijom svako veliko slovo sa odgovarajućim malim slovom, a u kućicama ispod dopiši malo slovo pored velikog.',
    },
    letterMatchCyrillic: {
      title: 'Споји велика и мала слова — ћирилица',
      text: 'У горњем дијелу споји линијом свако велико ћирилично слово са његовим малим паром, а у кућицама испод допиши мало слово поред великог.',
    },
    syllablesLatin: {
      title: 'Čitamo i spajamo slogove — latinica',
      text: 'Prvo naglas pročitaj tablicu slogova na vrhu. Zatim spoji slogove u riječi, izgovori ih i napiši cijelu riječ na liniji.',
    },
    syllablesCyrillic: {
      title: 'Читамо и спајамо слогове — ћирилица',
      text: 'Прво наглас прочитај таблицу слогова на врху. Затим споји слогове у ријечи, изговори их и напиши цијелу ријеч на линији.',
    },
    scriptBridge: {
      title: 'Most između pisama — latinica i ćirilica',
      text: 'Spoji parove istih slova u latinici i ćirilici, a u donjem dijelu prepiši zadate riječi drugim pismom.',
    },
    lines: {
      title: 'Ravne linije',
      text: 'Povuci liniju od jedne sličice do druge: kucu do koske, zeku do šargarepe, kišu od oblaka do cvijeta i raketu do mjeseca. Prati isprekidanu liniju.',
    },
    waves: {
      title: 'Talasi i petlje',
      text: 'Na početku svakog reda je crni uzorak. Pređi olovkom preko isprekidane šare do kraja reda, bez podizanja olovke ako možeš.',
    },
    outlines: {
      title: 'Precrtaj oblike',
      text: 'Prvi oblik u redu je uzorak. Pređi olovkom preko isprekidanih oblika, pa ih imenuj: krug, kvadrat, trougao, srce, zvijezda.',
    },
    colors: {
      title: 'Oboji oblike',
      text: 'Pogledaj na vrhu koje je boje koji oblik, pa svaki oblik na listu oboji tom bojom.',
    },
    count: {
      title: 'Prebroj i zaokruži',
      text: 'Prebroj sličice u svakom redu i zaokruži tačan broj.',
    },
    quantity: {
      title: 'Nacrtaj koliko piše',
      text: 'U svakom okviru nacrtaj onoliko kružića (ili jabuka, ili sunaca) koliko pokazuje broj.',
    },
    adding: {
      title: 'Saberi sličice',
      text: 'Prebroj sličice lijevo i desno od znaka plus, pa u kvadratić upiši koliko ih ima zajedno.',
    },
    subtraction: {
      title: 'Oduzimanje sa sličicama',
      text: 'Pogledaj koliko ukupno ima sličica u redu, a koliko ih je precrtano. Prebroj koliko je ostalo i upiši broj u kvadratić.',
    },
    compareNumbers: {
      title: 'Uporedi grupe i brojeve (<, >, =)',
      text: 'Prebroj sličice na lijevoj i desnoj strani, pa u kružić u sredini upiši znak < (manje), > (veće) ili = (jednako).',
    },
    missingNumbers: {
      title: 'Brojevni niz, prethodnik i sljedbenik',
      text: 'U gornjem dijelu upiši brojeve koji nedostaju u vagonima od 1 do 10, a dole upiši prethodnik (za 1 manji) i sljedbenik (za 1 veći broj).',
    },
    sizes: {
      title: 'Od najmanjeg do najvećeg',
      text: 'U svakom redu upiši ispod sličica brojeve od 1 do 4: 1 ispod najmanje, 4 ispod najveće.',
    },
    pattern: {
      title: 'Nastavi niz',
      text: 'Pogledaj kako se sličice ponavljaju, pa u prazne kvadratiće nacrtaj šta dolazi dalje.',
    },
    odd: {
      title: 'Šta ne pripada?',
      text: 'U svakom redu jedna sličica nije kao ostale. Pronađi je i zaokruži, pa reci zašto ne pripada.',
    },
    match: {
      title: 'Šta ide zajedno?',
      text: 'Spoji linijom sličice koje idu zajedno: kucu i kosku, kišu i kišobran… Linija ide od tačke do tačke.',
    },
    shapes: {
      title: 'Pronađi sjenku',
      text: 'Spoji svaku sličicu lijevo sa njenom sjenkom desno.',
    },
    differences: {
      title: 'Pronađi 5 razlika',
      text: 'Uporedi gornju i donju sliku. Na donjoj zaokruži 5 stvari koje su drugačije.',
    },
    symmetry: {
      title: 'Dovrši drugu polovinu',
      text: 'Nacrtana je samo lijeva polovina slike. Nacrtaj desnu kao u ogledalu: isprekidana linija je ogledalo. Broji kvadratiće.',
    },
    copy: {
      title: 'Precrtaj sliku',
      text: 'Precrtaj crtež sa lijeve mreže na praznu mrežu desno. Broji kvadratiće i kreni od istog ugla.',
    },
  } satisfies Record<WorksheetId, { title: string; text: string }>,
};

export type WorksheetTexts = typeof worksheetTextsSr;
