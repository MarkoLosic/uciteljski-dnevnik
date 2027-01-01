import { THOUSAND_IDS, type ThousandId } from '../games/ids';
import type { SheetGuide } from './worksheetGuides/sr';

type Entry = SheetGuide & { title: string; text: string; about: string };

// Uputstvo ide na papir. Primjeri, pitanja i savjeti ostaju na stranici za odrasle.
function entries(hr: boolean): Record<ThousandId, Entry> {
  return {
    mathReview100: {
      title: 'Četiri računske operacije do 100',
      text: 'Riješi račune, a zatim otkrij koliko je karata ostalo za predstavu.',
      about: 'Dvadeset četiri kratka računa i priča o prodaji karata. Prvi dio provjerava računanje do 100, a drugi poznavanje tablice množenja i dijeljenja.',
      learn: hr ? 'Dijete bira račun na temelju onoga što zna o kartama. Broj kupljenih kompleta i broj karata u svakom kompletu daju ukupan broj prodanih karata. Tek kada tu količinu odvoji od svih karata, zna koliko ih je ostalo. Obratite pažnju na to zna li dijete objasniti što predstavlja svaki broj.' :
        'Dijete bira račun na osnovu onoga što zna o kartama. Broj kupljenih kompleta i broj karata u svakom kompletu daju ukupan broj prodanih karata. Tek kada tu količinu odvoji od svih karata, zna koliko ih je ostalo. Obratite pažnju na to zna li dijete objasniti što predstavlja svaki broj.',
      classroom: hr ? 'Prekrijte dva donja zadatka papirom i dajte paru po jedan red računa. Neka svatko najprije radi samostalno, a zatim objasni jedan postupak. Kod tablice potražite račune koji se mogu provjeriti obrnutom operacijom. Prije rješavanja priče nacrtajte nekoliko povezanih ulaznica i dogovorite što čini jedan komplet.' :
        'Prekrijte dva donja zadatka papirom i dajte paru po jedan red računa. Neka svako najprije radi samostalno, a zatim objasni jedan postupak. Kod tablice potražite račune koji se mogu provjeriti obrnutom operacijom. Prije rješavanja priče nacrtajte nekoliko povezanih ulaznica i dogovorite što čini jedan komplet.',
      talk: ['Kako možeš provjeriti rezultat dijeljenja?', 'Koji bi se broj u priči promijenio kad bi u kompletu bila jedna karta više?'],
      links: 'Matematika, 3. i 4. razred. Ponavljanje prije računanja do 1000.',
      related: ['mathMental1000', 'mathScale1000'],
    },
    mathPlace1000: {
      title: hr ? 'Znamenke i mjesna vrijednost do 1000' : 'Cifre i mjesna vrijednost do 1000',
      text: hr ? 'Zapiši brojeve, rastavi ih na stotice, desetice i jedinice i pronađi manji broj u paru.' :
        'Zapiši brojeve, rastavi ih na stotine, desetice i jedinice i pronađi manji broj u paru.',
      about: hr ? 'Od punih stotica do brojeva s nulom u sredini. Dijete čita brojeve zapisane riječima, rastavlja ih na dijelove, traži susjedne brojeve i prepoznaje parnost.' :
        'Od punih stotina do brojeva s nulom u sredini. Dijete čita brojeve zapisane riječima, rastavlja ih na dijelove, traži susjedne brojeve i prepoznaje parnost.',
      learn: hr ? 'U broju 306 nula čuva mjesto desetica. Kad dijete kaže koliko stotica, desetica i jedinica vidi, može objasniti zašto u zapisu ne smije izostaviti nulu. Pri usporedbi brojeva kreće od stotica. Ako su one jednake, prelazi na desetice i tek potom na jedinice.' :
        'U broju 306 nula čuva mjesto desetica. Kad dijete kaže koliko stotina, desetica i jedinica vidi, može objasniti zašto u zapisu ne smije izostaviti nulu. Pri poređenju brojeva kreće od stotina. Ako su one jednake, prelazi na desetice i tek potom na jedinice.',
      classroom: hr ? 'Nacrtajte tri stupca i iznad njih napišite S, D i J. Neka učenici rasporede kartice s brojevima u stupce pa zamijene mjesta dvjema karticama. Pročitajte oba broja naglas. Kod posljednjeg zadatka zaokružite manji član para prije traženja njegovih susjeda. Posebno zastanite kod prelaska iz jedne stotice u drugu.' :
        'Nacrtajte tri kolone i iznad njih napišite S, D i J. Neka učenici rasporede kartice s brojevima u kolone pa zamijene mjesta dvjema karticama. Pročitajte oba broja naglas. Kod posljednjeg zadatka zaokružite manji član para prije traženja njegovih susjeda. Posebno zastanite kod prelaska iz jedne stotine u drugu.',
      talk: ['Po čemu se razlikuju 470 i 407?', 'Kako znaš je li broj paran ako vidiš samo jedinice?'],
      links: 'Matematika, 3. i 4. razred. Čitanje, pisanje i rastavljanje brojeva do 1000.',
      related: ['mathMental1000', 'mathRomanNumerals'],
    },
    mathMental1000: {
      title: 'Računanje napamet do 1000',
      text: 'Računaj napamet i upiši rezultate. Ispričaj u paru kako si prešao preko desetice.',
      about: hr ? 'Tri skupine od po dvanaest zadataka za usmeno zbrajanje i oduzimanje do 1000. Učenik računa sa stoticama i deseticama, a zatim prelazi granice desetice i stotice.' :
        'Tri grupe od po dvanaest zadataka za usmeno sabiranje i oduzimanje do 1000. Učenik računa sa stotinama i deseticama, a zatim prelazi granice desetice i stotine.',
      learn: hr ? 'Kad učenik istom broju dodaje najprije nekoliko jedinica, zatim pune desetice i na kraju pune stotice, lako može pratiti koji se dio broja mijenja. Kod računa s prelaskom pomaže da prvo dođe do okruglog broja, zapamti koliko je već dodao ili oduzeo i nastavi s ostatkom.' :
        'Kad učenik istom broju dodaje najprije nekoliko jedinica, zatim pune desetice i na kraju pune stotine, lako može pratiti koji se dio broja mijenja. Kod računa s prelaskom pomaže da prvo dođe do okruglog broja, zapamti koliko je već dodao ili oduzeo i nastavi s ostatkom.',
      classroom: hr ? 'Čitajte jedan po jedan račun iz prvog retka. Učenici neka rezultat napišu na papirić i pokažu ga istodobno. U trećem zadatku zatražite dva različita puta do istog rezultata. Na tabli nacrtajte skokove do pune desetice i dalje do cilja. Dijete zatim može samostalno odabrati postupak koji mu je jasniji.' :
        'Čitajte jedan po jedan račun iz prvog reda. Učenici neka rezultat napišu na papirić i pokažu ga istovremeno. U trećem zadatku zatražite dva različita puta do istog rezultata. Na tabli nacrtajte skokove do pune desetice i dalje do cilja. Dijete zatim može samostalno odabrati postupak koji mu je jasniji.',
      talk: ['Kako bi broj 6 rastavio da ga lakše dodaš broju 257?', 'Kako provjeravaš rezultat oduzimanja?'],
      links: 'Matematika, 3. i 4. razred. Usmeni postupci prije pisanog računanja.',
      related: ['mathPlace1000', 'mathColumn'],
    },
    mathScale1000: {
      title: hr ? 'Množenje i dijeljenje desetica i stotica' : 'Množenje i dijeljenje desetica i stotina',
      text: 'Računaj s brojevima 10 i 100. Zatim primijeni tablicu množenja na veće brojeve.',
      about: hr ? 'Trideset šest kratkih računa do 1000. Vježba počinje množenjem i dijeljenjem brojevima 10 i 100, a nastavlja se računanjem s punim deseticama i stoticama.' :
        'Trideset šest kratkih računa do 1000. Vježba počinje množenjem i dijeljenjem brojevima 10 i 100, a nastavlja se računanjem s punim deseticama i stotinama.',
      learn: 'Polazište je poznata tablica množenja. Ako učenik zna koliko je šest puta četiri, može objasniti i koliko je šest puta četiri desetice. Posebno je važno izgovoriti naziv jedinice koju broji. Time učenik može razlikovati broj desetica od vrijednosti koju one zajedno predstavljaju.',
      classroom: hr ? 'Pripremite snopove od po deset štapića ili ih nacrtajte na ploči. Za jedan račun iz drugog zadatka neka učenici prikažu jednake skupine snopova, prebroje desetice i zapišu broj jedinica. U trećem zadatku promijenite smjer rada. Podijelite ukupnu količinu u jednake skupine i provjerite dobiveni rezultat množenjem.' :
        'Pripremite snopove od po deset štapića ili ih nacrtajte na tabli. Za jedan račun iz drugog zadatka neka učenici prikažu jednake grupe snopova, prebroje desetice i zapišu broj jedinica. U trećem zadatku promijenite smjer rada. Podijelite ukupnu količinu u jednake grupe i provjerite dobiveni rezultat množenjem.',
      talk: ['Koliko je desetica u 240?', 'Kako od računa s brojem 30 možeš napraviti račun s brojem 3?'],
      links: 'Matematika, 3. i 4. razred. Višekratnici brojeva 10 i 100.',
      related: ['mathReview100', 'mathDistribute1000'],
    },
    mathDistribute1000: {
      title: hr ? 'Množenje i dijeljenje zbroja' : 'Množenje i dijeljenje zbira',
      text: 'Računaj u dijelovima. Zapiši svaki korak i na kraju provjeri rezultat.',
      about: hr ? 'Učenik množi zbroj i razliku te dijeli zbroj brojem. Dvanaest zadataka povezuje distributivnost s računanjem napamet.' :
        'Učenik množi zbir i razliku i dijeli zbir brojem. Dvanaest zadataka povezuje distributivnost s računanjem napamet.',
      learn: 'Broj u zagradi već je rastavljen na dijelove koji olakšavaju računanje. Dijete prati kako se množenje odnosi na oba dijela i zašto znak između njih ostaje isti. Kod dijeljenja su dijelovi odabrani tako da se svaki može podijeliti bez ostatka. To je koristan trag kad učenik kasnije sam bira kako rastaviti broj.',
      classroom: hr ? 'Nacrtajte dva spojena pravokutnika jednake visine na kvadratnoj mreži. Neka jedan par učenika prebroji sva polja odjednom, a drugi par posebno u svakom dijelu. Zapišite oba postupka. Kod drugog zadatka prekrijte nekoliko stupaca papirom i tražite da učenici objasne zašto sada oduzimaju.' :
        'Nacrtajte dva spojena pravougaonika jednake visine na kvadratnoj mreži. Neka jedan par učenika prebroji sva polja odjednom, a drugi par posebno u svakom dijelu. Zapišite oba postupka. Kod drugog zadatka prekrijte nekoliko kolona papirom i tražite da učenici objasne zašto sada oduzimaju.',
      talk: ['Koji se broj u računu koristi dva puta?', 'Kako možeš rastaviti 72 da oba dijela lako podijeliš sa 6?'],
      links: 'Matematika, 3. i 4. razred. Svojstva računskih operacija.',
      related: ['mathScale1000', 'mathMultiply1000', 'mathDivide1000'],
    },
    mathMultiply1000: {
      title: hr ? 'Pisano množenje do 1000' : 'Pismeno množenje do 1000',
      text: hr ? 'Računaj u mreži, jednu znamenku u svakom polju. Na kraju riješi priču o knjigama.' :
        'Računaj u mreži, jednu cifru u svakom polju. Na kraju riješi priču o knjigama.',
      about: hr ? 'Šest računa i narudžba za školsku knjižnicu. Ispod svakog računa je mreža za zapis postupka. Prva tri primjera su bez prelaska, a sljedeća tri traže prenošenje.' :
        'Šest računa i narudžba za školsku biblioteku. Ispod svakog računa je mreža za zapis postupka. Prva tri primjera su bez prelaska, a sljedeća tri traže prenošenje.',
      learn: 'Učenik počinje od jedinica i razlikuje ono što ostaje na tom mjestu od onoga što prenosi deseticama. Prazna mreža daje dovoljno prostora da se vidi odakle dolazi svaka nova desetica. U priči o knjigama potrebno je prepoznati što stiže u jednakim paketima i što se dodaje samo jednom.',
      classroom: 'Prije rada pogledajte brojeve u prvom redu. Zatražite procjenu koji će rezultat biti najveći i sačuvajte odgovore za kraj. Dok učenici rade u mreži, posebno pogledajte kako računaju s nulom u sredini broja. U paru neka jedan učenik čita postupak, a drugi provjerava je li svako prenošenje iskorišteno samo jednom.',
      talk: ['Gdje bilježiš prenesenu deseticu?', 'Zašto slikovnice dodajemo tek nakon množenja?'],
      links: 'Matematika, 3. i 4. razred. Množenje brojem od 2 do 9.',
      related: ['mathDistribute1000', 'mathDivide1000'],
    },
    mathDivide1000: {
      title: hr ? 'Pisano dijeljenje do 1000' : 'Pismeno dijeljenje do 1000',
      text: 'Zapiši postupak u mreži i provjeri množenjem. Zatim rasporedi razglednice u kutije.',
      about: hr ? 'Šest dijeljenja bez ostatka i priča o razglednicama. U drugom retku treba uzeti prve dvije znamenke jer je broj stotica manji od djelitelja.' :
        'Šest dijeljenja bez ostatka i priča o razglednicama. U drugom redu treba uzeti prve dvije cifre jer je broj stotina manji od djelioca.',
      learn: hr ? 'Dijete procjenjuje od kojeg dijela broja može početi dijeljenje. Kad na prvom mjestu nema dovoljno stotica za sve skupine, pretvara ih u desetice i nastavlja s njima. Na kraju množenjem provjerava je li ponovno dobilo broj od kojeg je krenulo.' :
        'Dijete procjenjuje od kojeg dijela broja može početi dijeljenje. Kad na prvom mjestu nema dovoljno stotina za sve grupe, pretvara ih u desetice i nastavlja s njima. Na kraju množenjem provjerava je li ponovno dobilo broj od kojeg je krenulo.',
      classroom: hr ? 'Prije računanja neka učenici prstom pokažu dio broja od kojeg će početi. Zatim neka predvide koliko će mjesta zauzeti količnik. Nakon prvog retka usporedite postupke u paru. Za posljednji zadatak nacrtajte na ploči kutije i posebno označite izdvojene razglednice. Prije dijeljenja pitajte koliko ih je stvarno ostalo za raspodjelu.' :
        'Prije računanja neka učenici prstom pokažu dio broja od kojeg će početi. Zatim neka predvide koliko će mjesta zauzeti količnik. Nakon prvog reda usporedite postupke u paru. Za posljednji zadatak nacrtajte na tabli kutije i posebno označite izdvojene razglednice. Prije dijeljenja pitajte koliko ih je stvarno ostalo za raspodjelu.',
      talk: ['Zašto kod 256 podijeljeno sa 4 počinješ od 25?', 'Kako možeš provjeriti jesu li sve razglednice na broju?'],
      links: 'Matematika, 3. i 4. razred. Veza množenja i dijeljenja.',
      related: ['mathMultiply1000', 'mathOrder1000'],
    },
    mathOrder1000: {
      title: hr ? 'Redoslijed računanja i jednadžbe do 1000' : 'Redoslijed računanja i jednačine do 1000',
      text: 'Prati zagrade, pronađi nepoznati broj i riješi priču o perlama.',
      about: 'Četiri para izraza pokazuju kako zagrade mijenjaju rezultat. Slijede četiri zadatka s nepoznatim brojem i jedan zadatak u kojem treba samostalno zapisati račun.',
      learn: 'Dijete razlikuje redoslijed čitanja izraza od redoslijeda računanja. U svakom paru brojevi se pojavljuju istim redom, ali se prvi korak može promijeniti. U drugom dijelu učenik mora odrediti koju ulogu ima nepoznati broj, posebno kad se njime dijeli.',
      classroom: 'Zamolite učenike da prije računanja podvuku samo operaciju koju će prvu obaviti. Zatim u paru neka objasne razlikuju li se njihovi izbori. Kod zadataka sa slovom x neka učenik uvrsti dobiveni broj i izračuna obje strane. Za priču o perlama nacrtajte pet jednakih kutija i posebno označite vrećicu. Dogovorite što predstavlja x prije zapisivanja izraza.',
      talk: ['Kako radiš kad u izrazu ima samo množenja i dijeljenja?', 'Kako znaš koliko perli ostaje za pet kutija?'],
      links: 'Matematika, 3. i 4. razred. Zagrade i nepoznati broj.',
      related: ['mathDivide1000', 'mathReview1000'],
    },
    mathLinesAngles: {
      title: hr ? 'Pravci, polupravci, dužine i kutovi' : 'Prave, poluprave, duži i uglovi',
      text: hr ? 'Imenuj crteže, označi vrhove i dovrši konstrukciju na mreži.' :
        'Imenuj crteže, označi tjemena i dovrši konstrukciju na mreži.',
      about: hr ? 'Učenik prepoznaje dužinu, polupravac i pravac. Razlikuje šiljasti, pravi i tupi kut te kroz zadane točke crta paralelni i okomiti pravac.' :
        'Učenik prepoznaje duž, polupravu i pravu. Razlikuje oštri, pravi i tupi ugao i kroz zadate tačke crta paralelnu i normalnu pravu.',
      learn: 'Na papiru se svaki crtež negdje završava. Strelica pokazuje u kojem smjeru treba zamisliti da se linija nastavlja, a kružić označava njen kraj. Dijete zatim traži zajednički početak dvaju krakova i koristi rub papira kao pomoć pri procjeni koliko su otvoreni.',
      classroom: hr ? 'Presavijte papir dvaput tako da se rubovi poklope. Dobiveni pravi kut neka djeca prislone uz svaki crtež iz drugog zadatka. U posljednjem zadatku najprije pratite linije mreže prstom, pa tek onda uzmite ravnalo. Za provjeru paralelnosti prebrojite razmake između dvaju nacrtanih pravaca na lijevom i desnom kraju mreže.' :
        'Presavijte papir dvaput tako da se rubovi poklope. Dobiveni pravi ugao neka djeca prislone uz svaki crtež iz drugog zadatka. U posljednjem zadatku najprije pratite linije mreže prstom, pa tek onda uzmite lenjir. Za provjeru paralelnosti prebrojite razmake između dvije nacrtane prave na lijevom i desnom kraju mreže.',
      talk: hr ? ['Koji crtež možeš produžiti na obje strane?', 'Kako ćeš provjeriti da se dvije linije sijeku pod pravim kutom?'] :
        ['Koji crtež možeš produžiti na obje strane?', 'Kako ćeš provjeriti da se dvije linije sijeku pod pravim uglom?'],
      links: 'Matematika, 3. i 4. razred. Geometrija i crtanje na kvadratnoj mreži.',
      related: ['mathPolygons', 'mathCircles'],
    },
    mathCircles: {
      title: hr ? 'Krug, kružnica, polumjer i promjer' : 'Krug, kružnica, poluprečnik i prečnik',
      text: 'Označi dijelove crteža, dopuni mjere i upotrijebi šestar.',
      about: hr ? 'Na označenom crtežu učenik prepoznaje središte i dvije dužine. U šest računa pronalazi nepoznatu duljinu, a zatim crta kružnicu oko zadane točke.' :
        'Na označenom crtežu učenik prepoznaje centar i dvije duži. U šest računa pronalazi nepoznatu dužinu, a zatim crta kružnicu oko zadate tačke.',
      learn: hr ? 'Dijete povezuje oznake r i d s duljinama koje vidi na crtežu. Kada jedna dužina prolazi kroz središte i spaja dvije točke na kružnici, središte je dijeli na dva jednaka dijela. Odatle slijedi kada treba udvostručiti mjeru, a kada je prepoloviti. Sjenčanje pokazuje razliku između kružnice i kruga.' :
        'Dijete povezuje oznake r i d s dužinama koje vidi na crtežu. Kada jedna duž prolazi kroz centar i spaja dvije tačke na kružnici, centar je dijeli na dva jednaka dijela. Odatle slijedi kada treba udvostručiti mjeru, a kada je prepoloviti. Sjenčenje pokazuje razliku između kružnice i kruga.',
      classroom: hr ? 'Dajte učenicima papirni krug i neka ga presaviju na pola, a zatim još jednom. Nakon otvaranja potražite mjesto gdje se pregibi sijeku. Prije crtanja neka učenici na ravnalu podese otvor šestara i provjere da se pri okretanju ne mijenja. Izmjerite udaljenost od središta do tri različite točke na nacrtanoj kružnici.' :
        'Dajte učenicima papirni krug i neka ga presaviju na pola, a zatim još jednom. Nakon otvaranja potražite mjesto gdje se pregibi sijeku. Prije crtanja neka učenici na lenjiru podese otvor šestara i provjere da se pri okretanju ne mijenja. Izmjerite rastojanje od centra do tri različite tačke na nacrtanoj kružnici.',
      talk: hr ? ['Koja oznaka pripada samo jednoj točki?', 'Što se događa s promjerom kada udvostručiš otvor šestara?'] :
        ['Koja oznaka pripada samo jednoj tački?', 'Šta se događa s prečnikom kada udvostručiš otvor šestara?'],
      links: 'Matematika, 3. i 4. razred. Crtanje šestarom i mjerenje.',
      related: ['mathLinesAngles', 'mathPolygons'],
    },
    mathPolygons: {
      title: hr ? 'Trokut, pravokutnik i kvadrat' : 'Trougao, pravougaonik i kvadrat',
      text: hr ? 'Razvrstaj trokute, izračunaj opsege i nacrtaj likove na mreži.' :
        'Razvrstaj trouglove, izračunaj obime i nacrtaj likove na mreži.',
      about: hr ? 'Tri nacrtana trokuta i tri skupa duljina stranica traže različite načine razvrstavanja. Učenik zatim crta pravokutnik i kvadrat s dijagonalama.' :
        'Tri nacrtana trougla i tri skupa dužina stranica traže različite načine razvrstavanja. Učenik zatim crta pravougaonik i kvadrat s dijagonalama.',
      learn: hr ? 'Prvo treba promatrati kutove, a zatim duljine stranica. Učenik tako uči da isti trokut može opisati na dva načina. U zadatku na mreži razlikuje liniju koja pripada rubu lika od dijagonale koja prolazi kroz njegovu unutrašnjost. Opseg dobiva praćenjem cijelog ruba.' :
        'Prvo treba posmatrati uglove, a zatim dužine stranica. Učenik tako uči da isti trougao može opisati na dva načina. U zadatku na mreži razlikuje liniju koja pripada rubu lika od dijagonale koja prolazi kroz njegovu unutrašnjost. Obim dobiva praćenjem cijelog ruba.',
      classroom: hr ? 'Pokažite učenicima kako provjeriti pravi kut kutom papira. U drugom zadatku pripremite po tri papirne trake prema zadanim duljinama. Prvo ih složite jednu uz drugu, a zatim od njih sastavite trokut. Na mreži neka učenici označe vrhove prije spajanja. Za kraj neka u paru provjere jesu li prebrojali stranice polja ili samo sjecišta linija.' :
        'Pokažite učenicima kako provjeriti pravi ugao uglom papira. U drugom zadatku pripremite po tri papirne trake prema zadatim dužinama. Prvo ih složite jednu uz drugu, a zatim od njih sastavite trougao. Na mreži neka učenici označe tjemena prije spajanja. Za kraj neka u paru provjere jesu li prebrojali stranice polja ili samo sjecišta linija.',
      talk: hr ? ['Koji podatak otkriva da su dvije stranice jednake?', 'Zašto dijagonalu ne dodaješ opsegu?'] :
        ['Koji podatak otkriva da su dvije stranice jednake?', 'Zašto dijagonalu ne dodaješ obimu?'],
      links: hr ? 'Matematika, 3. i 4. razred. Osobine geometrijskih likova i opseg.' :
        'Matematika, 3. i 4. razred. Osobine geometrijskih likova i obim.',
      related: ['mathLinesAngles', 'mathReview1000'],
    },
    mathMeasures: {
      title: 'Pretvaranje mjernih jedinica',
      text: 'Zapiši novu mjeru na liniji i izračunaj koliko je soka ostalo u posudi.',
      about: hr ? 'Četrnaest pretvaranja za duljinu, masu, tekućinu i vrijeme. Priča o soku povezuje litre i decilitre s množenjem i oduzimanjem.' :
        'Četrnaest pretvaranja za dužinu, masu, tečnost i vrijeme. Priča o soku povezuje litre i decilitre s množenjem i oduzimanjem.',
      learn: 'Dijete prvo prepoznaje što se mjeri. Kod pretvaranja u manje jedinice za istu količinu treba više tih jedinica. Važno je da učenik objasni zašto se broj povećava iako se sama količina ne mijenja. Primjeri sa satima i minutama pokazuju da se za vrijeme koristi drugačiji odnos nego za metre i centimetre.',
      classroom: hr ? 'Na stol stavite ravnalo, bocu vode i sat. Odaberite po jedan račun za svaki predmet i pitajte koja bi se mjera mogla pročitati na njemu. Kod priče o izletu neka učenici nacrtaju posudu i jednu čašu te uz svaki crtež napišu količinu u istoj jedinici. Nakon računanja provjerite je li preostala količina manja od početne.' :
        'Na sto stavite lenjir, bocu vode i sat. Odaberite po jedan račun za svaki predmet i pitajte koja bi se mjera mogla pročitati na njemu. Kod priče o izletu neka učenici nacrtaju posudu i jednu čašu te uz svaki crtež napišu količinu u istoj jedinici. Nakon računanja provjerite je li preostala količina manja od početne.',
      talk: ['Kako bi 3 sata i 15 minuta zapisao samo u minutama?', 'Zašto prije oduzimanja litre pretvaramo u decilitre?'],
      links: 'Matematika, 3. i 4. razred. Mjerenje i primjena mjernih jedinica.',
      related: ['mathReview1000', 'mathScale1000'],
    },
    mathReview1000: {
      title: 'Ponavljanje gradiva do 1000',
      text: 'Riješi račune i kratka pitanja. Zatim izračunaj koliko ograde treba školskom vrtu.',
      about: hr ? 'Završna vježba povezuje četiri računske operacije, redoslijed računanja, polovinu i četvrtinu, mjere i opseg pravokutnika.' :
        'Završna vježba povezuje četiri računske operacije, redoslijed računanja, polovinu i četvrtinu, mjere i obim pravougaonika.',
      learn: hr ? 'Učenik prelazi s kratkih računa na pitanja u kojima sam bira postupak. U posljednjem zadatku treba povezati duljinu i širinu vrta s ukupnom duljinom njegovog ruba. Za ulaz se ostavlja otvor, pa učenik mora razmisliti koji dio izračunate duljine treba izostaviti.' :
        'Učenik prelazi s kratkih računa na pitanja u kojima sam bira postupak. U posljednjem zadatku treba povezati dužinu i širinu vrta s ukupnom dužinom njegovog ruba. Za ulaz se ostavlja otvor, pa učenik mora razmisliti koji dio izračunate dužine treba izostaviti.',
      classroom: 'Dajte učenicima nekoliko minuta da sami pregledaju list i izaberu zadatak od kojeg žele početi. Pokraj računa za koji žele dodatno objašnjenje mogu staviti mali znak pitanja. Za vrt neka prije računanja naprave skicu u mreži, obilježe ulaz i prstom obiđu dio na kojem će biti ograda. Na kraju odaberite jednu temu za sljedeću kratku vježbu.',
      talk: ['Koji bi korak prvo napravio u izrazu sa zagradom?', 'Kako bi se odgovor promijenio da je ulaz širi za jedan metar?'],
      links: 'Matematika, od 3. do 5. razreda. Ponavljanje nakon obrade brojeva do 1000.',
      related: ['mathOrder1000', 'mathPolygons', 'mathMeasures'],
    },
  };
}

function prepare(hr: boolean) {
  const data = entries(hr);
  const titles = {} as Record<ThousandId, { title: string; text: string }>;
  const about = {} as Record<ThousandId, { age: string; text: string }>;
  const guides = {} as Record<ThousandId, SheetGuide>;
  for (const id of THOUSAND_IDS) {
    const { title, text, about: description, ...guide } = data[id];
    titles[id] = { title, text };
    about[id] = { age: id === 'mathReview1000' ? '3–5. razred' : '3–4. razred', text: description };
    guides[id] = guide;
  }
  return { titles, about, guides };
}

export const mathThousand = prepare(false);
export const mathThousandHr = prepare(true);
