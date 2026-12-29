import { mathGeneratorHr } from '../mathGenerator/hr';
import { subjectSheetsHr } from '../subjectSheetsHr';
import { subjectTextHr } from '../subjectText/hr';
import { worksheetAboutHr } from '../worksheetAbout/hr';
import { worksheetCategoriesHr } from '../worksheetCategories/hr';
import { worksheetGuidesHr } from '../worksheetGuides/hr';
import type { WorksheetTexts } from './sr';

export const worksheetTextsHr: WorksheetTexts = {
  // „O ovom listu“ za roditelje i učitelje.
  about: worksheetAboutHr,
  // Uvodi tematskih stranica (src/games/categories.ts).
  categories: worksheetCategoriesHr,
  // Proširen tekst ispod lista.
  guides: worksheetGuidesHr,
  // Prevod teksta u crtežima listova po predmetima; null = tekst ostaje na srpskom.
  subjectText: subjectTextHr,
  // Generator listića iz matematike.
  generator: mathGeneratorHr,
  labels: {
    dayParts: {
      morning: 'Jutro',
      noon: 'Podne',
      evening: 'Večer',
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
    yesterday: 'Jučer:',
    today: 'Danas:',
    tomorrow: 'Sutra:',
    months: ['siječanj', 'veljača', 'ožujak', 'travanj', 'svibanj', 'lipanj', 'srpanj', 'kolovoz', 'rujan', 'listopad', 'studeni', 'prosinac'],
    seasons: {
      winter: 'zima',
      spring: 'proljeće',
      summer: 'ljeto',
      autumn: 'jesen',
    },
    year: 'Godina',
    birthday: 'Moj rođendan je u mjesecu:',
    handWash: {
      wet: 'Smoči ruke',
      soap: 'Nasapunaj',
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
      monthSeason: 'Spoji mjesec s godišnjim dobom.',
    },
    calendarTasks: [
      'Koji je dan u tjednu 1. u mjesecu?',
      'Koji je dan 15. u mjesecu?',
      'Zaokruži sve nedjelje. Koliko ih ima u ovom mjesecu?',
      'Oboji žutom bojom sve subote i nedjelje.',
      'Koliko dana ima ovaj mjesec?',
      'Danas je 10. Koji će datum biti točno za tjedan dana?',
      'Koji je datum bio dva dana prije 20.?',
    ],
    wordProblems: [
      'Mia je za užinu pojela 3 jabuke, a Luka 4 banane. Koliko su voćaka pojeli zajedno?',
      'Na tanjuru je bilo 12 mrkvi. Djeca su pojela 5. Koliko je mrkvi ostalo na tanjuru?',
      'Tjedan ima 7 dana. Koliko dana imaju 3 tjedna?',
      'Ana trenira 2 puta svaki tjedan. Koliko treninga ima za 4 tjedna?',
      'Nastava počinje u 8 sati i traje 4 sata. U koliko sati završava?',
      'Godina ima 12 mjeseci i 4 godišnja doba. Koliko mjeseci traje jedno godišnje doba?',
      'Razred je skupio 18 plastičnih boca i 9 staklenki. Koliko su ambalaže skupili ukupno?',
      'Na semaforu je čekalo 15 automobila. Kad se upalilo zeleno svjetlo, prošlo je 9 automobila. Koliko ih je još čekalo?',
      'Ruke peremo najmanje 20 sekundi. Koliko sekundi peremo ruke ako ih tijekom dana operemo 3 puta?',
      'Luka je zaspao u 9 sati navečer, a probudio se u 7 sati ujutro. Koliko je sati spavao?',
    ],
    winterPack: {
      day: 'Dan',
      planHeading: 'Moj plan za zimske praznike',
      planHint: 'Redoslijed možeš mijenjati. Važno je da svaki dan riješiš jedan listić.',
      parentsTitle: 'Za roditelje',
      parentsText: 'Jedan listić dnevno, 15 do 20 minuta, sasvim je dovoljan. Sjednite pokraj djeteta, pitajte ga kako je razmišljalo i pohvalite trud, a ne samo točan odgovor. Paket je za predškolce i prvašiće (5–7 godina).',
      diplomaTitle: 'Diploma',
      diplomaText: 'Svi listići su gotovi. Bravo! Upiši ime na crtu i oboji snjegovića.',
      diplomaHeading: 'DIPLOMA',
      diplomaFor: 'dodjeljuje se',
      diplomaReason: 'za uspješno riješen paket za zimske praznike',
      signature: 'Potpis roditelja',
    },
    wildAnimals: {
      coverTitle: 'Divlje životinje',
      coverSubtitle: 'Bojanka s 12 životinja iz naših šuma i dalekih zemalja',
      drawTitle: 'Nacrtaj svoju divlju životinju',
      drawName: 'Moja se životinja zove:',
      animals: {
        bear: { name: 'Medvjed', fact: 'Medvjed živi i u šumama Bosne i Hercegovine. Zimu prespava u brlogu.' },
        giraffe: { name: 'Žirafa', fact: 'Žirafa je najviša životinja na svijetu. Lišće bere sa samog vrha stabla.' },
        owl: { name: 'Sova', fact: 'Sova lovi noću. Glavu može okrenuti gotovo do leđa.' },
        lion: { name: 'Lav', fact: 'Lavovi žive u čoporu. Lavlja rika čuje se kilometrima daleko.' },
        hedgehog: { name: 'Jež', fact: 'Jež ima tisuće bodlji. Kad se uplaši, sklupča se u loptu.' },
        zebra: { name: 'Zebra', fact: 'Svaka zebra ima svoje pruge. Ne postoje dvije iste.' },
        wolf: { name: 'Vuk', fact: 'Vuk živi u čoporu. Zavija kako bi se javio ostalim vukovima.' },
        crocodile: { name: 'Krokodil', fact: 'Krokodil satima leži u vodi, a vire mu samo oči i nos.' },
        squirrel: { name: 'Vjeverica', fact: 'Vjeverica u jesen skriva lješnjake i žireve za zimu.' },
        elephant: { name: 'Slon', fact: 'Slon je najveća životinja na kopnu. Surlom pije vodu i tušira se.' },
        penguin: { name: 'Pingvin', fact: 'Pingvin ne leti, ali odlično roni i pliva.' },
        monkey: { name: 'Majmun', fact: 'Majmun spretno skače s grane na granu.' },
      },
    },
    forestAnimals: {
      bear: { name: 'Medo', fact: 'Medvjedići se rađaju zimi u brlogu i ostaju s mamom gotovo dvije godine.' },
      fox: { name: 'Lisica', fact: 'Lisica ima izvrstan sluh. Čuje i miša koji se kreće ispod snijega.' },
      hedgehog: { name: 'Jež', fact: 'Jež jede kukce i puževe, pa je pravi prijatelj svakog vrta.' },
      owl: { name: 'Sova', fact: 'Sova leti potpuno nečujno jer ima mekano perje.' },
      rabbit: { name: 'Zeko', fact: 'Zec okreće duge uši na sve strane i tako izdaleka čuje opasnost.' },
      fawn: { name: 'Lane', fact: 'Lane ima bijele točkice na krznu kako bi se lakše sakrilo u travi.' },
      squirrel: { name: 'Vjeverica', fact: 'Vjeverica ne pronađe sve plodove koje zakopa, pa iz nekih izrastu nova stabla.' },
      raccoon: { name: 'Rakun', fact: 'Rakun potječe iz Sjeverne Amerike. Hranu često opipava i kvasi u vodi.' },
      frog: { name: 'Žabica', fact: 'Žaba je na početku punoglavac koji živi u vodi, a noge dobije kasnije.' },
    },
    puppies: {
      bone: { title: 'Štene i kost', note: 'Smisli ime za ovo štene i izgovori ga naglas.' },
      ball: { title: 'Igra s loptom', note: 'Koju igru najviše voliš igrati s prijateljima?' },
      basket: { title: 'Slatki snovi u košari', note: 'Štenci spavaju i po 18 sati dnevno. Oboji dekicu toplim bojama.' },
      glasses: { title: 'Štene s naočalama', note: 'Kojim ćeš bojama obojiti naočale, leptir-mašnu i cvijeće?' },
      bath: { title: 'Vrijeme za kupanje', note: 'Pse kupamo posebnim šamponom za pse, a ne našim.' },
      rain: { title: 'Šetnja po kiši', note: 'Što tebi treba kad pada kiša? Nacrtaj to pokraj šteneta.' },
      swing: { title: 'Na ljuljački u parku', note: 'Na grani sjedi ptičica. Pronađi je i oboji.' },
      skateboard: { title: 'Vožnja skejtborda', note: 'Štene nosi kacigu. Što ti nosiš kad voziš bicikl ili role?' },
      friends: { title: 'Najbolji prijatelji', note: 'Pas i mačka mogu biti najbolji prijatelji. Tko je tvoj najbolji prijatelj?' },
    },
    cars: {
      car: { title: 'Veseli automobil', note: 'Kojom ćeš bojom obojiti automobil? Koje je boje automobil koji ti se najviše sviđa?' },
      race: { title: 'Trkaći automobil', note: 'Na cilju se maše zastavicom s crnim i bijelim kvadratićima. Prebroji oblake na nebu.' },
      fire: { title: 'Vatrogasno vozilo', note: 'Vatrogasce zovemo na broj 193. Vatrogasno vozilo najčešće je crveno.' },
      police: { title: 'Policijski automobil', note: 'Policiju zovemo na broj 192. Pronađi zvijezdu na vratima i oboji je.' },
      bus: { title: 'Školski autobus', note: 'Kako ti ideš u školu ili vrtić: pješice, automobilom ili autobusom?' },
      excavator: { title: 'Bager', note: 'Bager kopa zemlju velikom žlicom. Što bi ti iskopao bagerom?' },
      dumper: { title: 'Kamion kiper', note: 'Kiper prevozi kamenje i pijesak. Pronađi kamenčiće koji se smiju.' },
      tractor: { title: 'Traktor', note: 'Traktor ore njivu i vuče prikolicu. Pronađi sunce i staju na slici.' },
      jeep: { title: 'Terenac', note: 'Terenac ima velike kotače za blato i brda. Pronađi sve cvjetiće na livadi.' },
    },
    fruitVeg: {
      friends: { title: 'Voće i povrće', note: 'Koje voće i povrće prepoznaješ na slici? Reci njihova imena naglas.' },
      applePear: { title: 'Voće: Jabuka i kruška', note: 'Jabuka može biti crvena, žuta ili zelena. Kojom ćeš je bojom obojiti?' },
      strawberryCherry: { title: 'Voće: Jagoda i trešnje', note: 'Jagoda ima sjemenke izvana, na kori. Koliko trešanja vidiš?' },
      bananaGrapes: { title: 'Voće: Banana i grožđe', note: 'Grožđe može biti zeleno ili crno. Prebroji bobice grožđa.' },
      watermelon: { title: 'Voće: Lubenica', note: 'Lubenica je izvana zelena, a iznutra crvena. Prebroji sjemenke na kriški.' },
      tomatoPepper: { title: 'Povrće: Rajčica i paprika', note: 'Paprika može biti zelena, žuta ili crvena. Oboji svaku papriku drugom bojom.' },
      carrotPumpkin: { title: 'Povrće: Mrkva i bundeva', note: 'Bundeve sazrijevaju u jesen. Što se sve može napraviti od bundeve?' },
      broccoliCabbage: { title: 'Povrće: Brokula i kupus', note: 'Brokula sliči malom drvu. Koje povrće ti najviše voliš?' },
      cucumberPeas: { title: 'Povrće: Krastavac i grašak', note: 'Prebroji zrna graška u mahuni.' },
    },
    leaves: {
      sprout: { title: 'Mala biljka', note: 'Biljka raste iz sjemena. Što joj treba da naraste? Voda, sunce i zemlja!' },
      kinds: { title: 'Hrast, javor, breza, ginko i palma', note: 'Svako drvo ima svoj list. Koje od ovih listova možeš pronaći u parku?' },
      bigLeaf: { title: 'Veliki list sa žilicama', note: 'Kroz žilice list dobiva vodu. Oboji svako polje drugom bojom.' },
      mouse: { title: 'Miš ispod lista', note: 'Miš koristi list kao kišobran. Što ti nosiš kad pada kiša?' },
      caterpillar: { title: 'Gusjenica na listu', note: 'Gusjenica jede lišće, a jednoga dana postane leptir.' },
      bird: { title: 'Ptica i gnijezdo', note: 'Ptica nosi list u gnijezdo. Pronađi žireve na grani.' },
      path: { title: 'Jesenska šumska staza', note: 'U jesen lišće postaje žuto, narančasto, crveno i smeđe. Oboji ga jesenskim bojama.' },
      squirrel: { title: 'Vjeverica na ljuljački', note: 'Ljuljačka je napravljena od lista. Pronađi gljive ispod vjeverice.' },
      stream: { title: 'Lišće na potoku', note: 'Prebroji listove koji plove potokom.' },
    },
    numbers: {
      oneTwoThree: { title: '1, 2, 3', note: 'Brojimo zajedno: jedan, dva, tri! Koliko ti imaš godina?' },
      zero: { title: '0 — Nula', note: 'Nula znači da nema ničega. Pronađi na slici još nešto okruglo kao nula.' },
      one: { title: '1 — Jedan', note: 'Na vrhu jedinice raste jedan cvijet. Oboji ga.' },
      two: { title: '2 — Dva', note: 'Pokraj dvojke lete dva leptira. Pokaži dva prsta.' },
      three: { title: '3 — Tri', note: 'Trojka ima dva balona. Nacrtaj još jedan, da budu tri.' },
      four: { title: '4 — Četiri', note: 'Nacrtaj četiri cvijeta oko četvorke.' },
      five: { title: '5 — Pet', note: 'Ruka ima pet prstiju. Prebroji prste na svojoj ruci.' },
      six: { title: '6 — Šest', note: 'Šestica drži bojicu. Nacrtaj šest točkica na bojici.' },
      seven: { title: '7 — Sedam', note: 'Sedmica slavi rođendan! Prebroji balone i bombone.' },
      eight: { title: '8 — Osam', note: 'Osmica je u svemiru. Prebroji planete oko nje.' },
      nine: { title: '9 — Devet', note: 'Devetka jede sladoled. Nacrtaj devet točkica na kornetu.' },
    },
    basketball: {
      shot: { title: 'Šut na koš', note: 'Lopta leti prema košu. Hoće li ući? Oboji loptu narančastom bojom.' },
      dribble: { title: 'Vođenje lopte', note: 'Košarkaš vodi loptu jednom rukom. Koji broj piše na njegovu dresu?' },
      jumpBall: { title: 'Početak utakmice', note: 'Sudac baca loptu uvis, a dva igrača skaču. Kojim ćeš bojama obojiti dresove?' },
      dunk: { title: 'Zakucavanje', note: 'Pronađi broj na dresu. Koliko oblaka vidiš na nebu?' },
      celebration: { title: 'Slavlje nakon koša', note: 'Prijatelji se raduju zajedno. Kako ti pokazuješ prijatelju da je bio dobar?' },
      cheerleaders: { title: 'Navijačice', note: 'Navijačice bodre svoju momčad. Prebroji pompone.' },
      trophy: { title: 'Pehar za pobjednika', note: 'Pehar je često zlatne boje. Prebroji male lopte oko pehara.' },
    },
    summer: {
      sun: { title: 'Sunce s naočalama', note: 'Sunce nosi sunčane naočale. Što još nosimo da nas sunce ne opeče?' },
      beach: { title: 'Plaža i palme', note: 'Pronađi raka, morsku zvijezdu i školjke na pijesku.' },
      pool: { title: 'Kupanje u bazenu', note: 'Koliko je djece u bazenu? Voliš li se kupati?' },
      iceCream: { title: 'Ljetni sladoled', note: 'Koji je tvoj omiljeni okus sladoleda? Oboji kuglice tim bojama.' },
      sandCastle: { title: 'Dvorac od pijeska', note: 'Prebroji kule na dvorcu od pijeska. Što ti voliš raditi na plaži?' },
      camping: { title: 'Kampiranje u prirodi', note: 'Djeca sjede oko vatre pod zvijezdama. Pronađi mjesec na nebu.' },
      lemonade: { title: 'Štand s limunadom', note: 'Limunada se radi od limuna, vode i malo šećera. Prebroji limune.' },
    },
    family: {
      boardGame: { title: 'Društvena igra', note: 'Koju igru vi igrate zajedno kod kuće?' },
      lunch: { title: 'Obiteljski ručak', note: 'Tko sjedi za stolom? Tko sve ruča s tobom?' },
      park: { title: 'Šetnja u parku', note: 'Tko gura bebu u kolicima? Pronađi psića na stazi.' },
      movieNight: { title: 'Filmska večer', note: 'Obitelj gleda film i jede kokice. Koji crtani film ti najviše voliš?' },
      baking: { title: 'Priprema kolača', note: 'Svatko pomaže u kuhinji. Prebroji jaja u kutiji.' },
      picnic: { title: 'Obiteljski piknik', note: 'Što biste vi ponijeli na piknik? Pronađi medu i leptire.' },
      school: { title: 'Odlazak u školu', note: 'Roditelji mašu djetetu koje ide u školu. Što ti nosiš u školskoj torbi?' },
    },
    fathersDay: {
      banner: { title: 'Volimo tatu', note: 'Što tvoj tata najviše voli? Oboji transparent njegovom omiljenom bojom.' },
      ball: { title: 'Igra loptom s tatom', note: 'Koju igru najviše voliš igrati s tatom?' },
      bedtime: { title: 'Priča za laku noć', note: 'Tata čita priču za laku noć. Koja je tvoja omiljena priča?' },
      bike: { title: 'Vožnja bicikla s tatom', note: 'Tata i dijete nose kacige. Zašto je kaciga važna kad vozimo bicikl?' },
      shoulders: { title: 'Na tatinim ramenima', note: 'Pronađi pticu i leptira na slici.' },
      treehouse: { title: 'Gradnja kućice na drvetu', note: 'Koji alat vidiš na slici? Pokaži čekić, pilu i ravnalo.' },
      fishing: { title: 'Pecanje s tatom', note: 'Što sve treba za pecanje? Pronađi kantu i kutiju.' },
    },
    earth: {
      hello: { title: 'Planet Zemlja', note: 'Zemlja je naš planet. More je plavo, a kopno zeleno i smeđe.' },
      hands: { title: 'Čuvajmo naš planet', note: 'Kako ti možeš čuvati prirodu? Smisli jedan način.' },
      space: { title: 'Zemlja u svemiru', note: 'Pronađi Sunce, Mjesec, raketu i još jedan planet.' },
      trees: { title: 'Sadimo drveće', note: 'Drveće nam daje kisik i hlad. Što treba mladoj biljci da raste?' },
      recycling: { title: 'Recikliranje otpada', note: 'Papir, plastika i staklo idu u posebne kante. Što ide u koju kantu?' },
      astronauts: { title: 'Putovanje oko Zemlje', note: 'Astronauti lete u svemir raketom. Prebroji rakete na slici.' },
      friends: { title: 'Prijatelji planeta', note: 'Djeca iz cijelog svijeta drže se za ruke. Koliko je djece na slici?' },
    },
    bicycle: {
      mountainBike: { title: 'Brdski bicikl', note: 'Pokaži kotače, pedale, sjedalo i upravljač.' },
      ride: { title: 'Vožnja bicikla', note: 'Što dječak nosi u košari? Nacrtaj nešto u njoj.' },
      family: { title: 'Obiteljska vožnja', note: 'Cijela obitelj nosi kacige. Koliko je bicikala na slici?' },
      trainingWheels: { title: 'Bicikl s pomoćnim kotačima', note: 'Pomoćni kotači pomažu dok učimo voziti. Tko te naučio voziti bicikl?' },
      race: { title: 'Biciklistička utrka', note: 'Tko je najbliže cilju? Prebroji bicikliste.' },
      oldBike: { title: 'Starinski bicikl', note: 'Nekad su bicikli imali jedan veliki i jedan mali kotač. Po čemu se razlikuje od tvog bicikla?' },
      iceCream: { title: 'Sladoled na biciklu', note: 'Sladoledar prodaje sladoled s bicikla. Prebroji kornete.' },
    },
    weather: {
      storm: { title: 'Oluja', note: 'Kad sijeva i grmi, sklanjamo se u kuću. Prebroji munje.' },
      sunny: { title: 'Sunčan dan', note: 'Što voliš raditi kad je sunčan dan?' },
      rain: { title: 'Kišni oblaci', note: 'Kiša zalijeva drveće i cvijeće. Pronađi potok na slici.' },
      windy: { title: 'Vjetrovit dan', note: 'Vjetar nosi lišće i zmajeve. Koliko zmajeva leti na nebu?' },
      snow: { title: 'Snježna zima', note: 'Iz dimnjaka izlazi dim. Prebroji pahulje.' },
      puddles: { title: 'Igra na kiši', note: 'Što nosimo kad pada kiša? Pronađi žabu kod lokve.' },
      rainbow: { title: 'Duga nakon kiše', note: 'Duga se pojavi kad sunce zasja nakon kiše. Oboji je redom: crvena, narančasta, žuta, zelena, plava.' },
    },
    manners: {
      watering: { title: 'Zalijevanje biljke', note: 'Biljke trebaju vodu, kao i mi. Brineš li ti o nekoj biljci?' },
      sweeping: { title: 'Čišćenje dvorišta', note: 'Djevojčica skuplja lišće. Kako ti pomažeš kod kuće?' },
      elderly: { title: 'Pomoć starijima', note: 'Dječak pomaže djedu hodati. Kako možemo pomoći starijima?' },
      kitchen: { title: 'Pomoć u kuhinji', note: 'Dječak pere posuđe. Što ti možeš napraviti u kuhinji?' },
      study: { title: 'Učenje i red', note: 'Na stolu je sve na svom mjestu. Što ti držiš na svom stolu?' },
      words: { title: 'Lijepe riječi', note: 'Oprosti, hvala i molim čarobne su riječi. Kada ih govorimo?' },
      sharing: { title: 'Dijeljenje igračaka', note: 'Kad dijelimo igračke, igra je ljepša. S kim ti dijeliš igračke?' },
    },
    tools: {
      wrench: { title: 'Ključ i odvijač', note: 'Ključem se pritežu matice, a odvijačem vijci. Tko kod vas kod kuće popravlja stvari?' },
      pliers: { title: 'Kliješta', note: 'Kliještima se drži i savija žica. Alat koristimo samo uz odraslu osobu.' },
      shovels: { title: 'Lopata i ašov', note: 'Lopatom i ašovom kopamo zemlju. Što bismo mogli posaditi u vrtu?' },
      roller: { title: 'Valjak za bojenje zidova', note: 'Valjkom se boje zidovi. Koje bi boje bili zidovi tvoje sobe iz snova?' },
      wheelbarrow: { title: 'Tačke', note: 'U tačkama se prevozi zemlja, pijesak i cigle. Što još možemo prevesti tačkama?' },
      saw: { title: 'Ručna pila', note: 'Pila ima oštre zupce i njome se reže drvo. Što je u tvojoj sobi napravljeno od drva?' },
      hammer: { title: 'Čekić', note: 'Veseli čekić zabija čavle. Nacrtaj pokraj njega nekoliko čavala.' },
    },
    flowers: {
      bird: { title: 'Ptičica na rascvjetaloj grani', note: 'Proljeće je stiglo! Koje ptice dolaze u vaše dvorište ili na prozor?' },
      mandala: { title: 'Cvjetna mandala', note: 'Latice istog oblika oboji istom bojom i pogledaj kakav se uzorak pojavi.' },
      vase: { title: 'Vaza s cvijećem', note: 'U vazi su tulipani i narcisi. Kome želiš pokloniti ovaj buket?' },
      heart: { title: 'Cvjetno srce', note: 'Srce je napravljeno od ruža, tulipana i suncokreta. Koji je tvoj omiljeni cvijet?' },
      basket: { title: 'Košara s cvijećem', note: 'Koliko različitih cvjetova vidiš u košari?' },
      bee: { title: 'Pčela iznad cvijeća', note: 'Pčela skuplja nektar iz cvjetova i od njega radi med. Pronađi lavandu na slici.' },
      wreath: { title: 'Cvjetni vijenac', note: 'Prebroji leptire u vijencu. U sredinu možeš nacrtati sebe ili napisati svoje ime.' },
    },
    insects: {
      bee: { title: 'Pčelica', note: 'Pčelica ima žute i crne pruge. Kakav zvuk proizvodi pčela?' },
      caterpillar: { title: 'Gusjenica na panju', note: 'Od gusjenice jednog dana nastane leptir. Pronađi leptire na slici.' },
      snailButterfly: { title: 'Puž i leptir', note: 'Puž nosi svoju kućicu na leđima. Tko je brži, puž ili leptir?' },
      butterfly: { title: 'Leptir', note: 'Krila leptira jednaka su s lijeve i desne strane. Oboji ih istim bojama.' },
      ladybird: { title: 'Bubamara na grani', note: 'Bubamara je crvena s crnim točkicama. Prebroji točkice na njezinim krilima.' },
      ant: { title: 'Mrav na livadi', note: 'Mravi rade zajedno i nose teret veći od sebe. Prebroji cvjetove oko mrava.' },
      dragonfly: { title: 'Vilin konjic', note: 'Vilin konjic ima četiri prozirna krila i živi uz vodu. Oboji cvjetove oko njega.' },
    },
    pizza: {
      slice: { title: 'Komad pizze', note: 'Što ti voliš na pizzi? Dodaj na komad svoje omiljene dodatke.' },
      board: { title: 'Cijela pizza na dasci', note: 'Na koliko je komada pizza izrezana? Prebroji ih.' },
      box: { title: 'Otvorena kutija pizze', note: 'Pizza je tek stigla i još se puši. Pazi, vruća je!' },
      chef: { title: 'Majstor za pizzu', note: 'Majstor peče pizzu u peći. Što je potrebno da se umijesi tijesto?' },
      kids: { title: 'Djeca jedu pizzu', note: 'Koliko je djece za stolom? Ako svatko dobije po jedan komad, koliko komada treba?' },
      happySlice: { title: 'Veseli komad pizze', note: 'Komad pizze pleše od sreće. Nacrtaj mu prijatelja.' },
      ingredients: { title: 'Sastojci za pizzu', note: 'Gljiva, rajčica, sir, bosiljak i paprika. Koji ti je sastojak najdraži?' },
    },
    bunnies: {
      carrot: { title: 'Zečić i mrkva', note: 'Što ti voliš jesti za užinu? Nacrtaj to pokraj zečića.' },
      wreath: { title: 'Zečić s cvjetnim vijencem', note: 'Prebroji cvjetove u vijencu i oboji svaki drugom bojom.' },
      basket: { title: 'Zečić u košari', note: 'Kojom ćeš bojom obojiti mašnu? A košaru?' },
      rainbow: { title: 'Zečić ispod duge', note: 'Duga ima sedam boja. Pokušaj ih poredati: crvena, narančasta, žuta, zelena, plava, modra, ljubičasta.' },
      garden: { title: 'Zečić u vrtu', note: 'Koje povrće vidiš u košari? Što raste u vašem vrtu ili na tržnici?' },
      tortoise: { title: 'Zec i kornjača', note: 'Poznaješ li basnu o zecu i kornjači? Tko je pobijedio u utrci i zašto?' },
      sleepy: { title: 'Pospani zečić', note: 'Zečić spava. Pronađi sve leptire i gljive na slici.' },
      tophat: { title: 'Zečić s cilindrom', note: 'Zečić pleše. Uz koju pjesmu ti voliš plesati?' },
      family: { title: 'Obitelj zečića', note: 'Koliko je zečića na slici? Tko je sve u tvojoj obitelji?' },
    },
  },
  sheets: {
    testGrade1: {
      title: 'Diferencirani ispit za 1. razred (3 razine znanja)',
      text: 'Provjera za učenike prvog razreda: I razina (računanje do 10, prvo slovo riječi, živa priroda), II razina (zbrajanje i oduzimanje do 20, rastavljanje riječi na slogove, godišnja doba), III razina (tekstualni zadatak i sastavljanje rečenice od zadanih riječi).',
    },
    testGrade2: {
      title: 'Diferencirani ispit za 2. razred (3 razine znanja)',
      text: 'Provjera za učenike drugog razreda: I razina (račun do 100 bez prijelaza, imenice, domaće i divlje životinje), II razina (račun s prijelazom, vrste rečenica, strane svijeta), III razina (tekstualni zadatak u dva koraka i ispravljanje rečenice).',
    },
    testGrade3: {
      title: 'Diferencirani ispit za 3. razred (3 razine znanja)',
      text: 'Provjera za učenike trećeg razreda: I razina (tablica množenja i dijeljenja, glagoli, oblici reljefa), II razina (izrazi sa zagradama, rod i broj imenica, tekućice i stajaćice), III razina (jednadžba, tekstualni zadatak i orijentacija u prirodi).',
    },
    testGrade4: {
      title: 'Diferencirani ispit za 4. razred (3 razine znanja)',
      text: 'Provjera za učenike četvrtog razreda: I razina (višeznamenkasti brojevi, subjekt i predikat, organi čovjeka), II razina (pisano množenje i dijeljenje, opseg i površina pravokutnika, fotosinteza), III razina (površina i cijena poda, pouka basne).',
    },
    testGrade5: {
      title: 'Diferencirani ispit za 5. razred (3 razine znanja)',
      text: 'Provjera za učenike petog razreda: I razina (razlomci jednakih nazivnika, padeži, mjerilo), II razina (razlomci i decimalni brojevi, služba riječi, građa Zemlje), III razina (računanje kutova, stilska izražajna sredstva i kratko mišljenje).',
    },
    testMathOperations: {
      title: 'Diferencirani ispit: Zbrajanje i oduzimanje (3 razine znanja)',
      text: 'Diferencirana kontrolna vježba iz matematike: I razina (osnovno računanje do 20), II razina (računanje do 100 sa zagradama i nepoznatim brojem), III razina (složeni tekstualni zadatak i logički zadatak o tri uzastopna broja).',
    },
    testLanguageGrammar: {
      title: 'Diferencirani ispit: Hrvatski jezik i gramatika (3 razine znanja)',
      text: 'Diferencirana provjera iz materinskog jezika: I razina (vrste rečenica i veliko slovo), II razina (imenice, glagoli, pridjevi, rod i broj), III razina (ispravak pogrešaka i kratak opis s pridjevima).',
    },
    testNatureSociety: {
      title: 'Diferencirani ispit: Priroda i društvo (3 razine znanja)',
      text: 'Diferencirana provjera o prirodi: I razina (staništa, neživa priroda i dijelovi biljke), II razina (domaće i divlje životinje, kretanje Zemlje i godišnja doba), III razina (hranidbeni lanac i štednja vode i manje plastičnog otpada).',
    },
    testReadingComprehension: {
      title: 'Diferencirani ispit: Čitanje s razumijevanjem (3 razine znanja)',
      text: 'Diferencirana provjera razumijevanja pročitanog teksta: I razina (glavni likovi, godišnje doba i činjenice iz priče), II razina (kronološki redoslijed događaja i uzroci), III razina (glavna poruka basne i osobni stav).',
    },
    ...subjectSheetsHr,
    testMultiplicationDivision: {
      title: 'Diferencirani ispit: Množenje i dijeljenje (3 razine znanja)',
      text: 'Diferencirana provjera računskih operacija: I razina (osnovni primjeri iz tablice i zbroj jednakih pribrojnika), II razina (redoslijed operacija, uspoređivanje i nepoznati broj), III razina (tekstualni zadatak u dva koraka i logički zadatak).',
    },
    coloringClassroom: {
      title: 'Bojanka: Moja učionica i škola',
      text: 'Oboji veselu učionicu, nasmijanu učiteljicu, učenike u klupama, školsku ploču i globus svojim najljepšim bojama.',
    },
    coloringSeasons: {
      title: 'Bojanka: Četiri godišnja doba',
      text: 'Četiri slike prirode na jednom listu: proljeće s cvijećem, toplo ljeto sa suncem, jesensko lišće s vjevericom i snježna zima sa Snješkom.',
    },
    coloringSpring: {
      title: 'Bojanka: Proljeće u cvatu i pčelice',
      text: 'Oboji buđenje prirode, rascvjetalo drveće i proljetno cvijeće, veselu pčelicu, leptira i toplo nasmijano proljetno sunce.',
    },
    coloringSummer: {
      title: 'Bojanka: Ljeto na plaži i dvorac od pijeska',
      text: 'Oboji ljetne radosti uz more, veliki dvorac od pijeska s kulama, suncobran, šarenu loptu i veselog morskog račića.',
    },
    coloringAutumn: {
      title: 'Bojanka: Jesenska šuma i šumske životinje',
      text: 'Oboji jesenske čarolije u šumi: vrijednog ježića s jabukom na leđima, vjevericu sa žirom, mudru sovu i opalo šareno lišće.',
    },
    coloringWinter: {
      title: 'Bojanka: Zimske radosti i sanjkanje',
      text: 'Oboji snjegovića s kapom i šalom, sanjke na snijegu, jelke i pahulje.',
    },
    coloringAnimals: {
      title: 'Bojanka: Domaće životinje na farmi',
      text: 'Oboji veselu kravicu, mekanu ovčicu, štene, pijetla na ogradi i seosko imanje.',
    },
    coloringSafari: {
      title: 'Bojanka: Safari i divlje životinje',
      text: 'Upoznaj divlji svijet afričke savane: oboji hrabrog lavića s grivom, visoku žirafu, majmunčića na grani i afričko sunce.',
    },
    coloringPets: {
      title: 'Bojanka: Kućni ljubimci',
      text: 'Oboji najdraže kućne ljubimce: razigranu macu s klupkom vune, vjernog psa s kosti u travi i zlatnu ribicu u akvariju.',
    },
    coloringUnderwater: {
      title: 'Bojanka: Podvodni svijet i morske dubine',
      text: 'Zaroni u morsko plavetnilo i oboji dobroćudnog dupina, morsku kornjaču, hobotnicu, morske zvijezde i školjke.',
    },
    coloringSubmarine: {
      title: 'Bojanka: Podmornica i tajanstveno blago',
      text: 'Zaroni žutom podmornicom na samo dno oceana, istraži staru škrinju s blagom i oboji jata svjetlećih ribica.',
    },
    coloringVehicles: {
      title: 'Bojanka: Promet i prijevozna sredstva',
      text: 'Oboji parnu lokomotivu na tračnicama, zrakoplov visoko na nebu, jedrenjak na valovima i automobil na cesti.',
    },
    coloringConstruction: {
      title: 'Bojanka: Građevinski strojevi i radovi',
      text: 'Oboji velika vozila na gradilištu: snažni bager koji kopa zemlju, kamion kiper pun pijeska i visoku građevinsku dizalicu.',
    },
    coloringDino: {
      title: 'Bojanka: Dinosauri i prapovijest',
      text: 'Oboji dobroćudnog dinosaura dugoga vrata, triceratopsa i slatku bebu dinosaura koja tek proviruje iz jajeta.',
    },
    coloringCastle: {
      title: 'Bojanka: Bajkoviti dvorac i zmaj',
      text: 'Oboji čarobni dvorac s kulama i zastavicama, veselog zmaja s cvijetom i dugu na nebu.',
    },
    coloringSpace: {
      title: 'Bojanka: Svemir, raketa i astronaut',
      text: 'Oboji maloga astronauta koji lebdi u svemiru, svemirsku raketu, planete s prstenom i prijateljskog izvanzemaljca.',
    },
    coloringProfessions: {
      title: 'Bojanka: Zanimanja i profesije',
      text: 'Što želiš biti kad odrasteš? Oboji hrabrog vatrogasca sa šmrkom, liječnika sa stetoskopom i veselog kuhara s kapom.',
    },
    coloringSports: {
      title: 'Bojanka: Sport i rekreacija za djecu',
      text: 'Oboji sportski dan u parku: djevojčicu na biciklu, dječaka koji puca nogometnu loptu na gol, vijaču i pobjednički pehar.',
    },
    coloringMusic: {
      title: 'Bojanka: Glazbeni orkestar i instrumenti',
      text: 'Zasviraj u bojama: oboji akustičnu gitaru, tipke klavira, bubanj i raspjevane note koje lebde u zraku.',
    },
    coloringBakery: {
      title: 'Bojanka: Slatka pekara i kolačići',
      text: 'Oboji najslađe poslastice iz pekare: rođendansku tortu sa svjećicama, krafnu s posipom i kolačić s trešnjom.',
    },
    coloringLatin: {
      title: 'Bojanka slova — latinica (A–Ž)',
      text: 'Oboji velika i mala šuplja slova abecede i sličicu uz svako slovo, a zatim na crti ispod prijeđi preko sivih slova i napiši ih samostalno.',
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
      text: 'Odaberi omiljene drvene bojice i oboji veselu prirodu sa životinjama, svemirsku raketu s planetama i morski svijet.',
    },
    coloringHandWash: {
      title: 'Bojanka: Perem ruke',
      text: 'Prije jela i nakon igre peremo ruke. Oboji sve četiri slike i ispričaj redom kako se pravilno peru ruke.',
    },
    coloringTraffic: {
      title: 'Bojanka: Semafor i pješački prijelaz',
      text: 'Oboji svjetla na semaforu pravim bojama: gore crveno, u sredini žuto, dolje zeleno. Cestu prelazimo samo na pješačkom prijelazu, kad je zeleno.',
    },
    coloringFood: {
      title: 'Bojanka: Zdrava hrana',
      text: 'Oboji zdravu hranu na velikom tanjuru — ona nam daje snagu svaki dan. U donjem polju su slatkiši koje jedemo samo ponekad: zaokruži onaj koji najviše voliš.',
    },
    coloringRecycle: {
      title: 'Bojanka: Čuvam prirodu — razvrstaj otpad',
      text: 'Crtom spoji svaku stvar s kantom u koju je bacamo. Oboji kantu za papir plavo, za plastiku žuto, a za staklo zeleno.',
    },
    coloringFeelings: {
      title: 'Bojanka: Kako se osjećam?',
      text: 'Pogledaj lica i pokaži kako izgleda svaki osjećaj. Oboji ih, a u velikom krugu na dnu nacrtaj kako se ti danas osjećaš.',
    },
    coloringCircus: {
      title: 'Bojanka: Cirkus i mađioničar',
      text: 'Veseli cirkuski svijet: velika šatra sa zastavicama, slonić koji balansira na šarenoj lopti, zeko koji viri iz mađioničarskog šešira i nasmijani klaun s balonima.',
    },
    coloringJungle: {
      title: 'Bojanka: Tropska prašuma i papiga',
      text: 'Egzotična prašuma: tukan s velikim kljunom na grani, šarena papiga ara, tropski cvjetovi orhideja, lijane i veseli leptirić.',
    },
    coloringRobot: {
      title: 'Bojanka: Prijateljski robot i svemirski prijatelji',
      text: 'Budućnost i tehnologija: slatki retro robot s antenicom i zaslonom na prsima, leteći mali dron pomoćnik, zvjezdice i planet Saturn s prstenom.',
    },
    coloringGarden: {
      title: 'Bojanka: Veseli vrt i povrtnjak',
      text: 'Život u vrtu: nasmijano vrtno strašilo sa slamnatim šeširom, gredica sa sočnim mrkvama i debelom bučom, suncokret i kanta za zalijevanje.',
    },
    coloringPirates: {
      title: 'Bojanka: Gusarski brod i otok s blagom',
      text: 'Morska pustolovina: veliki jedrenjak s razapetim jedrima na valovima, pusto pješčano otočje s palmom, leteći galebovi i otvorena škrinja puna blaga.',
    },
    coloringFair: {
      title: 'Bojanka: Zabavni park i vrtuljak',
      text: 'Praznik radosti i igre: veliki panoramski kotač s kabinama za posjetitelje, šareni vrtuljak s konjićima, štand sa šećernom vunom i balonima.',
    },
    timeSequence: {
      title: 'Što je bilo prvo? Redoslijed događaja',
      text: 'Pogledaj sličice u svakom redu. U kvadratić ispod upiši 1 za ono što se dogodilo prvo, pa 2, 3 i 4. Zatim oboji sličice.',
    },
    timeDayParts: {
      title: 'Dijelovi dana: jutro, podne, večer i noć',
      text: 'Oboji što radiš ujutro, u podne, navečer i noću. Pokaži prstom gdje je sunce ujutro, a gdje u podne. Što radiš kad izađe mjesec?',
    },
    timeRoutine: {
      title: 'Moj dan i sat',
      text: 'Oboji sličice redom kako teče tvoj dan. Na satu pokraj svake sličice nacrtaj kazaljke — u koliko se sati budiš, ručaš i ideš spavati?',
    },
    timeClock: {
      title: 'Koliko je sati? Učimo sat',
      text: 'Na prvoj stranici oboji veliki sat, pa ispod svakog malog sata napiši koliko je sati. Na drugoj stranici nacrtaj kazaljke: kratku za sate, dugu za minute.',
    },
    timeWeek: {
      title: 'Dani u tjednu — gusjenica',
      text: 'Oboji gusjenicu: dane kad ideš u školu jednom bojom, a vikend drugom. Pročitaj dane redom, pokraj svakoga nacrtaj ili napiši što tada radiš, pa dopuni jučer, danas i sutra.',
    },
    timeYear: {
      title: 'Godina: mjeseci i godišnja doba',
      text: 'Oboji zimske mjesece plavo, proljetne zeleno, ljetne žuto, a jesenske narančasto. Pronađi mjesec svog rođendana, nacrtaj u njemu srce i dopuni rečenicu.',
    },
    timeClockRead: {
      title: 'Čitam sat: puni sati i pola sata',
      text: 'Na prvoj stranici pogledaj kazaljke i upiši koliko je sati (npr. 6:30). Na drugoj stranici crtom spoji svaki sat s točnim vremenom.',
    },
    timeClockMath: {
      title: 'Računam sa satom: koliko će biti sati?',
      text: 'Pogledaj koliko je sati na prvom satu i koliko sati treba dodati ili oduzeti. Na drugom satu nacrtaj kazaljke i upiši novo vrijeme.',
    },
    timeDaysOrder: {
      title: 'Dani i mjeseci redom',
      text: 'Upiši dan prije i poslije zadanog dana, dopuni mjesece koji nedostaju i crtom spoji svaki mjesec s godišnjim dobom kojem pripada.',
    },
    timeCalendar: {
      title: 'Čitam kalendar',
      text: 'Pogledaj kalendar jednog mjeseca i odgovori na pitanja ispod njega. U prvom redu kalendara su skraćeni nazivi dana.',
    },
    mathNumberLine: {
      title: 'Brojevni pravac: skokovi',
      text: 'Upiši brojeve koji nedostaju na brojevnom pravcu. Luk pokazuje skok naprijed (+) ili natrag (−) — izračunaj gdje skok završava.',
    },
    mathHouses: {
      title: 'Kućice brojeva — rastavljanje broja',
      text: 'Broj na krovu je zbroj dvaju brojeva na svakom katu. Upiši broj koji nedostaje da zajedno daju broj s krova.',
    },
    mathAdd10: {
      title: 'Zbrajanje do 10 (96 zadataka)',
      text: 'Zbroji brojeve i upiši zbroj u kvadratić. Dvije stranice po 48 zadataka — radi polako i provjeri na prstima ili sličicama.',
    },
    mathSub10: {
      title: 'Oduzimanje do 10 (96 zadataka)',
      text: 'Oduzmi i upiši razliku u kvadratić. Dvije stranice po 48 zadataka.',
    },
    mathMissing: {
      title: 'Koji broj nedostaje? (do 10 i do 20)',
      text: 'Upiši broj koji nedostaje da jednakost bude točna. Prva stranica do 10, druga do 20.',
    },
    mathAddSub20: {
      title: 'Zbrajanje i oduzimanje do 20',
      text: 'Prva stranica: bez prijelaza desetice. Druga stranica: s prijelazom desetice (npr. 8 + 5, 14 − 6).',
    },
    mathPyramids: {
      title: 'Brojevne piramide',
      text: 'Svaka cigla je zbroj dviju cigli ispod nje. Popuni prazne cigle. Prva stranica do 20, druga do 100.',
    },
    mathAddSub100: {
      title: 'Zbrajanje i oduzimanje do 100',
      text: 'Prva stranica: bez prijelaza desetice. Druga stranica: s prijelazom (npr. 37 + 25, 62 − 18). Računaj prvo desetice, pa jedinice.',
    },
    mathMultiply: {
      title: 'Tablica množenja (96 zadataka)',
      text: 'Prva stranica: množenje brojevima od 1 do 5. Druga stranica: od 6 do 10. Upiši umnožak u kvadratić.',
    },
    mathDivide: {
      title: 'Dijeljenje (96 zadataka)',
      text: 'Prva stranica: dijeljenje brojevima od 1 do 5. Druga stranica: od 6 do 10. Pomogni si tablicom množenja.',
    },
    writingHandbookLatin: {
      title: 'Kako nastaje priča — priručnik za mlade pisce (latinica)',
      text: 'Za 3., 4. i 5. razred: 12 tema s pravilima kojih se drže pisci, primjeri, preporuke za čitanje, vježbe, plan priče i popis za provjeru.',
    },
    writingHandbookCyrillic: {
      title: 'Kako nastaje priča — priručnik za mlade pisce (ćirilica)',
      text: 'Isti priručnik napisan ćirilicom: 12 tema s pravilima kojih se drže pisci, primjeri, preporuke za čitanje i vježbe.',
    },
    coloringCars: {
      title: 'Bojanka: Automobili (9 stranica)',
      text: 'Oboji brze trkaće automobile i vrijedna radna vozila bojicama, flomasterima ili vodenim bojama. Ispod svake slike je pitanje ili zadatak za razgovor.',
    },
    coloringFruitVeg: {
      title: 'Bojanka: Voće i povrće (9 stranica)',
      text: 'Oboji ukusno voće i zdravo povrće bojicama, flomasterima ili vodenim bojama. Ispod svake slike je pitanje ili zadatak za razgovor.',
    },
    coloringLeaves: {
      title: 'Bojanka: Lišće (9 stranica)',
      text: 'Oživi šumsko lišće i prirodu bojicama, flomasterima ili vodenim bojama. Ispod svake slike je pitanje ili zadatak za razgovor.',
    },
    coloringNumbers: {
      title: 'Bojanka: Brojevi (11 stranica)',
      text: 'Upoznaj brojeve od 0 do 9 kroz igru i bojanje. Ispod svake slike je mali zadatak s brojanjem.',
    },
    coloringBasketball: {
      title: 'Bojanka: Košarka (7 stranica)',
      text: 'Oboji male košarkaše na utakmici, od šuta na koš do pehara. Ispod svake slike je pitanje ili zadatak za razgovor.',
    },
    coloringSummerDays: {
      title: 'Bojanka: Ljeto (7 stranica)',
      text: 'More, sladoled, kampiranje i bezbrižna igra: oboji ljetne prizore svojim bojama. Ispod svake slike je pitanje ili zadatak za razgovor.',
    },
    coloringFamily: {
      title: 'Bojanka: Obitelj (7 stranica)',
      text: 'Oboji obitelj dok igra igre, ruča, šeta, gleda film i peče kolače. Ispod svake slike je pitanje za razgovor o tvojoj obitelji.',
    },
    coloringFathersDay: {
      title: 'Bojanka: Dan očeva (7 stranica)',
      text: 'Oboji trenutke s tatom: igru, priču za laku noć, vožnju bicikla i pecanje. Ispod svake slike je pitanje ili zadatak za razgovor.',
    },
    coloringEarth: {
      title: 'Bojanka: Planet Zemlja (7 stranica)',
      text: 'Oboji naš planet i djecu koja ga čuvaju: sade drveće, recikliraju i putuju u svemir. Ispod svake slike je pitanje ili zadatak za razgovor.',
    },
    coloringBicycle: {
      title: 'Bojanka: Bicikl (7 stranica)',
      text: 'Oboji bicikle i vesele bicikliste: obiteljsku vožnju, utrku, starinski bicikl i sladoled na biciklu. Ispod svake slike je pitanje ili zadatak za razgovor.',
    },
    coloringWeather: {
      title: 'Bojanka: Vrijeme (7 stranica)',
      text: 'Sunce, kiša, vjetar, snijeg i duga: oboji kakvo sve vrijeme može biti. Ispod svake slike je pitanje ili zadatak za razgovor.',
    },
    coloringManners: {
      title: 'Bojanka: Lijepo ponašanje (7 stranica)',
      text: 'Oboji djecu koja pomažu, uče, dijele i govore lijepe riječi. Ispod svake slike je pitanje za razgovor o lijepim navikama.',
    },
    coloringTools: {
      title: 'Bojanka: Alati (7 stranica)',
      text: 'Oboji ključ i odvijač, kliješta, lopatu, valjak, tačke, pilu i veselog čekića. Ispod svake slike je kratko pitanje o tome čemu alat služi.',
    },
    coloringFlowers: {
      title: 'Bojanka: Cvijeće (7 stranica)',
      text: 'Oboji ptičicu na rascvjetaloj grani, cvjetnu mandalu, vazu, srce, košaru i vijenac od cvijeća. Ispod svake slike je pitanje ili mali zadatak.',
    },
    coloringInsects: {
      title: 'Bojanka: Kukci (7 stranica)',
      text: 'Oboji pčelicu, gusjenicu, puža i leptira, bubamaru, mrava i vilinog konjica. Ispod svake slike je zanimljivost ili pitanje o malim stanovnicima livade.',
    },
    coloringPizza: {
      title: 'Bojanka: Pizza (7 stranica)',
      text: 'Oboji komad pizze, pizzu na dasci i u kutiji, majstora za pizzu, djecu za stolom i sastojke za pizzu. Ispod svake slike je pitanje ili zadatak.',
    },
    coloringBunnies: {
      title: 'Bojanka: Zečići (9 stranica)',
      text: 'Oboji vesele zečiće bojicama, flomasterima ili vodenim bojama. Ispod svake slike je pitanje ili zadatak za razgovor.',
    },
    coloringPuppies: {
      title: 'Bojanka: Štenci (9 stranica)',
      text: 'Oboji razigrane štence bojicama, flomasterima ili vodenim bojama. Ispod svake slike je pitanje ili zadatak za razgovor.',
    },
    coloringForestAnimals: {
      title: 'Bojanka: Šumske životinje (9 stranica)',
      text: 'Oboji šumske prijatelje bojicama, flomasterima ili vodenim bojama. Ispod svake slike je zanimljivost o životinji.',
    },
    coloringWildAnimals: {
      title: 'Bojanka: Divlje životinje (14 stranica)',
      text: 'Oboji životinje kako želiš. Ispod svake slike pročitaj zanimljivost o njoj, a na kraju nacrtaj svoju životinju.',
    },
    winterBreakPack: {
      title: 'Paket za zimske praznike: 12 dana igre i vježbe',
      text: 'Svaki dan riješi jedan listić. Kad ga završiš, oboji pahuljicu pokraj njega u planu. Na kraju te čeka diploma.',
    },
    homeWorkbookMath2: {
      title: 'Vježbam kod kuće — matematika, 2. razred (vježbenica)',
      text: 'Svaki dan jedna stranica: zbrajanje i oduzimanje do 100, zamjena mjesta i združivanje pribrojnika, veće i manje, množenje, sat i kalendar, novac (KM) i grafikoni. Na kraju su veliki izazov, diploma i rješenja za roditelje.',
    },
    mathWordProblems: {
      title: 'Problemski zadaci: hrana, vrijeme, promet i priroda',
      text: 'Pažljivo pročitaj zadatak, napiši račun i odgovor cijelom rečenicom. Zadaci su vezani uz lekcije o zdravoj hrani, satu, danima, prometu i čuvanju prirode.',
    },
    mathFractions: {
      title: 'Matematika: Razlomci i dijelovi cjeline',
      text: 'Učimo razlomke kroz igru i bojenje: oboji polovine (1/2), trećine (1/3), četvrtine (1/4) i šestine (1/6) na geometrijskim likovima, zapiši razlomke i usporedi ih.',
    },
    mathGeometry: {
      title: 'Matematika: Geometrijski likovi i tijela',
      text: 'Upoznaj oblike i tijela: prebroj stranice i vrhove trokuta, kvadrata i pravokutnika, prepoznaj kocku, kvadar, valjak i kuglu i spoji ih s predmetima iz života.',
    },
    mathEvenOdd: {
      title: 'Matematika: Parni i neparni brojevi',
      text: 'Pravilo parnosti: oboji parne brojeve plavom, a neparne žutom bojom na šarenim balonima, spoji sličice u parove i dopuni nizove brojeva koji nedostaju.',
    },
    mathMoney: {
      title: 'Matematika: Novac, kupovina i ostatak',
      text: 'Mala trgovina: prebroj kovanice i novčanice, zbroji cijene kupljenog školskog pribora i izračunaj točan ostatak koji blagajnik treba vratiti.',
    },
    mathRomanNumerals: {
      title: 'Matematika: Rimski brojevi (I–XX)',
      text: 'Nauči rimske znamenke: poveži arapske i rimske brojeve, zapiši brojeve rimskim znamenkama i riješi jednostavne matematičke zadatke s rimskim brojevima.',
    },
    mathMultiplicationGrid: {
      title: 'Matematika: Množenje i pravokutna mreža',
      text: 'Množenje kao zbroj jednakih pribrojnika: izračunaj umnožak pomoću mreže točkica i zvjezdica, dopuni ilustrirane skupine i popuni mini tablicu množenja.',
    },
    trace: {
      title: 'Prati stazu',
      text: 'Olovkom ili bojicom prati isprekidanu crtu od bube do cvijeta. Ne žuri i pokušaj ostati na sivoj stazi.',
    },
    dots: {
      title: 'Spoji točke',
      text: 'Spoji točke redom, od 1 do zadnjeg broja, pa se vrati na 1. Zatim oboji sliku.',
    },
    maze: {
      title: 'Zeko u labirintu',
      text: 'Nacrtaj put kojim zeko stiže do mrkve. Kroz živicu ne može.',
    },
    numbers: {
      title: 'Pišemo brojeve',
      text: 'Prvo pogledaj crni broj, pa olovkom prijeđi preko svakoga sivog. Kreni odozgo. Na praznom dijelu retka napiši broj bez pomoći.',
    },
    latin: {
      title: 'Pišemo slova — latinica',
      text: 'Prijeđi olovkom preko sivih slova, pa na kraju retka napiši slovo samostalno. Velika slova dodiruju gornju crtu, mala isprekidanu srednju.',
    },
    cyrillic: {
      title: 'Pišemo slova — ćirilica',
      text: 'Prijeđi olovkom preko sivih slova, pa na kraju retka napiši slovo samostalno. Velika slova dodiruju gornju crtu, mala isprekidanu srednju.',
    },
    initialLetterLatin: {
      title: 'Početno slovo — latinica',
      text: 'Imenuj svaku sličicu, zaokruži točno početno slovo među tri ponuđena i napiši ga na crti ispred ostatka riječi.',
    },
    initialLetterCyrillic: {
      title: 'Почетно слово — ћирилица',
      text: 'Именуј сваку сличицу, заокружи тачно почетно слово међу три понуђена и напиши га на црти испред остатка ријечи.',
    },
    letterMatchLatin: {
      title: 'Spoji velika i mala slova — latinica',
      text: 'U gornjem dijelu spoji crtom svako veliko slovo s odgovarajućim malim slovom, a u kućicama ispod dopiši malo slovo pored velikoga.',
    },
    letterMatchCyrillic: {
      title: 'Споји велика и мала слова — ћирилица',
      text: 'У горњем дијелу споји линијом свако велико ћирилично слово са његовим малим паром, а у кућицама испод допиши мало слово поред великог.',
    },
    syllablesLatin: {
      title: 'Čitamo i spajamo slogove — latinica',
      text: 'Prvo naglas pročitaj tablicu slogova na vrhu. Zatim spoji slogove u riječi, izgovori ih i napiši cijelu riječ na crti.',
    },
    syllablesCyrillic: {
      title: 'Читамо и спајамо слогове — ћирилица',
      text: 'Прво наглас прочитај таблицу слогова на врху. Затим споји слогове у ријечи, изговори их и napiši cijelu riječ na liniji.',
    },
    scriptBridge: {
      title: 'Most između pisama — latinica i ćirilica',
      text: 'Spoji parove istih slova u latinici i ćirilici, a u donjem dijelu prepiši zadane riječi drugim pismom.',
    },
    lines: {
      title: 'Ravne crte',
      text: 'Povuci crtu od jedne sličice do druge: psa do kosti, zeca do mrkve, kišu od oblaka do cvijeta i raketu do mjeseca. Prati isprekidanu crtu.',
    },
    waves: {
      title: 'Valovi i petlje',
      text: 'Na početku svakog reda je crni uzorak. Prijeđi olovkom preko isprekidanog uzorka do kraja reda, bez podizanja olovke ako možeš.',
    },
    outlines: {
      title: 'Precrtaj oblike',
      text: 'Prvi oblik u redu je uzorak. Prijeđi olovkom preko isprekidanih oblika, pa ih imenuj: krug, kvadrat, trokut, srce, zvijezda.',
    },
    colors: {
      title: 'Oboji oblike',
      text: 'Pogledaj na vrhu koje je boje koji oblik, pa svaki oblik na listu oboji tom bojom.',
    },
    count: {
      title: 'Prebroji i zaokruži',
      text: 'Prebroji sličice u svakom redu i zaokruži točan broj.',
    },
    quantity: {
      title: 'Nacrtaj koliko piše',
      text: 'U svakom okviru nacrtaj onoliko kružića (ili jabuka, ili sunaca) koliko pokazuje broj.',
    },
    adding: {
      title: 'Zbroji sličice',
      text: 'Prebroji sličice lijevo i desno od znaka plus, pa u kvadratić upiši koliko ih ima zajedno.',
    },
    subtraction: {
      title: 'Oduzimanje sa sličicama',
      text: 'Pogledaj koliko ukupno ima sličica u redu, a koliko ih je prekriženo. Prebroji koliko je ostalo i upiši broj u kvadratić.',
    },
    compareNumbers: {
      title: 'Usporedi skupine i brojeve (<, >, =)',
      text: 'Prebroji sličice na lijevoj i desnoj strani, pa u kružić u sredini upiši znak < (manje), > (veće) ili = (jednako).',
    },
    missingNumbers: {
      title: 'Brojevni niz, prethodnik i sljedbenik',
      text: 'U gornjem dijelu upiši brojeve koji nedostaju u vagonima od 1 do 10, a dolje upiši prethodnik (za 1 manji) i sljedbenik (za 1 veći broj).',
    },
    sizes: {
      title: 'Od najmanjeg do najvećeg',
      text: 'U svakom redu upiši ispod sličica brojeve od 1 do 4: 1 ispod najmanje, 4 ispod najveće.',
    },
    pattern: {
      title: 'Nastavi niz',
      text: 'Pogledaj kako se sličice ponavljaju, pa u prazne kvadratiće nacrtaj što dolazi dalje.',
    },
    odd: {
      title: 'Što ne pripada?',
      text: 'U svakom redu jedna sličica nije kao ostale. Pronađi je i zaokruži, pa reci zašto ne pripada.',
    },
    match: {
      title: 'Što ide zajedno?',
      text: 'Spoji crtom sličice koje idu zajedno: psa i kost, kišu i kišobran… Crta ide od točke do točke.',
    },
    shapes: {
      title: 'Pronađi sjenu',
      text: 'Spoji svaku sličicu lijevo s njezinom sjenom desno.',
    },
    differences: {
      title: 'Pronađi 5 razlika',
      text: 'Usporedi gornju i donju sliku. Na donjoj zaokruži 5 stvari koje su drukčije.',
    },
    symmetry: {
      title: 'Dovrši drugu polovicu',
      text: 'Nacrtana je samo lijeva polovica slike. Nacrtaj desnu kao u zrcalu: isprekidana crta je zrcalo. Broji kvadratiće.',
    },
    copy: {
      title: 'Precrtaj sliku',
      text: 'Precrtaj crtež s lijeve mreže na praznu mrežu desno. Broji kvadratiće i kreni od istoga kuta.',
    },
  },
};
