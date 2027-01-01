import { WORLD_GRADES, WORLD_PRACTICE_IDS, type WorldPracticeId } from '../games/ids';
import type { SheetGuide } from './worksheetGuides/sr';

// Postupak provjere zavisi od vrste zadatka. Uputstva za odrasle ostaju izvan A4 lista.
const methods = {
  check: 'Za prvi odgovor dodijelite jedan bod. Za svaki ispravan par i svaku pravilno procijenjenu tvrdnju dodajte po jedan bod. Zapišite rezultat od mogućih sedam i označite zadatak koji ćete zajedno ponoviti. Nakon razgovora dopustite učeniku da objasni svoju ispravku.',
  experiment: 'Prekrijte stupac s opažanjima dok dijete ne upiše svoje predviđanje. Nakon ogleda sačuvajte i prvi zapis. Ako se rezultat razlikuje od očekivanog, ponovite postupak i provjerite je li se promijenilo još nešto. Prihvatite precizno opisano opažanje i kad se razlikuje od primjera u ključu.',
  sketch: 'Prije crtanja neka dijete imenuje dijelove koje želi prikazati. Zatim u paru razmijenite crteže. Jedan učenik pokazuje gdje je pronašao traženi detalj, a drugi može dopuniti svoj prikaz ako je neka oznaka ostala nejasna. Provjeravajte sadržaj i odnose među dijelovima.',
  pairs: 'Prije spajanja pročitajte oba stupca od vrha do dna. Neka dijete pokaže jedan par i objasni vezu svojim riječima. Za provjeru prekrijte lijevi stupac pa čitajte samo opise s desne strane. Učenik može usmeno obnoviti parove i smisliti još jedan vlastiti primjer.',
  decide: 'Pročitajte svaku tvrdnju zasebno i pričekajte da svi označe odgovor. Neka učenici odaberu jednu tvrdnju s kojom se ne slažu i preoblikuju je u ispravnu rečenicu. Zamolite ih da navedu primjer iz svakodnevnog života kojim bi svoj odgovor objasnili nekome iz razreda.',
  read: 'Neka učenik označi podatke iz teksta koje je upotrijebio u odgovoru. U paru jedan učenik čita pitanje, a drugi pokazuje gdje je pronašao potrebnu informaciju. Zatim zamijenite uloge. Prije provjere zajedno odredite koje još podatke treba potražiti u udžbeniku.',
};

type Entry = Pick<SheetGuide, 'learn' | 'classroom' | 'related'> & {
  title: string; text: string; about: string; talk: string; method: keyof typeof methods;
};

function entries(hr: boolean): Record<WorldPracticeId, Entry> {
  return {
    worldClassroom: {
      title: hr ? 'Tko je tko u školi?' :
        'Ko je ko u školi?',
      text: 'Pogledaj slike i otkrij kome se možeš obratiti u školi.',
      about: 'Prvi susret s učionicom, školskom bibliotekom i ljudima koji se brinu o školi. Slike pomažu djetetu da imenuje poznate predmete.',
      learn: 'Dijete povezuje posao s osobom koja ga obavlja. Na primjerima iz razreda vježba kako potražiti pomoć i kako saslušati drugoga.',
      classroom: hr ? 'Prošetajte do knjižnice ili pokažite gdje se nalazi na planu škole. Odglumite posudbu knjige tako da jedno dijete pita, a drugo odgovara.' :
        'Prošetajte do biblioteke ili pokažite gdje se nalazi na planu škole. Odglumite posudbu knjige tako da jedno dijete pita, a drugo odgovara.',
      talk: 'Kako bi novom učeniku pokazao gdje može posuditi knjigu?',
      method: 'pairs', related: ['worldFamily', 'worldStreet'],
    },
    worldFamily: {
      title: hr ? 'Obitelj i zajednički dom' :
        'Porodica i zajednički dom',
      text: hr ? 'Upoznaj Eninu obitelj i poveži prostorije s poslovima.' :
        'Upoznaj Eninu porodicu i poveži prostorije s poslovima.',
      about: hr ? 'Dijete prati odnose među članovima izmišljene obitelji i prepoznaje gdje se obavljaju kućni poslovi.' :
        'Dijete prati odnose među članovima izmišljene porodice i prepoznaje gdje se obavljaju kućni poslovi.',
      learn: hr ? 'Na istoj osobi može se pokazati kako netko može biti i kći i majka. Učenik povezuje brigu za zajednički prostor s malim poslovima koje može preuzeti.' :
        'Na istoj osobi može se pokazati kako neko može biti i kćerka i majka. Učenik povezuje brigu za zajednički prostor s malim poslovima koje može preuzeti.',
      classroom: hr ? 'Koristite imena iz priče na karticama. Neka djeca pomaknu kartice kada se promijeni osoba iz čijeg kuta promatramo obitelj. Nitko ne mora opisivati vlastiti dom.' :
        'Koristite imena iz priče na karticama. Neka djeca pomjere kartice kada se promijeni osoba iz čijeg ugla posmatramo porodicu. Niko ne mora opisivati vlastiti dom.',
      talk: hr ? 'Što bi Ena mogla uraditi nakon igre?' :
        'Šta bi Ena mogla uraditi poslije igre?',
      method: 'pairs', related: ['worldHome', 'worldClassroom'],
    },
    worldHome: {
      title: 'Predmeti i uređaji u domu',
      text: hr ? 'Razlikuj kućanske uređaje od drugih predmeta. Radi samo na papiru.' :
        'Razlikuj kućne aparate od drugih predmeta. Radi samo na papiru.',
      about: 'Učenik među predmetima iz doma nalazi uređaj koji koristi struju. Razgovara o tome kada pozvati odraslu osobu.',
      learn: 'Učenik povezuje predmet s njegovom namjenom i razlikuje ono što smije uraditi sam od onoga što treba prepustiti odraslima.',
      classroom: hr ? 'Ostanite uz slike. Učenici mogu odglumiti kratak razgovor u kojem jedan primjećuje oštećen kabel, a drugi mu pomaže da obavijesti odraslu osobu.' :
        'Ostanite uz slike. Učenici mogu odglumiti kratak razgovor u kojem jedan primjećuje oštećen kabl, a drugi mu pomaže da obavijesti odraslu osobu.',
      talk: hr ? 'Zašto ne pokušavamo sami popraviti kabel?' :
        'Zašto ne pokušavamo sami popraviti kabl?',
      method: 'pairs', related: ['worldFamily', 'worldPower'],
    },
    worldStreet: {
      title: hr ? 'Put do škole i prijevoz' :
        'Put do škole i prevoz',
      text: 'Prepoznaj vozila i znakove koje susrećeš na putu.',
      about: hr ? 'Tri prijevozna sredstva putuju različitim putevima. Učenik zatim razmatra kako se putnici ponašaju na postaji i u autobusu.' :
        'Tri prevozna sredstva putuju različitim putevima. Učenik zatim razmatra kako se putnici ponašaju na stanici i u autobusu.',
      learn: hr ? 'Dijete razlikuje željezničku prugu od ceste i povezuje mjesto prijelaza ulice s oznakom za pješake. Pri razgovoru o kretanju važno je imenovati na koga se odnosi znak.' :
        'Dijete razlikuje željezničku prugu od ceste i povezuje mjesto prelaska ulice s oznakom za pješake. Pri razgovoru o kretanju važno je imenovati na koga se odnosi znak.',
      classroom: 'Napravite stanicu od dvije stolice i uvježbajte čekanje na red. Na papiru nacrtajte zebru i semafor za pješake. Pozovite učenike da pokažu gdje će čekati.',
      talk: hr ? 'Tko treba izaći iz autobusa prije nego što uđemo?' :
        'Ko treba izaći iz autobusa prije nego što uđemo?',
      method: 'pairs', related: ['worldTown', 'worldClassroom'],
    },
    worldHabits: {
      title: hr ? 'Moje navike tijekom dana' :
        'Moje navike tokom dana',
      text: 'Izaberi pribor, složi obrok i odaberi odjeću prema vremenu.',
      about: hr ? 'Predmeti iz kupaonice, voće na stolu i odjeća za kišni dan povezuju različite dijelove dnevne rutine.' :
        'Predmeti iz kupatila, voće na stolu i odjeća za kišni dan povezuju različite dijelove dnevne rutine.',
      learn: 'Učenik razlikuje predmete prema njihovoj namjeni. Na primjeru obroka uočava kako se namirnice mogu razvrstati, a kod odijevanja traži vezu između vremena i izbora odjeće.',
      classroom: 'Pročitajte pitanja jedno po jedno i dopustite da dijete pokaže sliku prije imenovanja predmeta. Za završetak opišite drugačiji dan i tražite novi prijedlog odjeće.',
      talk: 'Koja bi se odluka promijenila da prestane kiša?',
      method: 'pairs', related: ['worldSeasons', 'worldFamily'],
    },
    worldSeasons: {
      title: 'Četiri godišnja doba',
      text: 'Otkrij u koje doba godine pripada svaki prizor.',
      about: 'Učenik razlikuje tragove godišnjih doba u umjerenom podneblju. Posebno prati promjene na jednom listopadnom drvetu.',
      learn: 'Snijeg, cvjetanje i promjena boje lišća daju tragove. Jedan neobično topao dan ipak nije dovoljan da se odredi godišnje doba.',
      classroom: 'Izaberite drvo koje se vidi iz učionice. Neka učenici nacrtaju kako izgleda danas, pa se prisjete izgleda iste krošnje u drugom dijelu godine.',
      talk: 'Kako bi isto drvo izgledalo u proljeće?',
      method: 'sketch', related: ['worldOrchard', 'worldWild'],
    },
    worldOrchard: {
      title: hr ? 'Od polja do stola' :
        'Od njive do stola',
      text: hr ? 'Pronađi gdje rastu plodovi i složi put do kruha.' :
        'Pronađi gdje rastu plodovi i složi put do hljeba.',
      about: hr ? 'Zadaci razlikuju voćnjak, povrtnjak i polje. Na kraju učenik prati pretvaranje pšenice u kruh.' :
        'Zadaci razlikuju voćnjak, povrtnjak i njivu. Na kraju učenik prati pretvaranje pšenice u hljeb.',
      learn: hr ? 'Dijete prepoznaje vezu između mjesta uzgoja i proizvoda koji svakodnevno viđa. Pri slaganju redoslijeda razmišlja što se mora dogoditi prije pečenja.' :
        'Dijete prepoznaje vezu između mjesta uzgoja i proizvoda koji svakodnevno viđa. Pri slaganju redoslijeda razmišlja šta se mora dogoditi prije pečenja.',
      classroom: hr ? 'Pripremite tri kartice s crtežima zrna, brašna i kruha. Okrenite ih licem prema dolje i otkrivajte jednu po jednu. Pitajte što je bilo prije svake slike.' :
        'Pripremite tri kartice s crtežima zrna, brašna i hljeba. Okrenite ih licem prema dolje i otkrivajte jednu po jednu. Pitajte šta je bilo prije svake slike.',
      talk: 'Kako od zrna nastaje brašno?',
      method: 'pairs', related: ['worldSeasons', 'worldTown'],
    },
    worldWild: {
      title: hr ? 'Tko ostaje preko zime?' :
        'Ko ostaje preko zime?',
      text: hr ? 'Prepoznaj ptice, šumske životinje i kućanske ljubimce.' :
        'Prepoznaj ptice, šumske životinje i kućne ljubimce.',
      about: 'Dijete razlikuje načine na koje životinje provode zimu i prepoznaje potrebe kućnog ljubimca.',
      learn: hr ? 'Razgovor počinje razlikom između krila, šapa i peraja. Zatim dijete uspoređuje ptice koje sele s onima koje može sresti cijele godine.' :
        'Razgovor počinje razlikom između krila, šapa i peraja. Zatim dijete poredi ptice koje sele s onima koje može sresti cijele godine.',
      classroom: 'Zamolite djecu da oponašaju kretanje životinje sa slike. Neka opišu ptice koje viđaju blizu škole i navedu vrijeme kada su ih primijetili.',
      talk: 'Zašto zimi možemo vidjeti vrapca?',
      method: 'pairs', related: ['worldSeasons', 'worldFarm'],
    },
    worldClean: {
      title: 'Čisto dvorište i čista voda',
      text: hr ? 'Otkrij izvor onečišćenja i predloži promjenu u svom razredu.' :
        'Otkrij izvor zagađenja i predloži promjenu u svom razredu.',
      about: hr ? 'Zadatak povezuje otpad u prirodi s vodom, tlom i zrakom. Dijete nalazi primjer ponovne uporabe predmeta.' :
        'Zadatak povezuje otpad u prirodi s vodom, zemljištem i vazduhom. Dijete nalazi primjer ponovne upotrebe predmeta.',
      learn: hr ? 'Učenik razlikuje mjesto na kojem se onečišćenje vidi od mjesta na kojem je moglo nastati. Primjer iz učionice pokazuje kako se količina otpada može smanjiti.' :
        'Učenik razlikuje mjesto na kojem se zagađenje vidi od mjesta na kojem je moglo nastati. Primjer iz učionice pokazuje kako se količina otpada može smanjiti.',
      classroom: hr ? 'Upotrijebite čiste predmete iz učionice. Dogovorite gdje ćete držati papir na kojem se još može crtati i nakon nekoliko dana prebrojte ponovno upotrijebljene listove.' :
        'Upotrijebite čiste predmete iz učionice. Dogovorite gdje ćete držati papir na kojem se još može crtati i nakon nekoliko dana prebrojte ponovo upotrijebljene listove.',
      talk: 'Kako kiša može prenijeti otpad do potoka?',
      method: 'pairs', related: ['worldSeasons', 'worldFields'],
    },
    worldFirstCheck: {
      title: 'Mala provjera o svijetu oko nas',
      text: 'Radi samostalno. Za svaku dobru odluku dobivaš jedan bod.',
      about: 'Sedam kratkih odgovora provjerava prepoznavanje školskog pribora, godišnjih doba i svakodnevnih navika.',
      learn: 'Dijete prvo bira jednu sliku, zatim spaja tri para i procjenjuje tri tvrdnje. Različiti oblici pitanja pomažu da uočite gdje mu je još potrebna podrška.',
      classroom: 'Mlađoj djeci pročitajte svako pitanje bez naglašavanja odgovora. Zabilježite posebno uspjeh na slikama, u spajanju i u procjeni rečenica.',
      talk: 'Koju si odluku najlakše objasnio?',
      method: 'check', related: ['worldClassroom', 'worldSeasons'],
    },
    worldTown: {
      title: hr ? 'Od sela do gradske trgovine' :
        'Od sela do gradske prodavnice',
      text: 'Poveži zanimanja i prati put jednog proizvoda do kupca.',
      about: hr ? 'Mlijeko putuje od imanja do trgovine. Uz taj put dijete upoznaje zanimanja i promjene u naselju.' :
        'Mlijeko putuje od imanja do prodavnice. Uz taj put dijete upoznaje zanimanja i promjene u naselju.',
      learn: 'Naselja su povezana poslovima i putevima. Učenik prepoznaje da na jednom proizvodu radi više ljudi, često na različitim mjestima.',
      classroom: 'Učenici mogu izabrati uloge proizvođača, vozača i prodavača. Pratite jedno zamišljeno pakovanje mlijeka i zabilježite gdje se zaustavlja.',
      talk: 'Zašto su naselju potrebni dobri putevi?',
      method: 'pairs', related: ['worldStreet', 'worldOrchard'],
    },
    worldHills: {
      title: 'Od ravnice do planine',
      text: 'Uoči oblike reljefa i pronađi vode u svom zavičaju.',
      about: 'Učenik prepoznaje ravnice, planine i kotline te opisuje kako izgleda kraj oko škole.',
      learn: 'Opis terena počinje uočavanjem visine i oblika. Tok rijeke pomaže povezati različite dijelove istog krajolika.',
      classroom: hr ? 'Položite zgužvani papir na stol i ostavite jedan dio ravan. Prstom pratite uzvišenja i udubljenja. Zatim pogledajte reljef na karti iz udžbenika.' :
        'Položite zgužvani papir na sto i ostavite jedan dio ravan. Prstom pratite uzvišenja i udubljenja. Zatim pogledajte reljef na karti iz udžbenika.',
      talk: 'Kako bi se put kroz ravnicu razlikovao od planinskog puta?',
      method: 'sketch', related: ['worldMapKey', 'worldRegion'],
    },
    worldAir: {
      title: hr ? 'Pokus sa zrakom i papirom' :
        'Ogled s vazduhom i papirom',
      text: hr ? 'Istraži kako strujanje zraka pomiče papirnu traku.' :
        'Istraži kako strujanje vazduha pomjera papirnu traku.',
      about: hr ? 'Pokus s papirnom lepezom traje nekoliko minuta. Učenik zatim razlikuje vrijeme jednog dana od klime nekog kraja.' :
        'Ogled s papirnom lepezom traje nekoliko minuta. Učenik zatim razlikuje vrijeme jednog dana od klime nekog kraja.',
      learn: hr ? 'Pomicanje trake vidljiv je trag kretanja zraka. Razlika između opažanja i zaključka posebno se vidi kada učenik pokušava iz jednog dana opisati cijelo godišnje doba.' :
        'Pomjeranje trake vidljiv je trag kretanja vazduha. Razlika između opažanja i zaključka posebno se vidi kada učenik pokušava iz jednog dana opisati cijelo godišnje doba.',
      classroom: hr ? 'Jedno dijete drži traku, drugo pomiče lepezu, a treće bilježi. Zamijenite uloge i pazite da udaljenost lepeze ostane približno ista.' :
        'Jedno dijete drži traku, drugo pomjera lepezu, a treće bilježi. Zamijenite uloge i pazite da udaljenost lepeze ostane približno ista.',
      talk: hr ? 'Kako bismo znali da se zrak kreće i kad nema lepeze?' :
        'Kako bismo znali da se vazduh kreće i kad nema lepeze?',
      method: 'experiment', related: ['worldShadow', 'worldLandmarks'],
    },
    worldShadow: {
      title: hr ? 'Pokus sa svjetlošću i sjenom' :
        'Ogled sa svjetlošću i sjenkom',
      text: hr ? 'Istraži kako se mijenja sjena kartonske figure.' :
        'Istraži kako se mijenja sjenka kartonske figure.',
      about: hr ? 'Za pokus su potrebni karton, baterijska svjetiljka i zid. Dijete uspoređuje dvije sjene istog predmeta.' :
        'Za ogled su potrebni karton, baterijska lampa i zid. Dijete poredi dvije sjenke istog predmeta.',
      learn: hr ? 'Karton zaklanja dio svjetlosti. Ako se izvor približi kartonu dok karton i zid ostanu na istom mjestu, učenik može pratiti promjenu veličine sjene.' :
        'Karton zaklanja dio svjetlosti. Ako se izvor približi kartonu dok karton i zid ostanu na istom mjestu, učenik može pratiti promjenu veličine sjenke.',
      classroom: hr ? 'Prigušite rasvjetu. Usmjerite svjetiljku prema zidu i obilježite mjesto kartona. Učenici mogu rukama pokazati širinu sjene prije nego što je zapišu ili nacrtaju.' :
        'Prigušite rasvjetu. Usmjerite lampu prema zidu i obilježite mjesto kartona. Učenici mogu rukama pokazati širinu sjenke prije nego što je zapišu ili nacrtaju.',
      talk: hr ? 'Što u pokusu treba ostati na istom mjestu?' :
        'Šta u ogledu treba ostati na istom mjestu?',
      method: 'experiment', related: ['worldAir', 'worldPower'],
    },
    worldPower: {
      title: 'Struja oko nas',
      text: hr ? 'O uređajima i vodičima zaključuj samo prema slikama i opisu.' :
        'O uređajima i provodnicima zaključuj samo prema slikama i opisu.',
      about: hr ? 'Na slikama su prirodna električna pojava i predmeti iz doma. Rad je predviđen bez priključivanja uređaja ili rukovanja kabelima.' :
        'Na slikama su prirodna električna pojava i predmeti iz doma. Rad je predviđen bez priključivanja uređaja ili rukovanja kablovima.',
      learn: hr ? 'Učenik razlikuje materijal koji provodi struju od izolatora. Na primjeru kabela vidi zašto za isti predmet koristimo različite materijale.' :
        'Učenik razlikuje materijal koji provodi struju od izolatora. Na primjeru kabla vidi zašto za isti predmet koristimo različite materijale.',
      classroom: hr ? 'Nacrtajte presjek kabela u dvije boje i neka učenik pokaže vanjski omotač. Za provjeru koristite isključivo crtež, bez stvarnih izvora struje.' :
        'Nacrtajte presjek kabla u dvije boje i neka učenik pokaže spoljašnji omotač. Za provjeru koristite isključivo crtež, bez stvarnih izvora struje.',
      talk: 'Kako se razlikuju metalni dio i plastični omotač?',
      method: 'pairs', related: ['worldHome', 'worldShadow'],
    },
    worldFields: {
      title: hr ? 'Tlo, šume i prirodna bogatstva' :
        'Zemljište, šume i prirodna bogatstva',
      text: hr ? 'Istraži što tlu pomaže da zadrži plodni sloj.' :
        'Istraži šta zemljištu pomaže da zadrži plodni sloj.',
      about: hr ? 'Zadaci povezuju prirodne resurse, nastanak tla i zaštitu padina. Dvije opisane padine služe za usporedbu.' :
        'Zadaci povezuju prirodne resurse, nastanak zemljišta i zaštitu padina. Dvije opisane padine služe za poređenje.',
      learn: hr ? 'Učenik razlikuje tlo od stijene iz koje nastaju njegove mineralne čestice. Korijenje može zadržati dio tla koje bi voda odnijela.' :
        'Učenik razlikuje zemljište od stijene iz koje nastaju njegove mineralne čestice. Korijenje može zadržati dio zemljišta koje bi voda odnijela.',
      classroom: 'Na skici dvije padine istog nagiba nacrtajte jednaku kišu. Neka učenici označe gdje očekuju više nanosa. Razgovarajte i o tome gdje se u blizini škole vide gole površine.',
      talk: 'Kako korijen mijenja padinu?',
      method: 'pairs', related: ['worldHills', 'worldPark'],
    },
    worldSpeed: {
      title: hr ? 'Pokus s dva lista papira' :
        'Ogled s dva lista papira',
      text: hr ? 'Usporedi pad ravnog i zgužvanog lista iste veličine.' :
        'Uporedi pad ravnog i zgužvanog lista iste veličine.',
      about: hr ? 'Dva jednaka lista daju priliku za istraživanje otpora zraka. Učenik najprije predviđa rezultat, zatim ponavlja pokus.' :
        'Dva jednaka lista daju priliku za istraživanje otpora vazduha. Učenik najprije predviđa rezultat, zatim ponavlja ogled.',
      learn: hr ? 'Važno je razlikovati oblik od mase. Kad su visina i trenutak puštanja jednaki, razlika u obliku utječe na to kako zrak usporava pad.' :
        'Važno je razlikovati oblik od mase. Kad su visina i trenutak puštanja jednaki, razlika u obliku utiče na to kako vazduh usporava pad.',
      classroom: hr ? 'Neka jedan učenik pusti oba papira istovremeno iz visine ramena. Drugi prati koji prvi stiže do poda. Zamijenite ruke kojima držite listove i ponovite pokus.' :
        'Neka jedan učenik pusti oba papira istovremeno iz visine ramena. Drugi prati koji prvi stiže do poda. Zamijenite ruke kojima držite listove i ponovite ogled.',
      talk: hr ? 'Što bi se promijenilo kad bismo zgužvali oba lista?' :
        'Šta bi se promijenilo kad bismo zgužvali oba lista?',
      method: 'experiment', related: ['worldForces', 'worldAir'],
    },
    worldFarm: {
      title: 'Domaće životinje i ptice',
      text: 'Razvrstaj životinje i prepoznaj obilježja ptica.',
      about: hr ? 'Kopitari, papkari i perad predstavljeni su životinjama koje učenik može prepoznati na seoskom imanju.' :
        'Kopitari, papkari i živina predstavljeni su životinjama koje učenik može prepoznati na seoskom imanju.',
      learn: 'Učenik koristi izgled stopala i tijela kao trag za razvrstavanje. Razlikuje ptice koje ljudi uzgajaju od ptica koje žive slobodno u okolini naselja.',
      classroom: 'Nacrtajte otisak konjskog kopita i razdvojenog papka. Zatim potražite primjere ptica u udžbeniku i provjerite je li let zajednički svim pticama.',
      talk: 'Kako prepoznajemo pticu i dok stoji na zemlji?',
      method: 'pairs', related: ['worldWild', 'worldHabitats'],
    },
    worldHabitats: {
      title: 'Šuma, livada i vrt',
      text: hr ? 'Poveži živa bića s njihovim staništima i složi lanac prehrane.' :
        'Poveži živa bića s njihovim staništima i složi lanac ishrane.',
      about: hr ? 'Učenik uspoređuje šumu, otvorenu livadu i prostor koji ljudi obrađuju. Zatim prati jedan put hrane kroz životnu zajednicu.' :
        'Učenik poredi šumu, otvorenu livadu i prostor koji ljudi obrađuju. Zatim prati jedan put hrane kroz životnu zajednicu.',
      learn: hr ? 'Stanište je mjesto na kojem živa bića nalaze uvjete za život. Učenik koristi postavljenu situaciju da objasni kako promjena jednog dijela zajednice utječe na ostale.' :
        'Stanište je mjesto na kojem živa bića nalaze uslove za život. Učenik koristi postavljenu situaciju da objasni kako promjena jednog dijela zajednice utiče na ostale.',
      classroom: 'Podijelite uloge trave, zeca i lisice. Učenici se poredaju i strelicom od papira pokazuju kome je prethodna karika hrana. Zatim uvedite promjenu u priču.',
      talk: 'Gdje bi zec mogao potražiti hranu ako livada presuši?',
      method: 'pairs', related: ['worldFields', 'worldPark'],
    },
    worldOrgans: {
      title: 'Kako rade dijelovi tijela?',
      text: hr ? 'Prati put zraka i poveži organe s njihovim ulogama.' :
        'Prati put vazduha i poveži organe s njihovim ulogama.',
      about: hr ? 'Od disanja do pokreta, list povezuje nekoliko organa i njihove različite zadatke. Završna skica pokazuje put udahnutog zraka.' :
        'Od disanja do pokreta, list povezuje nekoliko organa i njihove različite zadatke. Završna skica pokazuje put udahnutog vazduha.',
      learn: hr ? 'Učenik razlikuje put kojim prolazi zrak od puta kojim prolazi hrana. Uočava da se pri kretanju kosti i mišići oslanjaju jedni na druge.' :
        'Učenik razlikuje put kojim prolazi vazduh od puta kojim prolazi hrana. Uočava da se pri kretanju kosti i mišići oslanjaju jedni na druge.',
      classroom: hr ? 'Na obrisu tijela iz udžbenika pronađite prsni koš i trbuh. Za praćenje puta zraka odaberite jednu boju. Zatim zamolite učenike da objasne gdje na skici završava strelica.' :
        'Na obrisu tijela iz udžbenika pronađite grudni koš i stomak. Za praćenje puta vazduha odaberite jednu boju. Zatim zamolite učenike da objasne gdje na skici završava strelica.',
      talk: 'Koja je uloga srca dok se krećemo?',
      method: 'sketch', related: ['worldBalance', 'worldBody'],
    },
    worldBalance: {
      title: 'Vrijeme za rad, odmor i razgovor',
      text: hr ? 'Složi raznovrstan dan i smisli kako pružiti podršku prijatelju.' :
        'Složi raznovrstan dan i smisli kako pružiti podršku drugu.',
      about: 'Učenik razmatra raspored izmišljenog djeteta. Pitanja otvaraju razgovor o odmoru, kretanju, obrocima i prijateljstvu.',
      learn: hr ? 'Planiranje vremena omogućuje učeniku da pronađe mjesto i za obveze i za odmor. U razgovoru vježba kako ponuditi podršku bez pritiska da netko ispriča nešto privatno.' :
        'Planiranje vremena omogućuje učeniku da pronađe mjesto i za obaveze i za odmor. U razgovoru vježba kako ponuditi podršku bez pritiska da neko ispriča nešto privatno.',
      classroom: hr ? 'Koristite samo izmišljene situacije. Pročitajte prijedloge učenika i potražite riječi koje drugome ostavljaju mogućnost izbora. Ne tražite osobne podatke ili zdravstvene priče.' :
        'Koristite samo izmišljene situacije. Pročitajte prijedloge učenika i potražite riječi koje drugome ostavljaju mogućnost izbora. Ne tražite lične podatke ili zdravstvene priče.',
      talk: hr ? 'Kako prijatelju možemo ponuditi društvo bez inzistiranja?' :
        'Kako drugu možemo ponuditi društvo bez insistiranja?',
      method: 'read', related: ['worldOrgans', 'worldRights'],
    },
    worldMapKey: {
      title: 'Čitam plan zavičaja',
      text: 'Pročitaj legendu i pronađi put od škole do rijeke.',
      about: 'Tri znaka u legendi služe za crtanje jednostavnog plana. Polazište je škola, a sjever je na vrhu lista.',
      learn: 'Učenik prevodi opis položaja u prostorni raspored. Zatim mijenja polazište i provjerava zna li odrediti smjer povratka.',
      classroom: 'Na stolu rasporedite tri kartice s nacrtanim znakovima. Prije crtanja dogovorite gdje je sjever. Zamijenite polazište i cilj te potražite suprotan smjer.',
      talk: 'U kojem je smjeru škola gledano iz šume?',
      method: 'sketch', related: ['worldHills', 'worldCompass'],
    },
    worldHeritage: {
      title: 'Priče i tragovi mog mjesta',
      text: hr ? 'Otkrij što možemo saznati iz predmeta, zapisa i razgovora.' :
        'Otkrij šta možemo saznati iz predmeta, zapisa i razgovora.',
      about: 'Fotografija, stari predmet i usmeno sjećanje mogu otkriti kako se naselje mijenjalo. Dijete priprema i jedan muzejski natpis.',
      learn: hr ? 'Učenik razlikuje podatak koji vidi na predmetu od onoga što o njemu pretpostavlja. Priča o običaju može imati više inačica.' :
        'Učenik razlikuje podatak koji vidi na predmetu od onoga što o njemu pretpostavlja. Priča o običaju može imati više verzija.',
      classroom: hr ? 'Donesite kopiju stare fotografije ili sliku iz čitanke. Prvo prikupite samo ono što svi vide, a zatim pitanja koja biste postavili nekome tko poznaje mjesto.' :
        'Donesite kopiju stare fotografije ili sliku iz čitanke. Prvo prikupite samo ono što svi vide, a zatim pitanja koja biste postavili nekome ko poznaje mjesto.',
      talk: 'Kako bismo saznali kada je nastala fotografija?',
      method: 'pairs', related: ['worldPast', 'worldTown'],
    },
    worldRights: {
      title: 'Razred u kojem se svi čuju',
      text: hr ? 'Istraži kako skupina donosi odluku i kako se poštuju različiti običaji.' :
        'Istraži kako grupa donosi odluku i kako se poštuju različiti običaji.',
      about: 'Razred bira temu izložbe. Glasovi su dati na listu kako bi se rezultat mogao samostalno provjeriti.',
      learn: 'Učenik razlikuje pravo da iznese prijedlog od ishoda glasanja. Uočava da se ideja manjine može sačuvati u zajedničkom projektu.',
      classroom: 'Svako neka prvo zapiše ideju bez imena. Jedan učenik čita prijedloge, a drugi vodi evidenciju glasova. Zatražite način uključivanja oba prijedloga.',
      talk: 'Kako možemo predstaviti običaj bez pretpostavke da ga svi obilježavaju?',
      method: 'decide', related: ['worldHeritage', 'worldMedia'],
    },
    worldEconomy: {
      title: 'Od sirovine do proizvoda',
      text: hr ? 'Poveži gospodarske djelatnosti i prati put drveta do klupe.' :
        'Poveži privredne djelatnosti i prati put drveta do klupe.',
      about: hr ? 'Zadaci uvode poljoprivredu, rudarstvo, preradu i prijevoz. Primjer klupe povezuje poslove iz različitih naselja.' :
        'Zadaci uvode poljoprivredu, rudarstvo, preradu i prevoz. Primjer klupe povezuje poslove iz različitih naselja.',
      learn: 'Učenik razlikuje prirodni materijal od proizvoda ljudskog rada. Na jednom primjeru može objasniti zašto su različite djelatnosti međusobno povezane.',
      classroom: 'Učenici biraju predmet iz učionice i predlažu od čega je napravljen. Obradite samo jedan materijal kako bi mogli pratiti njegov put do gotovog predmeta.',
      talk: hr ? 'Tko povezuje radionicu i školu?' :
        'Ko povezuje radionicu i školu?',
      method: 'pairs', related: ['worldFields', 'worldResources'],
    },
    worldLocalCheck: {
      title: 'Provjera o zavičaju',
      text: 'Provjeri kako čitaš plan i povezuješ zanimanja, prirodu i naselja.',
      about: 'Tri zadatka nose ukupno sedam bodova. Učenik bira jedan znak, spaja tri para i procjenjuje tri tvrdnje.',
      learn: 'Pitanja povezuju snalaženje na planu s radom ljudi i staništima. Provjera razlikuje prepoznavanje simbola od razumijevanja tvrdnje.',
      classroom: 'Dopustite da učenici najprije rade samostalno. Potom neka objasne po jednu odluku o kojoj su morali duže razmisliti.',
      talk: hr ? 'Koju bi tvrdnju preoblikovao da postane točna?' :
        'Koju bi tvrdnju preoblikovao da postane tačna?',
      method: 'check', related: ['worldMapKey', 'worldHabitats'],
    },
    worldRegion: {
      title: 'Gradovi i reljef Republike Srpske',
      text: 'Pomoću školske karte poveži gradove, rijeke i oblike reljefa.',
      about: 'Tri para gradova i rijeka omogućuju učeniku da se snađe na karti. Završna skica povezuje položaj i obilježja.',
      learn: 'Prepoznavanje imena je prvi korak. Učenik zatim prati tok rijeke kroz naselje i razlikuje planinu od ravnice.',
      classroom: 'Potražite mjesta u registru školskog atlasa. Neka učenici prvo pronađu rijeku, prate je prstom i tek onda zapišu ime grada.',
      talk: 'Koja rijeka prolazi kroz Banju Luku?',
      method: 'sketch', related: ['worldHills', 'worldRivers'],
    },
    worldLandmarks: {
      title: 'Bosna i Hercegovina na karti',
      text: 'Uz kartu pronađi susjede, planine i nizije Bosne i Hercegovine.',
      about: hr ? 'Na primjerima iz školskog atlasa dijete uvježbava čitanje različitih geografskih naziva. Na kraju uspoređuje dva predjela.' :
        'Na primjerima iz školskog atlasa dijete uvježbava čitanje različitih geografskih naziva. Na kraju poredi dva predjela.',
      learn: 'Učenik razlikuje ime države od naziva reljefnog oblika. Uči kako visina i položaj nekog mjesta mogu biti povezani s njegovom klimom.',
      classroom: 'Na fizičkoj karti pronađite Semberiju i Maglić. Provjerite legendu prije tumačenja boja. Na političkoj karti potražite granice i susjede.',
      talk: 'Zašto fizička i politička karta koriste različite boje?',
      method: 'read', related: ['worldRegion', 'worldEurope'],
    },
    worldPark: {
      title: 'Bilježnica malog prirodnjaka',
      text: 'Napravi crtež biljke i zabilježi gdje si je vidio.',
      about: 'Park, cvjetnjak i šuma nude različita mjesta za opažanje. Učenik pravi zapis za razrednu zbirku bez branja biljaka.',
      learn: 'Prilikom bilježenja učenik odvaja vidljive osobine od imena koje još treba provjeriti. Razlikuje biljku posebnu za neki kraj od biljke koja je rasprostranjena širom svijeta.',
      classroom: hr ? 'U prirodi promatrajte biljku sa staze ili koristite fotografiju u udžbeniku. Složite crteže prema obliku lista. Ne tražite da djeca uzimaju uzorke.' :
        'U prirodi posmatrajte biljku sa staze ili koristite fotografiju u udžbeniku. Složite crteže prema obliku lista. Ne tražite da djeca uzimaju uzorke.',
      talk: hr ? 'Zašto je korisno zabilježiti datum promatranja?' :
        'Zašto je korisno zabilježiti datum posmatranja?',
      method: 'sketch', related: ['worldHabitats', 'worldBotany'],
    },
    worldMedia: {
      title: 'Poruka, medij i privatnost',
      text: hr ? 'Razlikuj načine komunikacije i odluči što ostaje privatno.' :
        'Razlikuj načine komunikacije i odluči šta ostaje privatno.',
      about: 'Učenik razlikuje razgovor, pisanu poruku i gest. U završnom zadatku odvaja javne podatke od privatnih.',
      learn: 'Ista poruka može se prenijeti glasom, znakom ili tekstom. Pri izboru načina važno je razmisliti kome je poruka namijenjena.',
      classroom: 'Predložite izmišljenu poruku o školskoj izložbi. Neka je par predstavi kao poziv na radiju i kao plakat. Ne upisujte stvarne adrese ili lozinke.',
      talk: 'Po čemu se novinska vijest razlikuje od reklame?',
      method: 'pairs', related: ['worldRights', 'worldHeritage'],
    },
    worldResources: {
      title: 'Odakle dolazi energija?',
      text: hr ? 'Razvrstaj izvore energije i prepoznaj njihove uporabe.' :
        'Razvrstaj izvore energije i prepoznaj njihove upotrebe.',
      about: 'Vjetar, sunčeva svjetlost, voda i ugalj daju polazište za razgovor o energiji. Učenik prati kako uređaji koriste električnu energiju.',
      learn: 'Učenik razlikuje izvor energije od uređaja koji je pretvara. Slika turbine omogućuje da kretanje poveže s proizvodnjom električne energije.',
      classroom: hr ? 'Na ploči nacrtajte strelice od izvora do uređaja. Neka učenici dodaju primjere uređaja čiji se učinak vidi ili čuje.' :
        'Na tabli nacrtajte strelice od izvora do uređaja. Neka učenici dodaju primjere uređaja čiji se učinak vidi ili čuje.',
      talk: 'Koji uređaj može istovremeno davati svjetlost i zvuk?',
      method: 'pairs', related: ['worldPower', 'worldEconomy'],
    },
    worldPast: {
      title: 'Tragovi prošlosti i lenta vremena',
      text: 'Razlikuj izvore i smjesti događaje u odgovarajuće vrijeme.',
      about: 'Na listu su tragovi iz najstarijih razdoblja i tri jedinice za mjerenje vremena. Učenik ih povezuje s vremenskom linijom.',
      learn: hr ? 'Predmet se može čuvati mnogo duže nego što traje jedan ljudski život. Razlikovanje desetljeća, stoljeća i tisućljeća olakšava usporedbu različitih razdoblja.' :
        'Predmet se može čuvati mnogo duže nego što traje jedan ljudski život. Razlikovanje decenije, vijeka i milenijuma olakšava poređenje različitih razdoblja.',
      classroom: hr ? 'Nacrtajte dugu liniju i upišite samo početak i kraj promatranog razdoblja. U paru rasporedite događaje iz udžbenika prema tome koji je bio prije.' :
        'Nacrtajte dugu liniju i upišite samo početak i kraj posmatranog razdoblja. U paru rasporedite događaje iz udžbenika prema tome koji je bio prije.',
      talk: hr ? 'Što bi o životu ljudi mogao otkriti stari novčić?' :
        'Šta bi o životu ljudi mogao otkriti stari novčić?',
      method: 'pairs', related: ['worldHeritage', 'worldEarly'],
    },
    worldEarly: {
      title: 'Srednji vijek na lenti vremena',
      text: 'Pronađi tragove naselja, vladara i pismenosti.',
      about: hr ? 'Učenik povezuje doseljavanje Slavena, razvoj srednjovjekovnih država i sačuvane izvore. Vježba redoslijed umjesto učenja nepovezanih datuma.' :
        'Učenik povezuje doseljavanje Slovena, razvoj srednjovjekovnih država i sačuvane izvore. Vježba redoslijed umjesto učenja nepovezanih datuma.',
      learn: 'Povelja, spomenik i utvrđenje daju različite podatke. Kod datuma učenik najprije utvrđuje o kojem se događaju govori, a zatim ga stavlja na lentu.',
      classroom: 'Otvorite dvije karte iz različitih razdoblja. Razgovarajte o tome zašto današnje granice ne možemo jednostavno prenijeti na kartu srednjeg vijeka.',
      talk: 'Kako se povelja razlikuje od utvrđenja kao izvor?',
      method: 'pairs', related: ['worldPast', 'worldRule'],
    },
    worldRule: {
      title: 'Od mosta do željeznice',
      text: 'Poveži događaje i građevine iz prošlosti BiH.',
      about: 'Na jednoj lenti povezuju se osmansko razdoblje, ustanak u Hercegovini i početak austrougarske uprave. Učenik razlikuje uzrok od vremenskog redoslijeda.',
      learn: hr ? 'Most i željeznička postaja govore o načinu putovanja. Za razumijevanje bune potrebno je potražiti i podatak o uvjetima života stanovništva.' :
        'Most i željeznička stanica govore o načinu putovanja. Za razumijevanje bune potrebno je potražiti i podatak o uslovima života stanovništva.',
      classroom: 'Na fotografijama iz udžbenika potražite put kojim se putovalo i materijal od kojeg je građevina napravljena. Odvojite ono što je vidljivo od onoga što saznajemo iz opisa.',
      talk: hr ? 'Što možemo saznati iz fotografije stare postaje?' :
        'Šta možemo saznati iz fotografije stare stanice?',
      method: 'pairs', related: ['worldEarly', 'worldCentury'],
    },
    worldCentury: {
      title: hr ? 'Prva polovica dvadesetog stoljeća' :
        'Prva polovina dvadesetog vijeka',
      text: 'Poveži godine i nazive država pa sastavi lentu vremena.',
      about: 'Učenik od početka Prvog svjetskog rata prati nekoliko ključnih događaja do kraja Drugog svjetskog rata. U zadatku razlikuje naziv države od godine promjene imena.',
      learn: hr ? 'Čitanje podataka kronološkim redom pomaže učeniku razlikovati početak rata u svijetu od napada na pojedinu zemlju.' :
        'Čitanje podataka hronološkim redom pomaže učeniku razlikovati početak rata u svijetu od napada na pojedinu zemlju.',
      classroom: 'Na kartice ispišite godine, a događaje zadržite na posebnom papiru. Učenici po redu biraju mjesto na lenti i navode izvor iz udžbenika.',
      talk: 'Koje dvije godine na listu govore o promjeni naziva ili nastanku države?',
      method: 'pairs', related: ['worldRule', 'worldMemory'],
    },
    worldMemory: {
      title: 'Prošlost i kultura sjećanja',
      text: 'Razlikuj razdoblja i razmisli kako odajemo poštu žrtvama.',
      about: 'Tri zadatka odvojeno obrađuju sjećanje na žrtve Drugog svjetskog rata, republike SFRJ i rat u BiH. Primjeri su prilagođeni razgovoru u razredu.',
      learn: 'Učenik uči da događaj treba smjestiti u njegovo vrijeme. O ljudima se govori s poštovanjem, bez pripisivanja postupaka pojedinaca čitavim narodima.',
      classroom: hr ? 'Koristite odlomak koji je učitelj prethodno pregledao. Ne tražite od djece da govore o obiteljskim stradanjima. Dopustite da umjesto usmenog odgovora napišu kratku poruku.' :
        'Koristite odlomak koji je učitelj prethodno pregledao. Ne tražite od djece da govore o porodičnim stradanjima. Dopustite da umjesto usmenog odgovora napišu kratku poruku.',
      talk: 'Zašto na spomeniku provjeravamo ime i godinu?',
      method: 'read', related: ['worldCentury', 'worldHeritage'],
    },
    worldPlanet: {
      title: 'Ispod Zemljine površine',
      text: hr ? 'Razlikuj slojeve Zemlje, vulkan i potres.' :
        'Razlikuj slojeve Zemlje, vulkan i zemljotres.',
      about: hr ? 'Na crtežu presjeka učenik prikazuje koru, plašt i jezgru. Pojave koje mijenjaju površinu opisuje pomoću ponuđenih pojmova.' :
        'Na crtežu presjeka učenik prikazuje koru, omotač i jezgro. Pojave koje mijenjaju površinu opisuje pomoću ponuđenih pojmova.',
      learn: hr ? 'Presjek omogućuje prikaz dijelova koji se izvana ne vide. Učenik otkriva zašto na shemi treba označiti što predstavljaju boje i zašto veličine nisu stvarne.' :
        'Presjek omogućuje prikaz dijelova koji se spolja ne vide. Učenik otkriva zašto na shemi treba označiti šta predstavljaju boje i zašto veličine nisu stvarne.',
      classroom: hr ? 'Nacrtajte tri kruga jedan u drugom. Usporedite redoslijed slojeva sa slikom u udžbeniku. Zatražite da učenici pokažu gdje na tom modelu živimo.' :
        'Nacrtajte tri kruga jedan u drugom. Uporedite redoslijed slojeva sa slikom u udžbeniku. Zatražite da učenici pokažu gdje na tom modelu živimo.',
      talk: hr ? 'Koji sloj leži između kore i jezgre?' :
        'Koji sloj leži između kore i jezgra?',
      method: 'sketch', related: ['worldFields', 'worldEurope'],
    },
    worldMixtures: {
      title: hr ? 'Pokus s papirnom smjesom' :
        'Ogled s papirnom smjesom',
      text: 'Razdvoji komadiće papira prema veličini i objasni izbor.',
      about: hr ? 'Za pokus se koriste krupni i sitni komadići papira i sito. Nema zagrijavanja ni uporabe kemikalija.' :
        'Za ogled se koriste krupni i sitni komadići papira i sito. Nema zagrijavanja ni upotrebe hemikalija.',
      learn: 'Učenik povezuje veličinu otvora s osobinom prema kojoj razdvaja smjesu. U nastavku razmatra zašto postupak ne odgovara svakoj mješavini.',
      classroom: 'Učitelj unaprijed priprema dvije veličine papira i provjerava da samo sitni komadi prolaze. Neka djeca prvo isprobaju svaki uzorak posebno, a zatim zajedno.',
      talk: 'Kako bi se rezultat promijenio da su svi komadi jednaki?',
      method: 'experiment', related: ['worldForces', 'worldFields'],
    },
    worldForces: {
      title: hr ? 'Sile, masa i obujam' :
        'Sile, masa i zapremina',
      text: hr ? 'Poveži pojave sa silama i usporedi dvije kocke.' :
        'Poveži pojave sa silama i uporedi dvije kocke.',
      about: hr ? 'Primjeri prikazuju gravitaciju, trenje i elastičnost. Dvije zamišljene kocke jednakog obujma daju podatke za usporedbu gustoće.' :
        'Primjeri prikazuju gravitaciju, trenje i elastičnost. Dvije zamišljene kocke jednake zapremine daju podatke za poređenje gustine.',
      learn: hr ? 'Učenik provjerava koja veličina ostaje jednaka prije nego što usporedi mase. U zadatku s kretanjem prepoznaje djelovanje sile prema vidljivom učinku.' :
        'Učenik provjerava koja veličina ostaje jednaka prije nego što uporedi mase. U zadatku s kretanjem prepoznaje djelovanje sile prema vidljivom učinku.',
      classroom: hr ? 'Na ploči nacrtajte dvije jednake kocke i upišite mase. Pitajte zašto je podatak o obujmu važan. Učenici mogu pokazati primjer trenja listajući knjigu.' :
        'Na tabli nacrtajte dvije jednake kocke i upišite mase. Pitajte zašto je podatak o zapremini važan. Učenici mogu pokazati primjer trenja listajući knjigu.',
      talk: 'Možemo li samo iz mase zaključiti koja je kocka gušća ako nisu jednake veličine?',
      method: 'pairs', related: ['worldSpeed', 'worldMixtures'],
    },
    worldCells: {
      title: hr ? 'Od stanice do skupina živih bića' :
        'Od ćelije do grupa živih bića',
      text: hr ? 'Poveži dijelove stanice s ulogama i razvrstaj tri organizma.' :
        'Poveži dijelove ćelije s ulogama i razvrstaj tri organizma.',
      about: hr ? 'Učenik radi sa slikama iz udžbenika. Uspoređuje tipične primjere biljne i životinjske stanice i prepoznaje biljku, životinju i gljivu.' :
        'Učenik radi sa slikama iz udžbenika. Poredi tipične primjere biljne i životinjske ćelije i prepoznaje biljku, životinju i gljivu.',
      learn: hr ? 'Crtež prikazuje samo odabrane dijelove. Učenik razlikuje zajedničke osobine od obilježja koja prepoznaje na primjeru zelene biljne stanice.' :
        'Crtež prikazuje samo odabrane dijelove. Učenik razlikuje zajedničke osobine od obilježja koja prepoznaje na primjeru zelene biljne ćelije.',
      classroom: hr ? 'Na dvije školske ilustracije prekrijte natpise i ostavite vidljive strelice. Učenici prvo pokazuju granicu stanice, zatim provjeravaju nazive otkrivanjem natpisa.' :
        'Na dvije školske ilustracije prekrijte natpise i ostavite vidljive strelice. Učenici prvo pokazuju granicu ćelije, zatim provjeravaju nazive otkrivanjem natpisa.',
      talk: hr ? 'Po čemu se prikaz zelene biljne stanice razlikuje od životinjske?' :
        'Po čemu se prikaz zelene biljne ćelije razlikuje od životinjske?',
      method: 'pairs', related: ['worldBotany', 'worldHabitats'],
    },
    worldBotany: {
      title: 'Kako biljka stvara hranu?',
      text: 'Poveži korijen, list i cvijet s procesima u biljci.',
      about: 'Učenik prati put vode, prepoznaje gdje se odvija fotosinteza i objašnjava ulogu oprašivača. Zadatak se radi pomoću crteža.',
      learn: hr ? 'Voda i ugljikov dioksid imaju različite puteve do lista. Učenik razlikuje stvaranje šećera uz svjetlost od prijenosa peluda između cvjetova.' :
        'Voda i ugljen-dioksid imaju različite puteve do lista. Učenik razlikuje stvaranje šećera uz svjetlost od prenosa polena između cvjetova.',
      classroom: 'Na slici iz udžbenika označite strelicom put vode do lista. Drugom bojom prikažite svjetlost. Neka učenici objasne zašto oznake vode prema istom dijelu biljke.',
      talk: 'Kako je pčela povezana s cvijetom?',
      method: 'pairs', related: ['worldCells', 'worldPark'],
    },
    worldEurope: {
      title: 'Od globusa do Balkana',
      text: hr ? 'Pronađi Europu i susjede BiH na školskoj karti.' :
        'Pronađi Evropu i susjede BiH na školskoj karti.',
      about: 'Učenik prelazi od modela Zemlje preko kontinenta do države. Na kraju radi s nazivima susjednih zemalja.',
      learn: hr ? 'Učenik razlikuje kontinent, poluotok i državu. Na globusu prepoznaje linije koje služe za određivanje položaja mjesta.' :
        'Učenik razlikuje kontinent, poluostrvo i državu. Na globusu prepoznaje linije koje služe za određivanje položaja mjesta.',
      classroom: hr ? 'Prvo pokažite Europu na globusu. Na zidnoj karti potražite Jadransko more, a zatim zemlje koje leže uz njegovu obalu. Provjerite položaj školskim atlasom.' :
        'Prvo pokažite Evropu na globusu. Na zidnoj karti potražite Jadransko more, a zatim zemlje koje leže uz njegovu obalu. Provjerite položaj školskim atlasom.',
      talk: hr ? 'Na kojem je dijelu Europe Balkanski poluotok?' :
        'Na kojem je dijelu Evrope Balkansko poluostrvo?',
      method: 'pairs', related: ['worldLandmarks', 'worldPlanet'],
    },
    worldReview: {
      title: 'Provjera iz prirode i društva',
      text: 'Riješi sedam kratkih pitanja o prirodi, karti i prošlosti.',
      about: 'Provjera za starije učenike povezuje živa bića, reljef, mjerne jedinice vremena i izvore energije. Učenik može prikupiti sedam bodova.',
      learn: hr ? 'Samostalno rješavanje otkriva razlikuje li učenik vrstu izvora, oblik reljefa i ulogu biljke. Razgovor nakon provjere pokazuje i razloge za odabrane odgovore.' :
        'Samostalno rješavanje otkriva razlikuje li učenik vrstu izvora, oblik reljefa i ulogu biljke. Razgovor poslije provjere pokazuje i razloge za odabrane odgovore.',
      classroom: 'Prvo dajte vrijeme za individualni rad. Za svaku pogrešnu tvrdnju učenik može ponuditi ispravnu rečenicu. Za naredno ponavljanje izaberite temu s najviše različitih odgovora.',
      talk: 'Čime možeš potkrijepiti odgovor o prošlosti?',
      method: 'check', related: ['worldPast', 'worldLandmarks'],
    },
    worldFire: {
      title: 'Prepoznajem rizik od požara',
      text: 'Radi samo na papiru. Koristi slike i školski plan izlaska.',
      about: 'Zadatak razlikuje svakodnevne materijale i oznake na planu škole. Učenik razgovara o ulozi odraslih u školskoj vježbi.',
      learn: 'Dijete prepoznaje da se zapaljivost materijala može razmatrati na primjerima bez paljenja. Na planu uči gdje se vidi oznaka izlaza.',
      classroom: 'Učitelj pokazuje važeći školski plan. Ne donosite izvore plamena niti isprobavajte materijale. Završnu skicu provjerite zajedno prema stvarnim oznakama škole.',
      talk: 'Gdje se u vašoj učionici nalazi plan izlaska?',
      method: 'sketch', related: ['worldHome', 'worldResources'],
    },
  };
}

function prepare(hr: boolean) {
  const data = entries(hr);
  const titles = {} as Record<WorldPracticeId, { title: string; text: string }>;
  const about = {} as Record<WorldPracticeId, { age: string; text: string }>;
  const guides = {} as Record<WorldPracticeId, SheetGuide>;
  for (const id of WORLD_PRACTICE_IDS) {
    const { title, text, about: description, method, classroom, talk, learn, related } = data[id];
    const [first, last] = WORLD_GRADES[id];
    const age = (first === last ? String(first) : first + '–' + last) + '. razred';
    const extra = ['worldCells', 'worldBotany', 'worldForces', 'worldEurope'].includes(id);
    titles[id] = { title: extra ? 'Dodatno · ' + title : title, text };
    about[id] = { age, text: description };
    const subject = first >= 4 ? 'Priroda i društvo' : last <= 3 ? 'Moja okolina' : 'Moja okolina i Priroda i društvo';
    guides[id] = { learn, classroom: classroom + ' ' + (hr && method === 'experiment' ? methods.experiment.replace('ogleda', 'pokusa') : methods[method]), talk: [talk], related, links: subject + ', ' + age + '.' };
  }
  return { titles, about, guides };
}

export const worldPractice = prepare(false);
export const worldPracticeHr = prepare(true);
