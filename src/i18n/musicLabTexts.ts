import { MUSIC_LAB_GRADES, MUSIC_LAB_IDS, type MusicLabId } from '../games/ids';
import type { SheetGuide } from './worksheetGuides/sr';

function techniques(hr: boolean) {
  return {
    beat: {
      name: 'Ravnomjeran puls',
      warmup: 'Kucaj četiri dobe. Ponovi ih bez ubrzavanja.',
      criterion: 'Čuju se četiri ravnomjerna udara. Puls ostaje isti i kad se vježba ponovi.',
      learn: 'Prati jednake vremenske razmake i razlikuje puls od ritma riječi.',
      classroom: 'Vodite dobe pokretom ruke. Neka jedan učenik nastavi kucati dok drugi izgovara riječi.',
    },
    voices: {
      name: 'Usklađivanje glasova',
      warmup: hr ? 'Zaokruži skupinu pjevača. Pokaži tko može pjevati solo.' : 'Zaokruži grupu pjevača. Pokaži ko može pjevati solo.',
      criterion: hr ? 'U sredini je skupina. Jedan pjevač lijevo može izvesti solo dionicu.' : 'U sredini je grupa. Jedan pjevač lijevo može izvesti solo dionicu.',
      learn: 'Razlikuje pojedinačnu dionicu i zajedničku izvedbu te prati znak za ulazak.',
      classroom: hr ? 'Izaberite kratak dio pjesme koju djeca poznaju. Najprije pjeva jedan glas, zatim se uključuje skupina.' : 'Izaberite kratak dio pjesme koju djeca poznaju. Najprije pjeva jedan glas, zatim se uključuje grupa.',
    },
    move: {
      name: hr ? 'Pokret uz glazbu' : 'Pokret uz muziku',
      warmup: 'Prati strelice rukom. Ponovi pokrete uz ravnomjeran puls.',
      criterion: 'Ruka ide desno, desno, lijevo, lijevo. Svaki pokret traje jednu dobu.',
      learn: 'Usklađuje promjene smjera sa zajedničkim pulsom i prati druge izvođače.',
      classroom: hr ? 'Pokrete najprije izvedite sjedeći. Dogovorite što označava promjenu smjera i ponovite uz primjer iz pripreme.' : 'Pokrete najprije izvedite sjedeći. Dogovorite šta označava promjenu smjera i ponovite uz primjer iz pripreme.',
    },
    pitch: {
      name: 'Visina glasa',
      warmup: 'Prati svaku crtu glasom. Zaokruži crtu koja ide naviše.',
      criterion: 'Prva crta ide naviše, druga ostaje na istoj visini, a treća se spušta.',
      learn: 'Povezuje smjer crte s promjenom visine glasa i prati zvuk pokretom.',
      classroom: 'Koristite glas u ugodnom rasponu. Neka dijete povuče prstom po crti i zatim ponovi pokret bez gledanja u papir.',
    },
    instruments: {
      name: 'Boja zvuka',
      warmup: hr ? 'Zaokruži što ima tipke. Pokaži kako sviraš ostala dva.' : 'Zaokruži šta ima tipke. Pokaži kako sviraš ostala dva.',
      criterion: hr ? 'Glasovir ima tipke. Gitara ima žice koje trzamo, a bubanj udaramo.' : 'Klavir ima tipke. Gitara ima žice koje trzamo, a bubanj udaramo.',
      learn: hr ? 'Razlikuje glazbala po načinu sviranja i povezuje zvuk s izvorom.' : 'Razlikuje instrumente po načinu sviranja i povezuje zvuk s izvorom.',
      classroom: hr ? 'Pokažite sviranje bez zvuka. U paru neka jedno dijete izvodi pokret, a drugo imenuje glazbalo i opisuje zvuk.' : 'Pokažite sviranje bez zvuka. U paru neka jedno dijete izvodi pokret, a drugo imenuje instrument i opisuje zvuk.',
    },
    speed: {
      name: 'Tempo',
      warmup: 'Svaki red traje jednako dugo. Zaokruži brži niz koraka.',
      criterion: 'Donji niz je brži. U jednakom vremenu ima dvostruko više koraka.',
      learn: 'Razlikuje tempo od jačine i prati koliko se pokreta smjesti u isto vrijeme.',
      classroom: 'Označite početak i kraj jednako dugih intervala. Neka učenici prvo prate jedan niz prstom, zatim drugi.',
    },
    volume: {
      name: 'Dinamika',
      warmup: 'Podvuci oznaku za tiho. Izvedi tri jačine istim tempom.',
      criterion: 'Podvučeno je p. Slijede mf za srednje glasno i f za glasno.',
      learn: 'Prepoznaje oznake za jačinu i mijenja zvuk zadržavajući jednak puls.',
      classroom: hr ? 'Jedna skupina neka ravnomjerno kuca prstom dok druga prati znakove za jačinu. Zatim zamijenite uloge.' : 'Jedna grupa neka ravnomjerno kuca prstom dok druga prati znakove za jačinu. Zatim zamijenite uloge.',
    },
    form: {
      name: 'Dijelovi cjeline',
      warmup: 'Jednakim oblicima daj isto slovo. Počni sa A.',
      criterion: hr ? 'Krug, trokut i ponovljeni krug nose oznake A, B, A.' : 'Krug, trougao i ponovljeni krug nose oznake A, B, A.',
      learn: 'Razlikuje ponavljanje od promjene i zapisuje redoslijed dijelova.',
      classroom: hr ? 'Dajte dvjema skupinama različite pokrete. Pokažite oblike redom, pa neka svaka skupina izvede svoj pokret kad vidi svoj znak.' : 'Dajte dvjema grupama različite pokrete. Pokažite oblike redom, pa neka svaka grupa izvede svoj pokret kad vidi svoj znak.',
    },
    meter: {
      name: 'Mjera i naglasak',
      warmup: 'Upiši po jednu crtu za svaku dobu. Zaokruži prvu.',
      criterion: hr ? 'Redom dvije, tri i četiri crte. U svakoj skupini zaokružena je prva.' : 'Redom dvije, tri i četiri crte. U svakoj grupi zaokružena je prva.',
      learn: 'Povezuje oznaku mjere s brojem četvrtinskih doba i mjestom naglaska.',
      classroom: hr ? 'Naglasite prvu dobu pokretom nadolje, ostale pratite manjim pokretima. Zadržite istu brzinu tijekom promjene mjere.' : 'Naglasite prvu dobu pokretom naniže, ostale pratite manjim pokretima. Zadržite istu brzinu tokom promjene mjere.',
    },
    staff: {
      name: 'Violinski ključ',
      warmup: hr ? 'Označi crte brojevima odozdo. Prijeđi preko sivog ključa.' : 'Označi linije brojevima odozdo. Pređi preko sivog ključa.',
      criterion: hr ? 'Najniža crta je prva, a najviša peta. Spirala obavija drugu crtu.' : 'Najniža linija je prva, a najviša peta. Spirala obavija drugu liniju.',
      learn: hr ? 'Razlikuje crte od praznina i povezuje mjesto ključa s tonom sol.' : 'Razlikuje linije od praznina i povezuje mjesto ključa s tonom sol.',
      classroom: hr ? 'Prvo prstom pronađite drugu crtu odozdo. Pratite oblik ključa na primjeru prije samostalnog crtanja.' : 'Prvo prstom pronađite drugu liniju odozdo. Pratite oblik ključa na primjeru prije samostalnog crtanja.',
    },
    five: {
      name: 'Pet tonova',
      warmup: hr ? 'Ispod svake note napiši njezin slog. Počni od do.' : 'Ispod svake note napiši njen slog. Počni od do.',
      criterion: hr ? 'Redom do, re, mi, fa, sol. Glave nota se izmjenjuju na crtama i u prazninama.' : 'Redom do, re, mi, fa, sol. Glave nota se smjenjuju na linijama i u prazninama.',
      learn: 'Prepoznaje položaje prvih pet tonova C-dura i imenuje ih solmizacijom.',
      classroom: hr ? 'Neka učenik pokaže svaku glavu note i odredi je li na crti ili u praznini. Zatim imenuje tonove i obrnutim redom.' : 'Neka učenik pokaže svaku glavu note i odredi je li na liniji ili u praznini. Zatim imenuje tonove i obrnutim redom.',
    },
    eight: {
      name: 'Tonovi C-dura',
      warmup: 'Ispod nota napiši slogove C-dur ljestvice.',
      criterion: 'Do, re, mi, fa, sol, la, si, do. Prvi i posljednji ton udaljeni su za oktavu.',
      learn: hr ? 'Povezuje stupanj ljestvice, naziv tona i položaj u violinskom ključu.' : 'Povezuje stepen ljestvice, naziv tona i položaj u violinskom ključu.',
      classroom: hr ? 'Pratite tonove odozdo prema gore. Neka par provjeri dvije note koje odaberete nasumično i pokaže ih na crtama.' : 'Pratite tonove odozdo prema gore. Neka par provjeri dvije note koje odaberete nasumično i pokaže ih na linijama.',
    },
    values: {
      name: 'Trajanje tona',
      warmup: hr ? 'Četvrtinka je jedna doba. Upiši trajanja prikazanih nota.' : 'Četvrtina je jedna doba. Upiši trajanja prikazanih nota.',
      criterion: hr ? 'Polovinka traje dvije dobe, četvrtinka jednu, a osminka pola dobe.' : 'Polovina traje dvije dobe, četvrtina jednu, a osmina pola dobe.',
      learn: hr ? 'Uspoređuje trajanja nota kada četvrtinka predstavlja jednu dobu.' : 'Poredi trajanja nota kada četvrtina predstavlja jednu dobu.',
      classroom: 'Kucajte dobe jednakom brzinom. Za svaku notu neka učenik rukom pokaže početak i trajanje zvuka.',
    },
    dot: {
      name: hr ? 'Točka uz notu' : 'Tačka uz notu',
      warmup: hr ? 'Četvrtinka je doba. Upiši trajanje svake note u dobama.' : 'Četvrtina je doba. Upiši trajanje svake note u dobama.',
      criterion: hr ? 'Četvrtinka traje jednu dobu, četvrtinka s točkom jednu i pol, a polovinka s točkom tri dobe.' : 'Četvrtina traje jednu dobu, četvrtina s tačkom jednu i po, a polovina s tačkom tri dobe.',
      learn: hr ? 'Računa koliko traje nota kada joj se doda polovica osnovne vrijednosti.' : 'Računa koliko traje nota kada joj se doda polovina osnovne vrijednosti.',
      classroom: hr ? 'Dijelite svaku dobu na dva jednaka dijela. Obilježite prvo osnovno trajanje pa zatim dio koji dodaje točka.' : 'Dijelite svaku dobu na dva jednaka dijela. Obilježite prvo osnovno trajanje pa zatim dio koji dodaje tačka.',
    },
    steps: {
      name: 'Korak i naglasak',
      warmup: 'Prati put prstom. Na svakom krugu zastani jednu dobu.',
      criterion: 'Učenik prelazi put slijeva nadesno i miruje na dva označena mjesta, po jednu dobu.',
      learn: 'Povezuje pokret, mirovanje i ravnomjeran puls uz odabranu izvedbu.',
      classroom: hr ? 'Dogovorite da se tijekom mirovanja puls i dalje broji. Neka učenik povede par i izabere novi smjer za povratak.' : 'Dogovorite da se tokom mirovanja puls i dalje broji. Neka učenik povede par i izabere novi smjer za povratak.',
    },
    parts: {
      name: 'Ulazak glasova',
      warmup: 'Brojevi su taktovi. Upiši u kojim taktovima pjevaju oba glasa.',
      criterion: 'Oba glasa izvode svoje dionice u trećem i četvrtom taktu. Prvi glas počinje dva takta ranije.',
      learn: 'Čita plan ulazaka i usklađuje vlastitu dionicu s drugom grupom.',
      classroom: hr ? 'Podijelite razred u dvije skupine. Prstom pratite taktove dok svaka skupina pjeva na jednom tonu kad vidi svoju traku.' : 'Podijelite razred u dvije grupe. Prstom pratite taktove dok svaka grupa pjeva na jednom tonu kad vidi svoju traku.',
    },
    families: {
      name: hr ? 'Skupine glazbala' : 'Grupe instrumenata',
      warmup: hr ? 'Upiši skupinu za svako glazbalo prema načinu sviranja.' : 'Upiši grupu za svaki instrument prema načinu sviranja.',
      criterion: hr ? 'Violina je gudačko glazbalo, truba je limeno puhačko glazbalo, a bubanj pripada udaraljkama.' : 'Violina je gudački instrument, truba je limeni duvački instrument, a bubanj pripada udaraljkama.',
      learn: hr ? 'Razvrstava glazbala prema načinu nastanka zvuka i prepoznaje njihovu ulogu u orkestru.' : 'Razvrstava instrumente prema načinu nastanka zvuka i prepoznaje njihovu ulogu u orkestru.',
      classroom: hr ? 'Opišite kako nastaje zvuk bez imenovanja glazbala. Učenici imenuju skupinu, pa u paru smišljaju još jedan primjer.' : 'Opišite kako nastaje zvuk bez imenovanja instrumenta. Učenici imenuju grupu, pa u paru smišljaju još jedan primjer.',
    },
    rondo: {
      name: 'Zvučni oblici',
      warmup: 'Oblike označi slovima od A nadalje. Isti oblik ima isto slovo.',
      criterion: 'Redom A, B, A, C, A. Prvi oblik javlja se tri puta, a ostali po jednom.',
      learn: 'Uočava povratak poznate cjeline i razlikuje dijelove koji joj prethode i slijede.',
      classroom: 'Svaki oblik povežite s drugim pokretom. Pratite niz, pa presložite znakove tako da dobijete novi oblik.',
    },
    accent: {
      name: 'Puls i naglasak',
      warmup: hr ? 'Istakni veće točke pljeskom. Odvoji skupine uspravnom crtom.' : 'Istakni veće tačke pljeskom. Odvoji grupe uspravnom crtom.',
      criterion: hr ? 'Istaknuta je prva i peta doba. Crta između četvrte i pete dobe odvaja dvije jednake skupine.' : 'Istaknuta je prva i peta doba. Crta između četvrte i pete dobe odvaja dvije jednake grupe.',
      learn: hr ? 'Razlikuje ravnomjeran puls od naglaska i raspoređuje dobe u skupine.' : 'Razlikuje ravnomjeran puls od naglaska i raspoređuje dobe u grupe.',
      classroom: hr ? 'Prva skupina održava puls, a druga pojačava samo naglašene dobe. Uloge se zatim mijenjaju.' : 'Prva grupa održava puls, a druga pojačava samo naglašene dobe. Uloge se zatim mijenjaju.',
    },
    speedChange: {
      name: 'Promjena tempa',
      warmup: hr ? 'Svaka točka je udar. Vrijeme teče udesno. Gdje ubrzavaš?' : 'Svaka tačka je udar. Vrijeme teče udesno. Gdje ubrzavaš?',
      criterion: 'U prvom redu razmaci se smanjuju pa se ubrzava. U drugom redu razmaci rastu i usporava se.',
      learn: 'Prati promjenu brzine prema razmacima između udara i odvaja je od promjene jačine.',
      classroom: hr ? 'Pomičite prst ujednačenom brzinom iznad reda. Učenik kuca svaki put kad prst dođe do točke.' : 'Pomičite prst ujednačenom brzinom iznad reda. Učenik kuca svaki put kad prst dođe do tačke.',
    },
    identify: {
      name: 'Čitanje nota',
      warmup: 'Imenuj tri izdvojene note slovima pa dodaj slogove.',
      criterion: hr ? 'E1 je mi na prvoj crti, H1 je si na trećoj, a G1 je sol na drugoj crti.' : 'E1 je mi na prvoj liniji, H1 je si na trećoj, a G1 je sol na drugoj liniji.',
      learn: 'Prepoznaje ton prema položaju u violinskom ključu bez oslanjanja na redoslijed ljestvice.',
      classroom: hr ? 'Izaberite jednu od tri note. Učenik neka odredi broj crte odozdo, zatim kaže slovo i slog.' : 'Izaberite jednu od tri note. Učenik neka odredi broj linije odozdo, zatim kaže slovo i slog.',
    },
  };
}

type Activity = {
  method: keyof ReturnType<typeof techniques>;
  title: string;
  activity: string;
  fields: [string, string, string] | ['draw', string, string, string] | 'score' | 'write' | 'staff';
  example: string;
  question: string;
  response: string;
};

function activities(hr: boolean): Record<MusicLabId, Activity> {
  return {
    // 1. razred
    musicLabPercussion: {
      method: 'beat', title: 'Čime pratiš brojalicu?',
      activity: 'Nacrtaj kako sviraš svaki od ova tri predmeta.',
      fields: ['Štapići', 'Zvečka', 'Triangl'],
      example: 'Štapići se dodiruju, zvečka se trese, a triangl se udara štapićem.',
      question: hr ? 'Što bi svirao dok skupina izgovara brojalicu? Pokaži.' : 'Šta bi svirao dok grupa izgovara brojalicu? Pokaži.',
      response: 'Učenik pokazuje jedan pokret u ritmu i na znak prestaje.',
    },
    musicLabConcert: {
      method: 'voices', title: 'Naš prvi koncert',
      activity: hr ? 'Nacrtaj tko nastupa u svakom dijelu koncerta.' : 'Nacrtaj ko nastupa u svakom dijelu koncerta.',
      fields: ['Pozdrav', 'Pjesma', 'Brojalica'],
      example: hr ? 'Jedno dijete pozdravlja, skupina pjeva, a svi zajedno izvode brojalicu.' : 'Jedno dijete pozdravlja, grupa pjeva, a svi zajedno izvode brojalicu.',
      question: 'Kako rukom pokazuješ kraj nastupa?',
      response: hr ? 'Prihvatiti dogovoreni znak na koji se cijela skupina zaustavi.' : 'Prihvatiti dogovoreni znak na koji se cijela grupa zaustavi.',
    },
    musicLabCircle: {
      method: 'move', title: 'Igra u krugu',
      activity: 'Nacrtaj put oko kruga, mjesto odmora i povratak.',
      fields: ['Kreni', 'Stani', 'Vrati se'],
      example: 'Strelica uz krug, znak za stajanje i strelica do početnog mjesta.',
      question: 'Pokaži pokret koji možeš izvesti i sjedeći.',
      response: 'Ruke se mogu kretati u krug dok traje pjevanje.',
    },
    musicLabShaker: {
      method: 'beat', title: 'Mala radionica zvuka',
      activity: 'Nacrtaj svoja tri izvora zvuka. Isprobaj svaki.',
      fields: ['Dlanovi', 'Koljena', 'Zvečka'],
      example: 'Pljesak, lagano tapkanje po koljenima i tresenje zatvorene zvečke.',
      question: 'Koji zvuk možeš napraviti bez predmeta?',
      response: 'Pljesak ili tapkanje po koljenima. Zvečku unaprijed zatvara odrasla osoba.',
    },
    musicLabStars: {
      method: 'pitch', title: 'Zvijezda prati glas',
      activity: 'Slušaj tri tona. Nacrtaj zvijezdu na visini svakog tona.',
      fields: ['Početak', 'Sredina', 'Kraj'],
      example: 'Otpjevajte tri kratka tona različite visine. Pratite odnos visina na crtežu.',
      question: 'Pokaži rukom gdje je zvijezda bila najviše.',
      response: 'Najviši položaj ruke odgovara najvišem tonu iz primjera.',
    },
    musicLabSchoolSong: {
      method: 'voices', title: 'Zapjevajmo u školi',
      activity: 'Nacrtaj po jedan znak za naše pjevanje.',
      fields: ['Udah', 'Pjevamo', 'Tišina'],
      example: 'Otvoren dlan za udah, pokret ruke za pjevanje i zatvoren dlan za kraj.',
      question: 'Kada treba da udahnemo da bismo počeli zajedno?',
      response: 'Zajedno udahnemo neposredno prije prvog tona.',
    },
    musicLabCounting: {
      method: 'beat', title: 'Brojalica i koraci',
      activity: 'Nacrtaj po jedan kružić za svaki slog. Pljesni slogove.',
      fields: ['Miš', 'Maca', 'Jagoda'],
      example: 'Miš ima jedan slog, ma-ca dva, a ja-go-da tri.',
      question: 'Uz koju riječ pljesneš najviše puta?',
      response: 'Uz riječ jagoda čuju se tri pljeska.',
    },
    musicLabTimbre: {
      method: 'instruments', title: hr ? 'Pogodi tko svira' : 'Pogodi ko svira',
      activity: 'Nacrtaj dio koji dodiruješ dok sviraš.',
      fields: [hr ? 'Glasovir' : 'Klavir', 'Gitara', 'Bubanj'],
      example: 'Tipka, žica i opna. Pokažite pokrete sviranja i oponašajte zvuk.',
      question: hr ? 'Koje od ovih glazbala možeš lupkati dlanom?' : 'Koji od ovih instrumenata možeš lupkati dlanom?',
      response: 'Bubanj. Učenik može odgovoriti pokretom.',
    },
    musicLabAutumn: {
      method: 'pitch', title: 'Jesen u krošnjama',
      activity: 'Nacrtaj izvor svakog zvuka pa ga oponašaj glasom.',
      fields: ['Lišće', 'Vjetar', 'Kiša'],
      example: 'Šuštanje lišća, zavijanje vjetra i kratko kapanje kiše.',
      question: 'Koji zvuk možeš zadržati dok lagano izdišeš?',
      response: 'Na primjer, dugo i tiho šuštanje na jednom izdahu.',
    },
    musicLabCharacters: {
      method: 'speed', title: 'Kako se kreću životinje?',
      activity: 'Poslušaj dva primjera. Nacrtaj korake i izaberi životinju.',
      fields: ['Prvi primjer', 'Drugi primjer', 'Moj izbor'],
      example: 'Za jednako vrijeme u bržem primjeru ima više koraka. Dijete crta životinju koja mu odgovara.',
      question: 'Pokaži lice životinje dok slušaš svoj primjer.',
      response: 'Prihvatiti izraz koji dijete povezuje sa zvukom, npr. osmijeh uz živahnu igru.',
    },
    musicLabHappy: {
      method: 'move', title: 'Kad se radost čuje',
      activity: 'Smisli pokret za svaki dio tijela. Nacrtaj ga i pokaži.',
      fields: ['Ruke', 'Ramena', 'Stopala'],
      example: 'Pljesak, podizanje ramena i tapkanje stopalom prate pjevanje.',
      question: hr ? 'Koji pokret može cijela skupina ponoviti za tobom?' : 'Koji pokret može cijela grupa ponoviti za tobom?',
      response: hr ? 'Dijete pokazuje pokret, skupina ga ponavlja u istom tempu.' : 'Dijete pokazuje pokret, grupa ga ponavlja u istom tempu.',
    },
    musicLabWinter: {
      method: 'speed', title: 'Pahulje i zvončići',
      activity: 'Nacrtaj kako se zimi krećeš uz pjesmu.',
      fields: ['Po snijegu', 'Na sankama', 'Na odmoru'],
      example: 'Sitni tragovi, duga staza i znak za mirovanje. Izvedite pokrete uz pjesmu.',
      question: 'Kako bi rukom pokazao da pjesma usporava?',
      response: 'Pokreti se ponavljaju u sve većim vremenskim razmacima.',
    },
    musicLabSounds: {
      method: 'pitch', title: 'Zvukovi oko nas',
      activity: 'Nacrtaj po dva zvuka koji se razlikuju.',
      fields: ['Visok i nizak', 'Tih i glasan', 'Dug i kratak'],
      example: 'Na primjer, ptica i krava, šapat i pljesak, zujanje i kap vode.',
      question: 'Pokaži kako isti zvuk može biti tih pa glasan.',
      response: 'Dijete mijenja jačinu istog zvuka, na primjer pljeska.',
    },
    // 2. razred
    musicLabQuizTwo: {
      method: 'instruments', title: 'Kviz pred koncert',
      activity: hr ? 'Upiši ili nacrtaj tko će izvesti svaku ulogu.' : 'Upiši ili nacrtaj ko će izvesti svaku ulogu.',
      fields: ['Drži puls', 'Pjeva', hr ? 'Vodi skupinu' : 'Vodi grupu'],
      example: hr ? 'Jedna skupina tiho tapka, druga pjeva, a jedan učenik daje znak za početak i kraj.' : 'Jedna grupa tiho tapka, druga pjeva, a jedan učenik daje znak za početak i kraj.',
      question: hr ? 'Kako će skupina čuti pjevače dok svira?' : 'Kako će grupa čuti pjevače dok svira?',
      response: 'Pratnja ostaje dovoljno tiha da se riječi jasno čuju.',
    },
    musicLabPulse: {
      method: 'beat', title: 'Slogovi uz ravnomjeran puls',
      activity: hr ? 'Za svaku riječ nacrtaj slogove kao točke iznad jedne crte.' : 'Za svaku riječ nacrtaj slogove kao tačke iznad jedne crte.',
      fields: ['Sat', 'Zvono', 'Užina'],
      example: hr ? 'Iznad svake crte stoji redom jedna, dvije i tri točke. Svaku riječ smjestiti u jednu dobu.' : 'Iznad svake crte stoji redom jedna, dvije i tri tačke. Svaku riječ smjestiti u jednu dobu.',
      question: hr ? 'Što ostaje jednako dok se broj slogova mijenja?' : 'Šta ostaje jednako dok se broj slogova mijenja?',
      response: 'Trajanje dobe ostaje jednako. Slogove izgovaramo gušće ili rjeđe.',
    },
    musicLabWorkshop: {
      method: 'instruments', title: 'Zvečka ili štapići',
      activity: hr ? 'Nacrtaj što ti treba za zvečku i kako je koristiš.' : 'Nacrtaj šta ti treba za zvečku i kako je koristiš.',
      fields: ['Posuda', 'Punjenje', 'Pokret'],
      example: 'Mala posuda, zrna i pokret tresenja. Odrasla osoba učvršćuje poklopac prije upotrebe.',
      question: 'Kako bi štapićima odgovorio na dva zvuka zvečke?',
      response: 'Dva lagana udarca u jednakom razmaku kao kod zvečke.',
    },
    musicLabForte: {
      method: 'volume', title: 'Ista brzina, različita jačina',
      activity: 'Za svaku oznaku nacrtaj znak rukom i izvedi četiri pljeska.',
      fields: ['p', 'f', 'p'],
      example: 'Mali pokret, veliki pokret, pa mali pokret. Sva tri puta čuju se četiri ravnomjerna pljeska.',
      question: 'Znači li forte da treba ubrzati? Objasni.',
      response: 'Forte znači glasno. Brzina može ostati ista.',
    },
    musicLabTempo: {
      method: 'speed', title: 'Tri brzine jedne igre',
      activity: 'Crtaj tragove koraka u jednakom vremenu za svaki tempo.',
      fields: ['Sporo', 'Umjereno', 'Brzo'],
      example: 'Na primjer, dva, četiri pa šest tragova u jednako dugim intervalima.',
      question: 'Možeš li napraviti brze i tihe korake? Pokaži.',
      response: hr ? 'Da. Dijete brzo i lagano dodiruje pod ili prstima dodiruje stol.' : 'Da. Dijete brzo i lagano dodiruje pod ili prstima dodiruje sto.',
    },
    musicLabCups: {
      method: 'beat', title: 'Razgovor dlanova i čaša',
      activity: 'Nacrtaj znakove za kratki razgovor pa ga izvedi u paru.',
      fields: ['Pitam dlanom', 'Čekam', 'Odgovara čaša'],
      example: 'Dva pljeska, kratka tišina pa dva lagana dodira plastičnom čašom o podlogu.',
      question: hr ? 'Što pomaže da se pitanje i odgovor jasno čuju?' : 'Šta pomaže da se pitanje i odgovor jasno čuju?',
      response: hr ? 'Učenici se izmjenjuju i slušaju kraj pitanja prije odgovora.' : 'Učenici se smjenjuju i slušaju kraj pitanja prije odgovora.',
    },
    musicLabStory: {
      method: 'pitch', title: 'Priča o kišnoj kapi',
      activity: 'Nacrtaj zvučni trag pa ga izvedi glasom i dlanovima.',
      fields: ['Kap pada', 'Kiša jača', 'Sunce izlazi'],
      example: hr ? 'Glas klizi nadolje, tapkanje postaje glasnije, a kraj može biti miran i tih.' : 'Glas klizi naniže, tapkanje postaje glasnije, a kraj može biti miran i tih.',
      question: 'Koji znak bi pokazao da kiša prestaje?',
      response: hr ? 'Sve sitnije točke do praznog prostora ili drugi jasan znak za tišinu.' : 'Sve sitnije tačke do praznog prostora ili drugi jasan znak za tišinu.',
    },
    musicLabDance: {
      method: 'move', title: 'Kolo u našem kraju',
      activity: 'Nacrtaj tri pokreta iz igre koju ste naučili. Izvedi ih.',
      fields: ['Prvi pokret', 'Drugi pokret', 'Treći pokret'],
      example: hr ? 'Provjeriti smjer i redoslijed prema igri prikazanoj na satu. Učenik može koristiti strelice.' : 'Provjeriti smjer i redoslijed prema igri prikazanoj na času. Učenik može koristiti strelice.',
      question: 'Kako se vratiti u igru ako izgubiš korak?',
      response: hr ? 'Pratiti puls i ponovno se uključiti na dogovoreni znak.' : 'Pratiti puls i ponovo se uključiti na dogovoreni znak.',
    },
    musicLabFolk: {
      method: 'instruments', title: 'Frula, gusle i tambura',
      activity: hr ? 'Nacrtaj kako dobivaš zvuk na svakom glazbalu.' : 'Nacrtaj kako dobijaš zvuk na svakom instrumentu.',
      fields: ['Frula', 'Gusle', 'Tambura'],
      example: hr ? 'U frulu se puše, preko žice gusala prelazi se gudalom, a žice tambure se trzaju.' : 'U frulu se duva, preko žice gusala prelazi se gudalom, a žice tambure se trzaju.',
      question: hr ? 'Koja dva glazbala imaju žice?' : 'Koja dva instrumenta imaju žice?',
      response: 'Gusle i tambura.',
    },
    musicLabBell: {
      method: 'voices', title: 'Školsko zvono daje znak',
      activity: hr ? 'Osmisli znakove za tri skupine u školskoj pjesmi.' : 'Osmisli znakove za tri grupe u školskoj pjesmi.',
      fields: ['Zvono', 'Pjevači', 'Pratnja'],
      example: 'Zamah za zvono, otvoreni dlan za pjevače i prst koji kuca puls za pratnju.',
      question: 'Kako svi mogu početi pjesmu u istom trenutku?',
      response: 'Prate isti znak i zajedno uzimaju dah.',
    },
    musicLabFruit: {
      method: 'move', title: hr ? 'Jesenski ples voća' : 'Jesenji ples voća',
      activity: 'Nacrtaj po jedan pokret za svaki slog. Izvedi ih uz puls.',
      fields: ['Kruška', 'Jabuka', 'Šljiva'],
      example: 'Kru-ška ima dva pokreta, ja-bu-ka tri, a šlji-va dva.',
      question: 'Koje dvije riječi imaju jednak broj slogova?',
      response: 'Kruška i šljiva imaju po dva sloga.',
    },
    musicLabFlower: {
      method: 'pitch', title: hr ? 'Pjesma na dar' : 'Pjesma na poklon',
      activity: 'Otpjevaj kratku poruku. Nacrtaj cvijet kako prati tvoj glas.',
      fields: ['Prvi ton', 'Sljedeći ton', 'Posljednji ton'],
      example: 'Visina cvijeta prati visinu glasa. Prihvatiti i jednake visine ako ih dijete otpjeva.',
      question: 'Kako možeš nježno završiti svoju poruku?',
      response: hr ? 'Postupno utišati glas do kraja poruke.' : 'Postepeno utišati glas do kraja poruke.',
    },
    musicLabSnow: {
      method: 'volume', title: 'Zimska pratnja',
      activity: 'Upiši p ili f za svaki prizor. Ozvuči ga uz zimsku pjesmu.',
      fields: ['Snijeg pada', 'Vjetar zviždi', 'Noć je mirna'],
      example: 'Mogući izbor je p, f, p. Uskladiti jačinu s prizorom i ostaviti prostor glasu.',
      question: 'Kada se pratnja mora stišati?',
      response: 'Kad se zbog nje pjevanje teško čuje.',
    },
    musicLabChoir: {
      method: 'voices', title: hr ? 'Jedan glas ili zbor' : 'Jedan glas ili hor',
      activity: 'Slušaj tri primjera. Nacrtaj jednog ili više pjevača.',
      fields: ['Prvi primjer', 'Drugi primjer', 'Treći primjer'],
      example: hr ? 'Neka redom pjevaju jedno dijete, skupina pa jedno dijete. Crtež prikazuje jednog, više pa jednog pjevača.' : 'Neka redom pjevaju jedno dijete, grupa pa jedno dijete. Crtež prikazuje jednog, više pa jednog pjevača.',
      question: hr ? 'Po čemu se razlikuju solist i zbor?' : 'Po čemu se razlikuju solista i hor?',
      response: hr ? 'Solist pjeva samostalnu dionicu, a zbor je skupina pjevača.' : 'Solista pjeva samostalnu dionicu, a hor je grupa pjevača.',
    },
    musicLabAnimals: {
      method: 'instruments', title: 'Životinje na koncertu',
      activity: 'Prikaži kako sviraš. Svakom zvuku dodijeli životinju.',
      fields: ['Violina', 'Flauta', 'Truba'],
      example: hr ? 'Gudanjem i puhanjem prikazati sviranje. Prihvatiti životinje povezane s opisom zvuka.' : 'Gudanjem i duvanjem prikazati sviranje. Prihvatiti životinje povezane s opisom zvuka.',
      question: hr ? 'Koje se od ova tri glazbala svira gudalom?' : 'Koji se od ova tri instrumenta svira gudalom?',
      response: hr ? 'Violina. Flauta i truba pripadaju puhačkim glazbalima.' : 'Violina. Flauta i truba pripadaju duvačkim instrumentima.',
    },
    musicLabOrff: {
      method: 'beat', title: 'Mali orkestar udaraljki',
      activity: 'Nacrtaj čime bi izveo svaki dio priče. Odsviraj ga.',
      fields: ['Koraci', 'Zvonce', 'Dva različita tona'],
      example: 'Štapići za korake, triangl za zvonce i dvije različite pločice metalofona za dva tona.',
      question: 'Kako na metalofonu biraš različite visine tona?',
      response: 'Lagano udaraš po različitim pločicama.',
    },
    // 3. razred
    musicLabPoem: {
      method: 'pitch', title: 'Od riječi do melodije',
      activity: 'Smisli kratak stih. Prikaži glas strelicama pa otpjevaj.',
      fields: ['Moj stih', 'Slogovi', 'Smjer glasa'],
      example: hr ? 'Svaki slog dobiva mjesto u zapisu. Strelice prate izvedbu i pokazuju prelazi li glas više, niže ili ostaje na istom tonu.' : 'Svaki slog dobija mjesto u zapisu. Strelice prate izvedbu i pokazuju prelazi li glas više, niže ili ostaje na istom tonu.',
      question: 'Kako bi promijenio završetak, a zadržao isti ritam?',
      response: 'Promijeniti visinu posljednjeg tona uz isto trajanje slogova.',
    },
    musicLabQuizThree: {
      method: 'volume', title: 'Dirigentov kviz',
      activity: 'Napiši uputstvo za izvođače pa vodi kratku probu.',
      fields: ['Značenje p', 'Značenje mf', 'Značenje f'],
      example: 'Piano znači tiho, mezzoforte srednje glasno, forte glasno. Ruke pokazuju promjenu jačine.',
      question: 'Koji znak daješ da svi prestanu zajedno?',
      response: 'Dogovoreni završni pokret, na primjer zatvaranje dlana.',
    },
    musicLabPuzzle: {
      method: 'values', title: 'Notna slagalica',
      activity: 'Sastavi dvije dobe u svakom polju. Koristi zadane note.',
      fields: [hr ? 'Samo četvrtinke' : 'Samo četvrtine', hr ? 'Samo osminke' : 'Samo osmine', hr ? 'Samo polovinke' : 'Samo polovine'],
      example: hr ? 'Dvije četvrtinke, četiri osminke ili jedna polovinka ispunjavaju dvije četvrtinske dobe.' : 'Dvije četvrtine, četiri osmine ili jedna polovina ispunjavaju dvije četvrtinske dobe.',
      question: hr ? 'Koja skupina ima najviše nota i koliko traje?' : 'Koja grupa ima najviše nota i koliko traje?',
      response: hr ? 'Četiri osminke imaju najviše nota. Traju dvije dobe kao i druge skupine.' : 'Četiri osmine imaju najviše nota. Traju dvije dobe kao i druge grupe.',
    },
    musicLabDrum: {
      method: 'beat', title: 'Bubanj i daire',
      activity: 'Skiciraj bubanj i daire. Opiši kako zvuče.',
      fields: ['draw', 'Mali bubanj', 'Daire', hr ? 'Usporedba' : 'Poređenje'],
      example: 'Na skici se vidi opna bubnja i okvir sa zvečkama na dairama. Čuje se udarac ili zveckanje.',
      question: hr ? 'Kako da čujemo daire između dvaju udaraca bubnja?' : 'Kako da čujemo daire između dva udarca bubnja?',
      response: 'U razmaku između udaraca lagano protresti daire.',
    },
    musicLabDynamics: {
      method: 'volume', title: 'Zvuk raste i opada',
      activity: 'Slušaj jedan odlomak. Zapiši gdje i kako se mijenja zvuk.',
      fields: ['Na početku', 'U sredini', 'Na kraju'],
      example: hr ? 'Ako se zvuk pojačava, učenik može zapisati p, mf, f. Zapis provjeriti prema odlomku koji je skupina čula.' : 'Ako se zvuk pojačava, učenik može zapisati p, mf, f. Zapis provjeriti prema odlomku koji je grupa čula.',
      question: hr ? 'Kako se zovu postupno pojačavanje i stišavanje?' : 'Kako se zovu postepeno pojačavanje i stišavanje?',
      response: hr ? 'Crescendo označava postupno pojačavanje, a decrescendo postupno stišavanje.' : 'Crescendo označava postepeno pojačavanje, a decrescendo postepeno stišavanje.',
    },
    musicLabHeritage: {
      method: 'steps', title: 'Igra iz mog kraja',
      activity: 'Istraži jednu igru uz pjesmu. Zapiši ili nacrtaj detalje.',
      fields: ['Naziv igre', 'Kako se krećemo', hr ? 'Što čujemo' : 'Šta čujemo'],
      example: 'Prihvatiti lokalni naziv, skicu koraka i opis pjevanja ili pratnje prema prikazu djeteta ili gosta.',
      question: 'Od koga možeš naučiti još jednu verziju igre?',
      response: hr ? 'Na primjer, od člana obitelji ili sudionika folklorne skupine.' : 'Na primjer, od člana porodice ili učesnika folklorne grupe.',
    },
    musicLabStaff: {
      method: 'staff', title: hr ? 'Pet crta i violinski ključ' : 'Pet linija i violinski ključ',
      activity: hr ? 'Precrtaj ključ. Obilježi drugu crtu pa treću prazninu.' : 'Precrtaj ključ. Obilježi drugu liniju pa treću prazninu.',
      fields: 'staff',
      example: hr ? 'Spirala ključa obavija drugu crtu odozdo. Treća praznina je između treće i četvrte crte odozdo.' : 'Spirala ključa obavija drugu liniju odozdo. Treća praznina je između treće i četvrte linije odozdo.',
      question: hr ? 'Koliko je praznina između pet crta?' : 'Koliko je praznina između pet linija?',
      response: hr ? 'Četiri. Crte i praznine brojimo odozdo prema gore.' : 'Četiri. Linije i praznine brojimo odozdo prema gore.',
    },
    musicLabAccent: {
      method: 'accent', title: 'Prva doba vodi',
      activity: 'Upiši dvije dobe po polju. Zaokruži prvu i istakni je.',
      fields: ['Prvi takt', 'Drugi takt', 'Treći takt'],
      example: 'U sva tri takta zapisati 1 i 2. Zaokružena jedinica označava naglašenu dobu.',
      question: 'Kako zvuči druga doba u odnosu na prvu?',
      response: 'U ovoj vježbi druga doba je slabija, ali traje jednako dugo kao prva.',
    },
    musicLabMetal: {
      method: 'five', title: 'Zimski zvuci metalofona',
      activity: 'Napiši note C1, E1 i G1. Dodaj slogove i nađi pločice.',
      fields: 'write',
      example: hr ? 'C je do na pomoćnoj crti, E je mi na prvoj crti, a G je sol na drugoj. Sve u prvoj oktavi.' : 'C je do na pomoćnoj liniji, E je mi na prvoj liniji, a G je sol na drugoj. Sve u prvoj oktavi.',
      question: 'Kako da pratnja ostavi mjesta za udah pjevača?',
      response: 'Na kraju cjeline izostaviti udarac ili sačekati novi znak pjevača.',
    },
    musicLabFive: {
      method: 'five', title: 'Pet tonova pod lupom',
      activity: 'Upiši note mi, do i sol. Ispod svake napiši ime.',
      fields: 'write',
      example: hr ? 'Mi je na prvoj crti, do na prvoj pomoćnoj crti ispod crtovlja, a sol na drugoj crti.' : 'Mi je na prvoj liniji, do na prvoj pomoćnoj liniji ispod sistema, a sol na drugoj liniji.',
      question: 'Koji od pet tonova leži u prvoj praznini?',
      response: 'Fa. Nalazi se između mi i sol.',
    },
    musicLabLandscape: {
      method: 'pitch', title: 'Moj kraj u pjesmi',
      activity: hr ? 'Izaberi mjesto. Opiši zvuk i prikaži ga crtom.' : 'Izaberi mjesto. Opiši zvuk i prikaži ga linijom.',
      fields: ['Mjesto', 'Zvuk', 'Smjer glasa'],
      example: hr ? 'Primjer je potok, žubor i valovita crta koju učenik prati glasom.' : 'Primjer je potok, žubor i valovita linija koju učenik prati glasom.',
      question: 'Koji pokret ruke prati najviši ton u pjesmi?',
      response: 'Najviši položaj ruke odgovara najvišem tonu u odabranom odlomku.',
    },
    musicLabSpring: {
      method: 'parts', title: 'Proljetni nastup u paru',
      activity: hr ? 'Dogovori s parom tko pjeva i gdje treba udahnuti.' : 'Dogovori s parom ko pjeva i gdje treba udahnuti.',
      fields: ['Početak', 'Smjena glasova', 'Kraj'],
      example: 'Jedno dijete uvodi pjesmu, drugo preuzima nakon udaha, a završetak pjevaju zajedno.',
      question: 'Gdje je najbolje uzeti dah da riječ ostane cijela?',
      response: 'Na granici pjevanih cjelina, poslije završene riječi.',
    },
    musicLabLayers: {
      method: 'accent', title: hr ? 'Dvije skupine, jedan puls' : 'Dvije grupe, jedan puls',
      activity: hr ? 'Rasporedi glazbenike uz brojalicu i nacrtaj što rade.' : 'Rasporedi muzičare uz brojalicu i nacrtaj šta rade.',
      fields: ['Drži puls', 'Prati slogove', 'Daje znak'],
      example: hr ? 'Jedna skupina ravnomjerno kuca, druga svira ritam slogova, a učenik vodi početak i završetak.' : 'Jedna grupa ravnomjerno kuca, druga svira ritam slogova, a učenik vodi početak i završetak.',
      question: hr ? 'Što se mijenja kada na jednu dobu stanu dva sloga?' : 'Šta se mijenja kada na jednu dobu stanu dva sloga?',
      response: hr ? 'Skupina koja prati slogove svira dva udara dok skupina za puls izvede jedan.' : 'Grupa koja prati slogove svira dva udara dok grupa za puls izvede jedan.',
    },
    musicLabAnthems: {
      method: 'voices', title: 'Slušamo tri himne',
      activity: hr ? 'Za svaku himnu zabilježi tko izvodi primjer i kakav je tempo.' : 'Za svaku himnu zabilježi ko izvodi primjer i kakav je tempo.',
      fields: ['Himna RS', 'Himna BiH', 'Sveti Sava'],
      example: hr ? 'Provjeriti tri opisa prema izvedbama. Kod instrumentalne izvedbe bilježi se da se čuju samo glazbala.' : 'Provjeriti tri opisa prema izvedbama. Kod instrumentalne izvedbe bilježi se da se čuju samo instrumenti.',
      question: 'Kako se u primjeru čuje svečani karakter? Navedi detalj.',
      response: 'Prihvatiti čujan detalj poput ujednačenog tempa ili snažnog zajedničkog početka.',
    },
    musicLabSeasons: {
      method: 'families', title: 'Jesen i zima u orkestru',
      activity: 'Za dva odlomka opiši zvuk i pronađi jednu razliku.',
      fields: ['Jesen', 'Zima', 'Razlika'],
      example: 'Zabilježiti stvarne razlike u trajanju tonova, jačini ili tempu. Ne tražiti da se u svakom odlomku čuje flauta.',
      question: 'Kako razlikuješ sviranje violine i flaute?',
      response: hr ? 'Violina je gudačko glazbalo, a flauta puhačko. Na violini se često koristi gudalo, a u flautu se puše.' : 'Violina je gudački instrument, a flauta duvački. Na violini se često koristi gudalo, a u flautu se duva.',
    },
    musicLabConductor: {
      method: 'parts', title: hr ? 'Tko prati dirigenta?' : 'Ko prati dirigenta?',
      activity: 'Nacrtaj znak koji dirigent daje svakom izvođaču.',
      fields: ['draw', hr ? 'Solist' : 'Solista', hr ? 'Zbor' : 'Hor', 'Orkestar'],
      example: hr ? 'Pogled i jasan pokret usmjereni su prema jednom izvođaču, skupini pjevača ili skupini svirača.' : 'Pogled i jasan pokret usmjereni su prema jednom izvođaču, grupi pjevača ili grupi svirača.',
      question: 'Zašto dirigent pokaže pokret i prije prvog tona?',
      response: 'Pripremnim pokretom najavljuje tempo i zajednički početak.',
    },
    musicLabRest: {
      method: 'values', title: 'Koliko traje tišina?',
      activity: hr ? 'Upiši trajanje stanke koja odgovara svakoj od nota.' : 'Upiši trajanje pauze koja odgovara svakoj od nota.',
      fields: [hr ? 'Polovinka' : 'Polovina', hr ? 'Četvrtinka' : 'Četvrtina', hr ? 'Osminka' : 'Osmina'],
      example: hr ? 'Uz četvrtinsku dobu stanke traju dvije dobe, jednu dobu i pola dobe.' : 'Uz četvrtinsku dobu pauze traju dvije dobe, jednu dobu i pola dobe.',
      question: hr ? 'Prestaje li puls tijekom stanke? Pokaži.' : 'Prestaje li puls tokom pauze? Pokaži.',
      response: 'Puls se nastavlja. Učenik prati dobe pokretom bez sviranja.',
    },
    musicLabStorm: {
      method: 'volume', title: hr ? 'Oluja u kazalištu sjena' : 'Oluja u pozorištu sjenki',
      activity: hr ? 'Za svaku sjenu izaberi zvuk i njegovu jačinu.' : 'Za svaku sjenku izaberi zvuk i njegovu jačinu.',
      fields: ['Drvo se njiše', 'Munja sijeva', 'Oblak odlazi'],
      example: 'Tiho šuštanje, jedan jači pljesak poslije bljeska i sve tiše tapkanje mogu pratiti tri prizora.',
      question: hr ? 'Tko daje znak za zvuk i kada se on čuje?' : 'Ko daje znak za zvuk i kada se on čuje?',
      response: hr ? 'Učenici dogovaraju vidljiv pokret sjene na koji se uključuje svirač.' : 'Učenici dogovaraju vidljiv pokret sjenke na koji se uključuje svirač.',
    },
    // 4. razred
    musicLabQuizFour: {
      method: 'form', title: 'Prepoznaj odlomak',
      activity: 'Slušaj poznato djelo. Zapiši tri traga za razredni kviz.',
      fields: [hr ? 'Tko izvodi' : 'Ko izvodi', 'Tempo', 'Naziv djela'],
      example: 'Provjeriti naziv prema odabranom djelu. Prihvatiti opise izvođača i brzine po kojima par može prepoznati odlomak.',
      question: 'Kako bi najavio to djelo publici na koncertu?',
      response: hr ? 'Učenik jasno kaže naziv djela i ime izvođača ili skupine.' : 'Učenik jasno kaže naziv djela i ime izvođača ili grupe.',
    },
    musicLabScale: {
      method: 'eight', title: 'C-dur po stepenicama',
      activity: 'Nacrtaj ljestvicu od do do višeg do. Dodaj slogove.',
      fields: 'write',
      example: hr ? 'Osam uzastopnih položaja od prve pomoćne crte ispod crtovlja do treće praznine. Slogovi su do, re, mi, fa, sol, la, si, do.' : 'Osam uzastopnih položaja od prve pomoćne linije ispod sistema do treće praznine. Slogovi su do, re, mi, fa, sol, la, si, do.',
      question: 'Po čemu se prvi i posljednji do razlikuju?',
      response: 'Zovu se isto, a posljednji do je za oktavu viši od prvog.',
    },
    musicLabLetters: {
      method: 'eight', title: 'Dva imena svakog tona',
      activity: 'Napiši C-dur. Dodaj slova ispod nota i otpjevaj slogove.',
      fields: 'write',
      example: 'Redom C, D, E, F, G, A, H, C. Odgovaraju slogovima do, re, mi, fa, sol, la, si, do.',
      question: 'Koja slova odgovaraju tonovima fa, la i si?',
      response: 'Fa je F, la je A, si je H.',
    },
    musicLabMarch: {
      method: 'meter', title: 'Marš, valcer i poloneza',
      activity: 'Prati korake i upiši koliko doba brojiš do novog naglaska.',
      fields: ['Marš u 2/4', 'Valcer', 'Poloneza'],
      example: 'U odabranom maršu dvije dobe, u valceru i polonezi po tri. Neka učenici pokažu prvu dobu rukom.',
      question: 'Koja dva plesa imaju jednak broj doba u taktu?',
      response: 'Valcer i poloneza su u trodobnoj mjeri. Pokreti i karakter mogu se razlikovati.',
    },
    musicLabVerse: {
      method: 'five', title: 'Moj stih u osam taktova',
      activity: 'Smisli stih i napiši osam taktova u C-duru u mjeri 2/4.',
      fields: 'score',
      example: 'Provjeriti po dvije četvrtinske dobe u svih osam taktova i izgovor slogova uz ritam. Učenik izvodi vlastitu melodiju.',
      question: 'Kako si rasporedio slogove u prvom taktu?',
      response: 'Prihvatiti objašnjenje koje odgovara zapisu i izgovoru učenika.',
    },
    musicLabSevdah: {
      method: 'steps', title: 'Pjesma i kolo iz zavičaja',
      activity: hr ? 'Opiši izvedbe i napiši što im je zajedničko.' : 'Opiši izvedbe i napiši šta im je zajedničko.',
      fields: ['Sevdalinka', 'Kolo', 'Sličnost'],
      example: hr ? 'Prema primjerima zabilježiti glas, pratnju ili puls. Zajednički mogu biti ista glazbala ili mjesto izvođenja.' : 'Prema primjerima zabilježiti glas, pratnju ili puls. Zajednički mogu biti isti instrumenti ili mjesto izvođenja.',
      question: 'Koji detalj iz kola ti je pomogao da uhvatiš korak?',
      response: 'Na primjer, naglašena doba ili ritam koji se ponavlja.',
    },
    musicLabClef: {
      method: 'staff', title: 'Gdje počinje spirala ključa?',
      activity: hr ? 'Nacrtaj G ključ, zatim note sol na drugoj i mi na prvoj crti.' : 'Nacrtaj G ključ, zatim note sol na drugoj i mi na prvoj liniji.',
      fields: 'staff',
      example: hr ? 'Spirala G ključa obuhvaća drugu crtu odozdo. Na toj crti je sol, a na donjoj mi.' : 'Spirala G ključa obuhvata drugu liniju odozdo. Na toj liniji je sol, a na donjoj mi.',
      question: 'Kako bi na crtežu pokazao da je sol viši od mi?',
      response: hr ? 'Sol je jednu crtu iznad mi. Između njih je praznina za fa.' : 'Sol je jednu liniju iznad mi. Između njih je praznina za fa.',
    },
    musicLabDottedBeat: {
      method: 'dot', title: 'Duga i kratka nota u paru',
      activity: hr ? 'Prikaži četvrtinku s točkom i osminku. Prebroj osminke.' : 'Prikaži četvrtinu s tačkom i osminu. Prebroj osmine.',
      fields: ['Prva nota', 'Druga nota', hr ? 'Zbroj u osminkama' : 'Zbir u osminama'],
      example: hr ? 'Četvrtinka s točkom traje tri osminke. Slijedi jedna osminka. Zajedno traju četiri osminke.' : 'Četvrtina s tačkom traje tri osmine. Slijedi jedna osmina. Zajedno traju četiri osmine.',
      question: hr ? 'Na kojoj od četiriju osminki sviraš drugi udarac?' : 'Na kojoj od četiri osmine sviraš drugi udarac?',
      response: hr ? 'Na četvrtoj osminki. Prvi ton traje prve tri osminke.' : 'Na četvrtoj osmini. Prvi ton traje prve tri osmine.',
    },
    musicLabReadFive: {
      method: 'identify', title: 'Tonovi iznad i ispod mi',
      activity: 'Zapiši pet tonova silazno od sol do do i potpiši slogove.',
      fields: 'write',
      example: hr ? 'Sol, fa, mi, re, do. Početi na drugoj crti i završiti na prvoj pomoćnoj crti ispod crtovlja.' : 'Sol, fa, mi, re, do. Početi na drugoj liniji i završiti na prvoj pomoćnoj liniji ispod sistema.',
      question: hr ? 'Koji je ton točno na sredini ovog niza?' : 'Koji je ton tačno na sredini ovog niza?',
      response: hr ? 'Mi, treći ton u nizu, na prvoj crti.' : 'Mi, treći ton u nizu, na prvoj liniji.',
    },
    musicLabDuet: {
      method: 'identify', title: 'Dvije pjesme pod lupom',
      activity: hr ? 'Prati note na satu. Opiši početak obje pjesme.' : 'Prati note na času. Opiši početak obje pjesme.',
      fields: ['Prva pjesma', 'Druga pjesma', 'Razlika ili sličnost'],
      example: hr ? 'Za svaku pjesmu usporediti smjer kretanja prvih tonova sa zapisom na satu. Učenik uočava ponavljanje, uzlaz ili silaz.' : 'Za svaku pjesmu porediti smjer kretanja prvih tonova sa zapisom na času. Učenik uočava ponavljanje, uzlaz ili silaz.',
      question: hr ? 'Kako prepoznaješ ponavljanje tona na crtama?' : 'Kako prepoznaješ ponavljanje tona na linijama?',
      response: 'Glave nota ostaju na istoj visini uz nepromijenjene predznake.',
    },
    musicLabHomeland: {
      method: 'parts', title: 'Pjesma o mom kraju',
      activity: 'Isplaniraj kako glasom dočarati mjesto iz pjesme.',
      fields: ['Mjesto', 'Jačina glasa', 'Mjesto za udah'],
      example: 'Učenik bira prizor, daje mu odgovarajuću jačinu i planira udah na kraju pjevane cjeline.',
      question: 'Koja promjena u glasu bi naglasila važnu riječ?',
      response: 'Prihvatiti umjereno pojačavanje ili stišavanje uz jasan izgovor.',
    },
    musicLabLength: {
      method: 'dot', title: 'Tri načina produžavanja tona',
      activity: hr ? 'Objasni kako svaki znak utječe na trajanje zvuka.' : 'Objasni kako svaki znak utiče na trajanje zvuka.',
      fields: [hr ? 'Točka uz notu' : 'Tačka uz notu', 'Luk trajanja', 'Korona'],
      example: hr ? 'Točka dodaje polovicu vrijednosti note. Luk spaja trajanja nota iste visine. Korona omogućuje duže zadržavanje tona prema izvedbi.' : 'Tačka dodaje polovinu vrijednosti note. Luk spaja trajanja nota iste visine. Korona omogućuje duže zadržavanje tona prema izvedbi.',
      question: hr ? 'Koliko doba traje polovinka s točkom ako brojimo četvrtinke?' : 'Koliko doba traje polovina s tačkom ako brojimo četvrtine?',
      response: hr ? 'Tri dobe. Polovinki od dvije dobe dodaje se jedna doba.' : 'Tri dobe. Polovini od dvije dobe dodaje se jedna doba.',
    },
    musicLabOrchestra: {
      method: 'families', title: 'Likovi u orkestru',
      activity: hr ? 'Zamisli tri lika. Svakom izaberi glazbalo i opiši zvuk.' : 'Zamisli tri lika. Svakom izaberi instrument i opiši zvuk.',
      fields: ['Mali junak', 'Veliki junak', 'Pripovjedač'],
      example: 'Na primjer, flauta za okretnog lika, kontrabas za krupnog, a klarinet za pripovjedača. Važna je obrazložena veza sa zvukom.',
      question: hr ? 'Kojoj skupini pripada glazbalo tvog junaka?' : 'Kojoj porodici pripada instrument tvog junaka?',
      response: hr ? 'Flauta i klarinet pripadaju drvenim puhačkim glazbalima, a kontrabas gudačkim. Provjeriti prema izboru učenika.' : 'Flauta i klarinet pripadaju drvenim duvačkim instrumentima, a kontrabas gudačkim. Provjeriti prema izboru učenika.',
    },
    musicLabReturn: {
      method: 'rondo', title: 'Vraća li se prvi dio?',
      activity: 'Označi dijelove odlomka slovima. Prazno polje precrtaj.',
      fields: ['Početak', 'Promjena', 'Povratak ili kraj'],
      example: 'Za dva različita dijela upisati A, B i precrtati treće polje. Ako se prvi dio vrati, upisati A, B, A.',
      question: 'Po čemu prepoznaješ povratak prvog dijela?',
      response: 'Po povratku poznate melodije, ritma ili drugog jasno prepoznatljivog obilježja prvog dijela.',
    },
    musicLabVocal: {
      method: 'parts', title: hr ? 'Boje glasova u zboru' : 'Boje glasova u horu',
      activity: 'Opiši po čemu se razlikuju tri primjera pjevanja.',
      fields: ['Solo', hr ? 'Dječji zbor' : 'Dječiji hor', hr ? 'Mješoviti zbor' : 'Mješoviti hor'],
      example: hr ? 'Solo donosi izdvojenu dionicu jednog pjevača. U dječjem zboru pjevaju djeca, a u mješovitom različite skupine ženskih i muških glasova.' : 'Solo donosi izdvojenu dionicu jednog pjevača. U dječijem horu pjevaju djeca, a u mješovitom različite grupe ženskih i muških glasova.',
      question: 'Može li mnogo pjevača pjevati istu melodiju zajedno?',
      response: 'Da. Kada svi pjevaju istu melodijsku dionicu, pjevanje je jednoglasno.',
    },
    musicLabBee: {
      method: 'speedChange', title: 'Putanja bumbara',
      activity: 'Crtom prikaži kretanje bumbara dok slušaš odlomak.',
      fields: ['draw', 'Polijeće', 'Kruži', 'Odlazi'],
      example: hr ? 'Prihvatiti različite putanje. Učenik povezuje gustoću tragova s brzinom, a visinu crte s visinom tonova.' : 'Prihvatiti različite putanje. Učenik povezuje gustinu tragova s brzinom, a visinu crte s visinom tonova.',
      question: 'Kako možeš prikazati mnogo brzih tonova na malom prostoru?',
      response: 'Na primjer, nizom sitnih, gusto raspoređenih poteza.',
    },
    musicLabBars: {
      method: 'meter', title: 'Popuni taktove tišinom',
      activity: hr ? 'Svaki takt počinje polovinkom. Dopuni ga stankama.' : 'Svaki takt počinje polovinom. Dopuni ga pauzama.',
      fields: ['2/4', '3/4', '4/4'],
      example: hr ? 'U 2/4 takt je pun. U 3/4 nedostaje četvrtinska stanka. U 4/4 nedostaje stanka od dvije četvrtinske dobe.' : 'U 2/4 takt je pun. U 3/4 nedostaje četvrtinska pauza. U 4/4 nedostaje pauza od dvije četvrtinske dobe.',
      question: hr ? 'U kojem taktu poslije polovinke ostaju dvije dobe?' : 'U kojem taktu poslije polovine ostaju dvije dobe?',
      response: 'U taktu 4/4.',
    },
    musicLabRestPairs: {
      method: 'values', title: hr ? 'Parovi nota i stanki' : 'Parovi nota i pauza',
      activity: hr ? 'U svakom polju zbroji notu i jednako dugu stanku u dobama.' : 'U svakom polju saberi notu i jednako dugu pauzu u dobama.',
      fields: [hr ? 'Polovinka i stanka' : 'Polovina i pauza', hr ? 'Četvrtinka i stanka' : 'Četvrtina i pauza', hr ? 'Osminka i stanka' : 'Osmina i pauza'],
      example: hr ? 'Četiri dobe, dvije dobe i jedna doba, uz četvrtinku kao dobu.' : 'Četiri dobe, dvije dobe i jedna doba, uz četvrtinu kao dobu.',
      question: hr ? 'Koji par točno ispuni jedan takt 2/4?' : 'Koji par tačno ispuni jedan takt 2/4?',
      response: hr ? 'Četvrtinka i četvrtinska stanka traju ukupno dvije dobe.' : 'Četvrtina i četvrtinska pauza traju ukupno dvije dobe.',
    },
    musicLabCanon: {
      method: 'parts', title: hr ? 'Kada ulazi druga skupina?' : 'Kada ulazi druga grupa?',
      activity: hr ? 'Druga skupina ulazi u trećem taktu. Upiši tko pjeva.' : 'Druga grupa ulazi u trećem taktu. Upiši ko pjeva.',
      fields: ['Prvi takt', 'Drugi takt', 'Treći takt'],
      example: hr ? 'U prva dva takta prva skupina pjeva dok druga prati puls. U trećem druga skupina počinje od početka, a prva nastavlja.' : 'U prva dva takta prva grupa pjeva dok druga prati puls. U trećem druga grupa počinje od početka, a prva nastavlja.',
      question: hr ? 'Kako zadržati svoju dionicu kad počne druga skupina?' : 'Kako zadržati svoju dionicu kad počne druga grupa?',
      response: hr ? 'Brojiti u istom tempu, osluškivati svoju skupinu i pratiti znak dirigenta.' : 'Brojiti u istom tempu, osluškivati svoju grupu i pratiti znak dirigenta.',
    },
    musicLabEndings: {
      method: 'form', title: 'Dva završetka jednog dijela',
      activity: 'Zapiši put izvođenja. A ima prvi i drugi završetak.',
      fields: ['Prvi prolaz', 'Povratak', 'Drugi prolaz'],
      example: 'Prvo A i prvi završetak, zatim povratak na A. Kod ponavljanja preskočiti prvi završetak i izvesti drugi.',
      question: hr ? 'Što znače prima volta i sekunda volta?' : 'Šta znače prima volta i sekunda volta?',
      response: 'Prima volta je završetak za prvi prolaz, a sekunda volta za drugi.',
    },
    // 5. razred
    musicLabConduct: {
      method: 'meter', title: 'Tri mjere pod dirigentskom rukom',
      activity: hr ? 'Dopuni polovinku četvrtinkama. Upiši njihov broj i taktiraj.' : 'Dopuni polovinu četvrtinama. Upiši njihov broj i taktiraj.',
      fields: ['2/4', '3/4', '4/4'],
      example: hr ? 'U 2/4 ne nedostaje nijedna, u 3/4 jedna, a u 4/4 dvije četvrtinke. Pokret prve dobe ide nadolje.' : 'U 2/4 ne nedostaje nijedna, u 3/4 jedna, a u 4/4 dvije četvrtine. Pokret prve dobe ide naniže.',
      question: hr ? 'U kojoj mjeri polovinka s točkom ispuni cijeli takt?' : 'U kojoj mjeri polovina s tačkom ispuni cijeli takt?',
      response: 'U 3/4. Traje tri četvrtinske dobe.',
    },
    musicLabScene: {
      method: 'volume', title: 'Ista scena, drugi zvuk',
      activity: 'Osmisli zvuk za ulazak lika u tri različite izvedbe.',
      fields: ['Film', hr ? 'Kazalište' : 'Pozorište', 'Popularna pjesma'],
      example: hr ? 'Primjeri su postupno jačanje zvuka u filmu, živi koraci na sceni i vokalni ulaz u pjesmi. Učenik objašnjava izbor.' : 'Primjeri su postepeno jačanje zvuka u filmu, živi koraci na sceni i vokalni ulaz u pjesmi. Učenik objašnjava izbor.',
      question: hr ? 'Što bi promijenio da isti prizor djeluje napeto?' : 'Šta bi promijenio da isti prizor djeluje napeto?',
      response: 'Prihvatiti promjenu tempa, jačine ili tišinu ako učenik objasni učinak.',
    },
    musicLabFarewell: {
      method: 'parts', title: 'Plan oproštajnog koncerta',
      activity: hr ? 'Upiši naziv točke, izvođače i znak za njihov ulazak.' : 'Upiši naziv tačke, izvođače i znak za njihov ulazak.',
      fields: ['Otvaranje', hr ? 'Središnja točka' : 'Središnja tačka', 'Završetak'],
      example: hr ? 'Provjeriti redoslijed, podjelu uloga i vidljiv znak za ulazak svake skupine. Uključiti zajednički završetak.' : 'Provjeriti redoslijed, podjelu uloga i vidljiv znak za ulazak svake grupe. Uključiti zajednički završetak.',
      question: hr ? 'Kako biste izveli smjenu na sceni bez duge stanke?' : 'Kako biste izveli smjenu na sceni bez duge pauze?',
      response: hr ? 'Sljedeća skupina se unaprijed pripremi i čeka dogovoreni znak.' : 'Sljedeća grupa se unaprijed pripremi i čeka dogovoreni znak.',
    },
    musicLabDialogue: {
      method: 'accent', title: hr ? 'Razgovor dva glazbala' : 'Razgovor dva instrumenta',
      activity: 'Osmisli ritmičko pitanje, odgovor i pokret koji ih spaja.',
      fields: [hr ? 'Prvo glazbalo' : 'Prvi instrument', hr ? 'Drugo glazbalo' : 'Drugi instrument', 'Pokret'],
      example: hr ? 'Kratka ritmička ideja dobiva odgovor drugom bojom zvuka. Učenici pokretom pokazuju zajednički puls.' : 'Kratka ritmička ideja dobija odgovor drugom bojom zvuka. Učenici pokretom pokazuju zajednički puls.',
      question: 'Po čemu je odgovor povezan s pitanjem?',
      response: 'Može dijeliti broj doba ili raspored naglasaka uz promjenu boje zvuka.',
    },
    musicLabMinor: {
      method: 'eight', title: 'C-dur i dvije vrste a-mola',
      activity: 'Upiši početni, sedmi i završni ton svake ljestvice.',
      fields: ['C-dur', 'Prirodni a-mol', 'Harmonski a-mol'],
      example: 'C-dur ima C, H, C. Prirodni a-mol ima A, G, A. Harmonski a-mol ima A, Gis, A.',
      question: hr ? 'Koji se stupanj povisuje u harmonskom a-molu?' : 'Koji se stepen povisuje u harmonskom a-molu?',
      response: hr ? 'Sedmi stupanj. Ton G povisuje se u Gis.' : 'Sedmi stepen. Ton G povisuje se u Gis.',
    },
    musicLabChange: {
      method: 'speedChange', title: 'Brže ili glasnije?',
      activity: 'Zabilježi tempo i jačinu na tri mjesta u istom odlomku.',
      fields: ['Početak', 'Sredina', 'Kraj'],
      example: 'Za svako mjesto odvojeno provjeriti opis brzine i jačine. Promjena jedne osobine ne mora pratiti promjenu druge.',
      question: 'Kako bi pokazao crescendo uz nepromijenjen tempo?',
      response: hr ? 'Ravnomjerno pljeskati u jednakim razmacima i postupno pojačavati zvuk.' : 'Ravnomjerno pljeskati u jednakim razmacima i postepeno pojačavati zvuk.',
    },
    musicLabMinuet: {
      method: 'meter', title: 'Menuet u koncertnoj dvorani',
      activity: hr ? 'Opiši mjeru menueta, pa usporedi sastav dva primjera.' : 'Opiši mjeru menueta, pa uporedi sastav dva primjera.',
      fields: ['Dobe u menuetu', 'Prvi sastav', 'Drugi sastav'],
      example: hr ? 'Menuet ima tri dobe u taktu. Sastave opisati prema stvarnim izvedbama, uz navođenje barem jedne skupine glazbala.' : 'Menuet ima tri dobe u taktu. Sastave opisati prema stvarnim izvedbama, uz navođenje barem jedne grupe instrumenata.',
      question: 'Može li menuet biti dio simfonije? Objasni.',
      response: 'Da. Menuet može biti jedan stav višestavačne simfonije.',
    },
    musicLabCompose: {
      method: 'eight', title: 'Osam taktova u C-duru',
      activity: 'Napiši u 2/4 četiri takta pitanja i četiri takta odgovora.',
      fields: 'score',
      example: 'Osam taktova po dvije četvrtinske dobe u C-duru. Učenik izvodi obje cjeline i pokazuje mjesto gdje počinje odgovor.',
      question: 'Koji dio pitanja prepoznaješ u svom odgovoru?',
      response: 'Učenik pokazuje, na primjer, ponovljeni ritam ili isti smjer kretanja tonova.',
    },
    musicLabChooseMode: {
      method: 'values', title: 'Moj izbor tonaliteta',
      activity: 'Izaberi C-dur ili a-mol. Napiši osam taktova u 3/4.',
      fields: 'score',
      example: 'Svaki takt sadrži tri četvrtinske dobe. Učenik imenuje tonalitet i pokazuje oslonac na ton C ili A u svojoj melodiji.',
      question: 'Koji si tonalitet izabrao i kako se čuje završetak?',
      response: hr ? 'Prihvatiti objašnjenje izbora. Završetak na tonici C ili A može dati dojam smirenja.' : 'Prihvatiti objašnjenje izbora. Završetak na tonici C ili A može dati utisak smirenja.',
    },
    musicLabTradition: {
      method: 'steps', title: 'Tri zvučne razglednice',
      activity: 'Upiši porijeklo i način izvođenja za svaki poznati primjer.',
      fields: ['Sevdalinka', 'Gradska pjesma', 'Kolo'],
      example: 'Prihvatiti podatke iz pripreme ili razgovora s izvođačem. Ako porijeklo nije poznato, učenik bilježi gdje je primjer čuo.',
      question: hr ? 'Što bi pitao izvođača o prenošenju pjesme ili igre?' : 'Šta bi pitao izvođača o prenošenju pjesme ili igre?',
      response: 'Na primjer, od koga je naučio pjesmu i izvodi li je danas na isti način.',
    },
    musicLabTwoModes: {
      method: 'identify', title: 'Jedan i dva glasa u duru i molu',
      activity: hr ? 'Usporedi dvije izvedbe po broju dionica i završnom tonu.' : 'Uporedi dvije izvedbe po broju dionica i završnom tonu.',
      fields: ['Primjer u C-duru', 'Primjer u a-molu', 'Broj dionica'],
      example: 'Izabrati jedan jednoglasni i jedan dvoglasni primjer. Provjeriti završni ton po zapisu svake dionice i razlikovati ga od naziva tonaliteta.',
      question: hr ? 'Može li skupina pjevati jednoglasno i u molu?' : 'Može li grupa pjevati jednoglasno i u molu?',
      response: hr ? 'Da. Tonalitet i broj različitih dionica su neovisni.' : 'Da. Tonalitet i broj različitih dionica su nezavisni.',
    },
    musicLabTwoParts: {
      method: 'identify', title: 'Od jednoglasja do dvoglasja',
      activity: hr ? 'Označi ulaze dva glasa i napiši tko vodi takt u C-duru.' : 'Označi ulaze dva glasa i napiši ko vodi takt u C-duru.',
      fields: ['Prvi glas', 'Drugi glas', 'Taktiranje'],
      example: 'Učenik imenuje početno mjesto svake dionice u primjeru i osobu koja daje zajednički tempo. Ulazi mogu biti istovremeni.',
      question: hr ? 'Kako provjeravaš ostaju li obje skupine u istom taktu?' : 'Kako provjeravaš ostaju li obje grupe u istom taktu?',
      response: hr ? 'Na odabranom mjestu obje skupine provjere broj takta i položaj prve dobe.' : 'Na odabranom mjestu obje grupe provjere broj takta i položaj prve dobe.',
    },
    musicLabBreath: {
      method: 'parts', title: hr ? 'Zajednički dah zbora' : 'Zajednički dah hora',
      activity: 'Osmisli kratku probu svečane pjesme. Opiši dogovor.',
      fields: ['Udah', 'Izgovor', 'Završni suglasnik'],
      example: 'Tih zajednički udah, jasni samoglasnici i istovremeno zatvaranje posljednjeg suglasnika prema pokretu dirigenta.',
      question: hr ? 'Kako da se u zboru razumije i posljednja riječ?' : 'Kako da se u horu razumije i posljednja riječ?',
      response: 'Uskladiti trajanje samoglasnika i kraj riječi bez prekidanja daha usred riječi.',
    },
    musicLabAlphabet: {
      method: 'identify', title: hr ? 'Abeceda na pet crta' : 'Abeceda na pet linija',
      activity: 'Zapiši tonove C1 do C2 i dodaj slovo i broj ispod svakog.',
      fields: 'write',
      example: hr ? 'C1, D1, E1, F1, G1, A1, H1, C2. C1 leži na prvoj pomoćnoj crti ispod crtovlja, a C2 u trećoj praznini.' : 'C1, D1, E1, F1, G1, A1, H1, C2. C1 leži na prvoj pomoćnoj liniji ispod sistema, a C2 u trećoj praznini.',
      question: hr ? 'Koja tri tona su na prve tri crte odozdo?' : 'Koja tri tona su na prve tri linije odozdo?',
      response: 'E1, G1 i H1.',
    },
    musicLabSix: {
      method: 'dot', title: hr ? 'Od šesnaestinke do takta 6/8' : 'Od šesnaestine do takta 6/8',
      activity: hr ? 'Izrazi svako trajanje brojem šesnaestinki.' : 'Izrazi svako trajanje brojem šesnaestina.',
      fields: [hr ? 'Jedna osminka' : 'Jedna osmina', hr ? 'Četvrtinka s točkom' : 'Četvrtina s tačkom', 'Takt 6/8'],
      example: hr ? 'Osminka traje dvije šesnaestinke, četvrtinka s točkom šest, a takt 6/8 dvanaest šesnaestinki.' : 'Osmina traje dvije šesnaestine, četvrtina s tačkom šest, a takt 6/8 dvanaest šesnaestina.',
      question: hr ? 'Koliko četvrtinki s točkom stane u jedan takt 6/8?' : 'Koliko četvrtina s tačkom stane u jedan takt 6/8?',
      response: hr ? 'Dvije. Svaka obuhvaća tri osminke.' : 'Dvije. Svaka obuhvata tri osmine.',
    },
    musicLabMedley: {
      method: 'rondo', title: 'Kako se pjesme vežu u rukovet',
      activity: hr ? 'Opiši dvije pjesme i prijelaz između njih dok slušaš rukovet.' : 'Opiši dvije pjesme i prelaz između njih dok slušaš rukovet.',
      fields: ['Prva pjesma', hr ? 'Prijelaz' : 'Prelaz', 'Sljedeća pjesma'],
      example: hr ? 'Učenik opisuje dvije prepoznatljive cjeline. Kao trag za prijelaz može navesti promjenu tempa, teksta ili rasporeda glasova.' : 'Učenik opisuje dvije prepoznatljive cjeline. Kao trag za prelaz može navesti promjenu tempa, teksta ili rasporeda glasova.',
      question: hr ? 'Što povezuje različite pjesme u jednu cjelinu?' : 'Šta povezuje različite pjesme u jednu cjelinu?',
      response: hr ? 'Na primjer, zborska obrada i način na koji završetak jedne pjesme vodi prema drugoj.' : 'Na primjer, horska obrada i način na koji završetak jedne pjesme vodi prema drugoj.',
    },
    musicLabRondo: {
      method: 'rondo', title: 'Rondo ili varijacije',
      activity: 'U obliku A B A C A upiši mjesta svakog dijela brojevima.',
      fields: ['Dio A', 'Dio B', 'Dio C'],
      example: 'A se javlja na prvom, trećem i petom mjestu, B na drugom, a C na četvrtom.',
      question: 'Kako razlikuješ rondo od teme s varijacijama?',
      response: 'U rondu se glavni dio vraća između različitih dijelova. U varijacijama čujemo preoblikovanja iste teme.',
    },
    musicLabStage: {
      method: 'steps', title: 'Priča u operi i baletu',
      activity: 'Prikaži susret dva lika glasom i pokretom. Opiši pratnju.',
      fields: ['Opera', 'Balet', 'Orkestar'],
      example: 'Operni likovi mogu razgovarati pjevanjem, a baletni pokretom. Orkestar može pratiti promjenu raspoloženja.',
      question: 'Kako bi bez riječi prikazao iznenađenje na sceni?',
      response: 'Na primjer, naglim zaustavljanjem, pogledom i promjenom položaja tijela.',
    },
    musicLabSymphony: {
      method: 'families', title: 'Mapa simfonijskog orkestra',
      activity: hr ? 'Navedi po dva glazbala i način dobivanja zvuka.' : 'Navedi po dva instrumenta i način dobijanja zvuka.',
      fields: ['Gudački', hr ? 'Puhački' : 'Duvački', 'Udaraljke'],
      example: hr ? 'Violina i violončelo mogu se svirati gudalom. Flauta i truba sviraju se puhanjem. Timpani i triangl zvuče pri udarcu.' : 'Violina i violončelo mogu se svirati gudalom. Flauta i truba sviraju se duvanjem. Timpani i triangl zvuče pri udarcu.',
      question: hr ? 'Gdje bi na mapi smjestio zbor ako ga čuješ uz orkestar?' : 'Gdje bi na mapi smjestio hor ako ga čuješ uz orkestar?',
      response: hr ? 'Kao posebnu skupinu pjevača, često iza orkestra. Prihvatiti i drugi raspored prema prikazanoj izvedbi.' : 'Kao posebnu grupu pjevača, često iza orkestra. Prihvatiti i drugi raspored prema prikazanoj izvedbi.',
    },
    musicLabEnsemble: {
      method: 'parts', title: 'Kanon uz instrumentalnu pratnju',
      activity: 'Upiši trenutak ulaska i znak za kraj svake dionice.',
      fields: [hr ? 'Prva skupina' : 'Prva grupa', hr ? 'Druga skupina' : 'Druga grupa', 'Pratnja'],
      example: hr ? 'Prva skupina započinje, druga ulazi kasnije s istom melodijom, a pratnja drži puls. Završetak uskladiti prema dogovoru.' : 'Prva grupa započinje, druga ulazi kasnije s istom melodijom, a pratnja drži puls. Završetak uskladiti prema dogovoru.',
      question: hr ? 'Što radiš ako pratnja prekriva drugu skupinu?' : 'Šta radiš ako pratnja prekriva drugu grupu?',
      response: 'Utišati pratnju ili smanjiti broj udara tako da se mogu pratiti oba glasa.',
    },
  };
}

type LabSheet = Activity & {
  text: string;
  warmup: string;
  criterion: string;
  review: { title: string; text: string; show: string; print: string };
};

function guideFor(task: Activity, grade: number, hr: boolean) {
  if (task.fields === 'score') {
    return (hr ? 'Na praznom crtovlju' : 'Na praznim notnim linijama') + ' prvo olovkom označite dobe. Učenik može lagano kucati dok provjerava koliko traje svaki takt. Tek kad ritam odgovara mjeri, bira visine tonova. Na kraju neka prstom prati vlastiti zapis dok ga izvodi. Ako zastane, neka označi upravo taj takt i provjeri je li se izgubila doba ili mu je teško prijeći na novi ton. U paru učenici mogu razmijeniti listove i pokušati izvesti ritam bez pomoći autora.';
  }
  if (task.fields === 'write' || task.fields === 'staff') {
    return 'Neka dijete najprije vrhom olovke pokaže mjesto koje traži. Za provjeru položaja možete prekriti ostatak lista papirom i otkriti samo dio koji učenik upravo čita. Nakon samostalnog pokušaja zamijenite listove u paru. Jedan učenik broji od donje crte prema gore, a drugi provjerava položaj znaka. Ako se ne slažu, vratite se na gornji prikaz. Dajte vremena za ispravak i pitajte učenika koji mu je znak pomogao pronaći pravo mjesto.';
  }
  const labels = task.fields.slice(-3).map(label => '„' + label + '“');
  const intro = 'Prođite redom kroz polja ' + labels[0] + ', ' + labels[1] + ' i ' + labels[2] + '. ';
  if (grade <= 2 || task.fields[0] === 'draw') {
    return intro + 'Pročitajte djetetu zadatak i ostavite vremena da osmisli vlastite znakove. Prije crtanja neka dijete kaže ili pokaže svoju ideju za prvo polje. Zatim neka radi samostalno. U paru jedno dijete pokazuje svoj crtež, a drugo pokušava objasniti prizor. Ako se tumačenja razlikuju, autor može dodati detalj i ponoviti pokazivanje. Prihvatite usmeni odgovor ili pokret za završno pitanje. Procijenite kako dijete povezuje crtež s izvedbom.';
  }
  const listening = hr
    ? 'Za pjevanje ili slušanje odaberite primjer iz pripreme. Prvi put učenici prate zvuk, a drugi put bilježe opažanja. '
    : 'Za pjevanje ili slušanje izaberite primjer iz pripreme. Prvi put učenici prate zvuk, a drugi put bilježe zapažanja. ';
  return intro + listening + 'Učenici zatim razmjenjuju listove. Neka svako dijete odabere jedno polje i objasni kako je došlo do odgovora. Ako se zapisi razlikuju, ponovite samo onaj dio vježbe koji treba provjeriti. Neka učenik pokaže na kojem je mjestu promijenio odgovor i zašto. Na kraju postavite pitanje s dna lista. Smjernice otvorite nakon razgovora kako bi djeca prvo imala priliku obrazložiti vlastiti izbor.';
}

function prepare(hr: boolean) {
  const methods = techniques(hr);
  const data = activities(hr);
  const review = {
    title: 'Smjernice za pregled rada',
    text: 'Uz pitanja su navedena rješenja ili primjeri. Kod slušanja provjerite odgovor prema izvedbi koju su učenici čuli.',
    show: 'Prikaži smjernice',
    print: hr ? 'Ispiši smjernice' : 'Štampaj smjernice',
  };
  const titles = {} as Record<MusicLabId, LabSheet>;
  const about = {} as Record<MusicLabId, { age: string; text: string }>;
  const guides = {} as Record<MusicLabId, SheetGuide>;
  for (const id of MUSIC_LAB_IDS) {
    const grade = MUSIC_LAB_GRADES[id][0];
    const age = grade + '. razred';
    const task = data[id];
    const { name, warmup, criterion, learn, classroom } = methods[task.method];
    const text = name + '. ' + (grade <= 2
      ? 'Odgovor možeš nacrtati, pokazati pokretom ili izgovoriti.'
      : 'Prvo radi samostalno. Zatim u paru provjeri svoj zapis ili izvedbu.');
    titles[id] = { ...task, text, warmup, criterion, review };
    about[id] = { age, text: name + ' za ' + age + '. ' + task.activity };
    const related = MUSIC_LAB_IDS.filter(other => other !== id && data[other].method === task.method)
      .sort((a, b) => Math.abs(MUSIC_LAB_GRADES[a][0] - grade) - Math.abs(MUSIC_LAB_GRADES[b][0] - grade));
    const extra = id === 'musicLabMinor' || id === 'musicLabSix' ? 'Dodatna vježba za pripremu za predmetnu nastavu. ' : '';
    guides[id] = {
      learn: extra + learn,
      classroom: classroom + ' ' + guideFor(task, grade, hr),
      talk: [task.question],
      links: (hr ? 'Glazbena kultura, ' : 'Muzička kultura, ') + age + '.',
      related: related.length ? related.slice(0, 2) : ['musicNotes'],
    };
  }
  return { titles, about, guides };
}

export const musicLab = prepare(false);
export const musicLabHr = prepare(true);
