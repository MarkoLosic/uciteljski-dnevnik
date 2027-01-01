import { ART_STUDIO_GRADES, ART_STUDIO_IDS, type ArtStudioId } from '../games/ids';
import type { SheetGuide } from './worksheetGuides/sr';

function techniques(hr: boolean) {
  return {
    pencil: {
      name: 'Crtanje olovkom',
      warmup: 'Isprobaj tri jačine pritiska olovke.',
      criterion: 'Od prvog do trećeg polja trag postaje tamniji bez promjene olovke.',
      learn: hr ? 'Učenik promatra kako se dijelovi odnose prema cjelini. Uspoređuje oblik, veličinu i položaj prije nego što pojača odabrane linije.' : 'Učenik posmatra kako se dijelovi odnose prema cjelini. Poredi oblik, veličinu i položaj prije nego što pojača odabrane linije.',
      classroom: 'Dijete neka prvo prstom pokaže dokle će sezati glavni oblik. Blagim potezima olovke označava gornju i donju granicu. Nakon provjere može pojačati važne obrise.',
    },
    marks: {
      name: hr ? 'Točke i linije' : 'Tačke i linije',
      warmup: hr ? 'U tri polja isprobaj točke, tanke i široke poteze.' : 'U tri polja isprobaj tačke, tanke i široke poteze.',
      criterion: 'Tri su traga prepoznatljiva po veličini, širini ili razmaku.',
      learn: hr ? 'Učenik vidi kako širina, smjer i gustina tragova mijenjaju dojam. Uči da istim priborom može prikazati različite vrste kretanja.' : 'Učenik vidi kako širina, smjer i gustina tragova mijenjaju utisak. Uči da istim priborom može prikazati različite vrste kretanja.',
      classroom: hr ? 'Najprije neka ruka prati smjer iznad papira. Zatim neka učenik položi flomaster ili olovku na list i ponovi pokret. Usporedite tragove koji su nastali brzim i sporim pokretom.' : 'Najprije neka ruka prati smjer iznad papira. Zatim neka učenik položi flomaster ili olovku na list i ponovi pokret. Uporedite tragove koji su nastali brzim i sporim pokretom.',
    },
    story: {
      name: 'Ilustracija i priča',
      warmup: 'Skiciraj mjesto, lik i predmet iz svoje priče.',
      criterion: 'Skice daju tri uporišta za priču. Primjer su obala, putnik i torba.',
      learn: hr ? 'Dijete bira detalje po kojima promatrač prepoznaje lik i mjesto radnje. Razmišlja kako crtež može ispričati događaj s malo riječi.' : 'Dijete bira detalje po kojima posmatrač prepoznaje lik i mjesto radnje. Razmišlja kako crtež može ispričati događaj s malo riječi.',
      classroom: hr ? 'Ispričajte događaj u nekoliko rečenica. Zaustavite se kod trenutka u kojem se nešto mijenja. Dijete bira što će prikazati i gdje će ostaviti prazan prostor za radnju.' : 'Ispričajte događaj u nekoliko rečenica. Zaustavite se kod trenutka u kojem se nešto mijenja. Dijete bira šta će prikazati i gdje će ostaviti prazan prostor za radnju.',
    },
    mix: {
      name: 'Miješanje boja',
      warmup: 'Oboji prva dva polja različito. U trećem isprobaj njihovu mješavinu.',
      criterion: 'Dvije polazne boje i rezultat miješanja vidljivi su odvojeno. Plava i žuta mogu dati zelenu.',
      learn: hr ? 'Učenik prati nastanak novog tona i uspoređuje ga s bojama od kojih je nastao. Primjećuje da odnos količina boje utječe na rezultat.' : 'Učenik prati nastanak novog tona i poredi ga s bojama od kojih je nastao. Primjećuje da odnos količina boje utiče na rezultat.',
      classroom: 'Pripremite bijelu podlogu za miješanje i čist kist. Polaznu boju dodajte u malim količinama. Pored prve mješavine na posebnom papiru isprobajte i mješavinu s drugačijim odnosom boja.',
    },
    volume: {
      name: 'Oblikovanje u prostoru',
      warmup: 'Skiciraj kuglu, valjak i oblik koji možeš dobiti savijanjem.',
      criterion: 'Dovoljne su tri skice. Zaobljeni krajevi mogu pokazati kako je valjak savijen.',
      learn: 'Učenik povezuje crtež s oblikom koji zauzima prostor. Uočava kako se mijenja izgled predmeta kada ga pogleda s druge strane.',
      classroom: hr ? 'Dajte djetetu priliku da oblik najprije pokaže rukama. Nakon skice neka ga napravi od plastelina ili papira i pogleda s dvije strane. Pitajte koji se dio iz drugog kuta bolje vidi.' : 'Dajte djetetu priliku da oblik najprije pokaže rukama. Poslije skice neka ga napravi od plastelina ili papira i pogleda s dvije strane. Pitajte koji se dio iz drugog ugla bolje vidi.',
    },
    paint: {
      name: 'Slikanje i boja',
      warmup: 'Izaberi tri boje za sliku. Isprobaj svaku u svom polju.',
      criterion: hr ? 'Tri uzorka odgovaraju bojama koje dijete namjerava koristiti. Izbor se tijekom rada može promijeniti.' : 'Tri uzorka odgovaraju bojama koje dijete namjerava koristiti. Izbor se tokom rada može promijeniti.',
      learn: 'Učenik bira boje prema motivu i opaža kako trag zavisi od pribora. Povezuje malu probnu površinu s većom slikom.',
      classroom: hr ? 'Pri ruci neka budu bojice ili boje iz teme sata. Za rad s vlažnim bojama pripremite deblji papir. Pokažite kako se može sačuvati bijela podloga na mjestima koja kasnije trebaju ostati svijetla.' : 'Pri ruci neka budu bojice ili boje iz teme časa. Za rad s vlažnim bojama pripremite deblji papir. Pokažite kako se može sačuvati bijela podloga na mjestima koja kasnije trebaju ostati svijetla.',
    },
    stamp: {
      name: 'Otisak i matrica',
      warmup: 'Skiciraj pečat pa dva njegova otiska. Drugi malo okreni.',
      criterion: 'Na oba otiska prepoznaje se isti osnovni oblik. Smjer drugog je promijenjen.',
      learn: 'Učenik razlikuje oblik za otiskivanje od njegovog traga na podlozi. Provjerava koji dijelovi prenose boju i kako okretanje mijenja raspored.',
      classroom: 'Koristite pripremljeni oblik ili list biljke. Najprije napravite probni otisak na drugom papiru. Matricu položite na podlogu, pritisnite i podignite bez povlačenja u stranu.',
    },
    collage: {
      name: 'Kolaž i slaganje oblika',
      warmup: 'Isprobaj ravan, poderan i zaobljen rub komadića papira.',
      criterion: 'Svaki rub ostavlja drugačiji obris. Mogu se zalijepiti mali komadi ili nacrtati njihovi obrisi.',
      learn: hr ? 'Učenik bira površine i rubove od kojih nastaje veća cjelina. Uspoređuje kako preklapanje i razmak mijenjaju izgled motiva.' : 'Učenik bira površine i rubove od kojih nastaje veća cjelina. Poredi kako preklapanje i razmak mijenjaju izgled motiva.',
      classroom: 'Pripremite papir različitih boja i nekoliko komadića raznih veličina. Predložite da učenik najprije složi dva rasporeda bez lijepljenja. Nakon izbora može pričvrstiti dijelove jedan po jedan.',
    },
    contrast: {
      name: 'Kontrast u slici',
      warmup: 'U prva dva polja stavi različite boje. U trećem ih spoji uz rub.',
      criterion: 'Dvije boje ostaju razdvojene i tamo gdje se dodiruju. Učenik uočava njihovu razliku.',
      learn: 'Dijete istražuje kako okolna boja mijenja doživljaj jednog oblika. Uči gdje razlika u tonu, veličini ili vrsti boje najlakše privuče pogled.',
      classroom: hr ? 'Položite jedan komadić obojenog papira na dvije različite podloge. Razgovarajte o tome gdje se njegov rub bolje vidi. Na većoj slici neka dijete odabere mjesto na koje želi usmjeriti pogled.' : 'Položite jedan komadić obojenog papira na dvije različite podloge. Razgovarajte o tome gdje se njegov rub bolje vidi. Na većoj slici neka dijete izabere mjesto na koje želi usmjeriti pogled.',
    },
    pattern: {
      name: 'Ritam i ornament',
      warmup: 'Izmisli znak. Ponovi ga u druga dva polja kao početak šare.',
      criterion: hr ? 'Svako polje sadrži prepoznatljivu jedinicu uzorka. Dopušteno je okretanje motiva.' : 'Svako polje sadrži prepoznatljivu jedinicu uzorka. Dozvoljeno je okretanje motiva.',
      learn: 'Učenik prepoznaje dio koji se ponavlja i prati odnos motiva i praznine. Planira kako će rasporediti ukras na zadatoj površini.',
      classroom: hr ? 'Prstom označite početak i kraj jednog ponavljanja. Zamolite dijete da pokaže gdje će početi sljedeći znak. Ako radi po uzoru iz baštine, prvo neka opiše što vidi na dostupnom primjeru.' : 'Prstom označite početak i kraj jednog ponavljanja. Zamolite dijete da pokaže gdje će početi naredni znak. Ako radi po uzoru iz baštine, prvo neka opiše šta vidi na dostupnom primjeru.',
    },
    tone: {
      name: 'Svjetlost i ton',
      warmup: 'Istom bojom napravi svijetao, srednji i taman ton.',
      criterion: 'Tonovi čine jasan niz od svijetlog prema tamnom. Mogu se dobiti i promjenom pritiska olovke.',
      learn: hr ? 'Učenik razumije da se promjenom svjetline mogu prikazati oblik i dubina. Uspoređuje susjedne tonove prije nego što unese sitne detalje.' : 'Učenik razumije da se promjenom svjetline mogu prikazati oblik i dubina. Poredi susjedne tonove prije nego što unese sitne detalje.',
      classroom: 'Pripremite olovku ili jednu boju i bijelu. Stavite probne tonove jedan uz drugi. Pitajte gdje bi trebalo dodati prijelaz, a gdje je potrebna jasna granica između dvije plohe.',
    },
    ink: {
      name: 'Tuš i linija',
      warmup: 'Povuci tanke crte, širok potez pa niz paralelnih crta.',
      criterion: 'Vidi se razlika u širini poteza i grupa linija istog smjera.',
      learn: hr ? 'Dijete kontrolira širinu i razmak tragova. Uspoređuje kako vrh i šira strana pribora mogu dati različite znakove.' : 'Dijete kontroliše širinu i razmak tragova. Poredi kako vrh i šira strana pribora mogu dati različite znakove.',
      classroom: 'Pokažite na probnom papiru nekoliko tragova perom, kistom ili crnim flomasterom. Počnite od najtanjih linija. Na osušenom dijelu dodajte gušći niz tamo gdje treba jača sjena.',
    },
    gallery: {
      name: 'Izbor i izlaganje radova',
      warmup: hr ? 'Znacima prikaži tri teme iz svojih radova tijekom godine.' : 'Znacima prikaži tri teme iz svojih radova tokom godine.',
      criterion: 'Mali znakovi podsjećaju dijete na tri različita rada. Prednost ima njegov izbor.',
      learn: hr ? 'Dijete se osvrće na proces nastanka svojih radova. Opisuje jednu promjenu koju primjećuje i bira kako će je pokazati posjetiteljima izložbe.' : 'Dijete se osvrće na proces nastanka svojih radova. Opisuje jednu promjenu koju primjećuje i bira kako će je pokazati posjetiocima izložbe.',
      classroom: hr ? 'Rasporedite dostupne radove na stolu. Neka učenik sam odabere što želi pokazati i ukratko se prisjeti kako je taj rad nastao. U okviru na listu dovoljno je skicirati najvažnije dijelove odabranih radova.' : 'Rasporedite dostupne radove na stolu. Neka učenik sam izabere šta želi pokazati i ukratko se prisjeti kako je taj rad nastao. U okviru na listu dovoljno je skicirati najvažnije dijelove izabranih radova.',
    },
    design: {
      name: 'Oblikovanje poruke',
      warmup: 'Skiciraj tri mala znaka za temu. Odaberi jedan za veliki rad.',
      criterion: 'Tri prijedloga se razlikuju barem u jednom detalju. Odabrani znak odgovara poruci.',
      learn: hr ? 'Učenik istražuje kako veličina, položaj i prazan prostor utječu na čitljivost. Odvaja glavnu poruku od ukrasa.' : 'Učenik istražuje kako veličina, položaj i prazan prostor utiču na čitljivost. Odvaja glavnu poruku od ukrasa.',
      classroom: hr ? 'Prije rada odredite kome je poruka namijenjena. Neka dijete označi najvažniji dio, a tek onda doda ostale elemente. Pogledajte nacrt s drugog kraja stola i procijenite što se prvo vidi.' : 'Prije rada odredite kome je poruka namijenjena. Neka dijete označi najvažniji dio, a tek onda doda ostale elemente. Pogledajte nacrt s drugog kraja stola i procijenite šta se prvo vidi.',
    },
    model: {
      name: 'Maketa i prostorni plan',
      warmup: 'Prikaži jedan dio modela sprijeda, sa strane i odozgo.',
      criterion: 'Na tri skice isti dio može izgledati različito. Kutija odozgo može pokazivati samo svoj poklopac.',
      learn: hr ? 'Učenik povezuje ravnu skicu i predmet u prostoru. Ispituje kako se dijelovi mogu složiti, spojiti i promatrati iz više kutova.' : 'Učenik povezuje ravnu skicu i predmet u prostoru. Ispituje kako se dijelovi mogu složiti, spojiti i posmatrati iz više uglova.',
      classroom: hr ? 'Na stolu rasporedite čiste kutijice, karton i trake papira. Usporedite izgled jednog predmeta odozgo i sa strane. Prije spajanja provjerite ima li dovoljno mjesta za sve dijelove predviđene planom.' : 'Na stolu rasporedite čiste kutijice, karton i trake papira. Uporedite izgled jednog predmeta odozgo i sa strane. Prije spajanja provjerite ima li dovoljno mjesta za sve dijelove predviđene planom.',
    },
    texture: {
      name: 'Tekstura površine',
      warmup: hr ? 'Prikaži tri površine točkama, crticama i ukrštenim linijama.' : 'Prikaži tri površine tačkama, crticama i ukrštenim linijama.',
      criterion: 'Površine se razlikuju po vrsti ili gustini tragova čak i bez bojenja.',
      learn: 'Učenik razlikuje vanjski obris predmeta od sitnih tragova koji opisuju površinu. Odabira poteze kojima može prikazati razliku u građi materijala.',
      classroom: 'Pokažite dva predmeta različitih površina. Razgovarajte o tome kako olovka može dočarati hrapavost ili glatkoću. Prije rada na velikoj plohi neka učenik odluči koji će trag koristiti za koji dio slike.',
    },
    space: {
      name: 'Prostor i kompozicija',
      warmup: 'Skiciraj jedan oblik na tri mjesta. Mijenjaj veličinu ili položaj.',
      criterion: 'Isti oblik se prepoznaje u sva tri polja. Razlika u položaju ili veličini je vidljiva.',
      learn: 'Učenik prati odnose među dijelovima slike. Položajem, preklapanjem i veličinom oblika usmjerava pogled i opisuje prostor.',
      classroom: 'Prvo pokažite gdje će prolaziti glavna linija prizora. Neka učenik odredi dva velika oblika i provjeri njihov međusobni odnos. Manje detalje može dodati kada je veći dio prostora raspoređen.',
    },
    motion: {
      name: 'Pokret i ravnoteža',
      warmup: 'Jednom linijom prikaži mirovanje, pokret i zaustavljanje.',
      criterion: hr ? 'Tri poteza razlikuju se smjerom, nagibom ili tijekom linije. Učenik može pokret dočarati i rukom.' : 'Tri poteza razlikuju se smjerom, nagibom ili tokom. Učenik može pokret dočarati i rukom.',
      learn: hr ? 'Dijete uočava kako nagib, oslonac i promjena smjera stvaraju doživljaj kretanja čak i kada se crtež ne pomiče.' : 'Dijete uočava kako nagib, oslonac i promjena smjera stvaraju doživljaj kretanja čak i kada se crtež ne pomjera.',
      classroom: hr ? 'Promatrajte kako se mijenja linija tijela ili predmeta pri sporom pokretu. Zadržite jedan položaj i opišite ga. Neka učenik najprije odredi smjer pokreta, a zatim oblikuje pojedine dijelove.' : 'Posmatrajte kako se mijenja linija tijela ili predmeta pri sporom pokretu. Zadržite jedan položaj i opišite ga. Neka učenik najprije odredi smjer pokreta, a zatim oblikuje pojedine dijelove.',
    },
    wash: {
      name: 'Akvarel i prozirnost',
      warmup: 'Isprobaj razrijeđenu boju, drugu boju pa preklop dva sloja.',
      criterion: 'U trećem polju kroz drugi sloj mjestimično se vidi prvi. Dio papira ostaje bijel.',
      learn: 'Učenik otkriva kako voda i slojevi boje mijenjaju svjetlinu prizora. Uči planirati koje će površine ostaviti netaknute.',
      classroom: 'Koristite deblji papir i mek kist. Pokažite kako se proziran sloj može nanijeti preko osušenog prvog nanosa. Prije početka učenik neka pokaže područja koja će ostaviti bijela.',
    },
  };
}

type Activity = {
  method: keyof ReturnType<typeof techniques>;
  title: string;
  activity: string;
  question: string;
  example: string;
};

function activities(hr: boolean): Record<ArtStudioId, Activity> {
  return {
    artFamily: {
      method: 'pencil',
      title: 'Moj dom i ljudi koje volim',
      activity: hr ? 'Dodaj ljude i nacrtaj što zajedno rade ispred kuće.' : 'Dodaj ljude i nacrtaj šta zajedno rade ispred kuće.',
      question: 'Po čemu se vidi da su ljudi zajedno?',
      example: hr ? 'Dvije osobe mogu držati krajeve istog užeta. Pogled ili zajednički predmet povezuju članove obitelji.' : 'Dvije osobe mogu držati krajeve istog užeta. Pogled ili zajednički predmet povezuju članove porodice.',
    },
    artRain: {
      method: 'marks',
      title: 'Kišni oblak i šareni kišobran',
      activity: hr ? 'Dodaj kišu točkama i crtama. Ukras na kišobranu smisli samostalno.' : 'Dodaj kišu tačkama i crtama. Ukras na kišobranu smisli samostalno.',
      question: 'Gdje kiša pada najjače? Pokaži prstom.',
      example: hr ? 'Gušće točke ispod oblaka pokazuju jaču kišu. Zaobljene crte mogu pratiti rub kišobrana.' : 'Gušće tačke ispod oblaka pokazuju jaču kišu. Zaobljene crte mogu pratiti rub kišobrana.',
    },
    artFairy: {
      method: 'story',
      title: 'Trenutak iz moje bajke',
      activity: 'Nacrtaj najvažniji susret iz priče. Predstavi sliku razredu.',
      question: hr ? 'Tko je upravo stigao u tvoju priču?' : 'Ko je upravo stigao u tvoju priču?',
      example: 'Na stazi se sreću puž i ptica. Njihov položaj i izrazi lica pomažu drugima da prepoznaju susret.',
    },
    artAutumnTree: {
      method: 'mix',
      title: 'Tri nove boje na drvetu',
      activity: hr ? 'Oboji krošnju zelenom, narančastom i ljubičastom bojom.' : 'Oboji krošnju zelenom, narandžastom i ljubičastom bojom.',
      question: 'Koje dvije boje daju zelenu?',
      example: hr ? 'Žuta i plava daju zelenu. Na jednoj grani mogu biti zeleni listovi, na drugoj narančasti, a na trećoj ljubičasti.' : 'Žuta i plava daju zelenu. Na jednoj grani mogu biti zeleni listovi, na drugoj narandžasti, a na trećoj ljubičasti.',
    },
    artSnail: {
      method: 'volume',
      title: 'Puž nosi kućicu',
      activity: 'Dovrši puža na papiru. Od plastelina oblikuj tijelo i kućicu.',
      question: 'Pokaži gdje se kućica spaja s tijelom.',
      example: 'Izduženo tijelo nosi spiralno savijenu traku. Kućica dodiruje tijelo i ostaje na njemu dok puž stoji.',
    },
    artBasket: {
      method: 'volume',
      title: hr ? 'Mala košara za tržnicu' : 'Mala korpa za pijacu',
      activity: hr ? 'Skiciraj voće u košari. Oblikuj tri različita ploda.' : 'Skiciraj voće u korpi. Oblikuj tri različita ploda.',
      question: 'Koji se plod kotrlja, a koji je izdužen?',
      example: 'Jabuka može biti kugla, kruška uža pri vrhu, a mrkva izdužena. Oblik pomaže prepoznati plod i bez boje.',
    },
    artBalloons: {
      method: 'paint',
      title: 'Baloni u tri osnovne boje',
      activity: 'Oboji balone crvenom, žutom i plavom. Dodaj im niti.',
      question: 'Koja se boja ponavlja? Pokaži oba balona.',
      example: 'Među četiri balona jedan par dijeli boju. Na primjer dva su crvena, jedan je plav i jedan žut.',
    },
    artLeafPrint: {
      method: 'stamp',
      title: hr ? 'Tepih od jesenskog lišća' : 'Tepih od jesenjeg lišća',
      activity: 'Napravi otiske listova u različitim smjerovima. Dodaj stazu.',
      question: 'Gdje se na otisku vide žilice lista?',
      example: hr ? 'Na otisku se mogu vidjeti središnja i bočne žilice. Okretanjem lista isti oblik dobiva različite smjerove.' : 'Na otisku se mogu vidjeti središnja i bočne žilice. Okretanjem lista isti oblik dobija različite smjerove.',
    },
    artFirstCard: {
      method: 'collage',
      title: 'Čestitka za dragu osobu',
      activity: 'Složi motiv od papira u boji. U drugo polje dodaj poruku.',
      question: 'Kome poklanjaš čestitku i zašto?',
      example: 'Krug i pet latica mogu postati cvijet. Uz njega dijete može nacrtati srce ili napisati „Za tebe“.',
    },
    artMeadow: {
      method: 'paint',
      title: 'Leptir nad livadom',
      activity: 'Dovrši leptira. Livadu ispuni velikim i malim cvjetovima.',
      question: 'Koji bi cvijet leptir mogao prvi posjetiti?',
      example: 'Jedan veliki cvijet pri dnu i nekoliko manjih iza njega stvaraju livadu. Leptir se razlikuje od pozadine.',
    },
    artSnow: {
      method: 'contrast',
      title: 'Bijeli trag u zimskoj noći',
      activity: 'Ostavi snjegovića bijelim. Oko njega naslikaj tamnu noć.',
      question: hr ? 'Što se na tamnom nebu najbolje vidi?' : 'Šta se na tamnom nebu najbolje vidi?',
      example: 'Bijeli snijeg i pahulje ističu se na tamnoj podlozi. Na tamnom papiru isti prizor može se naslikati bijelom temperom.',
    },
    artFireworks: {
      method: 'marks',
      title: 'Vatromet od tragova',
      activity: hr ? 'Povuci crte iz središta. Dodaj točke i tragove kapljica.' : 'Povuci crte iz središta. Dodaj tačke i tragove kapljica.',
      question: 'Koji trag izgleda kao da leti najdalje?',
      example: hr ? 'Kratki i dugi tragovi izlaze iz jedne točke. Sitne točke na krajevima mogu predstavljati iskre.' : 'Kratki i dugi tragovi izlaze iz jedne tačke. Sitne tačke na krajevima mogu predstavljati iskre.',
    },
    artRug: {
      method: 'pattern',
      title: 'Ćilim od čarobnih linija',
      activity: 'Nastavi valovite i izlomljene linije. Dodaj debelu i tanku.',
      question: 'Koju liniju možeš pratiti prstom bez zaustavljanja?',
      example: hr ? 'Jedna traka može imati valove, a druga cikcak. Debela i tanka linija mogu imati isti smjer.' : 'Jedna traka može imati talase, a druga cikcak. Debela i tanka linija mogu imati isti smjer.',
    },
    artNight: {
      method: 'contrast',
      title: 'Mali prozori, veliko nebo',
      activity: 'Dodaj gradu sitna svjetla i jednu veliku svijetlu zvijezdu.',
      question: 'Gdje se susreću najveći i najmanji oblici?',
      example: 'Tamne zgrade mogu imati niz malih žutih prozora. Jedna velika zvijezda iznad njih ističe razliku u veličini.',
    },
    artBareTree: {
      method: 'tone',
      title: 'Drvo u kredi i ugljenu',
      activity: 'Razgranaj stablo sve tanjim linijama. Istakni svijetlu stranu.',
      question: 'Kako se trag na vrhu razlikuje od traga pri dnu?',
      example: 'Deblo nosi širok taman trag, a grančice sve uže tragove. Svijetli rub odvaja deblo od pozadine.',
    },
    artWindowCat: {
      method: 'ink',
      title: 'Mačka na prozoru',
      activity: 'Nastavi obris mačke. Za brkove koristi samo vrh kista.',
      question: 'Gdje si promijenio pritisak kista?',
      example: 'Leđa se mogu prikazati širokim potezom, a brkovi tankim. Njihova razlika pokazuje promjenu pritiska.',
    },
    artWeb: {
      method: 'marks',
      title: hr ? 'Paukova mreža nakon kiše' : 'Paukova mreža poslije kiše',
      activity: 'Spoji niti mreže lukovima i dodaj kapljice različite veličine.',
      question: 'Po čemu se kapljica razlikuje od niti?',
      example: 'Lukovi povezuju susjedne niti. Kapljice mogu biti zatvorene petlje na nekoliko niti.',
    },
    artGallery2: {
      method: 'gallery',
      title: 'Moja prva mala izložba',
      activity: 'Skiciraj dva svoja rada i između njih nacrtaj znak izložbe.',
      question: hr ? 'Što je zajedničko radovima koje si izabrao?' : 'Šta je zajedničko radovima koje si izabrao?',
      example: 'Radovi o kiši i snijegu mogu biti povezani znakom oblaka. Svaki rad ostaje zasebno vidljiv.',
    },
    artWinterPrint: {
      method: 'stamp',
      title: 'Zimski pečati',
      activity: 'Ponovi otisak istog oblika i od njega napravi snježnu stazu.',
      question: 'Kako prepoznaješ isti pečat nakon okretanja?',
      example: hr ? 'Trokutasti otisci mogu postati niz jelki. Promjena položaja ostavlja osnovni oblik prepoznatljivim.' : 'Trouglasti otisci mogu postati niz jelki. Promjena položaja ostavlja osnovni oblik prepoznatljivim.',
    },
    artPictureCover: {
      method: 'design',
      title: 'Naslovnica šumske bajke',
      activity: 'Nacrtaj trag kroz šumu. Ostavi mjesto za naslov bajke.',
      question: 'Koji detalj otkriva o kojoj je bajci riječ?',
      example: 'Košarica uz put može nagovijestiti bajku. Naslov se jasno čita iznad ilustracije.',
    },
    artVillage: {
      method: 'model',
      title: 'Naselje iz kutija',
      activity: 'Ucrtaj kuće i znak kraj ulice. Sagradi naselje od kutijica.',
      question: 'Kako ćeš stići od jedne kuće do druge?',
      example: 'Kuće stoje uz put tako da prolaz ostaje slobodan. Znak se vidi iz smjera dolaska.',
    },
    artBouquet: {
      method: 'design',
      title: hr ? 'Buket za 8. ožujka' : 'Buket za Osmi mart',
      activity: 'Dovrši buket i dodaj kratku čestitku uz vrpcu.',
      question: 'Kako si ostavio dovoljno mjesta za poruku?',
      example: 'Stabljike se skupljaju uz vrpcu, a poruka može biti na kartici sa strane. Slova se ne preklapaju s laticama.',
    },
    artPencilCup: {
      method: 'model',
      title: 'Novi omotač za čašu za olovke',
      activity: 'Ukras prenesi s ravne trake na crtež čaše. Isprobaj ga na čaši.',
      question: 'Gdje se krajevi omotača sastaju?',
      example: 'Šara s trake ponavlja se oko čiste i stabilne čaše. Rub ukrasa završava ispod otvora za olovke.',
    },
    artClayAnimal: {
      method: 'volume',
      title: 'Životinja od tri oblika',
      activity: 'Dodaj glavu, uši i noge. Napravi životinju od meke mase.',
      question: hr ? 'Što pomaže tvojoj životinji da stoji?' : 'Šta pomaže tvojoj životinji da stoji?',
      example: 'Veća masa može biti tijelo, kuglica glava, a kratki valjci noge. Dodaci su spojeni i figura ima oslonac.',
    },
    artMittens: {
      method: 'pattern',
      title: 'Par šarenih rukavica',
      activity: 'Ponovi istu šaru i iste boje na obje rukavice.',
      question: 'Koji je najmanji dio šare koji se ponavlja?',
      example: 'Krug i romb mogu se naizmjenično ponavljati na obje rukavice. Razmaci su približno jednaki.',
    },
    artStreet: {
      method: 'collage',
      title: 'Ulica od papira',
      activity: 'Od komadića papira složi kuće uz ulicu. Dodaj drveće.',
      question: 'Koji oblik možeš upotrijebiti i za vrata i za prozor?',
      example: hr ? 'Pravokutnici različitih veličina mogu predstavljati i vrata i prozore. Krovovi povezuju dijelove u kuće.' : 'Pravougaonici različitih veličina mogu predstavljati i vrata i prozore. Krovovi povezuju dijelove u kuće.',
    },
    artForest: {
      method: 'contrast',
      title: 'Topla šuma pod hladnim nebom',
      activity: 'Za krošnje izaberi tople boje, a za nebo hladne.',
      question: 'Koje dvije boje se dodiruju na rubu krošnje?',
      example: hr ? 'Narančasta krošnja uz plavo nebo pokazuje kontrast toplih i hladnih boja. Prihvatiti i druge odgovarajuće parove.' : 'Narandžasta krošnja uz plavo nebo pokazuje kontrast toplih i hladnih boja. Prihvatiti i druge odgovarajuće parove.',
    },
    artRainbow: {
      method: 'mix',
      title: 'Duga iznad voćnjaka',
      activity: 'Dopuni lukove izvedenim bojama i ponovi ih na voću.',
      question: hr ? 'Kako si dobio narančastu boju?' : 'Kako si dobio narandžastu boju?',
      example: hr ? 'Žuta i crvena daju narančastu. Učenik može ponoviti narančastu iz jednog luka na plodu ispod duge.' : 'Žuta i crvena daju narandžastu. Učenik može ponoviti narandžastu iz jednog luka na plodu ispod duge.',
    },
    artAquarium: {
      method: 'paint',
      title: hr ? 'Akvarij u voštanom pastelu' : 'Akvarijum u voštanom pastelu',
      activity: 'Dovrši ribe i dodaj biljke. Ostavi prolaze između oblika.',
      question: 'Koja izgleda kao da pliva u drugom smjeru?',
      example: 'Položaj oka, glave i repa pokazuje smjer. Dvije ribe mogu plivati jedna prema drugoj kroz otvor između biljaka.',
    },
    artHedgehog: {
      method: 'texture',
      title: 'Jež u suhom lišću',
      activity: 'Dodaj bodlje kratkim potezima. Listove ispuni drugim tragom.',
      question: 'Po čemu se razlikuju bodlje i površina lista?',
      example: 'Oštri kosi potezi mogu označiti bodlje, a nježne razgranate linije žilice lista. Njuška može ostati glatka.',
    },
    artShield: {
      method: 'design',
      title: hr ? 'Grb moje obitelji' : 'Grb moje porodice',
      activity: 'U štit smjesti znak za zajedničku aktivnost i znak za dom.',
      question: hr ? 'Kako bi objasnio znakove nekome tko te ne poznaje?' : 'Kako bi objasnio znakove nekome ko te ne poznaje?',
      example: 'Knjiga i krov mogu predstavljati zajedničko čitanje kod kuće. Oba znaka moraju ostati čitljiva i kada se umanje.',
    },
    artBark: {
      method: 'texture',
      title: 'Kora starog drveta',
      activity: 'Dovrši obris lista. Pored njega dočaraj hrapavu koru drveta.',
      question: 'Gdje linija opisuje rub, a gdje površinu?',
      example: 'Tanka neprekinuta linija može zatvoriti list. Kratke isprekidane i razgranate linije unutar stabla prikazuju koru.',
    },
    artClock: {
      method: 'ink',
      title: 'Stari sat u tušu',
      activity: hr ? 'Šrafiranjem zatamni jednu stranu sata. Nacrtaj kazaljke.' : 'Šrafurom zatamni jednu stranu sata. Nacrtaj kazaljke.',
      question: 'Gdje su razmaci među potezima najuži?',
      example: hr ? 'Gušća šrafura na jednoj strani pokazuje sjenu. Kazaljke polaze iz središta i razlikuju se po duljini.' : 'Gušća šrafura na jednoj strani pokazuje sjenu. Kazaljke polaze iz središta i razlikuju se po dužini.',
    },
    artGallery3: {
      method: 'gallery',
      title: 'Galerija različitih tehnika',
      activity: 'Skiciraj tri rada u različitim tehnikama. Dodaj im nazive.',
      question: 'Po čemu se prepoznaje tehnika svakog rada?',
      example: 'Crtež se može prepoznati po liniji, kolaž po rubovima papira, a otisak po ponovljenom obliku.',
    },
    artHouses: {
      method: 'stamp',
      title: 'Zimske kuće u otisku',
      activity: 'Pripremi oblik kuće pa prikaži kako izgleda njegov otisak.',
      question: 'Na koju stranu prelazi dimnjak kada okreneš matricu?',
      example: 'Dimnjak uz lijevi rub matrice prelazi na desni rub otiska kada se matrica okrene kao stranica knjige.',
    },
    artRiverPoster: {
      method: 'design',
      title: 'Plakat za čistu rijeku',
      activity: 'Pretvori tok rijeke u znak i dodaj kratak poziv na akciju.',
      question: 'Koju riječ na plakatu prvo primijetiš?',
      example: 'Veliki zavoj rijeke može voditi prema poruci „Čuvajmo rijeke“. Najvažnija riječ može biti najveća.',
    },
    artOldBridge: {
      method: 'space',
      title: 'Tri smjera na mostu',
      activity: hr ? 'Poveži obale mostom. Dodaj okomito stablo i kosu stazu.' : 'Poveži obale mostom. Dodaj uspravno stablo i kosu stazu.',
      question: 'Koji smjer vodi pogled s jedne obale na drugu?',
      example: 'Vodoravan most povezuje obale. Uspravno stablo i kosa staza unose dva dodatna smjera.',
    },
    artInvite: {
      method: 'collage',
      title: 'Pozivnica za priredbu',
      activity: 'Od papira složi zavjesu. Dodaj naziv, mjesto i vrijeme priredbe.',
      question: 'Kako bi neko iz pozivnice saznao kada treba doći?',
      example: 'Zavjese uokviruju poruku „Školska priredba, petak u 17 sati, školska dvorana“. Podaci su jasno razdvojeni.',
    },
    artPuppet: {
      method: 'volume',
      title: 'Lice lutke za predstavu',
      activity: 'Dovrši lice lutke i osmisli njenu odjeću od papira.',
      question: 'Kako lutka pokazuje da je iznenađena?',
      example: 'Visoke obrve i otvorena usta mogu prikazati iznenađenje. Odjeća i oblik glave daju liku prepoznatljivu siluetu.',
    },
    artFort: {
      method: 'volume',
      title: 'Tvrđava u reljefu',
      activity: 'Označi zid, ispupčenu kulu i dio koji stoji samostalno.',
      question: hr ? 'Što se od podloge odvaja najviše?' : 'Šta se od podloge odvaja najviše?',
      example: 'Nizak zid jedva izlazi iz podloge. Kula je istaknutija, a odvojena figura može se razgledati sa svih strana.',
    },
    artApron: {
      method: 'pattern',
      title: 'Ornament na pregači',
      activity: 'Smisli malu šaru. Ponovi je gvašem duž ruba pregače.',
      question: 'Gdje se završava jedan motiv i počinje sljedeći?',
      example: hr ? 'Jedan romb s točkom u sredini može se ponoviti pet puta. Red prati rub pregače i ima ujednačen razmak.' : 'Jedan romb s tačkom u sredini može se ponoviti pet puta. Red prati rub pregače i ima ujednačen razmak.',
    },
    artMosaicBird: {
      method: 'collage',
      title: 'Ptica od komadića papira',
      activity: 'Složi krilo od sitnih komada. Za tijelo izaberi drugu boju.',
      question: 'Kako se iz daljine vidi obris krila?',
      example: 'Komadi unutar krila imaju srodne boje i male razmake. Razlika u odnosu na tijelo čuva jasan obris.',
    },
    artGreyAutumn: {
      method: 'contrast',
      title: 'Jesen u boji i bez boje',
      activity: 'Ponovi isti prizor. Jednom koristi boje, a drugi put sive tonove.',
      question: 'Kako na sivoj slici odvajaš krošnju od neba?',
      example: 'Oba prizora mogu imati isto drvo. Na drugoj slici taman ton krošnje uz svijetlo nebo zamjenjuje razliku u boji.',
    },
    artFlowerPair: {
      method: 'mix',
      title: 'Cvijet u suprotnim bojama',
      activity: 'Oboji cvjetove. Svakom dodaj pozadinu u suprotnoj boji.',
      question: 'Koje dvije boje čine najuočljiviji par na tvom radu?',
      example: hr ? 'Primjeri parova su crvena i zelena, žuta i ljubičasta te plava i narančasta. Pozadina ističe cvijet.' : 'Primjeri parova su crvena i zelena, žuta i ljubičasta te plava i narandžasta. Pozadina ističe cvijet.',
    },
    artFog: {
      method: 'tone',
      title: 'Planine iza magle',
      activity: 'Naslikaj tri planinska pojasa u tonovima jedne boje.',
      question: 'Kako si pokazao koja je planina najdalja?',
      example: 'Prednji pojas može biti najtamniji, srednji svjetliji, a posljednji gotovo bijel. Sve tri plohe imaju istu osnovnu boju.',
    },
    artComic4: {
      method: 'story',
      title: 'Priča u četiri kadra',
      activity: 'Prikaži početak, problem, pokušaj i rasplet priče iz lektire.',
      question: hr ? 'Što se promijenilo od drugog do četvrtog kadra?' : 'Šta se promijenilo od drugog do četvrtog kadra?',
      example: 'Primjer slijeda je put, izgubljena mapa, potraga i pronalazak. Isti detalj na junaku povezuje četiri različita trenutka.',
    },
    artEcoTown: {
      method: 'model',
      title: 'Eko-grad iz ptičje perspektive',
      activity: hr ? 'Ucrtaj park, zgrade i stazu. Označi gdje grad dobiva energiju.' : 'Ucrtaj park, zgrade i stazu. Označi gdje grad dobija energiju.',
      question: 'Kako će stanovnici stići do parka bez automobila?',
      example: 'Pješačka staza može povezati kuće i park. Znak sunca na krovu označava mjesto za solarne panele.',
    },
    artInitial: {
      method: 'pattern',
      title: 'Ukrasno početno slovo',
      activity: 'Nacrtaj veliko slovo. Ukrasi ga motivom sa stećka koji si uočio.',
      question: 'Kako se slovo i nakon ukrašavanja može pročitati?',
      example: 'Rozeta ili vitica prati dio slova. Osnovni obris ostaje otvoren tamo gdje je to potrebno za čitanje.',
    },
    artAvenue: {
      method: 'space',
      title: 'Drvored se sužava',
      activity: hr ? 'Dodaj stabla uz oba ruba puta. Prema daljini ih smanjuj.' : 'Dodaj stabla uz obje ivice puta. Prema daljini ih smanjuj.',
      question: hr ? 'Što se događa s razmacima između udaljenih stabala?' : 'Šta se događa s razmacima između udaljenih stabala?',
      example: 'Bliža stabla su viša i međusobno udaljenija na papiru. Njihovi vrhovi se prema daljini približavaju horizontu.',
    },
    artStone: {
      method: 'texture',
      title: 'Kameni luk i njegove linije',
      activity: 'Dovrši most. Rasporedi kamene blokove oko lučnog otvora.',
      question: 'Kako se razlikuju tragovi na kamenu i u vodi?',
      example: 'Rubovi kamenih blokova prate luk, a kraći vodoravni potezi prikazuju vodu. Otvor je dovoljno velik da se vidi rijeka.',
    },
    artHill: {
      method: 'space',
      title: 'Selo na brdu',
      activity: 'Smjesti niže kuće u prvi plan, a udaljene iznad njih.',
      question: 'Kako se vidi dubina i bez velikih razlika u veličini?',
      example: hr ? 'Kuće bliže promatraču nalaze se niže na papiru. Viši niz predstavlja udaljeni dio sela.' : 'Kuće bliže posmatraču nalaze se niže na papiru. Viši niz predstavlja udaljeni dio sela.',
    },
    artGallery4: {
      method: 'gallery',
      title: 'Kako se mijenjao moj rad',
      activity: 'Prikaži rad s početka i kraja godine. Izdvoji jedan napredak.',
      question: 'Koji detalj pokazuje da danas nešto radiš drugačije?',
      example: 'Na prvom crtežu kuće mogu biti u jednom redu, a na drugom raspoređene u više planova. Učenik objašnjava razliku.',
    },
    artTower: {
      method: 'stamp',
      title: hr ? 'Kula u visokoj tisku' : 'Kula u visokoj štampi',
      activity: 'Na lijevoj slici označi izdignute dijelove. Desno nacrtaj otisak.',
      question: hr ? 'Što na otisku ostaje u boji papira?' : 'Šta na otisku ostaje u boji papira?',
      example: 'Izdignuti dijelovi primaju boju. Udubljenja ostaju svijetla. Prozor na matrici i otisku mijenja stranu.',
    },
    artSign: {
      method: 'design',
      title: 'Znak za školsku radionicu',
      activity: 'Spoji dva oblika u zaštitni znak. Prikaži ga i na maloj kartici.',
      question: 'Koji dio znaka se vidi i kada ga umanjiš?',
      example: 'Krug kao sunce i otvorena knjiga mogu činiti jedan znak. U manjoj verziji ostaje prepoznatljiv njihov zajednički obris.',
    },
    artPostcard: {
      method: 'collage',
      title: 'Razglednica u mozaiku',
      activity: 'Komadićima papira oblikuj rijeku, obalu i prepoznatljiv vrh.',
      question: 'Gdje si promijenio smjer nizanja komadića?',
      example: 'Plavi komadi mogu pratiti zavoj rijeke, a zeleni obalu. Veći oblici planine ostaju vidljivi iz daljine.',
    },
    artReflection: {
      method: 'space',
      title: 'Grad i njegov odraz',
      activity: 'Dovrši grad pa ispod obale prikaži njegov odraz u vodi.',
      question: 'Kako si odredio mjesto odraza najviše zgrade?',
      example: 'Vrh zgrade i njegov odraz mogu biti jednako udaljeni od obale na suprotnim stranama. Talasi prekidaju pravilnost odraza.',
    },
    artJump: {
      method: 'motion',
      title: 'Skok u šest trenutaka',
      activity: 'Prikaži pripremu, odraz, let i doskok kroz šest malih slika.',
      question: 'U kojem kadru su stopala najdalje od tla?',
      example: hr ? 'Prvo se koljena savijaju, zatim se tijelo podiže i doskače. Ista linija tla omogućava usporedbu visine u svim kadrovima.' : 'Prvo se koljena savijaju, zatim se tijelo podiže i doskače. Ista linija tla omogućava poređenje visine u svim kadrovima.',
    },
    artRosette: {
      method: 'pattern',
      title: 'Od latice do rozete',
      activity: hr ? 'Promatraj rozetu na primjeru iz baštine. Dovrši kružni ritam.' : 'Posmatraj rozetu na primjeru iz baštine. Dovrši kružni ritam.',
      question: 'Kako si održao jednak razmak oko središta?',
      example: 'Isti oblik latice može se ponoviti u osam smjerova oko središta. Svaka latica polazi iz istog unutrašnjeg kruga.',
    },
    artBook: {
      method: 'design',
      title: 'Korice moje omiljene knjige',
      activity: 'Osmisli prednju i zadnju koricu. Poveži ih jednim motivom.',
      question: hr ? 'Kako će čitatelj razlikovati prednju od zadnje korice?' : 'Kako će čitalac razlikovati prednju od zadnje korice?',
      example: 'Naslov i ime autora mogu biti na desnoj korici, a kratka najava na lijevoj. Jedna linija prelazi preko hrpta.',
    },
    artRoom: {
      method: 'space',
      title: 'Soba i pogled kroz prozor',
      activity: 'Nacrtaj predmet ispred prozora i pejzaž iza stakla.',
      question: hr ? 'Što prozorski okvir zaklanja, a što se vidi kroz njega?' : 'Šta prozorski okvir zaklanja, a šta se vidi kroz njega?',
      example: 'Rub stola može zakloniti dio zida. Stablo izvan sobe vidljivo je samo unutar okvira prozora.',
    },
    artGrapes: {
      method: 'contrast',
      title: hr ? 'Grožđe i jesenski voćnjak' : 'Grožđe i jesenji voćnjak',
      activity: 'Naslikaj ljubičasto grožđe. Dodaj žute i srodne tonove lišća.',
      question: hr ? 'Što se mijenja kada uz ljubičastu postaviš žutu?' : 'Šta se mijenja kada uz ljubičastu postaviš žutu?',
      example: hr ? 'Žuti list ističe ljubičaste bobice. Prijelaz od žute do narančaste može povezati ostale listove.' : 'Žuti list ističe ljubičaste bobice. Prelaz od žute do narandžaste može povezati ostale listove.',
    },
    artDream: {
      method: 'story',
      title: 'San bez pravila',
      activity: 'Promijeni veličine i mjesta predmeta. Nacrtaj nemoguć prizor.',
      question: 'Koje pravilo stvarnog svijeta u tvom snu ne važi?',
      example: 'Mala kuća može ploviti na golemom listu iznad oblaka. Promjena veličine i položaja gradi neobičan prizor.',
    },
    artAirMountains: {
      method: 'tone',
      title: 'Hladni vrhovi u daljini',
      activity: 'Udaljene vrhove naslikaj svjetlije i hladnije od prednjih.',
      question: 'Gdje se vidi najviše oštrih detalja i zašto?',
      example: 'Bliska padina može imati oštre obrise i tople detalje. Udaljeni vrhovi su hladniji i slabije se razlikuju od neba.',
    },
    artAdventure: {
      method: 'story',
      title: 'Družina u prirodi',
      activity: 'Ispričaj pustolovinu u šest kadrova. Dodaj kratke oblačiće.',
      question: 'Koji bi kadar bilo najteže izostaviti iz priče?',
      example: hr ? 'Polazak, trag, prepreka, dogovor, prijelazak i povratak mogu činiti slijed. Oblačići ostavljaju mjesta za radnju.' : 'Polazak, trag, prepreka, dogovor, prelazak i povratak mogu činiti slijed. Oblačići ostavljaju mjesta za radnju.',
    },
    artDancer: {
      method: 'motion',
      title: 'Figura u pokretu',
      activity: 'Dovrši pozu i oblikuj je od meke mase. Označi oslonac.',
      question: 'Kako položaj ruku pomaže da prikažeš pokret?',
      example: 'Jedna noga može biti oslonac, druga podignuta, a ruke raširene. Nagib tijela prati smjer pokreta.',
    },
    artSeal: {
      method: 'design',
      title: hr ? 'Pečat našeg razreda' : 'Pečat našeg odjeljenja',
      activity: 'U krug smjesti grb razreda. Napravi pojednostavljen otisak.',
      question: 'Koji detalj nije potreban na malom pečatu?',
      example: 'Znak otvorene knjige može imati samo nekoliko jasnih linija. Sitni ukrasi izostaju na otisku, a znak se prepoznaje.',
    },
    artLetters: {
      method: 'marks',
      title: 'Slova koja se kreću',
      activity: hr ? 'Neka riječ VAL prati valovitu liniju. Dodaj još jednu riječ.' : 'Neka riječ TALAS prati valovitu liniju. Dodaj još jednu riječ.',
      question: 'Kako oblik slova može pokazati značenje riječi?',
      example: hr ? 'Slova riječi VAL mogu se dizati i spuštati. Riječ SKOK može imati jedno podignuto slovo i ostati čitljiva.' : 'Slova riječi TALAS mogu se dizati i spuštati. Riječ SKOK može imati jedno podignuto slovo i ostati čitljiva.',
    },
    artCentre: {
      method: 'model',
      title: 'Centar za sport i kulturu',
      activity: 'Uskladi dvoranu, pozornicu i park. Ucrtaj ulaze i tok kretanja.',
      question: hr ? 'Kako se posjetitelji mogu kretati između prostora?' : 'Kako se posjetioci mogu kretati između prostora?',
      example: 'Od zajedničkog ulaza dvije staze mogu voditi do dvorane i pozornice. Park ostaje povezan s obje cjeline.',
    },
    artMachine: {
      method: 'collage',
      title: hr ? 'Naprava koja ne postoji' : 'Mašina koja ne postoji',
      activity: 'Spoji oblike predmeta u asamblaž. Dodaj strelice za kretanje.',
      question: 'Kakvu novu ulogu ima predmet koji si dodao?',
      example: hr ? 'Poklopac može postati kotač, a komad kartona poluga. Spojeni predmeti čine izmišljenu napravu s objašnjivom funkcijom.' : 'Poklopac može postati točak, a komad kartona poluga. Spojeni predmeti čine izmišljenu mašinu s objašnjivom funkcijom.',
    },
    artFace: {
      method: 'pencil',
      title: 'Portret iz klupe',
      activity: hr ? 'Promatraj lice. Pomoćnim linijama odredi položaj očiju i nosa.' : 'Posmatraj lice. Pomoćnim linijama odredi položaj očiju i nosa.',
      question: 'Po kojem detalju se ovaj portret razlikuje od drugih?',
      example: hr ? 'Blagi nagib obrva, širina nosa ili oblik frizure razlikuju portrete. Pomoćne linije olakšavaju usporedbu s modelom.' : 'Blagi nagib obrva, širina nosa ili oblik frizure razlikuju portrete. Pomoćne linije olakšavaju poređenje s modelom.',
    },
    artStreetDepth: {
      method: 'space',
      title: hr ? 'Ulica i točka nedogleda' : 'Ulica i tačka nedogleda',
      activity: 'Produži rubove kuća prema nedogledu. Dodaj niz prozora.',
      question: hr ? 'Koji se rubovi prividno sastaju, a koji ostaju okomiti?' : 'Koje se ivice prividno sastaju, a koje ostaju uspravne?',
      example: hr ? 'Rubovi u smjeru dubine vode ka istoj točki na horizontu. Bočni rubovi vrata i prozora ostaju okomiti.' : 'Rubovi u smjeru dubine vode ka istoj tački na horizontu. Bočne ivice vrata i prozora ostaju uspravne.',
    },
    artGallery5: {
      method: 'gallery',
      title: 'Moj kustoski izbor',
      activity: hr ? 'Osmisli postavku tri rada. Označi put posjetitelja i nazive.' : 'Osmisli postavku tri rada. Označi put posjetioca i nazive.',
      question: hr ? 'Zašto bi posjetitelj prvo pogledao baš taj rad?' : 'Zašto bi posjetilac prvo pogledao baš taj rad?',
      example: 'Veliki rad može otvoriti izložbu. Dva manja vode prema završetku. Učenik obrazlaže redoslijed bojom, temom ili tehnikom.',
    },
    artTwoPrints: {
      method: 'stamp',
      title: 'Stari grad u dvije boje',
      activity: 'Razdvoji motiv na dvije matrice. Skiciraj zajednički otisak.',
      question: hr ? 'Što ti pomaže da se dvije boje na otisku poklope?' : 'Šta ti pomaže da se dvije boje na otisku poklope?',
      example: hr ? 'Prva matrica može nositi zidove, druga krovove. Oznake u kutovima pomažu pri slaganju slojeva na istom papiru.' : 'Prva matrica može nositi zidove, druga krovove. Oznake u uglovima pomažu pri slaganju slojeva na istom papiru.',
    },
    artBrand: {
      method: 'design',
      title: 'Jedan znak na dva formata',
      activity: 'Osmisli logotip. Primijeni ga na plakatu i na čestitki.',
      question: hr ? 'Što ostaje isto pri promjeni veličine i formata?' : 'Šta ostaje isto pri promjeni veličine i formata?',
      example: 'Na plakatu i čestitki mogu se ponoviti isti oblik i odnos boja. Tekst se prilagođava prostoru bez izobličenja znaka.',
    },
    artCosmos: {
      method: 'collage',
      title: 'Dubina svemira u kolažu',
      activity: 'Preklopi planete od papira i dodaj nacrtane tragove svjetlosti.',
      question: 'Kako se vidi koja je planeta ispred druge?',
      example: 'Rub veće planete zaklanja dio manje. Crtani tragovi svjetlosti povezuju papirne oblike s pozadinom.',
    },
    artRhythm: {
      method: 'motion',
      title: 'Kako izgleda muzika',
      activity: 'Pretvori ritam u putanju pa je oblikuj papirnom trakom.',
      question: 'Kako bi rukom pratio promjenu ritma u svom radu?',
      example: 'Široki lukovi mogu označavati sporiji dio, a zbijeni pregibi brži. Papirna traka mijenja i visinu i smjer.',
    },
    artWeave: {
      method: 'pattern',
      title: 'Od veza do šare na ćilimu',
      activity: 'Prenesi motiv veza na mrežu pa smisli rub za ćilim.',
      question: 'Kako od jednog motiva nastaje neprekinuta traka?',
      example: 'Učenik može ponavljati romb i okretati ga oko središta. Rub ponavlja dio motiva u pravilnim razmacima.',
    },
    artStageMask: {
      method: 'design',
      title: 'Maska koja mijenja izraz',
      activity: 'Razradi dvije verzije istog lika. Promijeni obrve, usta i boje.',
      question: hr ? 'Što se na maski može prepoznati iz posljednjeg reda?' : 'Šta se na maski može prepoznati iz posljednjeg reda?',
      example: 'Kose obrve i spušteni uglovi usta mogu promijeniti veselo lice u zabrinuto. Velike površine boje vide se iz daljine.',
    },
    artStage: {
      method: 'model',
      title: 'Šuma na školskoj pozornici',
      activity: 'Rasporedi kulise u tri plana. Ostavi prolaz za izvođače.',
      question: 'Koji dio scene je najbliži publici?',
      example: 'Nisko grmlje uz publiku, stabla sa strane i obrisi brda pozadi ostavljaju slobodan prolaz u sredini.',
    },
    artWater: {
      method: 'wash',
      title: 'Rijeka u prozirnim slojevima',
      activity: 'Oboji obale akvarelom. Sačuvaj svijetle odsjaje na vodi.',
      question: 'Gdje se prvi sloj boje vidi kroz drugi?',
      example: 'Svijetloplavi sloj može ostati vidljiv ispod prozirne zelene. Bijeli dijelovi papira služe kao odsjaj na vodi.',
    },
    artMill: {
      method: 'contrast',
      title: 'Stara vodenica u jesen',
      activity: hr ? 'Poveži jesenske boje obale. Istakni kotač vodenice kontrastom.' : 'Poveži jesenje boje obale. Istakni točak vodenice kontrastom.',
      question: 'Kako se glavni motiv izdvaja iz skladne pozadine?',
      example: hr ? 'Žuta i narančasta mogu povezati obalu. Plavi ili tamnosivi kotač privlači pažnju drugačijom bojom ili tonom.' : 'Žuta i narandžasta mogu povezati obalu. Plavi ili tamnosivi točak privlači pažnju drugačijom bojom ili tonom.',
    },
    artFruitPair: {
      method: 'mix',
      title: 'Voće na dvije pozadine',
      activity: 'Ponovi plod na dvije pozadine, srodnoj i suprotnoj po boji.',
      question: 'Na kojoj pozadini se plod jače ističe? Objasni.',
      example: hr ? 'Crvena jabuka se bojom više ističe uz zelenu nego uz crvenonarančastu pozadinu slične svjetline.' : 'Crvena jabuka se bojom više ističe uz zelenu nego uz crvenonarandžastu pozadinu slične svjetline.',
    },
    artIceFire: {
      method: 'contrast',
      title: 'Vatra i led u istom pejzažu',
      activity: 'Susret toplih i hladnih boja prikaži bez crne razdjelne linije.',
      question: 'Na kojem mjestu je kontrast temperature boje najjači?',
      example: hr ? 'Narančasti vrh plamena uz plavu ledenu plohu može označiti granicu. Boje same odvajaju dvije cjeline.' : 'Narandžasti vrh plamena uz plavu ledenu plohu može označiti granicu. Boje same odvajaju dvije cjeline.',
    },
    artWheel12: {
      method: 'mix',
      title: 'Krug boja kao cvijet',
      activity: 'Rasporedi tri osnovne, tri izvedene i šest međuboja u latice.',
      question: 'Koje dvije susjedne boje daju odabranu međuboju?',
      example: hr ? 'Osnovne boje zauzimaju svaku četvrtu laticu. Između žute i crvene je narančasta, a do nje žutonarančasta i crvenonarančasta.' : 'Osnovne boje zauzimaju svaku četvrtu laticu. Između žute i crvene je narandžasta, a do nje žutonarandžasta i crvenonarandžasta.',
    },
    artSunset: {
      method: 'paint',
      title: 'Zalazak u dvije vrste pastela',
      activity: hr ? 'Prikaži isti zalazak suhim i uljanim pastelom. Usporedi tragove.' : 'Prikaži isti zalazak suvim i uljanim pastelom. Uporedi tragove.',
      question: 'Koji je trag mekši, a koji pokriva više papira?',
      example: hr ? 'Na jednom prikazu mogu ostati zrnasti prijelazi, a na drugom gušći slojevi. Vrednuje se opažena razlika između tragova.' : 'Na jednom prikazu mogu ostati zrnasti prelazi, a na drugom gušći slojevi. Vrednuje se opažena razlika između tragova.',
    },
    artStillLife: {
      method: 'tone',
      title: 'Krčag i voće na svjetlu',
      activity: 'Odredi izvor svjetlosti. Sjenčenjem zaobli krčag i plodove.',
      question: 'U kojem smjeru padaju sjene na stolu?',
      example: 'Ako svjetlost dolazi slijeva, desna strana predmeta je tamnija. Bačene sjene na stolu pružaju se udesno.',
    },
    artNovel: {
      method: 'story',
      title: 'Od odlomka do strip-table',
      activity: hr ? 'Pretvori odlomak u šest kadrova. Smijeni krupni i opći plan.' : 'Pretvori odlomak u šest kadrova. Smijeni krupni i opšti plan.',
      question: 'Gdje približavanje lika mijenja doživljaj priče?',
      example: 'Širi prizor prikazuje mjesto, a krupni pogled na lice otkriva reakciju. Redoslijed se može pratiti i bez dugih opisa.',
    },
    artBirdMobile: {
      method: 'volume',
      title: 'Ptica u letu i ravnoteža',
      activity: 'Skiciraj pticu za mobil. Označi udubljenja i ispupčenja krila.',
      question: 'Gdje bi postavio oslonac da se krila uravnoteže?',
      example: 'Na savijenom krilu jedna strana je udubljena, druga ispupčena. Položaj oslonca učenik može ispitati na papirnom modelu.',
    },
  };
}

// Isti lokalizovani podaci služe za katalog, učenički predložak i smjernice za pregled.
type StudioSheet = Omit<Activity, 'method'> & {
  text: string;
  warmup: string;
  criterion: string;
  response: string;
  review: { title: string; text: string; show: string; print: string };
};

function prepare(hr: boolean) {
  const methods = techniques(hr);
  const data = activities(hr);
  const review = {
    title: 'Smjernice za pregled rada',
    text: 'Za učitelje i roditelje. Primjer pokazuje jedno od mogućih rješenja. Prihvatite i druge načine izražavanja.',
    show: 'Prikaži smjernice',
    print: hr ? 'Ispiši smjernice' : 'Štampaj smjernice',
  };
  const titles = {} as Record<ArtStudioId, StudioSheet>;
  const about = {} as Record<ArtStudioId, { age: string; text: string }>;
  const guides = {} as Record<ArtStudioId, SheetGuide>;
  for (const id of ART_STUDIO_IDS) {
    const grade = ART_STUDIO_GRADES[id][0];
    const age = grade + '. razred';
    const { method, title, activity, question, example } = data[id];
    const { name, warmup, criterion, learn, classroom } = methods[method];
    const early = grade <= 2;
    const text = name + '. ' + (early
      ? 'Na kraju pokaži svoj izbor na slici ili ga nacrtaj u donjem polju.'
      : 'Isprobaj ideju u malim poljima pa je razradi na velikoj površini.');
    const response = early
      ? 'Dijete može prstom pokazati detalj na radu ili odgovoriti crtežom. Prihvatite i drugačiju zamisao koja ispunjava zadatak.'
      : 'Učenik navodi konkretan detalj na radu i objašnjava kako je postigao željeni učinak. Prihvatiti i drugačija obrazložena rješenja.';
    titles[id] = { title, text, warmup, activity, question, criterion, example, response, review };
    about[id] = { age, text: name + ' za ' + age + '. ' + activity };
    const related = ART_STUDIO_IDS.filter(other => other !== id && data[other].method === method)
      .sort((a, b) => Math.abs(ART_STUDIO_GRADES[a][0] - grade) - Math.abs(ART_STUDIO_GRADES[b][0] - grade));
    guides[id] = {
      learn, classroom: classroom + ' ' + response + ' Za razgovor u paru prvo neka autor pokaže dio koji želi zadržati. Drugi učenik neka opiše što primjećuje i postavi jedno pitanje o postupku. Pri pregledu vrednujte način na koji je dijete riješilo likovni zadatak. Priloženi primjer samo je jedna od mogućnosti.',
      talk: [question], links: 'Likovna kultura, ' + age + '.', related: related.length ? related.slice(0, 2) : ['artColorWheel'],
    };
  }
  return { titles, about, guides };
}

export const artStudio = prepare(false);
export const artStudioHr = prepare(true);
