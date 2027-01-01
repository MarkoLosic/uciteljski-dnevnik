import { LANGUAGE_GRADES, LANGUAGE_PRACTICE_IDS, type LanguagePracticeId } from '../games/ids';
import type { SheetGuide } from './worksheetGuides/sr';

type Entry = Omit<SheetGuide, 'links'> & { title: string; text: string; about: string };

function entries(hr: boolean): Record<LanguagePracticeId, Entry> {
  return {
    langWordSteps: {
      title: 'Koliko riječi čuješ?',
      text: 'Za svaku riječ oboji jedan krug. Zatim pogodi predmet i predstavi se.',
      about: 'Tri kratke rečenice, dvije slike i početak predstavljanja omogućuju rad s djecom koja još ne čitaju samostalno. Odrasla osoba čita, a dijete pokazuje odgovor na papiru i govori o sebi.',
      learn: 'Dijete otkriva da se govor može rastaviti na riječi. Jedno ime može imati više slogova, a ipak mu pripada samo jedan kružić. U drugom zadatku sluša opis do kraja kako bi povezalo oblik predmeta s njegovom namjenom.',
      classroom: hr ? 'Izgovorite prvu rečenicu prirodnom brzinom. Zatim je ponovite i za svaku riječ spustite po jedan čep na stol. Neka dijete dodirne čep pa oboji krug. Kod druge rečenice pokušajte bez čepova. Za predstavljanje se izmjenjujte u paru. Dok jedno dijete govori o sebi, drugo sluša i pokušava zapamtiti što više pojedinosti.' :
        'Izgovorite prvu rečenicu prirodnom brzinom. Zatim je ponovite i za svaku riječ spustite po jedan čep na stol. Neka dijete dodirne čep pa oboji krug. Kod druge rečenice pokušajte bez čepova. Za predstavljanje se smjenjujte u paru. Dok jedno dijete govori o sebi, drugo sluša i pokušava zapamtiti što više pojedinosti.',
      talk: ['Koliko krugova dobiva tvoje ime?', 'Kako možeš opisati jabuku bez spominjanja boje?'],
      related: ['langPenPaths', 'langListenRhyme'],
    },
    langPenPaths: {
      title: hr ? 'Crte prije pisanja' :
        'Linije prije pisanja',
      text: 'Prati trag olovkom. Ponovi ga od označenog mjesta.',
      about: hr ? 'Na lijevoj strani svakog retka dijete vidi gotov uzorak. U sredini ga prati po isprekidanoj crti, a na desnoj strani pokušava samostalno ponoviti pokret. Crna točka označava početak.' :
        'Na lijevoj strani svakog reda dijete vidi gotov uzorak. U sredini ga prati po isprekidanoj liniji, a na desnoj strani pokušava samostalno ponoviti pokret. Crna tačka označava početak.',
      learn: hr ? 'Uspravne i vodoravne crte traže kontrolu smjera i zaustavljanje. Na izlomljenom putu dijete mijenja smjer u vrhu. Kod lukova pokušava spojiti nekoliko zaobljenih pokreta bez naglog prekida i pritom zadržati približno jednaku visinu.' :
        'Uspravne i vodoravne linije traže kontrolu smjera i zaustavljanje. Na izlomljenom putu dijete mijenja smjer u vrhu. Kod lukova pokušava spojiti nekoliko zaobljenih pokreta bez naglog prekida i pritom zadržati približno jednaku visinu.',
      classroom: hr ? 'Prije rada na papiru nacrtajte pokret u zraku cijelom rukom. Pokažite gdje podižete olovku između dviju odvojenih crta. Kod povezanih dijelova prvo prođite prstom po uzorku, a zatim uzmite olovku. Ako se ruka umori, ostavite ostatak za drugi put. Pri provjeri pratite smjer i broj ponovljenih dijelova. Prihvatite male razlike u duljini i nagibu.' :
        'Prije rada na papiru nacrtajte pokret u zraku cijelom rukom. Pokažite gdje podižete olovku između dvije odvojene linije. Kod povezanih dijelova prvo prođite prstom po uzorku, a zatim uzmite olovku. Ako se ruka umori, ostavite ostatak za drugi put. Pri provjeri pratite smjer i broj ponovljenih dijelova. Prihvatite male razlike u dužini i nagibu.',
      talk: ['Gdje treba podići olovku?', hr ? 'Koliko vrhova vidiš na izlomljenoj crti?' :
        'Koliko vrhova vidiš na izlomljenoj liniji?'],
      related: ['langWordSteps', 'langWrittenLatin'],
    },
    langListenRhyme: {
      title: 'Čujem rimu i zamišljam sliku',
      text: 'Poslušaj stihove, izaberi sliku i nacrtaj prizor iz pjesme.',
      about: 'Dvije kratke pjesničke slike vode dijete od snijega i vrapca do školskog zvona. Na dnu lista ostaje prostor da prizove pjesmu koju je slušalo u razredu i predstavi je crtežom.',
      learn: 'Dijete povezuje riječi s prizorom koji zamišlja i osluškuje završetak stiha. U početku može prepoznati rimu tako što ponovi dvije riječi jednu za drugom. Za posljednji zadatak važno je da može objasniti koja ga je riječ potakla na crtež.',
      classroom: 'Prvi put pročitajte stihove bez pokazivanja slika. Pitajte djecu kakvo su vrijeme zamislila. Nakon drugog čitanja neka odaberu znak na papiru i objasne izbor. Kod stihova o školi zastanite prije posljednje riječi i dopustite djeci da je pokušaju pogoditi. Završite pjesmom iz čitanke. Izložite različite crteže istog prizora.',
      talk: ['Koje riječi zvuče slično?', 'Kako bi zvučalo zvono da ga pokušamo oponašati?'],
      related: ['langWordSteps', 'langPoem'],
    },
    langPictureOrder: {
      title: 'Priča u tri slike',
      text: 'Poredaj slike pa ispričaj priču od početka do kraja.',
      about: 'Učenik prati promjene od sjemena u zemlji do cvijeta. Slike su namjerno izmiješane. Poslije slaganja redoslijeda dijete prepričava događaje i isti postupak primjenjuje na priču koju je slušalo.',
      learn: hr ? 'Na svakoj slici treba pronaći pojedinost koja pokazuje koliko je biljka narasla. Dijete tako dolazi do razloga za svoj izbor. Riječi prvo, zatim i na kraju pomažu mu da tri odvojene rečenice poveže u priču koju slušatelj može pratiti.' :
        'Na svakoj slici treba pronaći pojedinost koja pokazuje koliko je biljka narasla. Dijete tako dolazi do razloga za svoj izbor. Riječi prvo, zatim i na kraju pomažu mu da tri odvojene rečenice poveže u priču koju slušalac može pratiti.',
      classroom: 'Prekrijte donji dio lista. Pozovite učenika da pokaže gdje bi započeo priču i objasni zašto. Mlađe dijete može redoslijed pokazati prstom, a brojeve upisuje odrasla osoba. U drugom krugu neka tri učenika ispričaju po jednu rečenicu. Za završetak pročitajte priču iz čitanke i potražite događaj koji mijenja položaj glavnog lika.',
      talk: ['Kako znaš koja slika dolazi zadnja?', hr ? 'Što se dogodilo između početka i kraja?' :
        'Šta se dogodilo između početka i kraja?'],
      related: ['langPictureStory', 'langCharacterClues'],
    },
    langNamingActions: {
      title: hr ? 'Tko vrši radnju i što radi?' :
        'Ko vrši radnju i šta radi?',
      text: hr ? 'Razvrstaj imena bića, predmeta i pojava. Pronađi tko što radi.' :
        'Razvrstaj imena bića, predmeta i pojava. Pronađi ko šta radi.',
      about: hr ? 'Na početku učenik razvrstava devet riječi prema onome što imenuju. Zatim iz tri rečenice izdvaja nositelja radnje i na kraju bira radnju koja odgovara svakoj životinji.' :
        'Na početku učenik razvrstava devet riječi prema onome što imenuju. Zatim iz tri rečenice izdvaja vršioca radnje i na kraju bira radnju koja odgovara svakoj životinji.',
      learn: 'Učenik razlikuje ime bića od riječi koja govori što to biće radi. Rečenica u kojoj radnja dolazi prije imena pomaže da dijete sluša smisao cijele rečenice. U prvom zadatku treba prepoznati da i biljka pripada živim bićima.',
      classroom: 'Pripremite po jednu karticu za svaku riječ iz prvog zadatka. Na tri mjesta postavite oznake za bića, predmete i pojave. Svako dijete polaže karticu i obrazlaže svoj izbor. Kod rečenica jedno dijete može oponašati radnju, a drugo je imenuje. U posljednjem zadatku pročitajte sve ponuđene riječi prije dopunjavanja. Na kraju zamijenite red riječi u jednoj rečenici.',
      talk: ['Gdje pripada ruža?', hr ? 'Tko pliva u najkraćoj rečenici o patki?' :
        'Ko pliva u najkraćoj rečenici o patki?'],
      related: ['langSchoolSigns', 'langWordTypes'],
    },
    langSchoolSigns: {
      title: 'Naziv škole i nabrajanje',
      text: hr ? 'Ispravi velika slova i dodaj navodnike, dvotočku i zareze.' :
        'Ispravi velika slova i dodaj navodnike, dvotačku i zareze.',
      about: 'Na primjerima dva naziva škola i kratkog poziva na priredbu dijete uvježbava kako se pišu vlastita imena. Predmeti iz školske torbe daju poznat sadržaj za prvo nabrajanje.',
      learn: 'Dijete otkriva gdje počinje naziv ustanove i gdje se unutar njega nalazi ime osobe. Kod nabrajanja traži riječ ili izraz koji najavljuje cijeli niz. Zatim određuje gdje pripadaju zarezi i kako posljednji član povezati s prethodnim.',
      classroom: 'Napišite naziv škole na dvije papirne trake. Na jednu stavite vrstu ustanove, a na drugu ime osobe. Neka djeca pokažu koji dio stavljaju u navodnike. Zatim izvadite četiri predmeta iz torbe, izgovorite najavu i polako ih nabrojite. Na kraju učenici samostalno uređuju poziv na priredbu. U paru provjeravaju prvo velika slova, a zatim znakove.',
      talk: ['Koja riječ najavljuje stvari iz torbe?', hr ? 'Što stoji ispred posljednjeg člana niza?' :
        'Šta stoji ispred posljednjeg člana niza?'],
      related: ['langNamingActions', 'langProperNames'],
    },
    langLetterLab: {
      title: 'Početno slovo i pisana riječ',
      text: 'Dopuni riječi malim slovom i prepiši ih pisanim slovima.',
      about: hr ? 'Svaka od trideset riječi ima izostavljeno početno slovo. Veliko slovo iznad riječi daje trag, a crta ispod nje služi za vježbu pisanja cijele riječi. Razred može raditi samo odabrana slova.' :
        'Svaka od trideset riječi ima izostavljeno početno slovo. Veliko slovo iznad riječi daje trag, a linija ispod nje služi za vježbu pisanja cijele riječi. Razred može raditi samo odabrana slova.',
      learn: 'Učenik povezuje veliko i malo slovo i provjerava kako se početak spaja s ostatkom riječi. Posebnu pažnju zaslužuju lj, nj i dž. Na latinici se svako od tih slova zapisuje pomoću dva znaka, dok ga u ćirilici predstavlja jedan znak.',
      classroom: hr ? 'Odaberite polja sa slovima koja su već obrađena. Na ploči pokažite školski oblik pisanog slova i spoj sa sljedećim slovom. Učenik prvo izgovara cijelu riječ pa je zapisuje. U paru provjerite jesu li sačuvana sva slova i njihov redoslijed. Ključ služi provjeri teksta. Oblik rukopisa provjerite prema uzorku iz razreda.' :
        'Odaberite polja sa slovima koja su već obrađena. Na tabli pokažite školski oblik pisanog slova i spoj sa sljedećim slovom. Učenik prvo izgovara cijelu riječ pa je zapisuje. U paru provjerite jesu li sačuvana sva slova i njihov redoslijed. Ključ služi provjeri teksta. Oblik rukopisa provjerite prema uzorku iz razreda.',
      talk: ['Koje slovo nedostaje riječi avion?', 'Kako se početak riječi ljeto zapisuje na oba pisma?'],
      related: ['langWrittenLatin', 'langWrittenCyrillic'],
    },
    langCharacterClues: {
      title: hr ? 'Što postupak otkriva o liku?' :
        'Šta postupak otkriva o liku?',
      text: 'Pročitaj kratku priču i pronađi postupak koji otkriva osobinu lika.',
      about: 'U kratkoj priči o Uni i dječaku na stepenicama učenik pronalazi problem i način na koji lik odgovara na njega. Zatim sličan primjer traži u djelu koje čita u školi.',
      learn: 'Učenik razlikuje podatak koji je izričito napisan od zaključka koji izvodi iz ponašanja lika. Za izbor osobine traži dokaz u tekstu. Može odabrati i riječ izvan ponuđenog niza ako zna pokazati koji je postupak podupire.',
      classroom: 'Pročitajte priču do trenutka kada Una zastane. Prikupite nekoliko pretpostavki pa pročitajte ostatak. Neka učenici označe jednu rečenicu koja im je pomogla da promijene ili potvrde mišljenje. Kod lektire izaberite kratak odlomak koji svi imaju pred sobom. Jedno dijete navodi osobinu, a drugo traži postupak koji bi mogao poslužiti kao dokaz.',
      talk: [hr ? 'Što sigurno znamo o dječaku?' :
        'Šta sigurno znamo o dječaku?', 'Može li isti postupak otkriti dvije osobine?'],
      related: ['langBookReport', 'langPictureOrder'],
    },
    langDetails: {
      title: 'Opis koji mogu zamisliti',
      text: 'Pronađi pojedinosti u tekstu, a zatim sastavi kratak opis.',
      about: hr ? 'Prvi primjer vodi kroz sobu s mirisom mente i zvukom sata. U drugom primjeru učenik razdvaja ono što može vidjeti na dječaku od onoga što saznaje o njegovim osjećajima.' :
        'Prvi primjer vodi kroz sobu s mirisom mente i zvukom sata. U drugom primjeru učenik razdvaja ono što može vidjeti na dječaku od onoga što saznaje o njegovim osjećanjima.',
      learn: hr ? 'Opis postaje jasniji kada učenik imenuje pojedinost umjesto da cijeli prizor nazove lijepim. Uočavanje boje, zvuka i mirisa otvara različite načine opisivanja. Kod osobe je korisno razlikovati vanjski izgled od unutarnjeg doživljaja.' :
        'Opis postaje jasniji kada učenik imenuje pojedinost umjesto da cijeli prizor nazove lijepim. Uočavanje boje, zvuka i mirisa otvara različite načine opisivanja. Kod osobe je korisno razlikovati vanjski izgled od unutrašnjeg doživljaja.',
      classroom: hr ? 'Zamolite djecu da nakon prvog čitanja zatvore oči i kažu čega se sjećaju. Ponovite čitanje i provjerite jesu li spomenute pojedinosti zaista u tekstu. Za vlastiti opis neka odaberu predmet, osobu ili prizor iz neposredne okoline. U paru pročitajte opise bez otkrivanja naslova. Slušatelj može reći koja mu je pojedinost najviše pomogla da zamisli prizor.' :
        'Zamolite djecu da nakon prvog čitanja zatvore oči i kažu čega se sjećaju. Ponovite čitanje i provjerite jesu li spomenute pojedinosti zaista u tekstu. Za vlastiti opis neka odaberu predmet, osobu ili prizor iz neposredne okoline. U paru pročitajte opise bez otkrivanja naslova. Slušalac može reći koja mu je pojedinost najviše pomogla da zamisli prizor.',
      talk: ['Kako znaš da je dječak zabrinut?', 'Koji bi zvuk dodao opisu školskog dvorišta?'],
      related: ['langDescribingWords', 'langCharacterClues'],
    },
    langLineBreaks: {
      title: hr ? 'Riječ na kraju retka' :
        'Riječ na kraju reda',
      text: hr ? 'Pronađi granicu sloga i označi gdje možeš nastaviti riječ u novom retku.' :
        'Pronađi granicu sloga i označi gdje možeš nastaviti riječ u novom redu.',
      about: hr ? 'Od četiri kratke riječi do zapisa kroz dva retka učenik uvježbava prenošenje dijela riječi. U sredini lista bira između dva ponuđena zapisa i objašnjava što se događa sa slovima lj, nj i dž.' :
        'Od četiri kratke riječi do zapisa kroz dva reda učenik uvježbava prenošenje dijela riječi. U sredini lista bira između dva ponuđena zapisa i objašnjava što se događa sa slovima lj, nj i dž.',
      learn: hr ? 'Dijete povezuje izgovor slogova s onim što vidi na papiru. Kad se riječ nastavlja u sljedećem retku, crtica ostaje uz dio koji je već napisan. Učenik na primjerima vidi zašto je važno sačuvati cijelo slovo i kada je zapisano pomoću dva znaka.' :
        'Dijete povezuje izgovor slogova s onim što vidi na papiru. Kad se riječ nastavlja u sljedećem redu, crtica ostaje uz dio koji je već napisan. Učenik na primjerima vidi zašto je važno sačuvati cijelo slovo i kada je zapisano pomoću dva znaka.',
      classroom: 'Napišite riječ na usku traku papira i neka učenik pljeskom odredi slogove. Pokažite mjesto na kojem se traka može presaviti. Prije posljednjeg zadatka podijelite prostor na tri dijela kako bi svaka riječ dobila svoje mjesto. Pročitajte spojene dijelove i provjerite je li koje slovo izostavljeno ili ponovljeno.',
      talk: ['Gdje ostaje crtica?', hr ? 'Koji dio riječi knjiga ostaje u prvom retku?' :
        'Koji dio riječi knjiga ostaje u prvom redu?'],
      related: ['langVowels', 'langSyllables'],
    },
    langFolkForms: {
      title: 'Poslovica, zagonetka i brzalica',
      text: 'Objasni poruku, pronađi skriveni predmet i isprobaj brzalicu.',
      about: 'Četiri kratka oblika usmene književnosti staju na jedan list. Učenik povezuje poslovicu s iskustvom iz škole, traži predmet prema tragovima te razlikuje pitalicu od brzalice.',
      learn: hr ? 'Za razumijevanje poslovice korisno je zamisliti konkretnu situaciju u kojoj bi je netko izgovorio. Zagonetka traži povezivanje dva naizgled neobična podatka. U brzalici pažnja prelazi sa značenja na zvuk i precizan izgovor glasova koji se ponavljaju.' :
        'Za razumijevanje poslovice korisno je zamisliti konkretnu situaciju u kojoj bi je neko izgovorio. Zagonetka traži povezivanje dva naizgled neobična podatka. U brzalici pažnja prelazi sa značenja na zvuk i precizan izgovor glasova koji se ponavljaju.',
      classroom: 'Pokažite nekoliko predmeta iz učionice. Neka svako izabere jedan posao za koji bi mu trebao neki od tih predmeta. Pročitajte poslovicu i povežite je s njihovim primjerima. Kod zagonetke zatražite da učenik obrazloži oba traga. Brzalicu prvo izgovorite zajedno i polako, a brzinu povećajte tek kada svaka riječ ostane jasna. Pokušajte dodati još jednu riječ s istim glasom.',
      talk: ['Kako češalj može imati zube?', 'Po čemu prepoznaješ brzalicu?'],
      related: ['langWordFamilies', 'langListenRhyme'],
    },
    langMessages: {
      title: 'Pozivnica, čestitka i razglednica',
      text: 'Pronađi podatke u pozivnici i napiši dvije kratke poruke.',
      about: 'Poziv na izložbu crteža, čestitka za nagradu i razglednica s izleta pokazuju kako se poruka mijenja prema prilici. Učenik dobiva i podatke potrebne za adresiranje razglednice.',
      learn: 'Kod pozivnice treba prepoznati informacije bez kojih gost ne bi znao kamo i kada doći. Čestitka ističe razlog zbog kojeg se nekome obraćamo. Razglednica uz kratak doživljaj sadrži i podatke prema kojima će poruka stići na pravo mjesto.',
      classroom: 'Zamolite učenike da iz pozivnice izdvoje sve što bi upisali u svoj kalendar. Zatim sakrijte jedan podatak i razgovarajte o tome što bi još morali pitati. Kod čestitke dopustite različite načine obraćanja. U posljednjem zadatku ostavite jednu stranu prostora za poruku, a drugu za adresu. Koristite izmišljene podatke s lista.',
      talk: ['Kako znaš gdje se održava izložba?', 'Zašto je važno potpisati čestitku?'],
      related: ['langReports', 'langSchoolSigns'],
    },
    langDescribingWords: {
      title: 'Pridjev uz imenicu',
      text: 'Pronađi pridjeve, prilagodi ih imenicama i objasni njihovo značenje.',
      about: 'Učenik iz dvije rečenice izdvaja riječi koje opisuju bića i predmete. Zatim jedan pridjev povezuje sa šest oblika imenica. Završni primjeri proširuju opis na materijal, pripadnost, vrijeme i mjesto.',
      learn: 'Isti pridjev može imati različite završetke uz različite imenice. Učenik prati što se mijenja kada se umjesto jednog šala pojavi više šalova. U posljednjem dijelu razlikuje osobinu predmeta od podatka o tome od čega je napravljen ili kome pripada.',
      classroom: hr ? 'Za početak neka djeca podcrtaju imenice i strelicom ih povežu s pridjevima. U drugom zadatku pročitajte prvo sve primjere u jednini pa ih usporedite s množinom. Mlađim učenicima ponudite samo prva dva zadatka. Kad uvedete ostale vrste pridjeva, vratite se na posljednji dio i tražite pitanje koje odgovara svakom primjeru.' :
        'Za početak neka djeca podvuku imenice i strelicom ih povežu s pridjevima. U drugom zadatku pročitajte prvo sve primjere u jednini pa ih uporedite s množinom. Mlađim učenicima ponudite samo prva dva zadatka. Kad uvedete ostale vrste pridjeva, vratite se na posljednji dio i tražite pitanje koje odgovara svakom primjeru.',
      talk: ['Kako se mijenja riječ zelen uz imenicu polje?', 'Koji pridjev govori o pripadnosti?'],
      related: ['langDetails', 'langProperNames'],
    },
    langWordFamilies: {
      title: hr ? 'Obitelji riječi, sinonimi i antonimi' :
        'Porodice riječi, sinonimi i antonimi',
      text: 'Pronađi srodne riječi i otkrij koje imaju slično ili suprotno značenje.',
      about: hr ? 'Dvije obitelji riječi skrivaju po jednog uljeza. Zatim učenik pronalazi parove sličnog značenja i dodaje im suprotnosti. Posljednji zadatak vodi od umanjenice preko osnovne riječi do uvećanice.' :
        'Dvije porodice riječi skrivaju po jednog uljeza. Zatim učenik pronalazi parove sličnog značenja i dodaje im suprotnosti. Posljednji zadatak vodi od umanjenice preko osnovne riječi do uvećanice.',
      learn: 'Učenik uči da sličan početak riječi može zavarati. Kod srodnih riječi traži zajednički dio i vezu u značenju. Za sinonime treba provjeriti mogu li se dvije riječi zamijeniti u istoj rečenici tako da njezin smisao ostane približno isti.',
      classroom: 'Ispišite riječi prvog zadatka na kartice. Neka dijete prvo ukloni uljeza pa objasni kako su ostale riječi povezane. Za drugi zadatak smislite kratku rečenicu o liku iz priče. Pročitajte je sa sinonimom pa s antonimom i poslušajte kako se mijenja slika lika. U završnici nacrtajte tri kuće različitih veličina i pridružite im nazive.',
      talk: [hr ? 'Zašto zima ne pripada obitelji riječi zid?' :
        'Zašto zima ne pripada porodici riječi zid?', 'Kako bi opisao veoma veliku ribu?'],
      related: ['langOpposites', 'langDiminutives'],
    },
    langTimeOrder: {
      title: 'Pričanje od početka ili od kraja',
      text: 'Složi događaje po vremenu i ispričaj doživljaj počevši od završetka.',
      about: hr ? 'Tri rečenice o utrci daju građu za dva načina pričanja. U prvom pokušaju učenik prati događaje od jutra do cilja. U drugom počinje medaljom i vraća se na raniji trenutak.' :
        'Tri rečenice o trci daju građu za dva načina pričanja. U prvom pokušaju učenik prati događaje od jutra do cilja. U drugom počinje medaljom i vraća se na raniji trenutak.',
      learn: 'Učenik razlikuje vrijeme događaja od redoslijeda kojim ih pripovjedač otkriva. Povratak u prošlost postaje jasniji kada postoji predmet koji pokreće sjećanje. U vlastitom sastavu učenik bira pojedinost koja može odigrati tu ulogu.',
      classroom: hr ? 'Pročitajte svaku rečenicu na zasebnoj kartici. Neka učenici slože kartice i objasne po čemu znaju što se dogodilo prije. Premjestite završnu karticu na početak i potražite rečenicu koja može povezati medalju s jutrom. Završni tekst učenici razmjenjuju u paru. Slušatelj prepričava što se stvarno dogodilo redom, a autor provjerava je li priča dovoljno jasna.' :
        'Pročitajte svaku rečenicu na zasebnoj kartici. Neka učenici slože kartice i objasne po čemu znaju što se dogodilo prije. Premjestite završnu karticu na početak i potražite rečenicu koja može povezati medalju s jutrom. Završni tekst učenici razmjenjuju u paru. Slušalac prepričava šta se stvarno dogodilo redom, a autor provjerava je li priča dovoljno jasna.',
      talk: ['Koji predmet pokreće sjećanje?', 'Kakav bi naslov odgovarao priči koja počinje na cilju?'],
      related: ['langStoryPlan', 'langDetails'],
    },
    langProperNames: {
      title: hr ? 'Veliko slovo i posvojni pridjevi' :
        'Veliko slovo i prisvojni pridjevi',
      text: 'Ispravi nazive i izvedi pridjeve od imena ljudi i gradova.',
      about: hr ? 'Na istom listu učenik uređuje višečlane nazive države, grada, ulice i ustanove. Zatim prelazi na blagdan i ime planeta. Posljednji zadatak sadrži šest primjera tvorbe pridjeva.' :
        'Na istom listu učenik uređuje višečlane nazive države, grada, ulice i ustanove. Zatim prelazi na praznik i ime planete. Posljednji zadatak sadrži šest primjera tvorbe pridjeva.',
      learn: 'Učenik razlikuje dijelove naziva koji su i sami vlastita imena od ostalih riječi. Zatim prati kako se mijenja početno slovo kada od imena osobe ili grada nastane pridjev. Važan trag u toj odluci daje nastavak pridjeva.',
      classroom: 'Prije pisanja neka učenici pročitaju svaki naziv kao cjelinu. Na posebnom papiru zapišite državu pa pokažite gdje se njezino ime ponovo pojavljuje u nazivu muzeja. Kod pridjeva podijelite papir na dva dijela za imena osoba i imena gradova. Neka učenik zaokruži nastavak svakog nastalog pridjeva. Na kraju prepišite parove uz imenicu koja im pripada.',
      talk: ['Koja riječ povezuje dva dijela imena države?', 'Kako ćeš napisati pridjev izveden od imena Marko?'],
      related: ['langDescribingWords', 'langSchoolSigns'],
    },
    langReports: {
      title: hr ? 'Vijest, izvješće i intervju' :
        'Vijest, izvještaj i intervju',
      text: 'Prikupi pet podataka, napiši naslov i pripremi pitanja za razgovor.',
      about: hr ? 'Kratka vijest o sadnji lipa služi kao izvor za školski list. Učenik izdvaja podatke o događaju, dopunjava ih redoslijedom radnji i priprema dva pitanja za jednog od sudionika.' :
        'Kratka vijest o sadnji lipa služi kao izvor za školski list. Učenik izdvaja podatke o događaju, dopunjava ih redoslijedom radnji i priprema dva pitanja za jednog od učesnika.',
      learn: hr ? 'Čitatelj treba saznati tko je nešto učinio, gdje, kada i s kojom namjerom. Izvješće daje više pojedinosti o toku događaja. U intervjuu učenik traži nove informacije koje može dobiti od osobe koja je bila prisutna.' :
        'Čitalac treba saznati ko je nešto učinio, gdje, kada i s kojom namjerom. Izvještaj daje više pojedinosti o toku događaja. U intervjuu učenik traži nove informacije koje može dobiti od osobe koja je bila prisutna.',
      classroom: hr ? 'Pročitajte vijest naglas pa prekrijte tekst. Zapišite čega se učenici sjećaju i provjerite podatke prema izvorniku. Za naslov odaberite jednu pojedinost koja će privući pažnju i ostati vjerna tekstu. Zatim neka učenici u paru preuzmu uloge novinara i sudionika. Nakon razgovora provjerite koje su činjenice bile zadane, a koje je sugovornik dodao u igri.' :
        'Pročitajte vijest naglas pa prekrijte tekst. Zapišite čega se učenici sjećaju i provjerite podatke prema izvorniku. Za naslov odaberite jednu pojedinost koja će privući pažnju i ostati vjerna tekstu. Zatim neka učenici u paru preuzmu uloge novinara i učesnika. Nakon razgovora provjerite koje su činjenice bile zadane, a koje je sagovornik dodao u igri.',
      talk: [hr ? 'Što već znamo iz prve rečenice?' :
        'Šta već znamo iz prve rečenice?', 'Kako bi postavio pitanje koje traži duži odgovor?'],
      related: ['langMessages', 'langTimeOrder'],
    },
    langNounGroups: {
      title: 'Vrste, rod i broj imenica',
      text: hr ? 'Odredi što imenice označavaju i promatraj kako se slažu s drugim riječima.' :
        'Odredi šta imenice označavaju i posmatraj kako se slažu s drugim riječima.',
      about: 'Pet imenica otvara razgovor o vlastitim, zajedničkim, zbirnim, gradivnim i misaonim imenicama. U rečenicama koje slijede učenik utvrđuje rod i broj, a zatim mijenja oblik glagola uz zbirnu imenicu.',
      learn: 'Riječ lišće upućuje na mnogo listova, a uz nju u zadanoj rečenici stoji glagol u jednini. Učenik otkriva zašto je pri određivanju broja korisno obratiti pažnju i na druge riječi u rečenici. Slično može provjeriti rod prema pridjevu.',
      classroom: hr ? 'Nacrtajte nekoliko listova na grani. Ispod crteža upišite dvije rečenice, jednu s imenicom listovi, a drugu s imenicom lišće. Neka učenici podcrtaju glagole i objasne promjenu. U završnom primjeru samostalno primjenjuju isti postupak na cvjetove. Pojam misaone imenice uvedite tek kada ga obrađujete u razredu.' :
        'Nacrtajte nekoliko listova na grani. Ispod crteža upišite dvije rečenice, jednu s imenicom listovi, a drugu s imenicom lišće. Neka učenici podvuku glagole i objasne promjenu. U završnom primjeru samostalno primjenjuju isti postupak na cvjetove. Pojam misaone imenice uvedite tek kada ga obrađujete u razredu.',
      talk: ['Kako znaš kojeg je roda riječ brašno?', 'Zašto kažemo da lišće pada?'],
      related: ['langGenderNumber', 'langDescribingWords'],
    },
    langPronouns: {
      title: 'Zamjenice u rečenici',
      text: 'Zamijeni imena, skrati oblike i pronađi tri vrste zamjenica.',
      about: hr ? 'Četiri kratke rečenice traže zamjenu imena osobnom zamjenicom. Učenik zatim prelazi na duže i kraće oblike i na kraju u razgovoru o torbi traži upitnu, pokaznu i posvojnu zamjenicu.' :
        'Četiri kratke rečenice traže zamjenu imena ličnom zamjenicom. Učenik zatim prelazi na duže i kraće oblike i na kraju u razgovoru o torbi traži upitnu, pokaznu i prisvojnu zamjenicu.',
      learn: 'Prilikom zamjene imena treba sačuvati podatak o broju i rodu osoba. Kod kraćih oblika važno je poslušati kako se zamjenica uklapa u cijelu rečenicu jer se može promijeniti i položaj drugih riječi. U pitanju o torbi različite zamjenice imaju različite zadatke.',
      classroom: 'Najprije ispišite imena na kartice i pokrijte ih odgovarajućom zamjenicom. Prvi dio može poslužiti kao zasebna vježba za jedninu i množinu. Za dodatno gradivo izrežite drugu rečenicu na riječi pa isprobajte redoslijed nakon zamjene dužeg oblika kraćim. U posljednjem dijelu pokažite na predmet dok izgovarate pitanje.',
      talk: ['Kada ćeš upotrijebiti riječ one?', 'Koja zamjenica pokazuje o kojoj je torbi riječ?'],
      related: ['langSentenceParts', 'langCases'],
    },
    langNumerals: {
      title: 'Glavni, redni i zbirni brojevi',
      text: 'Pronađi brojeve u tekstu i zapiši ih riječima uz imenice.',
      about: hr ? 'Ptice na grani i djeca koja ih slušaju daju tri primjera upotrebe brojeva. Učenik zatim pretvara zapis znamenkama u riječi i bira oblik koji odgovara imenici u rečenici.' :
        'Ptice na grani i djeca koja ih slušaju daju tri primjera upotrebe brojeva. Učenik zatim pretvara zapis ciframa u riječi i bira oblik koji odgovara imenici u rečenici.',
      learn: hr ? 'Količina i mjesto u nizu traže različite riječi. Učenik otkriva zašto se isti broj čita različito uz knjige i uz stranicu knjige. U primjerima s malim brojevima provjerava kako na izbor oblika utječu rod imenice i uloga cijelog izraza.' :
        'Količina i mjesto u nizu traže različite riječi. Učenik otkriva zašto se isti broj čita različito uz knjige i uz stranicu knjige. U primjerima s malim brojevima provjerava kako na izbor oblika utiču rod imenice i uloga cijelog izraza.',
      classroom: 'Poredajte pet predmeta i pitajte koliko ih ima. Zatim zatražite da učenik pokaže drugi predmet. U paru pročitajte primjere s brojem dvanaest i potražite znak koji mijenja čitanje. U posljednjem dijelu neka učenici izgovore cijelu rečenicu prije nego što je zapišu. Provjerite mogu li objasniti zašto se u prvom primjeru oblik riječi jedan promijenio.',
      talk: ['Kako čitaš broj uz riječ stranica?', 'Koja riječ zajedno označava dvoje djece?'],
      related: ['langNounGroups', 'langReview'],
    },
    langReview: {
      title: 'Ponavljanje gramatike i pravopisa',
      text: 'Uredi rečenicu, razvrstaj riječi i prenesi poruku svojim riječima.',
      about: 'Kratko ponavljanje počinje ispravljanjem rečenice o posjeti Novom Sadu. Slijede dvije rečenice o životinjama i zadatak u kojem se određuju glavni članovi rečenice i prepričavaju riječi jednog lika.',
      learn: 'Učenik se prebacuje s pravopisnog pitanja na značenje riječi i njezinu ulogu u rečenici. Riječ koja govori kako pas trči može poslužiti za razgovor o razlici između opisa životinje i načina na koji se kreće. Kod prepričavanja treba sačuvati smisao poruke.',
      classroom: 'Podijelite rad u tri kratka kruga. Prvo provjerite vlastita imena i znak na kraju rečenice. Zatim neka učenici različitim bojama označe tražene vrste riječi i objasne zašto je jedna ostala neoznačena. Na kraju neka jedno dijete izgovori riječi lika, a drugo ih prenese ostatku razreda. Zabilježite kojoj se temi treba vratiti.',
      talk: ['Zašto dvije riječi u nazivu grada počinju velikim slovom?', 'Kako se mijenja glagol volim kada govoriš o Dini?'],
      related: ['langProperNames', 'langDirectSpeech'],
    },
    langWordClasses: {
      title: hr ? 'Promjenjive i nepromjenjive riječi' :
        'Promjenljive i nepromjenljive riječi',
      text: 'Razvrstaj riječi, prepoznaj njihovu vrstu i odredi značenje priloga.',
      about: hr ? 'Dodatna vježba počinje razvrstavanjem sedam riječi prema mogućnosti promjene oblika. Druga rečenica sadrži uzvik, prilog, prijedlog, veznik i česticu. Na kraju učenik povezuje priloge s pitanjima na koja odgovaraju.' :
        'Dodatna vježba počinje razvrstavanjem sedam riječi prema mogućnosti promjene oblika. Druga rečenica sadrži uzvik, prilog, prijedlog, veznik i riječcu. Na kraju učenik povezuje priloge s pitanjima na koja odgovaraju.',
      learn: 'Oblik riječi ponekad može pripadati različitim vrstama pa se pri odlučivanju treba vratiti cijeloj rečenici. U primjeru s Anom riječ brzo opisuje način pisanja. U posljednjem dijelu učenik razlikuje podatke o vremenu, mjestu, trajanju i načinu radnje.',
      classroom: 'Izgovorite rečenicu o Ani, a zatim je preoblikujte tako da piše više osoba. Neka učenici pokažu koje su se riječi promijenile. Za svaku preostalu riječ razmotrite može li promijeniti oblik u drugom primjeru. U završnici radite u paru. Jedan učenik čita rečenicu bez priloga, drugi postavlja pitanje kojim vraća izostavljeni podatak.',
      talk: ['Kako Ana piše?', 'Koje pitanje pomaže pronaći riječ ovdje?'],
      related: ['langReview', 'langVerbAspect'],
    },
    langVerbAspect: {
      title: 'Glagolski vid i glagolski rod',
      text: 'Sastavi glagolske parove, odredi vid i istraži vezu s objektom.',
      about: hr ? 'Učenik povezuje tri para glagola koji opisuju pisanje, čitanje i otvaranje. Zatim ih razvrstava prema vidu i u tri nove rečenice pronalazi primjere prijelaznih, neprijelaznih i povratnih glagola.' :
        'Učenik povezuje tri para glagola koji opisuju pisanje, čitanje i otvaranje. Zatim ih razvrstava prema vidu i u tri nove rečenice pronalazi primjere prelaznih, neprelaznih i povratnih glagola.',
      learn: hr ? 'Kod vida pažnja je na načinu predstavljanja radnje. Učenik uspoređuje čitanje koje traje s čitanjem prikazanim kao dovršena cjelina. Kod glagolskog roda usmjerava pažnju na odnos između glagola i drugih riječi. Primjer sa Sarom omogućuje da prepozna predmet čitanja.' :
        'Kod vida pažnja je na načinu predstavljanja radnje. Učenik poredi čitanje koje traje s čitanjem prikazanim kao dovršena cjelina. Kod glagolskog roda usmjerava pažnju na odnos između glagola i drugih riječi. Primjer sa Sarom omogućuje da prepozna predmet čitanja.',
      classroom: hr ? 'Pripremite šest kartica i tražite da učenici prvo sastave parove prema značenju. Svaki par neka upotrijebe u dvije kratke rečenice. Tek nakon objašnjenja razlike upišite nazive za vid. U posljednjem zadatku podcrtajte cijeli glagolski izraz, uključujući riječ se gdje postoji. Zatražite da učenik postavi pitanje uz glagol čitati i navede odgovor iz primjera.' :
        'Pripremite šest kartica i tražite da učenici prvo sastave parove prema značenju. Svaki par neka upotrijebe u dvije kratke rečenice. Tek nakon objašnjenja razlike upišite nazive za vid. U posljednjem zadatku podvucite cijeli glagolski izraz, uključujući riječ se gdje postoji. Zatražite da učenik postavi pitanje uz glagol čitati i navede odgovor iz primjera.',
      talk: ['Po čemu se razlikuju čitati i pročitati?', hr ? 'Što Sara čita?' :
        'Šta Sara čita?'],
      related: ['langVerbTenses', 'langWordClasses'],
    },
  };
}

function prepare(hr: boolean) {
  const data = entries(hr);
  const titles = {} as Record<LanguagePracticeId, { title: string; text: string }>;
  const about = {} as Record<LanguagePracticeId, { age: string; text: string }>;
  const guides = {} as Record<LanguagePracticeId, SheetGuide>;
  for (const id of LANGUAGE_PRACTICE_IDS) {
    const { title, text, about: description, ...guide } = data[id];
    const [first, last] = LANGUAGE_GRADES[id];
    const age = (first === last ? String(first) : first + '–' + last) + '. razred';
    const extra = id === 'langWordClasses' || id === 'langVerbAspect';
    titles[id] = { title: extra ? 'Dodatno · ' + title : title, text };
    about[id] = { age, text: description };
    guides[id] = { ...guide, links: (hr ? 'Hrvatski jezik, ' : 'Maternji jezik i književnost, ') + age + '.' };
  }
  return { titles, about, guides };
}

export const languagePractice = prepare(false);
export const languagePracticeHr = prepare(true);
