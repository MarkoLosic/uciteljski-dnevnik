import { SPORT_GRADES, SPORT_IDS, type SportId } from '../games/ids';
import type { SheetGuide } from './worksheetGuides/sr';

function exercises(hr: boolean) {
  return {
    arc: {
      name: 'Put lopte',
      warmup: 'Zaokruži put lopte koja se jednom odbije od poda.',
      criterion: hr ? 'Put B dodiruje pod jednom između početka i kraja. A je luk kroz zrak, a C je kotrljanje.' : 'Put B dodiruje pod jednom između početka i kraja. A je luk kroz vazduh, a C je kotrljanje.',
      learn: 'Razlikuje let, odbijanje i kotrljanje lopte prema njenom putu.',
      classroom: 'Pređite prstom preko putanja i zastanite na mjestu dodira s podom. Neka par objasni kako se mijenja smjer kretanja.',
    },
    signal: {
      name: 'Znakovi za igru',
      warmup: 'Zaokruži znak za stajanje. Pokaži čime čuješ zvižduk.',
      criterion: hr ? 'Podignuti dlan označava stajanje, a uho služi za slušanje. Oko prati vizualni znak.' : 'Podignuti dlan označava stajanje, a uho služi za slušanje. Oko prati vizuelni znak.',
      learn: hr ? 'Povezuje dogovoreni znak s radnjom i zna kada treba pričekati uputu.' : 'Povezuje dogovoreni znak s radnjom i zna kada treba sačekati uputstvo.',
      classroom: 'Pokažite znak i pustite djecu da opišu njegovo značenje. Za zvučni znak dogovorite i vidljiv znak koji mogu pratiti svi u grupi.',
    },
    pose: {
      name: 'Položaj tijela',
      warmup: 'Na kojoj slici su obje ruke raširene u stranu? Zaokruži je.',
      criterion: 'Na slici B. Na slici A ruke su podignute, a na slici C su spuštene.',
      learn: 'Uočava položaj ruku i tijela na slici i opisuje razlike između prikaza.',
      classroom: 'Neka dijete prati crtež pogledom od glave do stopala. Razgovarajte o položaju ruku na slici. Za odgovor su dovoljni crtež ili riječi.',
    },
    feet: {
      name: 'Tragovi stopala',
      warmup: 'Zaokruži obruče u kojima su po dva stopala.',
      criterion: 'U prvom i trećem obruču su po dva stopala. U drugom i četvrtom je po jedno.',
      learn: 'Razlikuje pojedinačni i dvostruki oslonac na osnovu otisaka.',
      classroom: 'Pokažite prvi obruč i pitajte koliko stopala ostavlja trag. Zatim prekrijte posljednji obruč i neka dijete predvidi nastavak niza.',
    },
    measure: {
      name: 'Mjerenje i bilježenje',
      warmup: 'Poveži sat, vagu i mjernu traku sa s, kg i cm.',
      criterion: 'Sat se povezuje sa sekundama (s), vaga s kilogramima (kg), a mjerna traka sa centimetrima (cm).',
      learn: 'Bira odgovarajuću jedinicu i čita jednostavan zapis mjerenja.',
      classroom: 'Pročitajte nazive i oznake naglas. Radite s izmišljenim podacima. Za pregled rada dovoljno je provjeriti izbor jedinice i način bilježenja.',
    },
    rows: {
      name: 'Raspored u prostoru',
      warmup: 'Svi gledaju prema vrhu lista. Gdje stoje jedan iza drugog?',
      criterion: hr ? 'U rasporedu B su jedan iza drugog u koloni. U rasporedu A su jedan pokraj drugoga u vrsti.' : 'U rasporedu B su jedan iza drugog u koloni. U rasporedu A su jedan pored drugog u vrsti.',
      learn: 'Čita raspored gledan odozgo i razlikuje vrstu i kolonu.',
      classroom: 'Svaki krug neka predstavlja jedno dijete. Koristite četiri papirića i na stolu promijenite njihov raspored bez dodavanja novih.',
    },
    gear: {
      name: 'Sportska oprema',
      warmup: 'Zaokruži obruč. Ispod vijače nacrtaj kratku crtu.',
      criterion: 'Obruč je lijevo, lopta u sredini, a vijača desno.',
      learn: 'Prepoznaje opremu po obliku i razlikuje rekvizit od mjesta izvođenja.',
      classroom: hr ? 'Na slici pronađite predmete koji imaju sličan obris. Pitajte što ih razlikuje i kako bi ih učenik prepoznao samo po crtežu.' : 'Na slici pronađite predmete koji imaju sličan obris. Pitajte šta ih razlikuje i kako bi ih učenik prepoznao samo po crtežu.',
    },
    route: {
      name: 'Čitanje staze',
      warmup: 'Prati strelice od zastavice. Zaokruži cilj A ili B.',
      criterion: 'Put od zastavice vodi desno, zatim gore pa opet desno do cilja A.',
      learn: 'Prati niz strelica, prepoznaje raskrsnicu i planira prolaz do cilja.',
      classroom: 'Pođite od zastavice. Jedno dijete opisuje smjer, a drugo prstom pokazuje gdje se nalazi nakon svakog skretanja.',
    },
    beat: {
      name: 'Ritam koraka',
      warmup: 'Dopuni posljednja dva znaka tako da se niz ponavlja.',
      criterion: 'Nedostaju strelica udesno i krug. Ponavlja se par koji čine strelica udesno i krug.',
      learn: 'Pronalazi dio niza koji se ponavlja i usklađuje oznake s redoslijedom pokreta.',
      classroom: 'Na svaki znak pokažite prstom u jednakim vremenskim razmacima. Dogovorite značenje kruga, na primjer predah u kretanju.',
    },
    target: {
      name: 'Preciznost',
      warmup: 'Prebroj pogotke unutar mete. Precrtaj promašaj.',
      criterion: 'Tri su pogotka unutar mete. Jedna oznaka desno izvan mete predstavlja promašaj.',
      learn: hr ? 'Razlikuje pokušaj od pogotka i bilježi koliko pokušaja ispunjava uvjet.' : 'Razlikuje pokušaj od pogotka i bilježi koliko pokušaja ispunjava uslov.',
      classroom: hr ? 'Prvo utvrdite što označava rub mete. Neka učenik broji svaku oznaku samo jednom i provjeri zbroj pogodaka i promašaja.' : 'Prvo utvrdite šta označava rub mete. Neka učenik broji svaku oznaku samo jednom i provjeri zbir pogodaka i promašaja.',
    },
    pace: {
      name: 'Brzina i vrijeme',
      warmup: hr ? 'Vrijeme je isto. Tko je prešao duži put, A ili B?' : 'Vrijeme je isto. Ko je prešao duži put, A ili B?',
      criterion: 'B je u istom vremenu stigao dalje od zajedničkog početka.',
      learn: hr ? 'Povezuje dužinu puta i trajanje. Uočava što mora ostati isto za usporedbu.' : 'Povezuje dužinu puta i trajanje. Uočava šta mora ostati isto za poređenje.',
      classroom: hr ? 'Pokažite zajednički početak i dva različita završetka. Pitajte zašto je važno znati da su se oba sudionika kretala jednako dugo.' : 'Pokažite zajednički početak i dva različita završetka. Pitajte zašto je važno znati da su se oba učesnika kretala jednako dugo.',
    },
    relay: {
      name: 'Štafeta',
      warmup: 'Zaokruži spojeve na kojima palica mijenja vlasnika.',
      criterion: 'Tri su spoja između četiri dionice. Na početku i na cilju nema predaje.',
      learn: 'Razlikuje broj dionica od broja predaja i prati uloge u ekipi.',
      classroom: 'Poredajte četiri kartice jednu uz drugu i neka učenik pokaže gdje jedna dionica završava, a sljedeća počinje.',
    },
    distance: {
      name: 'Dužina hica',
      warmup: 'Pročitaj skalu. Upiši koliko metara pokazuje svaka oznaka.',
      criterion: 'A označava 3 m, B označava 5 m, a C označava 8 m.',
      learn: hr ? 'Čita podjelu skale, navodi jedinicu i uspoređuje udaljenosti od zajedničkog početka.' : 'Čita podjelu skale, navodi jedinicu i poredi udaljenosti od zajedničkog početka.',
      classroom: hr ? 'Pođite od nule i provjerite koliko vrijedi jedan razmak. Pitajte kako se rezultat mijenja kad se oznaka pomakne za jedan razmak udesno.' : 'Pođite od nule i provjerite koliko vrijedi jedan razmak. Pitajte kako se rezultat mijenja kad se oznaka pomjeri za jedan razmak udesno.',
    },
    jump: {
      name: 'Pravac mjerenja',
      warmup: 'Uz strelice upiši V za visinu i D za dužinu.',
      criterion: hr ? 'Okomita strelica dobiva V. Vodoravna strelica dobiva D.' : 'Uspravna strelica dobija V. Vodoravna strelica dobija D.',
      learn: 'Razlikuje visinu i dužinu na shematskom prikazu skoka.',
      classroom: hr ? 'Usporedite dvije strelice polazeći od istog mjesta na papiru. Razgovarajte o tome gdje na prikazu treba gledati pri mjerenju.' : 'Poredite dvije strelice polazeći od istog mjesta na papiru. Razgovarajte o tome gdje na prikazu treba gledati pri mjerenju.',
    },
    chess: {
      name: 'Šahovska polja',
      warmup: 'Na maloj ploči označi a1 i d4. Koje su boje ta polja?',
      criterion: 'Donje lijevo polje a1 i gornje desno polje d4 su tamna.',
      learn: 'Čita slovo kolone i broj reda te određuje položaj i susjedna polja.',
      classroom: 'Položite list tako da je red s brojem jedan najbliži djetetu. Najprije pokažite slovo, zatim broj. Prstom pronađite presjek.',
    },
    net: {
      name: 'Teren i mreža',
      warmup: 'Zaokruži putanju koja prelazi iznad mreže.',
      criterion: 'Putanja A prelazi iznad mreže. B završava u mreži.',
      learn: 'Čita bočni prikaz mreže i povezuje ga s položajem lopte na terenu.',
      classroom: hr ? 'Označite vrh mreže pa pratite visinu svake putanje. Usporedite bočni prikaz i nacrt terena gledan odozgo.' : 'Označite vrh mreže pa pratite visinu svake putanje. Uporedite bočni prikaz i nacrt terena gledan odozgo.',
    },
    observe: {
      name: hr ? 'Promatranje prikaza' : 'Posmatranje prikaza',
      warmup: 'Ucrtaj red za čekanje izvan isprekidane granice prikaza.',
      criterion: 'Svi znakovi za učenike koji čekaju ostaju izvan isprekidane granice. Put do sprave ostaje slobodan.',
      learn: hr ? 'Razlikuje prostor izvođenja od mjesta za promatranje i opisuje redoslijed uočenih radnji.' : 'Razlikuje prostor izvođenja od mjesta za posmatranje i opisuje redoslijed uočenih radnji.',
      classroom: 'Prvo pročitajte plan odozgo. Za svaku osobu koja čeka neka učenik koristi jedan krug. Pitajte kako bi red mogao promijeniti položaj i dalje ostati izvan označenog prostora.',
    },
    mirror: {
      name: 'Ples u paru',
      warmup: 'Dopuni drugi red kao odraz u ogledalu. Zamijeni lijevo i desno.',
      criterion: 'Donji red ide lijevo, desno, desno, lijevo. Redoslijed polja ostaje isti, a svaka strelica mijenja smjer.',
      learn: hr ? 'Čita znakove za pokret iz kuta partnera koji stoji nasuprot.' : 'Čita znakove za pokret iz ugla partnera koji stoji nasuprot.',
      classroom: 'Postavite dva učenika licem u lice. Neka prstom pokažu svoju desnu stranu i opišu razliku prije nego što nacrtaju strelice.',
    },
    apparatus: {
      name: 'Oblici sprava',
      warmup: hr ? 'Označi spravu s dvije paralelne pritke i imenuj je.' : 'Označi spravu sa dvije paralelne pritke i imenuj je.',
      criterion: 'Na sredini je razboj s dvije paralelne pritke. Lijevo je vratilo, a desno su karike.',
      learn: 'Razlikuje sprave po broju i obliku dijelova koje vidi na prikazu.',
      classroom: hr ? 'Pokažite fotografiju ili skicu svake sprave iz pripreme. Zamolite učenike da pronađu dio koji bi im pomogao prepoznati spravu i iz drugog kuta.' : 'Pokažite fotografiju ili skicu svake sprave iz pripreme. Zamolite učenike da pronađu dio koji bi im pomogao prepoznati spravu i iz drugog ugla.',
    },
    pass: {
      name: 'Odluka prije dodavanja',
      warmup: hr ? 'A dodaje loptu. Tko ima slobodan put do A ako je X protivnik?' : 'A dodaje loptu. Ko ima slobodan put do A ako je X protivnik?',
      criterion: 'Igrač C. Protivnik X je na pravcu između A i B. Između A i C nema označenog protivnika.',
      learn: hr ? 'Promatra raspored igrača i prepoznaje slobodnu crtu dodavanja.' : 'Posmatra raspored igrača i prepoznaje slobodnu liniju dodavanja.',
      classroom: hr ? 'Neka jedno dijete papirnom oznakom prekrije X i pomakne ga na drugi pravac. Drugo dijete objašnjava kako to utječe na izbor igrača.' : 'Neka jedno dijete papirnom oznakom prekrije X i pomjeri ga na drugi pravac. Drugo dijete objašnjava kako to utiče na izbor igrača.',
    },
    scale: {
      name: 'Čitanje visine',
      warmup: 'Očitaj visinu letvice. Svaka mala podjela iznosi 5 cm.',
      criterion: 'Letvica je na 105 cm. Od 90 cm do nje su tri razmaka po 5 cm.',
      learn: 'Čita položaj na uspravnoj skali i razlikuje visinu od dužine.',
      classroom: 'Učenik neka pokaže označene vrijednosti i prebroji razmake. Na papiru mijenjajte položaj letvice i pitajte kako se mijenja očitana visina.',
    },
    map: {
      name: 'Karta poligona',
      warmup: 'Od A do B ucrtaj put kroz oba prolaza. Zaobiđi prepreke.',
      criterion: 'Put ide najprije kroz gornji, pa kroz donji prolaz. Ne siječe nijednu punu crtu.',
      learn: 'Čita plan prostora i bira put koji poštuje zadane granice.',
      classroom: hr ? 'Neka učenik prstom provjeri prelazi li njegov put preko neke prepreke. Zatražite da zatim isti put opiše drugom učeniku polazeći od cilja.' : 'Neka učenik prstom provjeri da li njegov put prelazi preko neke prepreke. Zatražite da zatim isti put opiše drugom učeniku polazeći od cilja.',
    },
    health: {
      name: hr ? 'Odluke tijekom igre' : 'Odluke tokom igre',
      warmup: hr ? 'Označi dvije korisne odluke kada tijekom igre osjetiš bol.' : 'Označi dvije korisne odluke kada tokom igre osjetiš bol.',
      criterion: hr ? 'Prva i treća odluka. Prekini igru i odmah obavijesti učitelja. Bol ne treba prešutjeti.' : 'Prva i treća odluka. Prekini igru i odmah obavijesti učitelja. Bol ne treba prećutati.',
      learn: 'Uči kako prepoznati kada treba prekinuti aktivnost i zatražiti pomoć odrasle osobe.',
      classroom: hr ? 'Neka učenik zamisli da prijatelj iz ekipe traži pomoć. Pitajte kome će se obratiti i kako će kratko opisati što se dogodilo.' : 'Neka učenik zamisli da drug iz ekipe traži pomoć. Pitajte kome će se obratiti i kako će kratko opisati šta se desilo.',
    },
  };
}

type Activity = {
  method: keyof ReturnType<typeof exercises>;
  title: string;
  activity: string;
  fields: [string, string, string]
    | 'pair' | 'trail' | 'park' | 'pins' | 'double' | 'gates' | 'hoops' | 'stop'
    | 'target' | 'cones' | 'eight' | 'goal' | 'team' | 'hall' | 'four' | 'relay'
    | 'board' | 'basket' | 'net' | 'zones' | 'lap' | 'bounce' | 'five';
  example: string;
  question: string;
  response: string;
};

function activities(hr: boolean): Record<SportId, Activity> {
  return {
    // 1. razred
    sportCatch: {
      method: 'arc', title: 'Lopta putuje u paru',
      activity: 'Dovrši put lopte do para. Nacrtaj gdje je hvata.',
      fields: 'pair',
      example: 'Put spaja dvije osobe. Kod druge osobe učenik crta loptu između dlanova.',
      question: hr ? 'Kako ćeš pokazati da si spreman za prijam lopte?' : 'Kako ćeš pokazati da si spreman za prijem lopte?',
      response: 'Prihvatiti pogled prema paru i pokazivanje otvorenih dlanova.',
    },
    sportSignals: {
      method: 'signal', title: 'Dan, noć i znak za igru',
      activity: 'Nacrtaj sunce za dan, mjesec za noć i znak za kraj.',
      fields: ['Dan', 'Noć', 'Kraj'],
      example: 'Sunce i mjesec označavaju dvije uloge. Za kraj vrijedi jasan znak koji svi prepoznaju.',
      question: hr ? 'Što radiš ako ne čuješ koji je znak dat?' : 'Šta radiš ako ne čuješ koji je znak dat?',
      response: 'Zastanem i pitam učitelja koji je znak dat.',
    },
    sportShapes: {
      method: 'pose', title: 'Oblici tijela na strunjači',
      activity: 'Poveži oblike iz prikaza učitelja s crtežima. Dopuni ih.',
      fields: ['Luk', hr ? 'Okomita crta' : 'Uspravna crta', 'Slovo T'],
      example: 'Dijete crta most kao luk, svijeću kao uspravnu crtu i vagu kao slovo T. Dovoljne su jednostavne skice.',
      question: 'Koji oblik te podsjeća na vagu? Pokaži ga na papiru.',
      response: 'Slovo T ili crtež koji prikazuje raširene ruke i ravnotežu.',
    },
    sportAnimals: {
      method: 'feet', title: 'Čiji je ovo korak?',
      activity: 'Nacrtaj tragove za tri životinje. Neka par pogodi čiji su.',
      fields: ['Mačka', 'Medvjed', 'Patka'],
      example: hr ? 'Prihvatiti tihe sitne tragove, široke otiske i tragove okrenute u stranu prema priči sa sata.' : 'Prihvatiti tihe sitne tragove, široke otiske i tragove okrenute u stranu prema priči s časa.',
      question: 'Koja životinja iz priče tiho hoda na prstima?',
      response: 'Mačka. Dijete može pokazati njene tragove.',
    },
    sportLine: {
      method: 'pose', title: 'Pratim usku stazu',
      activity: 'Prati crtu od zastavice do zvijezde bez izlaska sa staze.',
      fields: 'trail',
      example: 'Olovka ostaje između rubova staze kroz oba zavoja sve do zvijezde.',
      question: hr ? 'Što rade ruke na prikazu održavanja ravnoteže?' : 'Šta rade ruke na prikazu održavanja ravnoteže?',
      response: 'Na prikazu su ruke raširene u stranu.',
    },
    sportYard: {
      method: 'signal', title: 'Naše školsko dvorište',
      activity: 'Ucrtaj školicu lijevo, a mjesto za hvatalicu desno.',
      fields: 'park',
      example: 'Školica i prostor za hvatalicu su na suprotnim stranama nacrta, a prolaz ostaje slobodan.',
      question: 'Gdje se svi vraćate na znak učitelja?',
      response: 'Kod zastavice ili na drugo mjesto okupljanja koje odredi učitelj.',
    },
    sportGrow: {
      method: 'measure', title: 'Kako pratimo rast',
      activity: 'Nacrtaj čime mjerimo visinu, masu i vrijeme.',
      fields: ['Visina', 'Masa', 'Vrijeme'],
      example: hr ? 'Mjerna traka ili visinomjer, vaga i sat. Ne tražiti osobne rezultate učenika.' : 'Mjerna traka ili visinomjer, vaga i sat. Ne tražiti lične rezultate učenika.',
      question: hr ? 'Što možeš izmjeriti satom na igralištu?' : 'Šta možeš izmjeriti satom na igralištu?',
      response: 'Na primjer, koliko traje jedna igra.',
    },
    sportMat: {
      method: 'signal', title: 'Kada je strunjača slobodna',
      activity: hr ? 'Nacrtaj redom kako čekaš, dobivaš znak i odlaziš.' : 'Nacrtaj redom kako čekaš, dobijaš znak i odlaziš.',
      fields: ['Čekam', 'Znak učitelja', 'Odlazim'],
      example: 'Dijete čeka izvan staze. Učitelj daje znak kada je prostor slobodan. Poslije prikaza dijete odlazi dogovorenim putem.',
      question: hr ? 'Tko odlučuje kada je vrijeme za kolut?' : 'Ko odlučuje kada je vrijeme za kolut?',
      response: 'Učitelj. Zadatak na papiru ne uključuje izvođenje koluta.',
    },
    sportRoll: {
      method: 'arc', title: 'Kotrljaj prema čunju',
      activity: 'Povuci ravan put od lopte do srednjeg čunja.',
      fields: 'pins',
      example: 'Put završava kod drugog od tri čunja, između lijevog i desnog.',
      question: 'Kako se lopta kreće kada je kotrljamo?',
      response: 'Lopta se okreće i kreće po tlu.',
    },
    sportLineUp: {
      method: 'rows', title: 'Vrsta i kolona',
      activity: 'Nacrtaj četiri kruga u vrsti pa ista četiri u koloni.',
      fields: 'double',
      example: hr ? 'U prvom okviru su četiri kruga jedan pokraj drugoga. U drugom su četiri kruga jedan iza drugog.' : 'U prvom okviru su četiri kruga jedan pored drugog. U drugom su četiri kruga jedan iza drugog.',
      question: 'Koliko djece ostaje kad vrsta postane kolona?',
      response: hr ? 'Četvero. Promijenio se raspored.' : 'Četvoro. Promijenio se raspored.',
    },
    sportRope: {
      method: 'gear', title: 'Uže pravi krug',
      activity: 'Nacrtaj kratku vijaču i dugu vijaču za igru u troje.',
      fields: 'double',
      example: 'Jedno dijete drži oba kraja kratke vijače. Na drugoj slici po jedno dijete drži svaki kraj duge vijače, a treće je u sredini.',
      question: 'Koliko djece drži krajeve duge vijače u ovoj igri?',
      response: 'Dvoje, po jedno na svakom kraju.',
    },
    sportTunnel: {
      method: 'route', title: 'Kuda kroz tunel',
      activity: 'Povuci put kroz oba prolaza. Zaobiđi čunjeve.',
      fields: 'gates',
      example: hr ? 'Put ide između stupova oba prolaza i ne dodiruje čunjeve.' : 'Put ide između stubova oba prolaza i ne dodiruje čunjeve.',
      question: hr ? 'Što radiš ako netko još prolazi kroz tunel?' : 'Šta radiš ako neko još prolazi kroz tunel?',
      response: 'Čekam izvan ulaza dok prolaz ne bude slobodan i učitelj ne da znak.',
    },
    sportRibbon: {
      method: 'beat', title: 'Ples šarene trake',
      activity: 'Nacrtaj trag trake za svaki pokret iz plesa.',
      fields: ['Krug', hr ? 'Val' : 'Talas', 'Moja ideja'],
      example: 'Krug i valovita crta odgovaraju prvim dvama pokretima. Treći trag dijete samo bira.',
      question: 'Koji trag nastaje kada ruka opisuje krug?',
      response: 'Kružni trag. Dijete ga može pokazati prstom.',
    },
    sportJump: {
      method: 'feet', title: 'Odraz i doskok',
      activity: 'Nacrtaj po dva stopala na početku i na kraju skoka.',
      fields: 'double',
      example: 'U svakom okviru su dva stopala jedno uz drugo. Prvi par označava odraz, a drugi doskok.',
      question: hr ? 'Što znači riječ sunožno?' : 'Šta znači riječ sunožno?',
      response: hr ? 'Obje noge sudjeluju zajedno.' : 'Obje noge učestvuju zajedno.',
    },
    sportHoops: {
      method: 'feet', title: 'Iz obruča u obruč',
      activity: 'U obruče crtaj po jedan pa dva otiska naizmjenično.',
      fields: 'hoops',
      example: 'Slijeva nadesno u pet obruča ide jedan, dva, jedan, dva pa jedan otisak.',
      question: 'U kojem obruču vidiš dva otiska prvi put?',
      response: 'U drugom obruču od početka.',
    },
    sportStop: {
      method: 'signal', title: 'Trčanje na znak',
      activity: 'Od zastavice slijedi strelice. Kod dlana nacrtaj stopala.',
      fields: 'stop',
      example: 'Dijete prati oba skretanja i crta stopala uz znak dlana na kraju puta.',
      question: hr ? 'Koji zvuk na satu znači da svi staju?' : 'Koji zvuk na času znači da svi staju?',
      response: 'Prihvatiti zvuk dogovoren s učiteljem, na primjer jedan zvižduk.',
    },
    // 2. razred
    sportAim: {
      method: 'target', title: 'Pogodak ili daljina',
      activity: 'Označi jedan pogodak u metu i jedan pokušaj izvan nje.',
      fields: 'target',
      example: 'Jedan znak je unutar krugova mete, a drugi izvan vanjskog kruga.',
      question: hr ? 'Pogađa li najdalje bačena loptica uvijek metu?' : 'Da li najdalje bačena loptica uvijek pogađa metu?',
      response: 'Ne. Kod gađanja je važan položaj pogotka u odnosu na metu.',
    },
    sportDribble: {
      method: 'arc', title: 'Rukom ili nogom',
      activity: 'Nacrtaj put lopte kad je vodiš rukom i kad je vodiš nogom.',
      fields: 'double',
      example: 'U prvom okviru lopta se odbija od poda do ruke. U drugom se kreće uz stopalo po tlu.',
      question: 'Kome možeš dodati loptu u igri s ekipom?',
      response: hr ? 'Suigraču koji je spreman za prijam i ima slobodan prostor.' : 'Saigraču koji je spreman za prijem i ima slobodan prostor.',
    },
    sportRock: {
      method: 'pose', title: 'Kolijevka i svijeća',
      activity: 'Ucrtaj strelice za kretanje, a krug za mirovanje na prikazu.',
      fields: ['Povaljka', 'Kolut', 'Svijeća'],
      example: hr ? 'Povaljka dobiva strelice naprijed i nazad, kolut strelicu naprijed, a zadržana svijeća krug.' : 'Povaljka dobija strelice naprijed i nazad, kolut strelicu naprijed, a zadržana svijeća krug.',
      question: 'Koja slika prikazuje povratak u početni položaj ljuljanjem?',
      response: 'Povaljka ili kolijevka.',
    },
    sportStar: {
      method: 'pose', title: 'Most, vaga i zvijezda',
      activity: 'Nacrtaj po jedan simbol za svaki prikaz učitelja.',
      fields: ['Most', 'Vaga', 'Zvijezda'],
      example: 'Mogući simboli su luk, vodoravna crta i zvijezda. Učenik objašnjava vezu s prikazom.',
      question: 'U kojem prikazu se tijelo kreće u stranu?',
      response: 'U prikazu premeta strance, odnosno zvijezde.',
    },
    sportCross: {
      method: 'route', title: 'Prvi razredni kros',
      activity: 'Spoji zastavicu, drvo i klupu. Vrati se na početak.',
      fields: 'park',
      example: 'Put vodi redom od zastavice do drveta i klupe, pa nazad do zastavice.',
      question: hr ? 'Gdje je cilj ako utrka završava tamo gdje počinje?' : 'Gdje je cilj ako trka završava tamo gdje počinje?',
      response: 'Kod zastavice.',
    },
    sportTempo: {
      method: 'pace', title: 'Proljetni kros u parku',
      activity: 'Nacrtaj stazu između čunjeva. Oboji dio za hodanje.',
      fields: 'cones',
      example: 'Trag naizmjenično prolazi s različitih strana čunjeva. Jedan dio je jasno označen za hodanje.',
      question: 'Kako par zna gdje treba promijeniti tempo?',
      response: 'Po boji ili simbolu čije ste značenje dogovorili.',
    },
    sportPark: {
      method: 'signal', title: 'Dogovor za igru u parku',
      activity: 'Označi granicu igre, mjesto okupljanja i put do njega.',
      fields: 'park',
      example: 'Granica je zatvorena crta, mjesto okupljanja je vidljivo, a strelica vodi do njega.',
      question: hr ? 'Što radiš ako lopta napusti dogovoreni prostor?' : 'Šta radiš ako lopta napusti dogovoreni prostor?',
      response: 'Ostajem u dogovorenom prostoru i obavještavam učitelja.',
    },
    sportProps: {
      method: 'gear', title: 'Rekviziti na svom mjestu',
      activity: hr ? 'Nacrtaj kako ćeš složiti opremu nakon sata.' : 'Nacrtaj kako ćeš složiti opremu nakon časa.',
      fields: ['Obruči', 'Palice', 'Loptice'],
      example: 'Obruči su zajedno, palice na svom mjestu, a lopte u kutiji ili mreži. Prolaz je slobodan.',
      question: 'Kako ćeš provjeriti jesu li vraćene sve tri loptice?',
      response: hr ? 'Prebrojim ih i usporedim broj s tri.' : 'Prebrojim ih i uporedim broj s tri.',
    },
    sportTests: {
      method: 'measure', title: 'Osam stanica za mjerenje',
      activity: 'Označi prvih pet stanica kao završene. Ostale ostavi prazne.',
      fields: 'eight',
      example: 'Označena su polja od 1 do 5. Prazna ostaju 6, 7 i 8.',
      question: 'Koliko stanica još čeka našu zamišljenu ekipu?',
      response: 'Tri stanice. Osam manje pet je tri.',
    },
    sportFootball: {
      method: 'arc', title: 'Lopta na putu do gola',
      activity: 'Vodi loptu oko čunjeva pa povuci put šuta u gol.',
      fields: 'goal',
      example: hr ? 'Lopta prolazi naizmjenično oko čunjeva. Posljednja strelica vodi između vratnica.' : 'Lopta prolazi naizmjenično oko čunjeva. Posljednja strelica vodi između stativa.',
      question: hr ? 'Kojim dijelom tijela vodiš loptu u nogometu?' : 'Kojim dijelom tijela vodiš loptu u fudbalu?',
      response: 'Stopalom, uz kratke dodire lopte.',
    },
    sportHandball: {
      method: 'arc', title: 'Dodaj i primi u rukometu',
      activity: 'Crtom spoji igrače redom od A do B pa do C.',
      fields: 'team',
      example: 'Strelice idu od A do B i od B do C. B prvo prima pa dodaje loptu.',
      question: hr ? 'Tko je i primio i dodao loptu?' : 'Ko je i primio i dodao loptu?',
      response: 'Igrač B.',
    },
    sportLadder: {
      method: 'rows', title: 'Red ispred sprava',
      activity: 'Nacrtaj red za čekanje i označi jednu zauzetu spravu.',
      fields: 'hall',
      example: 'Red je izvan prostora sprava. Učenik označava jednu spravu kao zauzetu.',
      question: hr ? 'Tko ti daje znak za pristup ljestvama?' : 'Ko ti daje znak za pristup ljestvama?',
      response: 'Učitelj koji vodi aktivnost i nadgleda spravu.',
    },
    sportFolk: {
      method: 'beat', title: 'Koraci u kolu',
      activity: 'Nacrtaj dvije strelice desno pa dvije lijevo. Ponovi niz.',
      fields: 'eight',
      example: 'Desno, desno, lijevo, lijevo i isti niz još jednom.',
      question: 'Gdje završavaš ako su svi koraci jednaki?',
      response: 'Na početnom mjestu. Broj koraka u oba smjera je jednak.',
    },
    sportCourse: {
      method: 'route', title: 'Poligon u četiri slike',
      activity: 'Nacrtaj znakove za puzanje, prolaz, skok i ravnotežu.',
      fields: 'four',
      example: 'Na primjer, niska valovita crta, otvor, luk i ravna crta tim redom.',
      question: hr ? 'Što dolazi odmah nakon prolaza?' : 'Šta dolazi odmah nakon prolaza?',
      response: 'Skok je na trećem mjestu.',
    },
    sportLeap: {
      method: 'feet', title: 'Dva početka skoka',
      activity: 'Označi odraz iz mjesta i odraz nakon kratkog zaleta.',
      fields: 'double',
      example: hr ? 'Na prvom crtežu su stopala uz početnu crtu. Na drugom se vide i tragovi zaleta prije crte.' : 'Na prvom crtežu su stopala uz polaznu crtu. Na drugom se vide i tragovi zaleta prije crte.',
      question: 'Po čemu se dva crteža razlikuju?',
      response: 'Na drugom postoji niz koraka prije odraza.',
    },
    sportBalance: {
      method: 'pose', title: 'Na klupi i gredi',
      activity: 'Na stazi označi početak, sredinu i kraj različitim znacima.',
      fields: 'trail',
      example: 'Tri znaka prate redoslijed duž puta. Znak u sredini je između početka i kraja.',
      question: 'Kako možeš pratiti zadatak dok čekaš svoj red?',
      response: 'Izvan staze pratim prikaz učitelja i pokazujem znakove na listu.',
    },
    sportRelay: {
      method: 'relay', title: 'Predaja rekvizita',
      activity: 'Označi gdje svaki igrač predaje predmet sljedećem.',
      fields: 'relay',
      example: 'Označena su tri spoja između četiri dionice. Posljednji igrač prolazi kroz cilj.',
      question: 'Koliko je predaja potrebno za četiri igrača?',
      response: 'Tri predaje.',
    },
    // 3. razred
    sportTarget: {
      method: 'target', title: 'Daljina i preciznost',
      activity: hr ? 'Tri pogotka nose po 2 boda. Upiši bodove i zbroj.' : 'Tri pogotka nose po 2 boda. Upiši bodove i zbir.',
      fields: ['Prvi', 'Drugi', hr ? 'Treći i zbroj' : 'Treći i zbir'],
      example: hr ? 'Svaki od tri pogotka nosi 2 boda. Zbroj je 6 bodova.' : 'Svaki od tri pogotka nosi 2 boda. Zbir je 6 bodova.',
      question: 'Kako bi zapisao rezultat bacanja u daljinu?',
      response: 'Zapisuje se izmjerena udaljenost, na primjer 8 m.',
    },
    sportThrow: {
      method: 'distance', title: 'Tri pokušaja lopticom',
      activity: 'Zaokruži najduži hitac. Izračunaj razliku do najkraćeg.',
      fields: ['6 m', '9 m', '7 m'],
      example: 'Najduži hitac je 9 m, najkraći 6 m. Razlika je 3 m.',
      question: hr ? 'Što mijenjamo ako umjesto daljine pratimo preciznost?' : 'Šta mijenjamo ako umjesto daljine pratimo preciznost?',
      response: 'Bilježimo mjesto pogotka ili broj pogodaka u cilj.',
    },
    sportTwoJumps: {
      method: 'jump', title: 'Udalj ili uvis',
      activity: hr ? 'Za svaki skok označi strelicom što mjerimo.' : 'Za svaki skok označi strelicom šta mjerimo.',
      fields: 'double',
      example: hr ? 'Za skok udalj strelica je vodoravna. Za skok uvis je okomita.' : 'Za skok udalj strelica je vodoravna. Za skok uvis je uspravna.',
      question: 'Koji skok prepoznaješ po letvici?',
      response: 'Skok uvis.',
    },
    sportStart: {
      method: 'pace', title: 'Od starta do cilja na 30 metara',
      activity: 'Upiši oznake 0 m, 10 m, 20 m i 30 m duž staze.',
      fields: 'four',
      example: 'Oznake rastu slijeva nadesno za po 10 m. Početak je na 0 m, a cilj na 30 m.',
      question: 'Po čemu se razlikuju visoki i niski start na prikazu?',
      response: 'Kod niskog starta tijelo je bliže tlu i ruke se oslanjaju na podlogu.',
    },
    sportTeams: {
      method: 'relay', title: 'Svi imaju ulogu na turniru',
      activity: 'Rasporedi ekipe A, B i C da svaka igra sa svakom jednom.',
      fields: ['Prva igra', 'Druga igra', 'Treća igra'],
      example: 'Jedan raspored je A i B, A i C, B i C. Svaki par se pojavljuje jednom.',
      question: 'Kako treća ekipa može pomoći dok dvije igraju?',
      response: hr ? 'Može pratiti rezultat, najaviti sljedeći par ili bodriti obje ekipe.' : 'Može pratiti rezultat, najaviti naredni par ili bodriti obje ekipe.',
    },
    sportWheels: {
      method: 'signal', title: hr ? 'Reket, bicikl i romobil' : 'Reket, bicikl i trotinet',
      activity: 'Ucrtaj različite prostore za badminton i vožnju.',
      fields: 'park',
      example: 'Dva jasno označena prostora se ne preklapaju. Mjesto sastanka ostaje izvan obje staze.',
      question: hr ? 'Što stavljaš na glavu prije vožnje bicikla?' : 'Šta stavljaš na glavu prije vožnje bicikla?',
      response: 'Pravilno namještenu i zakopčanu biciklističku kacigu.',
    },
    sportStations: {
      method: 'route', title: 'Složi redoslijed poligona',
      activity: 'Označi puzanje prije skoka i ravnotežu poslije skoka.',
      fields: ['Puzanje', 'Skok', 'Ravnoteža'],
      example: 'Učenik prikazuje tri stanice tim redom brojevima ili skicama.',
      question: 'Gdje bi dodao promjenu smjera bez mijenjanja redoslijeda?',
      response: 'Na primjer, između skoka i ravnoteže. Prihvatiti i drugi jasan plan na papiru.',
    },
    sportChess: {
      method: 'chess', title: 'Šah na maloj ploči',
      activity: 'Kralj je na b2. Označi sva susjedna polja na praznoj ploči.',
      fields: 'board',
      example: 'Označena su a1, a2, a3, b1, b3, c1, c2 i c3. Nema drugih figura.',
      question: 'Koliko tih polja dijeli stranicu s poljem b2?',
      response: hr ? 'Četiri, a2, b1, b3 i c2. Preostala četiri dodiruju ga kutom.' : 'Četiri, a2, b1, b3 i c2. Preostala četiri dodiruju ga uglom.',
    },
    sportSupport: {
      method: 'pose', title: 'Oslonac, vis i upor',
      activity: 'Na prikazu učitelja uoči gdje su ruke u odnosu na tijelo.',
      fields: ['Vis', 'Upor', 'Razlika'],
      example: 'U visu tijelo visi ispod hvata. U uporu na prikazu ramena su iznad oslonca ruku. Učenici opisuju sliku.',
      question: hr ? 'Kome se javljaš ako primijetiš da se sprava pomiče?' : 'Kome se javljaš ako primijetiš da se sprava pomjera?',
      response: 'Učitelju. Držimo se dalje od sprave dok je odrasla osoba ne provjeri.',
    },
    sportProgress: {
      method: 'measure', title: 'Karton izmišljene ekipe',
      activity: 'Ekipa je pogodila cilj 3, zatim 5 puta. Prikaži crtama.',
      fields: ['Prvi dan', 'Drugi dan', 'Razlika'],
      example: 'Tri crte, pet crta i razlika od dva pogotka. Za oba dana vrijedi isti broj pokušaja.',
      question: hr ? 'Što mora ostati isto da usporedba bude poštena?' : 'Šta mora ostati isto da poređenje bude pošteno?',
      response: 'Broj pokušaja, cilj i udaljenost bacanja.',
    },
    sportDance: {
      method: 'beat', title: 'Kolo i ritam moga kraja',
      activity: 'Smisli četiri znaka za korake iz kola. Ponovi ih istim redom.',
      fields: 'eight',
      example: 'Polja od petog do osmog ponavljaju prva četiri. Učenik objašnjava značenje svakog znaka.',
      question: hr ? 'Što se ponavlja na petom mjestu?' : 'Šta se ponavlja na petom mjestu?',
      response: 'Znak za prvi korak u odabranom nizu.',
    },
    sportRolls: {
      method: 'pose', title: 'Kretanje i zadržani položaj',
      activity: 'Razvrstaj prikaze koluta, svijeće i vage prema kretanju.',
      fields: ['Kolut', 'Svijeća', 'Vaga'],
      example: 'Kolut uključuje kretanje. Svijeća i vaga mogu se prikazati kao zadržani položaji.',
      question: 'Kako strelicom razlikuješ kolut naprijed od koluta nazad?',
      response: 'Strelice su suprotno usmjerene u odnosu na isti početni položaj.',
    },
    sportBeam: {
      method: 'signal', title: 'Greda i sanduk u sali',
      activity: 'Na planu označi gredu slovom G, a sanduk slovom S.',
      fields: 'hall',
      example: hr ? 'G ide uz dugu usku spravu, a S uz širu pravokutnu spravu. Red za čekanje ostaje izvan obje.' : 'G ide uz dugu usku spravu, a S uz širu pravougaonu spravu. Red za čekanje ostaje izvan obje.',
      question: 'Na kojoj se spravi iz pripreme izvodi okret?',
      response: 'Na niskoj gredi.',
    },
    sportBasket: {
      method: 'arc', title: 'Od dodavanja do koša',
      activity: 'A dodaje B, B dodaje C, a C šutira. Ucrtaj strelice.',
      fields: 'basket',
      example: 'Strelice vode od A prema B, od B prema C i od C prema košu.',
      question: 'Koliko je dodavanja bilo prije šuta?',
      response: 'Dva dodavanja. Šut je završna radnja.',
    },
    sportVolley: {
      method: 'net', title: 'Servis preko mreže',
      activity: 'Nacrtaj put servisa iz A u teren B i povratak preko mreže.',
      fields: 'net',
      example: 'Prva strelica prelazi mrežu od A prema B. Druga vodi u suprotnom smjeru.',
      question: 'Čime možeš odbiti loptu u vježbi iz pripreme?',
      response: 'Prstima ili podlakticama, prema prikazu učitelja.',
    },
    sportTwoSports: {
      method: 'gear', title: hr ? 'Mali nogomet i odbojka' : 'Minifudbal i odbojka',
      activity: 'Pridruži gol, mrežu i vođenje nogom odgovarajućoj igri.',
      fields: ['Gol', 'Mreža između ekipa', 'Vođenje nogom'],
      example: hr ? 'Gol i vođenje nogom pripadaju malom nogometu, a mreža između ekipa odbojci.' : 'Gol i vođenje nogom pripadaju minifudbalu, a mreža između ekipa odbojci.',
      question: 'Gdje lopta treba preći preko mreže?',
      response: 'U odbojci.',
    },
    sportTwoGoals: {
      method: 'arc', title: 'Koš ili rukometni gol',
      activity: 'Nacrtaj završetak napada u košarci i u minirukometu.',
      fields: 'double',
      example: 'Prva putanja vodi prema obruču koša, druga prema otvoru rukometnog gola.',
      question: 'Koja dva zadatka s loptom imaju obje igre?',
      response: 'Na primjer, dodavanje i hvatanje lopte.',
    },
    sportPosture: {
      method: 'gear', title: 'Oprema za vježbe oblikovanja',
      activity: 'Za svaki rekvizit skiciraj njegov položaj na prikazu.',
      fields: ['Palica', 'Obruč', 'Vijača'],
      example: hr ? 'Provjeriti crteže prema prikazu na satu. Prihvatiti strelice koje označavaju smjer ili položaj rekvizita.' : 'Provjeriti crteže prema prikazu na času. Prihvatiti strelice koje označavaju smjer ili položaj rekvizita.',
      question: 'Kako izgleda palica kad je paralelna s podom?',
      response: 'Na skici sprijeda je vodoravna.',
    },
    // 4. razred
    sportRecord: {
      method: 'measure', title: hr ? 'Što pokazuje mjerenje' : 'Šta pokazuje mjerenje',
      activity: 'Upari 138 cm, 12 s i 4 pogotka s odgovarajućim podacima.',
      fields: ['Visina', 'Vrijeme', 'Preciznost'],
      example: 'Visina je 138 cm, vrijeme 12 s, a preciznost se ovdje prati brojem pogodaka, četiri od dogovorenog broja pokušaja.',
      question: 'Zašto nije dovoljno upisati samo broj 12?',
      response: hr ? 'Bez jedinice ne znamo što je mjereno. Ovdje je riječ o sekundama.' : 'Bez jedinice ne znamo šta je mjereno. Ovdje je riječ o sekundama.',
    },
    sportRange: {
      method: 'distance', title: 'Bacanje nakon zaleta',
      activity: 'Pretvori rezultate u centimetre pa pronađi najduži hitac.',
      fields: ['8 m', '7 m 90 cm', '8 m 20 cm'],
      example: 'Rezultati su 800 cm, 790 cm i 820 cm. Treći hitac je najduži.',
      question: 'Za koliko je treći hitac duži od prvog?',
      response: 'Za 20 cm.',
    },
    sportZone: {
      method: 'target', title: 'Gdje je pala loptica',
      activity: 'Zabilježi po dvije loptice u zoni A i tri u zoni B.',
      fields: 'zones',
      example: 'U zoni A su dvije oznake, u zoni B tri, a zona C ostaje prazna.',
      question: 'Ako A nosi 1 bod, a B 2 boda, koliko je to ukupno?',
      response: 'Dvije jedinice i tri dvojke daju ukupno 8 bodova.',
    },
    sportBar: {
      method: 'scale', title: 'Letvica i mjesto doskoka',
      activity: 'Upiši mjerenu veličinu i nacrtaj smjer mjerenja za oba skoka.',
      fields: 'double',
      example: 'Za skok uvis označiti visinu letvice, a za skok udalj vodoravnu udaljenost do traga doskoka.',
      question: hr ? 'Što bi na prikazu promijenio za viši skok uvis?' : 'Šta bi na prikazu promijenio za viši skok uvis?',
      response: 'Položaj letvice bio bi viši.',
    },
    sportSprint: {
      method: 'relay', title: 'Sprint na 40 m i štafeta',
      activity: hr ? 'Svaka dionica ima 40 m. Upiši zbroj nakon svake dionice.' : 'Svaka dionica ima 40 m. Upiši zbir nakon svake dionice.',
      fields: 'relay',
      example: 'Poslije dionica upisati 40 m, 80 m, 120 m i 160 m.',
      question: 'Koliko još nedostaje do 200 m na crtežu?',
      response: 'Još 40 m, odnosno jedna takva dionica.',
    },
    sportLap: {
      method: 'pace', title: 'Jedan krug od 400 metara',
      activity: hr ? 'Podijeli krug na četiri jednaka dijela. Upiši prijeđeni put.' : 'Podijeli krug na četiri jednaka dijela. Upiši pređeni put.',
      fields: 'lap',
      example: 'Četiri četvrtine završavaju na 100, 200, 300 i 400 m. Cilj se poklapa s početkom.',
      question: hr ? 'Na koliko metara je polovica kruga?' : 'Na koliko metara je polovina kruga?',
      response: 'Na 200 m.',
    },
    sportAssist: {
      method: 'observe', title: hr ? 'Tko pomaže na strunjači' : 'Ko pomaže na strunjači',
      activity: 'Na planu označi mjesto prikaza, mjesto čekanja i učitelja.',
      fields: 'hall',
      example: 'Prikaz je na strunjači, učitelj je uz mjesto prikaza, a djeca čekaju izvan prostora izvođenja.',
      question: hr ? 'Tko osigurava prikaz stava na rukama?' : 'Ko osigurava prikaz stava na šakama?',
      response: 'Učitelj ili stručna odrasla osoba koja vodi prikaz. Učenici rade samo na papiru.',
    },
    sportMeet: {
      method: 'target', title: 'Višeboj bez greške u zbiru',
      activity: hr ? 'Upiši bodove za tri discipline pa izračunaj zbroj.' : 'Upiši bodove za tri discipline pa izračunaj zbir.',
      fields: ['Skok 6', 'Bacanje 8', 'Trčanje 7'],
      example: hr ? 'Ekipa ukupno ima 21 bod. Učenik može potvrditi zbroj drugim redoslijedom zbrajanja.' : 'Ekipa ukupno ima 21 bod. Učenik može potvrditi zbir drugim redoslijedom sabiranja.',
      question: 'Koliko bodova nedostaje do 25?',
      response: 'Nedostaju četiri boda.',
    },
    sportHike: {
      method: 'map', title: 'Izlet s kartom u ruci',
      activity: 'Vodi grupu od klupe do drveta pa do zastavice. Dodaj legendu.',
      fields: 'park',
      example: 'Strelice vode redom od klupe prema drvetu pa do zastavice. U legendi su objašnjena barem dva simbola.',
      question: 'Kako svi u grupi mogu prepoznati dogovoreno mjesto susreta?',
      response: 'Isti znak na karti povezuje se s prepoznatljivim mjestom na terenu.',
    },
    sportPattern: {
      method: 'mirror', title: 'Ritam lopte i vijače',
      activity: 'Upiši L za loptu, V za vijaču. Ponovi niz L L V V dvaput.',
      fields: 'eight',
      example: 'U osam polja redom stoji L, L, V, V, L, L, V, V.',
      question: 'Na kojim mjestima počinje dio s vijačom?',
      response: 'Na trećem i sedmom mjestu.',
    },
    sportAgility: {
      method: 'map', title: 'Četiri stanice spretnosti',
      activity: 'Isplaniraj dva skretanja i označi mjesto ravnoteže.',
      fields: 'cones',
      example: 'Dvije promjene smjera su vidljive. Na slobodnom dijelu staze označeno je mjesto ravnoteže.',
      question: 'Kako označavaš smjer kojim se obilazi poligon?',
      response: 'Strelicama ili rednim brojevima stanica.',
    },
    sportRoutine: {
      method: 'observe', title: 'Sastav na niskoj gredi',
      activity: 'Označi početak, mjesto okreta i završni položaj na stazi.',
      fields: 'trail',
      example: 'Na stazi su tri prepoznatljiva znaka. Okret je između početka i završnog položaja.',
      question: 'Kako bi na crtežu razlikovao okret od mirovanja?',
      response: 'Na primjer, zakrivljenom strelicom za okret i krugom za mirovanje.',
    },
    sportFloor: {
      method: 'observe', title: 'Redoslijed sastava na tlu',
      activity: 'Zapiši skicom četiri dijela učiteljevog prikaza na tlu.',
      fields: 'four',
      example: 'Učenik bilježi viđeni redoslijed. Provjerite prepoznaje li u prikazu kretanje i položaj koji se zadržava.',
      question: 'Koji je dio prikaza bio miran?',
      response: 'Prihvatiti prikazanu vagu ili svijeću ako je položaj zadržan.',
    },
    sportVault: {
      method: 'observe', title: 'Dvije sprave, dva zadatka',
      activity: 'Opiši razliku između prikaza preskoka i vježbe na gredi.',
      fields: ['Sprava', 'Smjer kretanja', 'Razlika'],
      example: 'Prikaz preskoka vodi preko sprave, a prikaz ravnoteže duž uske grede. Učenici ostaju izvan prostora prikaza.',
      question: 'Koji zadatak traži praćenje duge uske površine?',
      response: 'Kretanje po gredi.',
    },
    sportHang: {
      method: 'apparatus', title: 'Ljestve, motka i konopac',
      activity: 'Skiciraj tri sprave po prikazu. Označi onu s prečkama.',
      fields: ['Ljestve', 'Motka', 'Konopac'],
      example: 'Ljestve imaju prečke. Motka je kruta, a konopac savitljiv. Zadatak je prepoznavanje sprava.',
      question: 'Kako razlikuješ motku od konopca na skici?',
      response: 'Motka zadržava ravan oblik, konopac može biti savijen.',
    },
    sportZigzag: {
      method: 'map', title: 'Cik-cak do gola',
      activity: 'Ucrtaj vođenje oko svakog čunja i označi mjesto za šut.',
      fields: 'goal',
      example: 'Putanja se smjenjuje s jedne i druge strane čunjeva. Mjesto za šut je poslije posljednjeg čunja.',
      question: 'Gdje završava put lopte kod uspješnog šuta?',
      response: hr ? 'Lopta prelazi gol crtu između vratnica i ispod prečke.' : 'Lopta prelazi gol liniju između stativa i ispod prečke.',
    },
    sportBounce: {
      method: 'pass', title: 'Dva načina dodavanja u košarci',
      activity: 'Poveži A i B direktno, a B i C preko označenog mjesta X.',
      fields: 'bounce',
      example: 'Prvi put je A prema B, a drugi B preko X prema C. X označava mjesto odbijanja od poda.',
      question: 'U kojem dodavanju lopta dodiruje pod?',
      response: 'U drugom, između B i C.',
    },
    sportSteps: {
      method: 'feet', title: 'Do koša u dva koraka',
      activity: 'Ucrtaj dva otiska između C i koša pa dodaj putanju šuta.',
      fields: 'basket',
      example: 'Otisci su uzastopni i vode prema košu. Zasebna strelica prikazuje let lopte prema obruču.',
      question: 'Kako razlikuješ put igrača od puta lopte na crtežu?',
      response: 'Put igrača označen je otiscima, a put lopte strelicom.',
    },
    sportService: {
      method: 'net', title: 'Mini-odbojka preko mreže',
      activity: 'Ucrtaj servis iz A u B. Označi mjesto prijema i povratnu loptu.',
      fields: 'net',
      example: hr ? 'Strelica polazi iza osnovne crte A. Prijam je u polju B. Povratna lopta prelazi mrežu prema A.' : 'Strelica polazi iza osnovne linije A. Prijem je u polju B. Povratna lopta prelazi mrežu prema A.',
      question: hr ? 'Koja crta odvaja polja na nacrtu?' : 'Koja linija odvaja polja na nacrtu?',
      response: hr ? 'Središnja crta ispod mreže.' : 'Središnja linija ispod mreže.',
    },
    sportPass: {
      method: 'pass', title: hr ? 'Rukometna akcija u trokutu' : 'Rukometna akcija u trouglu',
      activity: 'A dodaje C, C dodaje B, a B vraća A. Ucrtaj put lopte.',
      fields: 'team',
      example: hr ? 'Strelice čine zatvoreni trokut redom A, C, B, A.' : 'Strelice čine zatvoreni trougao redom A, C, B, A.',
      question: hr ? 'Tko prima drugo dodavanje?' : 'Ko prima drugo dodavanje?',
      response: 'Igrač B, poslije dodavanja igrača C.',
    },
    sportMix: {
      method: 'net', title: 'Tri igre i tri radnje',
      activity: 'Rasporedi šut rukom na gol, vođenje nogom i čekić.',
      fields: ['Rukomet', hr ? 'Nogomet' : 'Fudbal', 'Odbojka'],
      example: hr ? 'Rukometu pripada šut rukom na gol, nogometu vođenje nogom, a odbojci čekić.' : 'Rukometu pripada šut rukom na gol, fudbalu vođenje nogom, a odbojci čekić.',
      question: 'Koju radnju iz zadatka izvodiš podlakticama?',
      response: 'Odbijanje lopte podlakticama u odbojci zovemo čekić.',
    },
    sportDay: {
      method: 'health', title: 'Dan u pokretu',
      activity: 'Rasporedi pranje ruku, igru i spremanje opreme u svoj dan.',
      fields: ['Prije škole', 'U školi', 'Poslije igre'],
      example: 'Primjer je jutarnje pranje ruku, igra na odmoru i spremanje opreme poslije igre. Prihvatiti drugi smislen redoslijed.',
      question: hr ? 'Kako bi se podsjetio da promijeniš položaj tijekom učenja?' : 'Kako bi se podsjetio da promijeniš položaj tokom učenja?',
      response: 'Na primjer, nacrtati podsjetnik za kratku pauzu između zadataka.',
    },
    // 5. razred
    sportResults: {
      method: 'distance', title: 'Sudijski zapisnik bacanja',
      activity: 'Preračunaj rezultate u centimetre i odredi poredak.',
      fields: ['12 m 8 cm', '12 m 80 cm', '11 m 98 cm'],
      example: 'Rezultati su 1208 cm, 1280 cm i 1198 cm. Od najdužeg do najkraćeg idu drugi, prvi i treći pokušaj.',
      question: 'Kolika je razlika između dva najduža hica?',
      response: 'Razlika je 72 cm.',
    },
    sportBall: {
      method: 'target', title: hr ? 'Što je precizan pokušaj' : 'Šta je precizan pokušaj',
      activity: hr ? 'A vrijedi 3, B 2, C 1 bod. Ucrtaj A, B, B i C i zbroji.' : 'A vrijedi 3, B 2, C 1 bod. Ucrtaj A, B, B i C i saberi.',
      fields: 'zones',
      example: 'Jedna oznaka u A, dvije u B i jedna u C. Rezultat je 3 + 2 + 2 + 1, odnosno 8 bodova.',
      question: 'Mogu li četiri pogotka u B dati isti rezultat?',
      response: 'Da. Četiri pogotka po dva boda daju osam bodova.',
    },
    sportHeight: {
      method: 'scale', title: hr ? 'Skok uvis iz kuta promatrača' : 'Skok uvis iz ugla posmatrača',
      activity: 'Opiši položaj tijela prema letvici na dva prikaza učitelja.',
      fields: ['Makazice', 'Leđna tehnika', 'Razlika'],
      example: hr ? 'Kod makazica noge prelaze letvicu jedna za drugom. Kod leđne tehnike leđa su pri prelasku okrenuta prema letvici. Koristiti slike.' : 'Kod makazica noge prelaze letvicu jedna za drugom. Kod leđne tehnike leđa su pri prelasku okrenuta prema letvici. Koristiti slike.',
      question: hr ? 'Što mjeri sudija kod skoka uvis?' : 'Šta mjeri sudija kod skoka uvis?',
      response: 'Visinu uspješno preskočene letvice.',
    },
    sportLength: {
      method: 'scale', title: 'Čitanje zapisnika skokova',
      activity: 'U svako polje upiši razliku do 3 m u centimetrima.',
      fields: ['2 m 70 cm', '2 m 85 cm', '2 m 96 cm'],
      example: 'Do 300 cm nedostaje redom 30 cm, 15 cm i 4 cm.',
      question: 'Koji je od tri skoka udalj najbliži oznaci 3 m?',
      response: 'Treći skok, dužine 2 m 96 cm.',
    },
    sportLongRelay: {
      method: 'relay', title: 'Četiri puta po 50 metara',
      activity: 'Po 50 m za svakog trkača. Upiši ukupni put duž staze.',
      fields: 'relay',
      example: 'Na kraju svake dionice ukupni put redom iznosi 50 m, 100 m, 150 m i 200 m.',
      question: 'Koliko bi ovakvih štafeta ukupno iznosilo 600 m?',
      response: 'Tri štafete po 200 m.',
    },
    sportShortRelay: {
      method: 'pace', title: 'Štafeta i kros na karti',
      activity: 'Ucrtaj 4 dionice po 50 m i nastavak do oznake 250 m.',
      fields: 'five',
      example: 'Svako polje predstavlja 50 m. Četiri polja predstavljaju štafetu od 200 m, a peto nastavak do 250 m.',
      question: 'Koliko još takvih dionica treba od 250 m do 300 m?',
      response: 'Još jedna dionica od 50 m.',
    },
    sportFinal: {
      method: 'relay', title: 'Završni turnir četiri ekipe',
      activity: 'U svako kolo upiši dva para. Svako igra sa svakim jednom.',
      fields: ['Prvo kolo', 'Drugo kolo', 'Treće kolo'],
      example: 'Jedan raspored je AB i CD, zatim AC i BD, pa AD i BC. Nijedan par se ne ponavlja.',
      question: 'Koliko je susreta odigrano na cijelom turniru?',
      response: 'Šest susreta, po dva u svakom od tri kola.',
    },
    sportGrass: {
      method: 'map', title: 'Sportski dan na travi',
      activity: 'Smjesti poligon i teren za igru na kartu. Odvoji put povratka.',
      fields: 'park',
      example: 'Na karti su dvije odvojene cjeline i jasno označen povratak koji ne prolazi kroz teren za igru.',
      question: 'Koji znak u legendi označava mjesto dogovora?',
      response: 'Prihvatiti znak koji učenik dosljedno koristi na karti i u legendi.',
    },
    sportCompare: {
      method: 'measure', title: hr ? 'Usporedi svoje pokušaje' : 'Uporedi svoje pokušaje',
      activity: 'Tri serije po 8 pokušaja daju 4, 6 i 5 pogodaka. Upiši promašaje.',
      fields: ['Prva serija', 'Druga serija', 'Treća serija'],
      example: hr ? 'Broj promašaja je 4, 2 i 3. U svakoj seriji zbroj pogodaka i promašaja je osam.' : 'Broj promašaja je 4, 2 i 3. U svakoj seriji zbir pogodaka i promašaja je osam.',
      question: 'Kako bi opisao napredak od prve do treće serije?',
      response: 'U trećoj je jedan pogodak više nego u prvoj. Najviše pogodaka bilo je u drugoj seriji.',
    },
    sportChoreo: {
      method: 'mirror', title: 'Osam doba za našu grupu',
      activity: 'Označi četiri pokreta. U druga četiri polja obrni redoslijed.',
      fields: 'eight',
      example: 'Ako su prva četiri znaka A, B, C i D, slijede D, C, B i A. Prihvatiti druge znakove po istom pravilu.',
      question: 'Koja su dva susjedna polja sigurno jednaka?',
      response: 'Četvrto i peto polje.',
    },
    sportSequence: {
      method: 'observe', title: 'Bilješke sa prikaza na tlu',
      activity: 'Odaberi četiri prikazana elementa. Upiši znak za svaki.',
      fields: 'four',
      example: 'Provjeriti redoslijed na prikazu učitelja. Uz element koji zahtijeva pomoć učenik može dodati poseban znak.',
      question: 'Kako u zapisu označavaš element uz pomoć učitelja?',
      response: 'Na primjer, slovom P uz prikaz stava na rukama. Dovoljno je objasniti znak.',
    },
    sportCompareVault: {
      method: 'observe', title: 'Raznoška i zgrčka na slici',
      activity: hr ? 'Usporedi položaj nogu na dvije slike preskoka iz pripreme.' : 'Uporedi položaj nogu na dvije slike preskoka iz pripreme.',
      fields: ['Raznoška', 'Zgrčka', 'Razlika'],
      example: 'Na prikazu raznoške noge su razmaknute u stranu, a kod zgrčke savijene i privučene tijelu. Koristiti isključivo slike.',
      question: 'Kako bi prikazao raznošku jednostavnim znakom?',
      response: hr ? 'Na primjer, s dvije crte u obliku obrnutog slova V.' : 'Na primjer, sa dvije crte u obliku obrnutog slova V.',
    },
    sportObserve: {
      method: 'observe', title: 'Dvije stanice na prikazu',
      activity: 'Na nacrtu obilježi strunjaču, sanduk i prostor za gledaoce.',
      fields: 'hall',
      example: 'Strunjača je široka podloga, sanduk je nacrtan u slojevima, a gledaoci su izvan prostora obje stanice.',
      question: hr ? 'Tko odlučuje kada je sprava spremna za prikaz?' : 'Ko odlučuje kada je sprava spremna za prikaz?',
      response: 'Učitelj koji vodi aktivnost. Učenici analiziraju prikaz.',
    },
    sportApparatus: {
      method: 'apparatus', title: 'Prepoznaj gimnastičke sprave',
      activity: hr ? 'Skiciraj sprave po opisu učitelja. Usporedi dijelove za hvat.' : 'Skiciraj sprave po opisu učitelja. Uporedi dijelove za hvat.',
      fields: ['Vratilo', 'Razboj', 'Karike'],
      example: 'Na skici je jedna vodoravna pritka vratila, dvije paralelne pritke razboja i dva viseća prstena karika.',
      question: 'Po čemu se karike razlikuju od preostale dvije sprave?',
      response: 'Hvatišta karika su viseći prstenovi. Zadatak je samo prepoznavanje na slici.',
    },
    sportAttack: {
      method: 'pass', title: 'Zajednički plan napada',
      activity: 'Ucrtaj dodavanja A → B → C i novi položaj igrača A.',
      fields: 'team',
      example: 'Strelice za loptu su A prema B pa B prema C. Novu poziciju igrača A označiti na slobodnom mjestu.',
      question: hr ? 'Što je drugačije u završnici rukometa i košarke?' : 'Šta je drugačije u završnici rukometa i košarke?',
      response: 'U rukometu se šutira na gol, a u košarci na koš.',
    },
    sportCompareGames: {
      method: 'net', title: 'Kako lopta prelazi na drugu stranu',
      activity: hr ? 'Skiciraj servis u odbojci i dodavanje nogom u nogometu.' : 'Skiciraj servis u odbojci i dodavanje nogom u fudbalu.',
      fields: 'double',
      example: hr ? 'Prvi crtež prikazuje loptu koja prelazi mrežu. Drugi prikazuje dodavanje nogom do suigrača na terenu.' : 'Prvi crtež prikazuje loptu koja prelazi mrežu. Drugi prikazuje dodavanje nogom do saigrača na terenu.',
      question: 'U kojoj od ove dvije igre mreža razdvaja ekipe?',
      response: 'U odbojci.',
    },
    sportTiming: {
      method: 'pace', title: 'Vrijeme na poligonu',
      activity: hr ? 'Zbroji vremena. Zapiši zbroj u minutama i sekundama.' : 'Saberi vremena. Zapiši zbir u minutama i sekundama.',
      fields: ['18 s', '24 s', '23 s'],
      example: hr ? 'Zbroj je 65 sekundi, odnosno 1 minuta i 5 sekundi.' : 'Zbir je 65 sekundi, odnosno 1 minut i 5 sekundi.',
      question: hr ? 'Koliko bi iznosilo vrijeme s još 7 sekundi za prijelaze?' : 'Koliko bi iznosilo vrijeme s još 7 sekundi za prelaze?',
      response: hr ? 'Ukupno 72 sekunde, odnosno 1 minuta i 12 sekundi.' : 'Ukupno 72 sekunde, odnosno 1 minut i 12 sekundi.',
    },
    sportHelp: {
      method: 'health', title: 'Moje odluke na sportskom danu',
      activity: 'Za svaku situaciju napiši kako bi postupio.',
      fields: ['Žedan sam', 'Boli me noga', 'Nude mi cigaretu'],
      example: 'Voda za žeđ. Kod bola prekinuti igru i odmah reći učitelju. Ponudu cigarete odbiti i obratiti se odrasloj osobi od povjerenja.',
      question: hr ? 'Kako bi prijavio ozljedu kod cilja? Napiši jednu rečenicu.' : 'Kako bi prijavio povredu kod cilja? Napiši jednu rečenicu.',
      response: hr ? 'Na primjer, „Učitelju, kod cilja je pao igrač i treba mu pomoć.“ Dovoljno je reći što se dogodilo i gdje.' : 'Na primjer, „Učitelju, kod cilja je pao igrač i treba mu pomoć.“ Dovoljno je reći šta se dogodilo i gdje.',
    },
    sportBreath: {
      method: 'health', title: hr ? 'Srce i disanje tijekom igre' : 'Srce i disanje tokom igre',
      activity: hr ? 'Opiši disanje zamišljenog trkača prije, tijekom i poslije utrke.' : 'Opiši disanje zamišljenog trkača prije, tokom i poslije trke.',
      fields: ['U mirovanju', 'Dok trči', 'Nakon odmora'],
      example: hr ? 'U mirovanju disanje je obično mirnije. Pri trčanju se ubrzava i produbljuje. Nakon odmora postupno se smiruje.' : 'U mirovanju disanje je obično mirnije. Pri trčanju se ubrzava i produbljuje. Nakon odmora postepeno se smiruje.',
      question: hr ? 'Što ćeš učiniti ako se tijekom igre osjećaš loše?' : 'Šta ćeš uraditi ako se tokom igre osjećaš loše?',
      response: 'Prekidam aktivnost i odmah se obraćam učitelju. Za zadatak nije potrebno trčati ni mjeriti puls.',
    },
  };
}

type SportSheet = Activity & {
  text: string;
  warmup: string;
  decisions: string[];
  draw: boolean;
  criterion: string;
  review: { title: string; text: string; show: string; print: string };
};

function guideFor(task: Activity, grade: number, hr: boolean) {
  if (task.method === 'pose' || task.fields === 'hall' || task.method === 'apparatus' || task.method === 'observe') {
    return 'Pripremite slike ili skicu sprava i označite mjesto s kojeg se vidi prikaz. Učenik opisuje položaj ili redoslijed sa slike. Ako prikaz ima više dijelova, najprije pokažite svaki dio zasebno, zatim vratite cijelu sliku. Neka dijete uz svoj crtež pokaže detalj koji mu je pomogao pri prepoznavanju. List je za razgovor i bilježenje. Učenicima ne zadajte samostalno izvođenje gimnastičkih elemenata prema crtežu. Pri pregledu prihvatite i jednostavne oznake ako učenik može objasniti njihovo značenje.';
  }
  if (task.method === 'health') {
    return 'Pročitajte situaciju bez navođenja imena učenika iz razreda. Neka djeca zamisle da su na školskom igralištu i pokažu kome se mogu obratiti. U paru neka jedno dijete pročita naslov polja, a drugo predloži odgovor. Zamijenite uloge prije razgovora o zadnjem pitanju. Učenici mogu napisati jednu kratku rečenicu ili je izgovoriti. Za ovu vježbu ne trebaju iznositi podatke o vlastitom zdravlju. Provjerite može li dijete jasno opisati situaciju i prepoznati kada mu je potrebna pomoć odrasle osobe.';
  }
  if (grade <= 2) {
    return 'Pročitajte zadatke jedan po jedan. Neka dijete prvo pokaže gdje će početi i prstom prati crtež. Ako mu je lakše, ponudite papiriće koje može pomicati po listu prije nego što uzme olovku. U paru neka jedno dijete pokaže svoj znak, a drugo pokuša objasniti njegovo značenje. Zatim zamijenite uloge. Za posljednje pitanje prihvatite i usmeni odgovor ili crtež. Pri pregledu tražite vezu između odgovora i prikaza na papiru. Urednost crteža ne mijenja procjenu razumijevanja zadatka.';
  }
  const prompt = Array.isArray(task.fields)
    ? 'Pročitajte oznake polja „' + task.fields.join('“, „') + '“. Neka učenici odrede koji podatak ili crtež pripada svakom polju.'
    : 'Prvo pronađite početnu oznaku na nacrtu i provjerite kako se čitaju znakovi. Učenici mogu dodati kratku legendu uz svoj crtež.';
  return prompt + ' ' + (hr ? 'U paru usporedite rješenja.' : 'U paru uporedite rješenja.') +
    ' Jedno dijete neka objasni svoj postupak, a drugo neka na listu pokaže dio koji potvrđuje objašnjenje. Ako se odgovori razlikuju, vratite se na opis zadatka i provjerite ga korak po korak. Na kraju razgovarajte o posljednjem pitanju. Za provjeru razumijevanja promijenite jedan detalj iz primjera i pitajte kako bi se time promijenio odgovor. Neka učenici prvo obrazlože odluku, a tek zatim pogledaju smjernice.';
}

function prepare(hr: boolean) {
  const methods = exercises(hr);
  const data = activities(hr);
  const review = {
    title: 'Smjernice za pregled rada',
    text: 'Provjerite rješenja i prihvatite druge crteže ili odgovore koji ispunjavaju zadatak.',
    show: 'Prikaži smjernice',
    print: hr ? 'Ispiši smjernice' : 'Štampaj smjernice',
  };
  const titles = {} as Record<SportId, SportSheet>;
  const about = {} as Record<SportId, { age: string; text: string }>;
  const guides = {} as Record<SportId, SheetGuide>;
  for (const id of SPORT_IDS) {
    const grade = SPORT_GRADES[id][0];
    const age = grade + '. razred';
    const task = data[id];
    const { name, warmup, criterion, learn, classroom } = methods[task.method];
    const text = name + '. ' + (grade <= 2
      ? 'Odgovori crtežom ili pokaži svoj izbor na slici.'
      : 'Radi na papiru. U paru objasni kako si došao do odgovora.');
    const decisions = task.method === 'health'
      ? ['Prekidam igru.', hr ? 'Prešućujem bol.' : 'Prećutkujem bol.', 'Kažem učitelju.'] : [];
    const draw = grade <= 2 || id === 'sportPosture' || id === 'sportHang' || id === 'sportApparatus';
    titles[id] = { ...task, text, warmup, criterion, review, decisions, draw };
    about[id] = { age, text: name + ' za ' + age + '. ' + task.activity };
    const related = SPORT_IDS.filter(other => other !== id && data[other].method === task.method)
      .sort((a, b) => Math.abs(SPORT_GRADES[a][0] - grade) - Math.abs(SPORT_GRADES[b][0] - grade));
    guides[id] = {
      learn: (id === 'sportApparatus' ? 'Dodatna tema za peti razred. ' : '') + learn,
      classroom: classroom + ' ' + guideFor(task, grade, hr),
      talk: [task.question],
      links: (hr ? 'Tjelesna i zdravstvena kultura, ' : 'Fizičko i zdravstveno vaspitanje, ') + age + '.',
      related: related.length ? related.slice(0, 2) : ['sportStations', 'sportTeams'],
    };
  }
  return { titles, about, guides };
}

export const sport = prepare(false);
export const sportHr = prepare(true);
export const sportGuidesBs = Object.fromEntries(SPORT_IDS.map(id => [id, {
  ...sport.guides[id], links: 'Tjelesni i zdravstveni odgoj, ' + sport.about[id].age + '.',
}])) as Record<SportId, SheetGuide>;
