import { DIGITAL_GRADES, DIGITAL_IDS, type DigitalId } from '../games/ids';
import type { SheetGuide } from './worksheetGuides/sr';

const methods = {
  check: 'Svaki od tri zadatka ima dva dijela. Dodijelite po jedan bod za svaki ispravan dio, ukupno najviše šest bodova. Prihvatite drugačije formulacije koje pokazuju isto razumijevanje. Kada pregledate rad, odaberite jedan primjer za ponovni pokušaj. Neka dijete svojim riječima objasni šta je promijenilo i zbog čega. Rješenja držite odvojeno do kraja provjere.',
  code: 'U paru jedan učenik čita naredbu, a drugi je izvršava doslovno. Prije svakog koraka neka oboje predvide rezultat. Ako se njihovi zapisi razlikuju, neka se vrate do prvog mjesta razlike. Zatim neka zamijene uloge i provjere izmjenu na papiru. Za kraj tražite da pokažu kako bi ista naredba radila u drugom primjeru.',
  project: 'Prije rada dogovorite kako ćete prepoznati da je zadatak završen. Svaka grupa neka pokaže svoj zapis drugoj grupi i zatraži jedno pitanje o dijelu koji je ostao nejasan. Poslije kratkog razgovora ostavite vrijeme za doradu. Pri pregledu uzmite u obzir može li neko izvan grupe pratiti njihov rad i razumjeti odluke koje su zajedno donijeli.',
  safety: 'Za razgovor koristite samo izmišljene likove. Učenici ne moraju govoriti o svojim iskustvima niti pokazivati poruke, podatke ili slike sa svojih uređaja. Pročitajte dva različita prijedloga i zajedno procijenite kome pomažu. Razgovor završite tako da svako dijete može pokazati kojoj bi se odrasloj osobi u školi obratilo za pomoć ako ga nešto zabrine.',
  draw: 'Neka učenici prvo naprave malu skicu. Prije dodavanja detalja neka je pokažu nekome ko još nije vidio zadatak. Pitajte čitaoca šta je prvo primijetio i po čemu je razumio ideju. Nakon toga autor može dopuniti jedan detalj ili natpis. Uvažite različite crteže ako jasno pokazuju traženu promjenu ili poruku.',
  pairs: 'Prije pisanja razgovarajte o jednom poznatom primjeru iz učionice. Nakon samostalnog rada neka učenici u paru uporede izbore. Jedno dijete objašnjava svoju odluku, a drugo postavlja pitanje o mogućem drugačijem rješenju. Zamijenite uloge i ponovite postupak na drugom primjeru. Prihvatite odgovore koji imaju smisla i kada se razlikuju od ponuđenog primjera.',
};

type Entry = Pick<SheetGuide, 'learn' | 'classroom' | 'related'> & {
  title: string; text: string; about: string; talk: string; method: keyof typeof methods;
};

function entries(hr: boolean): Record<DigitalId, Entry> {
  return {
    digitalDevices: {
      title: 'Uređaji na radnom stolu',
      text: 'Prepoznaj uređaj i poveži ga s poslom koji obavlja.',
      about: 'Pronađi uređaj za svaki od tri različita zadatka na radnom stolu.',
      learn: 'Učenik razlikuje digitalni uređaj od običnog predmeta i bira alat za snimanje, slušanje i pisanje.',
      classroom: hr ? 'Pokažite razredu pernicu i tablet. Neka dijete opiše kako bi sačuvalo crtež na papiru i kako bi ga prikazalo na zaslonu.' :
        'Pokažite razredu pernicu i tablet. Neka dijete opiše kako bi sačuvalo crtež na papiru i kako bi ga prikazalo na ekranu.',
      talk: 'Kako bi snimio zvuk kiše?',
      method: 'pairs', related: ['digitalCheck2', 'digitalJobs'],
    },
    digitalJobs: {
      title: hr ? 'Tko koristi koji uređaj?' :
        'Ko koristi koji uređaj?',
      text: hr ? 'Istraži što je potrebno fotografu, vozaču i prodavaču.' :
        'Istraži šta je potrebno fotografu, vozaču i prodavaču.',
      about: 'Po čemu se alat na radnom mjestu razlikuje od alata za igru kod kuće?',
      learn: hr ? 'Na primjeru tri zanimanja dijete otkriva čemu služe kamera, navigacija i blagajna.' :
        'Na primjeru tri zanimanja dijete otkriva čemu služe kamera, navigacija i kasa.',
      classroom: 'Podijelite uloge među učenicima. Jedan pokretima prikazuje posao, a drugi bira odgovarajući uređaj i objašnjava izbor.',
      talk: 'Kako bi vozač pronašao put bez navigacije?',
      method: 'pairs', related: ['digitalDevices', 'digitalBooks'],
    },
    digitalBooks: {
      title: 'Knjiga koja može govoriti',
      text: hr ? 'Usporedi knjigu i tablet. Osmisli stranicu sa zvukom.' :
        'Uporedi knjigu i tablet. Osmisli stranicu sa zvukom.',
      about: hr ? 'Od običnog crteža do stranice koju posjetitelj može i slušati.' :
        'Od običnog crteža do stranice koju posjetilac može i slušati.',
      learn: hr ? 'Dijete prepoznaje što je zajedničko papirnoj i digitalnoj knjizi te što dodaje snimljeni glas.' :
        'Dijete prepoznaje šta je zajedničko papirnoj i digitalnoj knjizi te šta dodaje snimljeni glas.',
      classroom: hr ? 'Otvorite slikovnicu i oponašajte zvuk iz priče. Predložite gdje bi se na toj stranici moglo dodirnuti gumb za slušanje.' :
        'Otvorite slikovnicu i oponašajte zvuk iz priče. Predložite gdje bi se na toj stranici moglo dodirnuti dugme za slušanje.',
      talk: 'Kako znaš da se na stranici može čuti zvuk?',
      method: 'pairs', related: ['digitalJobs', 'digitalMessage'],
    },
    digitalMessage: {
      title: 'Poruka za učiteljicu',
      text: 'Biraj način komunikacije i sastavi kratko pitanje.',
      about: hr ? 'Vježba pisanja pristojne poruke uz izbor riječi za pretraživanje.' :
        'Vježba pisanja učtive poruke uz izbor riječi za pretragu.',
      learn: 'Dijete bira između pisma, poziva i poruke te izdvaja riječi za traženje podataka o životinji.',
      classroom: hr ? 'Jedan učenik glumi učiteljicu, a drugi pita za zadatak. Usporedite kako isto pitanje zvuči u razgovoru i u poruci.' :
        'Jedan učenik glumi učiteljicu, a drugi pita za zadatak. Uporedite kako isto pitanje zvuči u razgovoru i u poruci.',
      talk: 'Koja riječ pomaže ako te zanima samo hrana ježa?',
      method: 'safety', related: ['digitalBooks', 'digitalTime'],
    },
    digitalTime: {
      title: hr ? 'Moj dan sa zaslonom i bez njega' :
        'Moj dan s ekranom i bez njega',
      text: 'Na papiru rasporedi učenje, odmor i igru.',
      about: 'Planiranje pauze počinje izborom aktivnosti za koju uređaj ostaje na stolu.',
      learn: 'Učenik povezuje radni prostor i raspored aktivnosti. Pravi mali plan s trenutkom u kojem će odložiti uređaj.',
      classroom: hr ? 'Na ploči označite vrijeme prije i nakon domaće zadaće. Mlađi učenici mogu nacrtati pauzu, a stariji upisati trajanje i provjeriti zbroj.' :
        'Na tabli označite vrijeme prije i poslije domaće zadaće. Mlađi učenici mogu nacrtati pauzu, a stariji upisati trajanje i provjeriti zbir.',
      talk: hr ? 'Što bi promijenio ako zadatak potraje dulje?' :
        'Šta bi promijenio ako zadatak potraje duže?',
      method: 'draw', related: ['digitalPrivacy', 'digitalCheck4'],
    },
    digitalPrivacy: {
      title: hr ? 'Što čuvam za sebe?' :
        'Šta čuvam za sebe?',
      text: 'Koristi samo izmišljene primjere. Ne upisuj svoje podatke.',
      about: 'Robot dobija neobičnu ponudu i treba odlučiti kome će pokazati poruku.',
      learn: 'Kroz poruku izmišljenom liku dijete prepoznaje zahtjev za adresom i vježba kako tražiti pomoć.',
      classroom: 'Pročitajte poruku naglas. Neka dijete pokaže dio koji traži podatak i uvježba odgovor odrasloj osobi od povjerenja. Ne tražite iskustva iz privatnog života.',
      talk: 'Kome bi pokazao neobičnu poruku?',
      method: 'safety', related: ['digitalMessage', 'digitalPasswords'],
    },
    digitalMaze: {
      title: hr ? 'Robot u labirintu' :
        'Robot u lavirintu',
      text: 'Povedi robota do zastavice. Jedna strelica znači jedno polje.',
      about: hr ? 'Dva labirinta za robota. Nakon puta do zastavice slijedi pisanje naredbi za povratak.' :
        'Dva lavirinta za robota. Nakon puta do zastavice slijedi pisanje naredbi za povratak.',
      learn: 'Učenik pretvara putanju u niz naredbi i razlikuje smjer na papiru od položaja vlastitog tijela.',
      classroom: hr ? 'Stavite gumb na početno polje. Jedno dijete čita naredbe, a drugo pomiče gumb. Zastanite ako bi gumb ušao u zid.' :
        'Stavite dugme na početno polje. Jedno dijete čita naredbe, a drugo pomjera dugme. Zastanite ako bi dugme ušlo u zid.',
      talk: hr ? 'Što bi se dogodilo kad bi izostavio drugi korak?' :
        'Šta bi se dogodilo kad bi izostavio drugi korak?',
      method: 'code', related: ['digitalCheck2', 'digitalLoops'],
    },
    digitalCheck2: {
      title: 'Mala provjera za 2. razred',
      text: 'Svaki zadatak vrijedi po dva boda. Ukupno šest bodova.',
      about: 'Tri kratka zadatka o alatima, zaštiti adrese i popravljanju putanje robota.',
      learn: 'Provjera obuhvata uređaje, privatnost i otkrivanje pogrešnog koraka na mreži.',
      classroom: hr ? 'Prije rada objasnite oznake početka i cilja na mreži. Nakon provjere neka učenik pokaže prstom gdje je pogrešna strelica zaustavila robota.' :
        'Prije rada objasnite oznake početka i cilja na mreži. Poslije provjere neka učenik pokaže prstom gdje je pogrešna strelica zaustavila robota.',
      talk: 'Kako si pronašao grešku u putanji?',
      method: 'check', related: ['digitalMaze', 'digitalDevices'],
    },
    digitalClass: {
      title: 'Zadatak u digitalnoj učionici',
      text: hr ? 'Prati put zadatka od upute do predaje.' :
        'Prati put zadatka od uputstva do predaje.',
      about: hr ? 'Simulacija predaje fotografije lista drveta bez prijave na školski račun.' :
        'Simulacija predaje fotografije lista drveta bez prijave na školski nalog.',
      learn: 'Učenik razlikuje otvaranje zadatka, izbor datoteke i potvrdu predaje na zamišljenoj školskoj platformi.',
      classroom: 'Podijelite kartice sa sličnim nazivima radova. Zatražite da učenici prema opisu odaberu traženi rad prije nego što odglume predaju.',
      talk: hr ? 'Što bi provjerio kada nema potvrde predaje?' :
        'Šta bi provjerio kada nema potvrde predaje?',
      method: 'pairs', related: ['digitalCheck3', 'digitalDrawing'],
    },
    digitalDrawing: {
      title: 'Od skice do datoteke',
      text: hr ? 'Nacrtaj malu ikonu i spremi dvije verzije crteža.' :
        'Nacrtaj malu ikonu i sačuvaj dvije verzije crteža.',
      about: hr ? 'Učenik crta dvije verzije iste ikone i planira pod kojim nazivom ih može ponovno pronaći.' :
        'Učenik crta dvije verzije iste ikone i planira pod kojim nazivom ih može ponovo pronaći.',
      learn: 'Dijete povezuje alate za crtanje s njihovim tragovima i bira prepoznatljiv naziv rada.',
      classroom: 'Na papiru pokažite kako mijenjate jednu boju u crtežu. Zamolite učenike da predlože kako bi kasnije pronašli i prvu verziju.',
      talk: 'Zašto naziv slika nije dovoljan za zbirku crteža?',
      method: 'draw', related: ['digitalClass', 'digitalFrames'],
    },
    digitalFrames: {
      title: 'Lopta u četiri kadra',
      text: 'Prikaži kretanje lopte niz padinu pomoću niza crteža.',
      about: 'Papirna animacija u kojoj četiri crteža prikazuju jedan pokret lopte.',
      learn: 'Učenik rastavlja pokret na kadrove i prati promjenu položaja predmeta u odnosu na nepomičnu pozadinu.',
      classroom: hr ? 'Prekrijte sve osim jednog kadra. Otkrivajte crteže redom pa obrnutim redom. Pitajte što se sada promijenilo u kretanju.' :
        'Prekrijte sve osim jednog kadra. Otkrivajte crteže redom pa obrnutim redom. Pitajte šta se sada promijenilo u kretanju.',
      talk: 'Kako bi prikazao da se lopta na trenutak zaustavila?',
      method: 'draw', related: ['digitalDrawing', 'digitalConnect'],
    },
    digitalConnect: {
      title: 'Kako stiže zvuk?',
      text: 'Odaberi uređaje za snimanje, slušanje i zajednički rad.',
      about: hr ? 'Snimanje glasa povezuje izbor opreme s redoslijedom prijenosa zvuka.' :
        'Snimanje glasa povezuje izbor opreme s redoslijedom prenosa zvuka.',
      learn: 'Dijete prati put zvuka od mikrofona do slušalica i razlikuje vezu između uređaja od internet veze.',
      classroom: hr ? 'Poredajte sličice uređaja po stolu. Neka jedan učenik objasni što se snima, a drugi pokaže gdje se snimka može čuti.' :
        'Poredajte sličice uređaja po stolu. Neka jedan učenik objasni šta se snima, a drugi pokaže gdje se snimak može čuti.',
      talk: 'Kada je dovoljno povezati samo dva uređaja?',
      method: 'pairs', related: ['digitalClass', 'digitalMessage'],
    },
    digitalPasswords: {
      title: 'Lozinka ostaje tajna',
      text: 'Ne piši stvarnu lozinku. Razmisli o izmišljenim situacijama.',
      about: 'Priča o Pčelici koja završava rad prije nego što učenik iz druge grupe preuzme uređaj.',
      learn: 'Učenik razlikuje javni nadimak i tajnu lozinku. Uči kako završiti rad na školskom uređaju.',
      classroom: hr ? 'Podijelite uloge korisnika i učenika koji čeka red. Odglumite kraj rada bez prijave na stvarni račun i bez izgovaranja lozinki.' :
        'Podijelite uloge korisnika i učenika koji čeka red. Odglumite kraj rada bez prijave na stvarni nalog i bez izgovaranja lozinki.',
      talk: 'Kako sljedeći učenik zna da može početi svoj rad?',
      method: 'safety', related: ['digitalConnect', 'digitalWaste'],
    },
    digitalWaste: {
      title: 'Drugi život uređaja',
      text: 'Pripremi papirni plakat za razrednu akciju.',
      about: 'Tri različite odluke o starom uređaju i plakat za razrednu akciju.',
      learn: hr ? 'Učenik razlikuje ponovnu uporabu ispravnog predmeta, popravak i prikupljanje elektroničkog otpada.' :
        'Učenik razlikuje ponovnu upotrebu ispravnog predmeta, popravku i prikupljanje elektronskog otpada.',
      classroom: 'Koristite samo crteže predmeta. Učenici mogu pitati odraslu osobu gdje se u njihovom kraju prikupljaju stari uređaji.',
      talk: hr ? 'Kako bi netko drugi mogao koristiti ispravan stari uređaj?' :
        'Kako bi neko drugi mogao koristiti ispravan stari uređaj?',
      method: 'draw', related: ['digitalPasswords', 'digitalLoops'],
    },
    digitalLoops: {
      title: 'Stepenice od strelica',
      text: 'Prepoznaj dio koji se ponavlja i zapiši kraću naredbu.',
      about: 'Put stepenicama postaje kraći zapis kad robot dobije naredbu za ponavljanje.',
      learn: 'Učenik nalazi ponavljajući uzorak, razlikuje broj ponavljanja od broja svih koraka i zapisuje petlju.',
      classroom: hr ? 'Složite strelice od papira. Neka jedan par označi najmanju grupu koja se ponavlja, a drugi prebroji sve pomake robota.' :
        'Složite strelice od papira. Neka jedan par označi najmanju grupu koja se ponavlja, a drugi prebroji sva pomjeranja robota.',
      talk: hr ? 'Kako znaš što ulazi u jedno ponavljanje?' :
        'Kako znaš šta ulazi u jedno ponavljanje?',
      method: 'code', related: ['digitalMaze', 'digitalScratch'],
    },
    digitalScratch: {
      title: 'Scratch • prvi pokret lika',
      text: 'Isplaniraj program na papiru pa isprobaj kretanje u Scratchu.',
      about: 'Dva događaja pokreću isti lik. Za rad bez uređaja potrebni su samo papir i olovka.',
      learn: 'Učenik povezuje događaj s pokretom lika. Razlikuje pritisak na tipku i pokretanje zelenom zastavicom.',
      classroom: hr ? 'Odaberite vlastiti lik i smjestite ga na sredinu pozornice. Prvo odglumite naredbe. U Scratchu usporedite položaj nakon jednog i nakon tri pritiska.' :
        'Odaberite vlastiti lik i smjestite ga na sredinu pozornice. Prvo odglumite naredbe. U Scratchu uporedite položaj nakon jednog i nakon tri pritiska.',
      talk: hr ? 'Kako bi ista tipka pomaknula lik za manji korak?' :
        'Kako bi ista tipka pomjerila lik za manji korak?',
      method: 'code', related: ['digitalLoops', 'digitalSquare'],
    },
    digitalCheck3: {
      title: 'Mala provjera za 3. razred',
      text: 'Svaki zadatak vrijedi po dva boda. Ukupno šest bodova.',
      about: hr ? 'Samostalna provjera o izboru opreme, pristojnom odgovoru i ponavljanju koraka.' :
        'Samostalna provjera o izboru opreme, učtivom odgovoru i ponavljanju koraka.',
      learn: 'Učenik provjerava izbor uređaja, pravila dopisivanja i broj ponavljanja u jednostavnom programu.',
      classroom: hr ? 'Pročitajte zamišljenu situaciju u grupi. Nakon samostalnog rada zamolite učenike da objasne kako bi drugačije napisali neprimjerenu poruku.' :
        'Pročitajte zamišljenu situaciju u grupi. Poslije samostalnog rada zamolite učenike da objasne kako bi drugačije napisali neprimjerenu poruku.',
      talk: hr ? 'Kako možeš pomoći nekome tko je pogrešno shvatio poruku?' :
        'Kako možeš pomoći nekome ko je pogrešno shvatio poruku?',
      method: 'check', related: ['digitalScratch', 'digitalClass'],
    },
    digitalText: {
      title: 'Uređujem školske vijesti',
      text: hr ? 'Pronađi greške u tekstu pa pripremi dokument za spremanje.' :
        'Pronađi greške u tekstu pa pripremi dokument za čuvanje.',
      about: 'Mala redakcija priprema vijest o dolasku pisca i čuva dokument.',
      learn: 'Dijete bira tipke za unos teksta, popravlja razmake i razlikuje naziv dokumenta od njegovog naslova.',
      classroom: hr ? 'Zapišite kratku vijest bez razmaka. Jedan učenik obilježava mjesta ispravaka, a drugi opisuje koju bi tipku pritisnuo.' :
        'Zapišite kratku vijest bez razmaka. Jedan učenik obilježava mjesta ispravke, a drugi opisuje koju bi tipku pritisnuo.',
      talk: hr ? 'Što ti naziv datoteke govori prije nego što je otvoriš?' :
        'Šta ti naziv datoteke govori prije nego što je otvoriš?',
      method: 'pairs', related: ['digitalCheck4', 'digitalCaption'],
    },
    digitalCaption: {
      title: 'Slika i tekst u dokumentu',
      text: 'Napravi skicu stranice sa slikom i kratkim opisom.',
      about: hr ? 'Dva prijedloga za poziv na radionicu pokazuju kako položaj slike utječe na čitljivost.' :
        'Dva prijedloga za poziv na radionicu pokazuju kako položaj slike utiče na čitljivost.',
      learn: 'Učenik bira čitljiv položaj teksta na slici i planira raspored slike unutar dokumenta.',
      classroom: hr ? 'Učenici prvo skiciraju dva položaja teksta. Zatim u paru odlučuju gdje natpis zaklanja važan dio slike i što mogu pomaknuti.' :
        'Učenici prvo skiciraju dva položaja teksta. Zatim u paru odlučuju gdje natpis zaklanja važan dio slike i šta mogu pomjeriti.',
      talk: hr ? 'Što opis govori čitatelju što se sa slike ne vidi?' :
        'Šta opis govori čitaocu što se sa slike ne vidi?',
      method: 'draw', related: ['digitalText', 'digitalSearch'],
    },
    digitalSearch: {
      title: 'Od pitanja do ključnih riječi',
      text: 'Istraži kako lastavica gradi gnijezdo koristeći ponuđene naslove.',
      about: 'Pretraga na papiru vodi od pitanja o gnijezdu do preciznog izbora naslova.',
      learn: 'Učenik izdvaja ključne riječi, razlikuje srodne naslove i sužava pitanje dodavanjem jednog pojma.',
      classroom: hr ? 'Na ploči ponudite tri naslova sa sličnim riječima. Tražite objašnjenje zašto jedan naslov bolje odgovara pitanju čak i kad svi spominju istu pticu.' :
        'Na tabli ponudite tri naslova sa sličnim riječima. Tražite objašnjenje zašto jedan naslov bolje odgovara pitanju čak i kad svi spominju istu pticu.',
      talk: 'Kada bi u upit dodao riječ fotografija?',
      method: 'pairs', related: ['digitalCaption', 'digitalFootprint'],
    },
    digitalFootprint: {
      title: 'Prije nego što objavim',
      text: hr ? 'Procijeni što može ostati vidljivo nakon objave.' :
        'Procijeni šta može ostati vidljivo poslije objave.',
      about: 'Prije objave crteža valja pogledati i ono što je slučajno ostalo u kadru.',
      learn: hr ? 'Na primjeru razrednog crteža dijete razmatra dozvolu autora i mogućnost da netko spremi kopiju objave.' :
        'Na primjeru razrednog crteža dijete razmatra dozvolu autora i mogućnost da neko sačuva kopiju objave.',
      classroom: hr ? 'Upotrijebite izmišljena imena. Jedan učenik bira što bi objavio, a drugi mu pomaže da provjeri vidi li se na slici nešto privatno.' :
        'Upotrijebite izmišljena imena. Jedan učenik bira šta bi objavio, a drugi mu pomaže da provjeri vidi li se na slici nešto privatno.',
      talk: hr ? 'Što može ostati nakon brisanja objave?' :
        'Šta može ostati nakon brisanja objave?',
      method: 'safety', related: ['digitalSearch', 'digitalRatings'],
    },
    digitalRatings: {
      title: hr ? 'Što znači oznaka PEGI?' :
        'Šta znači oznaka PEGI?',
      text: 'Pročitaj oznaku uzrasta i predloži izbor za zamišljenu grupu.',
      about: 'Tri izmišljene igre imaju različite dobne oznake. Pronađi prikladan izbor za grupu.',
      learn: 'Učenik razlikuje uzrast kojem je sadržaj namijenjen od težine zadataka u igri.',
      classroom: 'Napišite oznake na kartice bez naziva stvarnih igara. Predložite različit uzrast grupe i pitajte zašto se izbor može promijeniti.',
      talk: 'Može li igra prikladna za mlađe imati tešku zagonetku?',
      method: 'safety', related: ['digitalFootprint', 'digitalSupport'],
    },
    digitalSupport: {
      title: 'Kako pomoći u grupnom razgovoru',
      text: 'Pročitaj izmišljenu situaciju. Ne navodi imena iz svog razreda.',
      about: 'Privatna poruka podrške i traženje pomoći odrasle osobe u izmišljenoj situaciji.',
      learn: 'Učenik prepoznaje ponovljeno vrijeđanje i bira kako podržati dijete bez daljeg širenja poruka.',
      classroom: 'Čitajte samo izmišljeni primjer. Neka učenici privatno napišu kome se mogu obratiti. Omogućite razgovor nasamo ako dijete želi pomoć.',
      talk: 'Kako podrška može stići do djeteta bez javnog komentara?',
      method: 'safety', related: ['digitalRatings', 'digitalSquare'],
    },
    digitalSquare: {
      title: 'Scratch • obilazak kvadrata',
      text: 'Pomoću petlje vrati lik na početno mjesto.',
      about: hr ? 'Okret od 90 stupnjeva i ponavljanje koraka vode lik u krug oko kvadrata.' :
        'Okret od 90 stepeni i ponavljanje koraka vode lik u krug oko kvadrata.',
      learn: hr ? 'Učenik povezuje duljinu koraka i okret s oblikom putanje. Razlikuje broj prolazaka kroz petlju od broja naredbi u njoj.' :
        'Učenik povezuje dužinu koraka i okret s oblikom putanje. Razlikuje broj prolazaka kroz petlju od broja naredbi u njoj.',
      classroom: 'Koristite papirnu strelicu kao lik i rotirajte je na svakom uglu. U Scratchu postavite kratku pauzu iza pomaka kako bi se putanja lakše pratila.',
      talk: hr ? 'Što se mijenja ako udvostručiš broj koraka na svakoj stranici?' :
        'Šta se mijenja ako udvostručiš broj koraka na svakoj stranici?',
      method: 'code', related: ['digitalSupport', 'digitalBranch'],
    },
    digitalBranch: {
      title: 'Scratch • dvije grane odluke',
      text: hr ? 'Prati uvjet i odaberi jednu od dvije moguće naredbe.' :
        'Prati uslov i odaberi jednu od dvije moguće naredbe.',
      about: hr ? 'Usporedba broja bodova odlučuje koju od dvije poruke lik izgovara.' :
        'Poređenje broja bodova odlučuje koju od dvije poruke lik izgovara.',
      learn: hr ? 'Učenik prati grananje ako i inače. Vježba točno onu vrijednost na kojoj se mijenja ishod.' :
        'Učenik prati grananje ako i inače. Vježba tačno onu vrijednost na kojoj se mijenja ishod.',
      classroom: 'Pripremite kartice s bodovima neposredno ispod i iznad praga. Dodajte karticu koja je jednaka pragu i tražite objašnjenje odluke.',
      talk: hr ? 'Kako bi promijenio uvjet da i pet bodova bude dovoljno?' :
        'Kako bi promijenio uslov da i pet bodova bude dovoljno?',
      method: 'code', related: ['digitalOperators', 'digitalSquare'],
    },
    digitalCheck4: {
      title: 'Mala provjera za 4. razred',
      text: 'Svaki zadatak vrijedi po dva boda. Ukupno šest bodova.',
      about: 'Tri zadatka povezuju digitalni trag, vrijeme za rad i odluku u programu.',
      learn: hr ? 'Učenik primjenjuje pravila objave, raspoređuje vrijeme i ispituje uvjet u programu.' :
        'Učenik primjenjuje pravila objave, raspoređuje vrijeme i ispituje uslov u programu.',
      classroom: hr ? 'Pokažite gdje se bilježe odgovori za oba slučaja. Nakon rada ponudite druga vremena i pitajte vrijedi li isto pravilo.' :
        'Pokažite gdje se bilježe odgovori za oba slučaja. Poslije rada ponudite druga vremena i pitajte vrijedi li isto pravilo.',
      talk: 'Kako bi planirao pauzu prije isteka vremena?',
      method: 'check', related: ['digitalBranch', 'digitalText'],
    },
    digitalSlides: {
      title: 'Tri slajda za mali izvještaj',
      text: 'Pretvori bilješke o biljkama u kratku prezentaciju.',
      about: 'Rast jedne biljke prikazan na tri slajda, od pitanja do zaključka.',
      learn: hr ? 'Učenik raspoređuje pitanje, podatke i zaključak na tri slajda te bira što će reći usmeno.' :
        'Učenik raspoređuje pitanje, podatke i zaključak na tri slajda te bira šta će reći usmeno.',
      classroom: 'Prikažite istu bilješku kao dugačak pasus i kao kratak naslov s podatkom. Zamolite razred da izabere prikaz koji se lakše prati.',
      talk: 'Koji bi dio izlaganja izgubio smisao bez slike?',
      method: 'project', related: ['digitalCheck5', 'digitalTeam'],
    },
    digitalTeam: {
      title: hr ? 'Jedan dokument, tri suradnika' :
        'Jedan dokument, tri saradnika',
      text: 'Dogovori uloge i predloži izmjenu bez brisanja tuđeg rada.',
      about: 'Grupa rješava neslaganje u datumima pomoću komentara i zajedničke provjere.',
      learn: hr ? 'Učenik planira podjelu posla, daje precizan komentar i provjerava jesu li dogovorene izmjene spremljene.' :
        'Učenik planira podjelu posla, daje precizan komentar i provjerava jesu li dogovorene izmjene sačuvane.',
      classroom: 'Dajte grupi jedan papir kao zajednički dokument. Svaki učenik koristi drugu boju za svoj prijedlog pa grupa dogovara završni tekst.',
      talk: 'Kako biste riješili dva različita prijedloga naslova?',
      method: 'project', related: ['digitalSlides', 'digitalPlan'],
    },
    digitalPlan: {
      title: hr ? 'Projekt • gdje odlazi papir?' :
        'Projekat • gdje odlazi papir?',
      text: 'Osmisli malo istraživanje o ponovnoj upotrebi papira u razredu.',
      about: 'Prva etapa projekta o kutiji za papir. Ovdje počinju plan mjerenja i podjela posla.',
      learn: 'Učenici pretvaraju ideju u pitanje koje mogu ispitati, dijele odgovornosti i planiraju bilježenje rezultata.',
      classroom: hr ? 'Dogovorite da se broje samo listovi papira iz razredne kutije za ponovnu uporabu. Ne čitajte tuđe zapise i ne bilježite imena učenika.' :
        'Dogovorite da se broje samo listovi papira iz razredne kutije za ponovnu upotrebu. Ne čitajte tuđe zapise i ne bilježite imena učenika.',
      talk: 'Kako ćete spriječiti da isti list izbrojite dvaput?',
      method: 'project', related: ['digitalSources', 'digitalPresent'],
    },
    digitalSources: {
      title: hr ? 'Projekt • odakle je podatak?' :
        'Projekat • odakle je podatak?',
      text: hr ? 'Usporedi dva izmišljena izvora i navedi onaj koji možeš provjeriti.' :
        'Uporedi dva izmišljena izvora i navedi onaj koji možeš provjeriti.',
      about: 'Druga etapa projekta. Dva zapisa o kutiji s papirom ne moraju govoriti o istom broju.',
      learn: 'Učenik razlikuje zapis s datumom i načinom brojanja od nepotpisane tvrdnje. Vježba navođenje izvora svojim riječima.',
      classroom: hr ? 'Neka učenici podvuku autora, datum i predmet mjerenja. Pitajte što bi morali ponoviti da samostalno provjere navedeni broj.' :
        'Neka učenici podvuku autora, datum i predmet mjerenja. Pitajte šta bi morali ponoviti da samostalno provjere navedeni broj.',
      talk: hr ? 'Što još treba znati prije usporedbe dva broja?' :
        'Šta još treba znati prije poređenja dva broja?',
      method: 'project', related: ['digitalPlan', 'digitalPresent'],
    },
    digitalPresent: {
      title: hr ? 'Projekt • predstavljamo nalaze' :
        'Projekat • predstavljamo nalaze',
      text: 'Nacrtaj grafikon, izvedi zaključak i pripremi kratko izlaganje.',
      about: 'Završna etapa projekta o papiru. Ogledni podaci omogućavaju rad i bez ranijeg mjerenja.',
      learn: hr ? 'Učenici iz tablice biraju podatke za grafikon i razlikuju zapažanje od pretpostavke o njegovom uzroku.' :
        'Učenici iz tabele biraju podatke za grafikon i razlikuju zapažanje od pretpostavke o njegovom uzroku.',
      classroom: 'Izaberite jednog izlagača i jednog slušaoca. Slušalac pokazuje na koji se podatak tvrdnja oslanja. Zamijenite uloge nakon prve probe.',
      talk: 'Kako bi odgovorio na pitanje zašto se broj promijenio?',
      method: 'project', related: ['digitalPlan', 'digitalSources'],
    },
    digitalOperators: {
      title: 'Scratch • operatori u igri',
      text: hr ? 'Poveži računske izraze i usporedbe s pravilima igre.' :
        'Poveži računske izraze i poređenja s pravilima igre.',
      about: 'Igra s ključevima i bodovima u kojoj jedna promjena pravila mijenja ishod.',
      learn: hr ? 'Učenik računa vrijednost izraza i provjerava kada dva uvjeta vrijede istovremeno.' :
        'Učenik računa vrijednost izraza i provjerava kada dva uslova vrijede istovremeno.',
      classroom: hr ? 'Ponudite kartice s brojem bodova i brojem preostalih pokušaja. Učenici neka prije slaganja blokova odaberu slučaj u kojem vrijedi samo jedan uvjet.' :
        'Ponudite kartice s brojem bodova i brojem preostalih pokušaja. Učenici neka prije slaganja blokova odaberu slučaj u kojem vrijedi samo jedan uslov.',
      talk: 'Kada bi riječ I zamijenio riječju ILI?',
      method: 'code', related: ['digitalPresent', 'digitalScore'],
    },
    digitalScore: {
      title: 'Scratch • brojač bodova',
      text: hr ? 'Prati kako se vrijednost varijable mijenja nakon događaja.' :
        'Prati kako se vrijednost promjenljive mijenja nakon događaja.',
      about: 'Tri prolaska kroz petlju pokazuju zašto je bitno gdje se postavlja početna vrijednost.',
      learn: 'Dijete razlikuje postavljanje početne vrijednosti i dodavanje bodova. Redom bilježi stanja brojača.',
      classroom: hr ? 'Na ploči koristite jednu karticu kao vrijednost brojača. Zamijenite je nakon svakog poteza i zatražite da učenici objasne zašto se brojač vraća na nulu.' :
        'Na tabli koristite jednu karticu kao vrijednost brojača. Zamijenite je poslije svakog poteza i zatražite da učenici objasne zašto se brojač vraća na nulu.',
      talk: hr ? 'Što se događa u novoj igri ako ne postaviš početnu vrijednost?' :
        'Šta se događa u novoj igri ako ne postaviš početnu vrijednost?',
      method: 'code', related: ['digitalQuiz', 'digitalOperators'],
    },
    digitalQuiz: {
      title: 'Scratch • napravi mali kviz',
      text: 'Osmisli pitanje, dvije povratne poruke i probne odgovore.',
      about: 'Od pitanja do probnog igranja uz bilježenje poruke i bodova za svaki odgovor.',
      learn: hr ? 'Učenik sastavlja mali program koji čita odgovor, donosi odluku i broji točne odgovore.' :
        'Učenik sastavlja mali program koji čita odgovor, donosi odluku i broji tačne odgovore.',
      classroom: 'Prije slaganja programa jedan učenik igra ulogu programa, a drugi unosi odgovore na karticama. Zatim provjere rade li obje grane u Scratchu.',
      talk: 'Koji primjer pokazuje da za pogrešan odgovor nema boda?',
      method: 'code', related: ['digitalScore', 'digitalBranch'],
    },
    digitalCheck5: {
      title: 'Mala provjera za 5. razred',
      text: 'Svaki zadatak vrijedi po dva boda. Ukupno šest bodova.',
      about: hr ? 'Tri zadatka o izvoru mjerenja, brojanju bodova i provjeri dva uvjeta zajedno.' :
        'Tri zadatka o izvoru mjerenja, brojanju bodova i provjeri dva uslova zajedno.',
      learn: hr ? 'Provjera povezuje izvore podataka, varijablu i logički uvjet u kratkom kvizu.' :
        'Provjera povezuje izvore podataka, promjenljivu i logički uslov u kratkom kvizu.',
      classroom: 'Nakon samostalnog rješavanja neka učenik objasni promjenu broja bodova. Pitajte kako bi provjerio tvrdnju o rezultatu cijele grupe.',
      talk: hr ? 'Koje dvije vrijednosti najbolje provjeravaju granicu uvjeta?' :
        'Koje dvije vrijednosti najbolje provjeravaju granicu uslova?',
      method: 'check', related: ['digitalQuiz', 'digitalSources'],
    },
  };
}

function prepare(hr: boolean) {
  const data = entries(hr);
  const titles = {} as Record<DigitalId, { title: string; text: string }>;
  const about = {} as Record<DigitalId, { age: string; text: string }>;
  const guides = {} as Record<DigitalId, SheetGuide>;
  for (const id of DIGITAL_IDS) {
    const { title, text, about: description, method, classroom, talk, learn, related } = data[id];
    const [first, last] = DIGITAL_GRADES[id];
    const age = (first === last ? String(first) : first + '–' + last) + '. razred';
    titles[id] = { title, text };
    about[id] = { age, text: description };
    const tip = methods[method];
    const extra = hr ? tip.replace('šta', 'što').replace('Poslije', 'Nakon').replace('uporede', 'usporede').replace('čitaoca', 'čitatelja') : tip;
    guides[id] = { learn, classroom: classroom + ' ' + extra, talk: [talk], related, links: 'Digitalni svijet, ' + age + '.' };
  }
  return { titles, about, guides };
}

export const digital = prepare(false);
export const digitalHr = prepare(true);
