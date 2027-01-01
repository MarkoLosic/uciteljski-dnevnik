import { FIRST_MATH, FIRST_TWO_MATH, SECOND_MATH, THIRD_MATH, UPPER_MATH, PRACTICE_IDS, type PracticeId } from '../games/ids';
import type { SheetGuide } from './worksheetGuides/sr';

type Entry = Omit<SheetGuide, 'links'> & { title: string; text: string; about: string };

function entries(hr: boolean): Record<PracticeId, Entry> {
  return {
    mathDirections: {
      title: 'Smjerovi kretanja na mreži',
      text: 'Svaka strelica vodi na susjedno polje. Počni u polju A.',
      about: 'Tri mreže imaju isto polazište. Na prvoj pratiš strelice, na drugoj tražiš povratak, a na trećoj crtaš dva puta do istog cilja.',
      learn: 'Dijete razlikuje smjer od broja koraka. Na povratku mijenja smjer i obrće redoslijed koraka.',
      classroom: 'Položite čep na A. Neka jedno dijete čita korake, a drugo vodi čep. Na kraju usporedite oba puta do B.',
      talk: ['Gdje završava prvi korak?', 'Možeš li do B u dva koraka?'],
      related: ['mathPosition', 'mathSteps'],
    },
    mathTwoTraits: {
      title: 'Razvrstavanje po dvije osobine',
      text: 'Gledaj i veličinu i oblik. Brojevi ispod likova služe za provjeru.',
      about: 'U svakom redu su isti likovi. U prvom zadatku tražiš velike krugove, a u drugom male kvadrate. Na kraju koristiš dvije različite oznake.',
      learn: hr ? 'Dijete izdvaja likove koji ispunjavaju oba uvjeta i objašnjava zašto je neki lik izostavilo.' :
        'Dijete izdvaja likove koji ispunjavaju oba uslova i objašnjava zašto je neki lik izostavilo.',
      classroom: 'Pokrijte ostale redove papirom. Prije označavanja neka dijete pokaže jedan lik koji odgovara samo po veličini. U ključu su brojevi likova, prvo precrtani pa podvučeni.',
      talk: ['Kako razlikuješ dva kruga?', 'Koji lik ima pravu veličinu, ali pogrešan oblik?'],
      related: ['mathSubsets', 'mathPosition'],
    },
    mathSameSum: {
      title: hr ? 'Stalnost zbroja' : 'Stalnost zbira',
      text: 'Prebaci dio jednog broja drugome tako da ukupan broj ostane isti.',
      about: 'Nakon parova računa slijede jednakosti s praznim poljima i zadatak s kuglicama u dvije posude.',
      learn: 'Povećanje jednog broja za isti iznos za koji se drugi smanji čuva ukupan broj.',
      classroom: 'Stavite pred djecu dvije posude. Premjestite dvije kuglice i zatražite da djeca zapišu oba računa prije provjere.',
      talk: ['Odakle su stigle dvije kuglice?', 'Koji je račun lakši i zašto?'],
      related: ['mathSameDifference', 'mathSubtractSum'],
    },
    mathSameDifference: {
      title: 'Stalnost razlike',
      text: 'Promijeni oba broja za isti iznos u istom smjeru.',
      about: hr ? 'U svakom paru računa razmak ostaje isti. Dopuni jednakosti i provjeri posljednji par na brojevnoj crti.' :
        'U svakom paru računa razmak ostaje isti. Dopuni jednakosti i provjeri posljednji par na brojevnoj liniji.',
      learn: 'Razmak između brojeva ostaje isti kada se oba povećaju ili oba smanje za isti broj.',
      classroom: 'Označite dva broja na traci papira. Pomičite obje oznake jednako pa samo jednu. Neka djeca objasne kada se razmak promijenio.',
      talk: ['Kako ćeš od 29 dobiti 30?', 'Kuda tada ide druga oznaka?'],
      related: ['mathSameSum', 'mathSubtractSum'],
    },
    mathSubtractSum: {
      title: hr ? 'Oduzimanje broja od zbroja' : 'Oduzimanje broja od zbira',
      text: 'Oduzmi isti broj samo jednom. Provjeri drugim postupkom.',
      about: 'Prvo računaš vrijednost u zagradi. Zatim biraš od kojeg broja možeš odmah oduzeti. Na kraju prikazuješ dva postupka s kruškama.',
      learn: 'Ako u jednoj posudi ima dovoljno predmeta, sve što treba ukloniti možemo uzeti samo iz nje.',
      classroom: 'Prikažite dvije posude žetonima. Tražite da dijete pokaže gdje je bilo šest uklonjenih žetona i koliko ih je ostalo u svakoj posudi.',
      talk: ['Iz koje posude možeš uzeti sve?', 'Kada bi bilo oduzeto previše?'],
      related: ['mathSameSum', 'mathSameDifference'],
    },
    mathPathLength: {
      title: hr ? 'Duljina izlomljene crte' : 'Dužina izlomljene linije',
      text: 'Prati put od početka do kraja. Svaki dio računaj jednom.',
      about: 'Zadaci traže ukupnu mjeru puta, mjeru nepoznatog dijela i vlastiti crtež puta na mreži.',
      learn: 'Put s više dijelova mjerimo redom. Razmak od početka do kraja može biti kraći od prijeđenog puta.',
      classroom: 'Na mreži jedna stranica predstavlja centimetar bez obzira na veličinu ispisa. Prihvatite svaki put od tri spojena dijela s dva skretanja koji ima zadanu mjeru.',
      talk: ['Gdje put mijenja smjer?', 'Kako ćeš provjeriti nepoznati dio?'],
      related: ['mathSegments', 'mathDirections'],
    },
    mathSameProduct: {
      title: hr ? 'Stalnost umnoška' : 'Stalnost proizvoda',
      text: 'Udvostruči jedan broj i prepolovi drugi.',
      about: 'Usporedi parove računa, dopuni prazna polja i rasporedi isti broj stolica u upola manje redova.',
      learn: 'Spajanjem redova u parove dobivamo upola manje redova s dvostruko više predmeta u svakom redu.',
      classroom: 'Složite četiri reda po osam čepova. Spojite susjedne redove pa tražite dva zapisa za isti broj čepova.',
      talk: ['Koji se broj prepolovio?', 'Zašto se ukupan broj nije promijenio?'],
      related: ['mathTimes100', 'mathShare100'],
    },
    mathTimes100: {
      title: hr ? 'Množenje dvoznamenkastog broja do 100' : 'Množenje dvocifrenog broja do 100',
      text: 'Pomnoži desetice i jedinice pa spoji rezultate.',
      about: 'Prvi redovi pripremaju računanje u drugom zadatku. U posljednjem zadatku računaš koliko je mjesta ostalo prazno.',
      learn: 'Dijete rastavlja broj na dva dijela. Oba dijela treba pomnožiti istim brojem.',
      classroom: 'Za svaki red mjesta pripremite dvije trake po deset polja i još dva polja. Prije računanja pitajte koliko je ukupno desetica.',
      talk: ['Koliko je 20 puta 4?', 'Gdje vidiš preostalih osam mjesta?'],
      related: ['mathShare100', 'mathSameProduct'],
    },
    mathShare100: {
      title: hr ? 'Dijeljenje dvoznamenkastog broja do 100' : 'Dijeljenje dvocifrenog broja do 100',
      text: 'Rastavi broj na dva dijela koja se mogu podijeliti bez ostatka.',
      about: 'Nakon kratkih računa slijedi izbor pogodnih dijelova. U posljednjem zadatku raspoređuješ jabuke i provjeravaš množenjem.',
      learn: 'Pri dijeljenju broja 52 sa 4 pogodno je izdvojiti 40 i 12 jer su oba broja djeljiva sa 4.',
      classroom: 'Prikažite raspodjelu u dva kruga. Nakon svakog kruga dijete zapisuje koliko je predmeta dobila jedna osoba.',
      talk: ['Zašto biraš baš te dijelove?', 'Kako provjeravaš rezultat množenjem?'],
      related: ['mathTimes100', 'mathSameProduct'],
    },
    testMathRS2: {
      title: 'Matematika za 2. razred RS · provjera do 20',
      text: hr ? 'Tri razine, ukupno 12 bodova. U posljednjem zadatku napiši i odgovor.' :
        'Tri nivoa, ukupno 12 bodova. U posljednjem zadatku napiši i odgovor.',
      about: hr ? 'Provjera za Republiku Srpsku obuhvaća računanje do 20, nepoznati broj i priču o knjigama. Svaka razina nosi četiri boda.' :
        'Provjera za Republiku Srpsku obuhvata računanje do 20, nepoznati broj i priču o knjigama. Svaki nivo nosi četiri boda.',
      learn: hr ? 'Dijete pokazuje kako povezuje zbrajanje i oduzimanje kada nedostaje jedan broj i kako prati dvije promjene na polici.' :
        'Dijete pokazuje kako povezuje sabiranje i oduzimanje kada nedostaje jedan broj i kako prati dvije promjene na polici.',
      classroom: hr ? 'Na prve dvije razine svaki račun nosi po bod. U priči dodijelite po bod za izbor svake radnje, bod za točan rezultat i bod za odgovor. Prihvatite i jedan složeni izraz.' :
        'Na prva dva nivoa svaki račun nosi po bod. U priči dodijelite po bod za izbor svake radnje, bod za tačan rezultat i bod za odgovor. Prihvatite i jedan složeni izraz.',
      talk: [hr ? 'Što se prvo dogodilo na polici?' : 'Šta se prvo dogodilo na polici?', 'Kako možeš provjeriti broj koji nedostaje?'],
      related: ['mathAddSub20', 'mathStories20', 'mathMissing'],
    },
    testMathRS4: {
      title: 'Matematika za 4. razred RS · provjera do 1000',
      text: hr ? 'Tri razine, ukupno 12 bodova. Prikaži postupak i upiši mjerne jedinice.' :
        'Tri nivoa, ukupno 12 bodova. Prikaži postupak i upiši mjerne jedinice.',
      about: hr ? 'Provjera za Republiku Srpsku obuhvaća četiri računske radnje do 1000 i zadatak s trećinom duljine i opsegom pravokutnika.' :
        'Provjera za Republiku Srpsku obuhvata četiri računske radnje do 1000 i zadatak s trećinom dužine i obimom pravougaonika.',
      learn: hr ? 'Dijete primjenjuje pisane postupke i koristi podatak o dijelu duljine da odredi širinu i opseg.' :
        'Dijete primjenjuje pisane postupke i koristi podatak o dijelu dužine da odredi širinu i obim.',
      classroom: hr ? 'Prva razina nosi četiri puta po bod. Na drugoj dajte po bod za postupak i za rezultat svakog računa. U posljednjem zadatku dodijelite po bod za širinu, izraz za opseg, rezultat i jedinicu.' :
        'Prvi nivo nosi četiri puta po bod. Na drugom dajte po bod za postupak i za rezultat svakog računa. U posljednjem zadatku dodijelite po bod za širinu, izraz za obim, rezultat i jedinicu.',
      talk: ['Kako provjeravaš dijeljenje?', 'Koliko puta računaš svaku stranicu?'],
      related: ['mathReview1000', 'mathMultiply1000', 'mathDivide1000'],
    },
    mathPosition: {
      title: 'Iznad, ispod i između',
      text: hr ? 'Poslušaj uputu i označi krugove na svakoj slici.' :
        'Poslušaj uputstvo i označi krugove na svakoj slici.',
      about: hr ? 'Na prvoj slici jedan krug dodiruje stol, drugi je iznad njega, a treći ispod. Na sljedećim slikama dijete prati strelicu i uspoređuje udaljenost krugova od kutije.' :
        'Na prvoj slici jedan krug dodiruje sto, drugi je iznad njega, a treći ispod. Na sljedećim slikama dijete prati strelicu i poredi udaljenost krugova od kutije.',
      learn: 'Položaj opisujemo u odnosu na nešto drugo. Da bi dijete pokazalo prvi krug u redu, treba najprije pogledati smjer strelice. U posljednjem zadatku treba izdvojiti dva kruga izvan kutije pa tek onda procijeniti koji je bliži.',
      classroom: hr ? 'Postavite tri olovke u odnosu na knjigu. Pomičite ih dok dijete opisuje novi položaj. Pročitajte po jednu rečenicu s lista i zastanite da dijete pokaže krug prije nego što ga označi. Za red sa strelicom pozovite troje djece da se poredaju i okrenu u istom smjeru.' :
        'Postavite tri olovke u odnosu na knjigu. Pomjerajte ih dok dijete opisuje novi položaj. Pročitajte po jednu rečenicu s lista i zastanite da dijete pokaže krug prije nego što ga označi. Za red sa strelicom pozovite troje djece da se poredaju i okrenu u istom smjeru.',
      talk: [hr ? 'Koji krug dodiruje stol?' :
        'Koji krug dodiruje sto?', hr ? 'Tko bi bio prvi kada bi strelica pokazivala ulijevo?' :
        'Ko bi bio prvi kada bi strelica pokazivala ulijevo?'],
      related: ['mathLinePaths', 'mathSubsets'],
    },
    mathLinePaths: {
      title: 'Prave, krive i zatvorene linije',
      text: hr ? 'Prati linije prstom, podvuci tražene primjere i označi točke.' :
        'Prati linije prstom, podvuci tražene primjere i označi tačke.',
      about: hr ? 'Tri reda crteža vode od promatranja oblika linije do položaja točke. Isti jednostavan znak služi za označavanje odgovora, pa dijete može raditi i prije nego što nauči pisati riječi.' :
        'Tri reda crteža vode od posmatranja oblika linije do položaja tačke. Isti jednostavan znak služi za označavanje odgovora, pa dijete može raditi i prije nego što nauči pisati riječi.',
      learn: hr ? 'Prava linija može biti i kosa. Za odluku o tome je li linija zatvorena dijete prati putanju od početka do kraja. Na posljednjoj slici otkriva da točka može ležati baš na granici između unutrašnjeg i vanjskog dijela.' :
        'Prava linija može biti i kosa. Za odluku o tome je li linija zatvorena dijete prati putanju od početka do kraja. Na posljednjoj slici otkriva da tačka može ležati baš na granici između unutrašnjeg i spoljašnjeg dijela.',
      classroom: hr ? 'Položite konac na stol. Prvo ga zategnite, zatim savijte i konačno spojite krajeve. Neka dijete pronađe slične primjere na papiru. Oko zatvorenog konca rasporedite tri gumba kao na posljednjem crtežu. Zatražite da dijete pomakne samo jedan gumb tako da dva budu unutra.' :
        'Položite konac na sto. Prvo ga zategnite, zatim savijte i konačno spojite krajeve. Neka dijete pronađe slične primjere na papiru. Oko zatvorenog konca rasporedite tri dugmeta kao na posljednjem crtežu. Zatražite da dijete pomjeri samo jedno dugme tako da dva budu unutra.',
      talk: ['Kako znaš da linija ima otvor?', hr ? 'Kuda bi pomaknuo točku C da se nađe unutra?' :
        'Kuda bi pomjerio tačku C da se nađe unutra?'],
      related: ['mathPosition', 'mathSegments'],
    },
    mathFive: {
      title: 'Računanje do 5 uz kružiće',
      text: 'Prebroj kružiće, pogledaj znak i dopiši rezultat.',
      about: hr ? 'U prvom redu zadataka bijeli i sivi kružići čine dvije skupine. U drugom precrtani kružići pokazuju koliko je oduzeto. Na kraju dijete samostalno rješava šest kratkih računa.' :
        'U prvom redu zadataka bijeli i sivi kružići čine dvije grupe. U drugom precrtani kružići pokazuju koliko je oduzeto. Na kraju dijete samostalno rješava šest kratkih računa.',
      learn: hr ? 'Slika pomaže djetetu povezati znak plus sa spajanjem skupina, a znak minus s uklanjanjem dijela skupine. Kod oduzimanja treba razlikovati broj kružića na početku od broja koji je ostao. Zadnji red pokazuje može li dijete prizvati istu sliku u mislima.' :
        'Slika pomaže djetetu povezati znak plus sa spajanjem grupa, a znak minus s uklanjanjem dijela grupe. Kod oduzimanja treba razlikovati broj kružića na početku od broja koji je ostao. Zadnji red pokazuje može li dijete prizvati istu sliku u mislima.',
      classroom: hr ? 'Pripremite pet čepova i okrenite neke od njih na drugu stranu. Neka dijete složi raspored iz prvog primjera i prstom poveže svaku skupinu s brojem u računu. Kod oduzimanja odmaknite čepove koji odgovaraju precrtanim kružićima. Ako dijete zastane na računu bez slike, vratite mu čepove.' :
        'Pripremite pet čepova i okrenite neke od njih na drugu stranu. Neka dijete složi raspored iz prvog primjera i prstom poveže svaku grupu s brojem u računu. Kod oduzimanja odmaknite čepove koji odgovaraju precrtanim kružićima. Ako dijete zastane na računu bez slike, vratite mu čepove.',
      talk: [hr ? 'Kako dobiješ pet od dvije skupine?' :
        'Kako dobiješ pet od dvije grupe?', 'Koliko je bilo prije precrtavanja?'],
      related: ['mathStories10', 'mathAdd10'],
    },
    mathStories10: {
      title: 'Tri priče do 10',
      text: 'Nacrtaj podatke u mreži, napiši račun i odgovori na pitanje.',
      about: hr ? 'Jabuke u košari, ptice na grani i lopte u kutiji daju tri prilike da dijete izabere račun. Ispod svake priče nalazi se mreža za crtež i linija za odgovor.' :
        'Jabuke u korpi, ptice na grani i lopte u kutiji daju tri prilike da dijete izabere račun. Ispod svake priče nalazi se mreža za crtež i linija za odgovor.',
      learn: hr ? 'U prvoj priči dvije skupine čine jednu cjelinu. U drugoj se broj ptica smanjuje. Posljednje pitanje traži razliku između broja lopti koje imamo i broja koji nam treba. Tu pomaže prikaz u kojem su prazna mjesta jednako važna kao i popunjena.' :
        'U prvoj priči dvije grupe čine jednu cjelinu. U drugoj se broj ptica smanjuje. Posljednje pitanje traži razliku između broja lopti koje imamo i broja koji nam treba. Tu pomaže prikaz u kojem su prazna mjesta jednako važna kao i popunjena.',
      classroom: 'Pročitajte priču naglas i ostavite djetetu vremena da je ponovi svojim riječima. Jedno polje može predstavljati jednu jabuku, pticu ili loptu. Za posljednji primjer ogradite red od deset polja. Neka dijete oboji zauzeta mjesta pa drugačijim znakom dopuni red. Na kraju pročitajte cijeli odgovor.',
      talk: [hr ? 'Koje jabuke pripadaju istoj košari?' :
        'Koje jabuke pripadaju istoj korpi?', hr ? 'Što predstavljaju prazna polja u priči o loptama?' :
        'Šta predstavljaju prazna polja u priči o loptama?'],
      related: ['mathFive', 'mathStories20'],
    },
    mathSegments: {
      title: hr ? 'Točke i dužine na mreži' :
        'Tačke i duži na mreži',
      text: hr ? 'Spoji označene točke, broji polja i nacrtaj dvije dužine ravnalom.' :
        'Spoji označene tačke, broji polja i nacrtaj dvije duži lenjirom.',
      about: hr ? 'Učenik spaja dva para točaka, uspoređuje duljine u poljima i pronalazi kraj nove dužine. Posljednji okvir ostavljen je za samostalno crtanje prema mjeri u centimetrima.' :
        'Učenik spaja dva para tačaka, poredi dužine u poljima i pronalazi kraj nove duži. Posljednji okvir ostavljen je za samostalno crtanje prema mjeri u centimetrima.',
      learn: hr ? 'Kad broji razmake između susjednih linija mreže, učenik razlikuje početnu točku od prve prijeđene jedinice. Kod rada s ravnalom istu ulogu ima oznaka nula. Na posljednjem zadatku učenik bira položaj crteža i obilježava oba kraja slovima.' :
        'Kad broji razmake između susjednih linija mreže, učenik razlikuje početnu tačku od prve pređene jedinice. Kod rada s lenjirom istu ulogu ima oznaka nula. Na posljednjem zadatku učenik bira položaj crteža i obilježava oba kraja slovima.',
      classroom: hr ? 'Prvo neka učenici vrhom prsta prijeđu kraću dužinu i naglas broje polja. Zatim pokažite na ravnalu gdje počinje mjerenje. Naglasite da se veličina polja na papiru može promijeniti pri ispisu. Za posljednji zadatak neka svaki učenik izmjeri crtež svog para i provjeri odgovaraju li slova krajevima tražene dužine.' :
        'Prvo neka učenici vrhom prsta pređu kraću duž i naglas broje polja. Zatim pokažite na lenjiru gdje počinje mjerenje. Naglasite da se veličina polja na papiru može promijeniti pri štampi. Za posljednji zadatak neka svaki učenik izmjeri crtež svog para i provjeri odgovaraju li slova krajevima tražene duži.',
      talk: ['Odakle počinješ brojati polja?', hr ? 'Kako možeš provjeriti dužinu EF?' :
        'Kako možeš provjeriti duž EF?'],
      related: ['mathLinePaths', 'mathSteps'],
    },
    mathSubsets: {
      title: 'Podskupovi na slici',
      text: 'Pronađi sve likove zadane vrste i upiši koliko ih ima.',
      about: hr ? 'U svakoj ogradi nalazi se devet likova. Dijete prvo zaokružuje krugove, zatim precrtava kvadrate i na kraju boji trokute. Odmah ispod slike upisuje broj označenih likova.' :
        'U svakoj ogradi nalazi se devet likova. Dijete prvo zaokružuje krugove, zatim precrtava kvadrate i na kraju boji trouglove. Odmah ispod slike upisuje broj označenih likova.',
      learn: 'Dijete izdvaja dio većeg skupa prema jednoj osobini. Svi označeni likovi ostaju unutar iste ograde i kada su međusobno udaljeni. Brojnost podskupa može provjeriti tako što drugi put prebroji samo likove sa svojim znakom.',
      classroom: 'Prije rada pripremite izrezane likove i rasporedite ih kao na prvom crtežu. Zatražite da dijete izdvoji sve krugove pa ih vrati na njihova mjesta. Na papiru neka se kreće slijeva nadesno kako neki lik ne bi preskočilo. U paru jedno dijete pokazuje, a drugo broji. Kod provjere mjesta uvijek brojite od lijevog kraja.',
      talk: ['Koji oblik tražiš u drugom redu?', 'Mijenja li se broj krugova ako zamijene mjesta?'],
      related: ['mathPosition', 'mathFive'],
    },
    mathStories20: {
      title: 'Priče s jednim i dva računa do 20',
      text: 'Pročitaj priče, zapiši račun za svaku promjenu i napiši odgovor.',
      about: 'Na igralište stiže još djece, s police odlaze knjige, a u autobusu putnici izlaze i ulaze. Prve dvije priče imaju po jednu promjenu. Posljednja ih povezuje u niz.',
      learn: 'Učenik uočava početnu količinu i objašnjava raste li ona ili se smanjuje. U priči o putnicima potrebno je zapamtiti koliko ih je ostalo nakon izlaska. Tek od tog broja učenik može krenuti dalje i dodati nove putnike.',
      classroom: 'Ako radite jednu operaciju, otkrijte samo gornje dvije priče. Za sljedeću vježbu napravite autobus od dva reda stolica. Djeca mogu pomicati čepove koji predstavljaju putnike. Nakon svake promjene zaustavite igru i zapišite stanje u mreži. Povežite dva zapisa u jedan račun i provjerite ga ponovnim brojanjem.',
      talk: ['Zašto je na polici manje knjiga?', hr ? 'Koliko je putnika bilo neposredno prije ulaska nove skupine?' :
        'Koliko je putnika bilo neposredno prije ulaska nove grupe?'],
      related: ['mathStories10', 'mathAddSub20'],
    },
    mathWholeTens: {
      title: 'Računanje punim deseticama',
      text: 'Pretvori desetice u jedinice i izračunaj koliko je papira ostalo.',
      about: 'Šest kratkih pitanja povezuje broj desetica s brojem jedinica. Slijedi dvanaest računa do sto i priča o listovima papira koji se uzimaju iz ladice u dva navrata.',
      learn: hr ? 'Učenik računa sa skupinama od deset jedinica. Može razmišljati o četiri i tri paketa, a rezultat zapisati kao broj pojedinačnih listova. Kod posljednjeg zadatka prati koliko se paketa uzme svaki put i koliko ih nakon toga ostaje.' :
        'Učenik računa sa grupama od deset jedinica. Može razmišljati o četiri i tri paketa, a rezultat zapisati kao broj pojedinačnih listova. Kod posljednjeg zadatka prati koliko se paketa uzme svaki put i koliko ih nakon toga ostaje.',
      classroom: hr ? 'Pripremite deset traka s po deset nacrtanih kvadratića. Zatražite da učenik složi broj iz prvog reda i objasni što pokazuje nula na kraju zapisa. Kod priče o papiru neka najprije odvoji potreban broj traka, a zatim ih uklanja u dva koraka. Provjerite može li do istog odgovora doći ako sve uzete trake spoji.' :
        'Pripremite deset traka s po deset nacrtanih kvadratića. Zatražite da učenik složi broj iz prvog reda i objasni šta pokazuje nula na kraju zapisa. Kod priče o papiru neka najprije odvoji potreban broj traka, a zatim ih uklanja u dva koraka. Provjerite može li do istog odgovora doći ako sve uzete trake spoji.',
      talk: ['Koliko desetica ima sto?', hr ? 'Što ćeš oduzeti ako obje skupine listova uzmeš odjednom?' :
        'Šta ćeš oduzeti ako obje grupe listova uzmeš odjednom?'],
      related: ['mathTensOnes', 'mathStories20'],
    },
    mathSteps: {
      title: 'Mjerenje pedljem, stopalom i korakom',
      text: hr ? 'Odaberi mjeru, izmjeri predmete oko sebe i usporedi korake.' :
        'Odaberi mjeru, izmjeri predmete oko sebe i uporedi korake.',
      about: hr ? 'Za knjigu, hodnik i prostirku dijete predlaže odgovarajuću mjeru. Zatim mjeri stol i sobu. Posljednja priča uspoređuje dvoje djece koja su istu stazu prešla različitim brojem koraka.' :
        'Za knjigu, hodnik i prostirku dijete predlaže odgovarajuću mjeru. Zatim mjeri sto i sobu. Posljednja priča poredi dvoje djece koja su istu stazu prešla različitim brojem koraka.',
      learn: hr ? 'Pri mjerenju je važno da između uzastopnih položaja iste mjere nema praznina ni preklapanja. Dijete otkriva zašto broj ovisi i o duljini koraka. Dvije osobe mogu pažljivo izmjeriti istu stazu i dobiti različite brojeve.' :
        'Pri mjerenju je važno da između uzastopnih položaja iste mjere nema praznina ni preklapanja. Dijete otkriva zašto broj zavisi i od dužine koraka. Dvije osobe mogu pažljivo izmjeriti istu stazu i dobiti različite brojeve.',
      classroom: 'Označite početak i kraj mjerenja na podu. Neka učenici rade u paru. Jedno dijete mjeri, a drugo prati položaj pete i broji. Zatim zamijene uloge. Upišite i preostali dio ako posljednja mjera ne stane cijela. Rješenja za prva dva zadatka nude prijedlog i način provjere. Prihvatite druge razumne izbore uz objašnjenje.',
      talk: ['Koja mjera najbolje stane na knjigu?', 'Zašto je Ivanu trebalo manje koraka?'],
      related: ['mathSegments', 'mathStories20'],
    },
    mathOrdinals: {
      title: 'Redni brojevi do 100',
      text: 'Zapiši redne brojeve i otkrij kojim su redom djeca stigla na cilj.',
      about: 'Od broja napisanog riječima do poretka na cilju, učenik uvježbava kako se zapisuje mjesto u nizu. U srednjem zadatku traži oba susjedna mjesta, uključujući prelazak u novu deseticu.',
      learn: hr ? 'Točka iza broja pokazuje da je riječ o rednom broju. Učenik razlikuje koliko je sudionika u skupini od mjesta koje netko zauzima. Pri čitanju poretka mora povezati izraze odmah ispred i odmah iza sa smjerom u kojem mjesta rastu.' :
        'Tačka iza broja pokazuje da je riječ o rednom broju. Učenik razlikuje koliko je učesnika u grupi od mjesta koje neko zauzima. Pri čitanju poretka mora povezati izraze odmah ispred i odmah iza sa smjerom u kojem mjesta rastu.',
      classroom: hr ? 'Pripremite tri kartice i na srednju napišite mjesto iz jednog primjera. Učenici dopisuju brojeve na preostale dvije kartice i čitaju ih naglas. Ponovite postupak za priču o utrci. Ispod brojeva upišite imena i provjerite svaki podatak iz priče. Neka učenici objasne kako bi se značenje broja promijenilo bez točke.' :
        'Pripremite tri kartice i na srednju napišite mjesto iz jednog primjera. Učenici dopisuju brojeve na preostale dvije kartice i čitaju ih naglas. Ponovite postupak za priču o trci. Ispod brojeva upišite imena i provjerite svaki podatak iz priče. Neka učenici objasne kako bi se značenje broja promijenilo bez tačke.',
      talk: ['Koje mjesto dolazi poslije devedeset devetog?', hr ? 'Tko je od ovo troje prvi stigao na cilj?' :
        'Ko je od ovo troje prvi stigao na cilj?'],
      related: ['mathWholeTens', 'mathReview100'],
    },
    mathLargeSums: {
      title: hr ? 'Zbrajanje i oduzimanje velikih brojeva' :
        'Sabiranje i oduzimanje velikih brojeva',
      text: 'Prvi dio riješi usmeno, a ostale račune potpiši u mreži.',
      about: hr ? 'Osam kratkih računa služi za usmeno zagrijavanje. Slijede tri zbrajanja i tri oduzimanja s prostorom za pisani postupak. Brojevi imaju različit broj znamenaka, a u posljednjem primjeru pojavljuje se nekoliko uzastopnih nula.' :
        'Osam kratkih računa služi za usmeno zagrijavanje. Slijede tri sabiranja i tri oduzimanja s prostorom za pisani postupak. Brojevi imaju različit broj cifara, a u posljednjem primjeru pojavljuje se nekoliko uzastopnih nula.',
      learn: hr ? 'Učenik bira od kojeg mjesta počinje računati. Pri usmenom radu često je dovoljno pratiti promjenu na mjestu stotica ili tisućica. Kod potpisivanja desna strana broja određuje gdje će stajati jedinice čak i kada je drugi broj znatno kraći.' :
        'Učenik bira od kojeg mjesta počinje računati. Pri usmenom radu često je dovoljno pratiti promjenu na mjestu stotina ili hiljada. Kod potpisivanja desna ivica broja određuje gdje će stajati jedinice čak i kada je drugi broj znatno kraći.',
      classroom: hr ? 'Prekrijte donji dio lista i zatražite dva različita objašnjenja za isti usmeni račun. Zatim odaberite po jedan primjer sa svake mreže. Neka učenici procijene rezultat prije pisanja i ostave slobodan red za prijenos. Na kraju zamijenite listove i provjerite poravnanje jedinica prije provjere samog rezultata.' :
        'Prekrijte donji dio lista i zatražite dva različita objašnjenja za isti usmeni račun. Zatim odaberite po jedan primjer sa svake mreže. Neka učenici procijene rezultat prije pisanja i ostave slobodan red za prenos. Na kraju zamijenite listove i provjerite poravnanje jedinica prije provjere samog rezultata.',
      talk: [hr ? 'Koja se znamenka mijenja u prvom računu?' :
        'Koja se cifra mijenja u prvom računu?', 'Kako provjeravaš oduzimanje preko nekoliko nula?'],
      related: ['mathSumRules', 'mathReviewLarge'],
    },
    mathSumRules: {
      title: hr ? 'Lakše zbrajanje i provjera računa' :
        'Lakše sabiranje i provjera računa',
      text: 'Pronađi brojeve koje je lako spojiti i provjeri rezultat obrnutim računom.',
      about: 'Prvi dio poziva učenika da pronađe par koji daje punu stotinu. Slijedi oduzimanje dva broja od istog početnog broja. Na kraju se uz svaki rezultat zapisuje i provjera.',
      learn: hr ? 'Redoslijed pribrojnika može se promijeniti tako da račun postane jednostavniji. Pri uzastopnom oduzimanju važno je sačuvati početni broj i odrediti koliko se ukupno oduzima. Primjeri s nulom pomažu učeniku objasniti zašto rezultat ostaje isti kada se doda ili oduzme nula.' :
        'Redoslijed sabiraka može se promijeniti tako da račun postane jednostavniji. Pri uzastopnom oduzimanju važno je sačuvati početni broj i odrediti koliko se ukupno oduzima. Primjeri s nulom pomažu učeniku objasniti zašto rezultat ostaje isti kada se doda ili oduzme nula.',
      classroom: 'Neka učenici lukom povežu dva broja prije prvog računanja. Tražite da objasne zašto su ih odabrali. Kod oduzimanja nacrtajte traku i na njoj označite oba uklonjena dijela. U posljednjem zadatku jedan učenik računa, a drugi dobija samo rezultat i jedan od početnih brojeva. Neka pokuša obnoviti polazni račun.',
      talk: ['Koje brojeve prvo spajaš?', hr ? 'Što treba dodati razlici da dobiješ početni broj?' :
        'Šta treba dodati razlici da dobiješ početni broj?'],
      related: ['mathLargeSums', 'mathFactorRules'],
    },
    mathFactorRules: {
      title: 'Svojstva množenja i dijeljenja',
      text: 'Združi brojeve za lakši račun, rastavi izraz i provjeri dijeljenje.',
      about: hr ? 'Učenik traži parove koji množenjem daju sto ili tisuću. Zatim radi sa zagradama i na kraju bira koji broj u umnošku može podijeliti bez ostatka.' :
        'Učenik traži parove koji množenjem daju sto ili hiljadu. Zatim radi sa zagradama i na kraju bira koji broj u proizvodu može podijeliti bez ostatka.',
      learn: hr ? 'Promjena redoslijeda faktora olakšava računanje napamet. Kod zbroja i razlike u zagradi treba pomnožiti ili podijeliti oba dijela. Kod umnoška je dovoljno podijeliti jedan faktor. Posebno je korisno naglas objasniti zašto se postupak mijenja kad se promijeni znak u zagradi.' :
        'Promjena redoslijeda činilaca olakšava računanje napamet. Kod zbira i razlike u zagradi treba pomnožiti ili podijeliti oba dijela. Kod proizvoda je dovoljno podijeliti jedan činilac. Posebno je korisno naglas objasniti zašto se postupak mijenja kad se promijeni znak u zagradi.',
      classroom: hr ? 'Na ploču prepišite po jedan primjer iz svake skupine. Neka učenici različitim bojama označe brojeve koje bi obradili u prvom koraku. Usporedite postupke, a zatim dajte vremena za samostalan rad. U posljednjem dijelu zatražite da provjeru zapišu odmah uz rezultat i povežu je s početnim umnoškom.' :
        'Na tablu prepišite po jedan primjer iz svake grupe. Neka učenici različitim bojama označe brojeve koje bi obradili u prvom koraku. Uporedite postupke, a zatim dajte vremena za samostalan rad. U posljednjem dijelu zatražite da provjeru zapišu odmah uz rezultat i povežu je sa početnim proizvodom.',
      talk: [hr ? 'Koji par daje tisuću?' :
        'Koji par daje hiljadu?', hr ? 'Što bi se dogodilo kad bi oba faktora podijelio istim brojem?' :
        'Šta bi se dogodilo kad bi oba činioca podijelio istim brojem?'],
      related: ['mathSumRules', 'mathDistribute1000'],
    },
    mathMultiStep: {
      title: 'Priče s više računskih koraka',
      text: hr ? 'Odredi što prvo treba saznati. Zapiši postupak i odgovor s jedinicom.' :
        'Odredi šta prvo treba saznati. Zapiši postupak i odgovor s jedinicom.',
      about: hr ? 'Tri priče govore o rasporedu knjiga na police, podjeli sadnica školama i usporedbi dvije staze. U svakoj je ostavljeno mjesto za skicu, račun i kratku rečenicu kojom učenik odgovara na pitanje.' :
        'Tri priče govore o rasporedu knjiga na police, podjeli sadnica školama i poređenju dvije staze. U svakoj je ostavljeno mjesto za skicu, račun i kratku rečenicu kojom učenik odgovara na pitanje.',
      learn: hr ? 'Podaci iz priče imaju različite uloge. Broj kutija i broj sadnica u kutiji daju ukupnu količinu. Dio koji je zadržan treba izdvojiti prije podjele. Kod staza se do razlike može doći tek kad su poznate obje ukupne duljine.' :
        'Podaci iz priče imaju različite uloge. Broj kutija i broj sadnica u kutiji daju ukupnu količinu. Dio koji je zadržan treba izdvojiti prije podjele. Kod staza se do razlike može doći tek kad su poznate obje ukupne dužine.',
      classroom: 'Neka svaki par izabere jednu priču i napiše pitanje na koje mora odgovoriti prije završnog pitanja. U mreži može nacrtati police, kutije ili dvije trake za staze. Zamijenite skice među parovima i provjerite može li se iz njih pročitati svaki broj iz teksta. Nakon računanja naglas pročitajte odgovor s odgovarajućom jedinicom.',
      talk: [hr ? 'Što predstavlja broj 145?' :
        'Šta predstavlja broj 145?', 'Zašto kod sadnica čekaš s dijeljenjem?'],
      related: ['mathReviewLarge', 'mathVariables'],
    },
    mathReviewLarge: {
      title: 'Ponavljanje uz velike brojeve i površinu',
      text: hr ? 'Riješi račune i jednadžbe pa odredi dio dvorišta koji ostaje slobodan.' :
        'Riješi račune i jednačine pa odredi dio dvorišta koji ostaje slobodan.',
      about: hr ? 'Tri računa u mreži, četiri jednadžbe i priča o dvorištu povezuju pisane postupke, nepoznati broj i površinu. List se može koristiti u dijelovima za kratko ponavljanje na kraju godine.' :
        'Tri računa u mreži, četiri jednačine i priča o dvorištu povezuju pisane postupke, nepoznati broj i površinu. List se može koristiti u dijelovima za kratko ponavljanje na kraju godine.',
      learn: 'Učenik prati gdje se nalazi nepoznati broj i bira odgovarajuću obrnutu operaciju. U zadatku s dvorištem prepoznaje dva oblika i odlučuje kako površinu manjeg dijela povezati s površinom cijelog prostora. Rezultat treba iskazati u kvadratnim metrima.',
      classroom: hr ? 'Dopustite učenicima da sami odaberu prvi zadatak. Prije računanja neka označe jednu procjenu koju mogu provjeriti na kraju. Kod jednadžbi tražite da dobivenu vrijednost vrate u početni zapis. U priči o dvorištu nacrtajte skicu, upišite svaku poznatu mjeru i osjenčite dio o kojem se postavlja pitanje. Skica može biti približna.' :
        'Dopustite učenicima da sami odaberu prvi zadatak. Prije računanja neka označe jednu procjenu koju mogu provjeriti na kraju. Kod jednačina tražite da dobijenu vrijednost vrate u početni zapis. U priči o dvorištu nacrtajte skicu, upišite svaku poznatu mjeru i osjenčite dio o kojem se postavlja pitanje. Skica može biti približna.',
      talk: [hr ? 'Koju jednadžbu provjeravaš dijeljenjem?' :
        'Koju jednačinu provjeravaš dijeljenjem?', 'Koji dio dvorišta zauzima povrtnjak?'],
      related: ['mathLargeSums', 'mathMultiStep'],
    },
    mathVariables: {
      title: 'Vrijednost izraza sa slovima',
      text: 'Zamijeni svako slovo zadanom vrijednošću i izračunaj izraz.',
      about: 'Na početku se isti izraz računa za četiri vrijednosti slova a. Zatim dvije poznate vrijednosti ostaju iste, a mijenjaju se zagrade. U priči o olovkama učenik sam sastavlja izraz.',
      learn: hr ? 'Slovo označava broj koji se može mijenjati od primjera do primjera. U jednom računu svako pojavljivanje istog slova mora dobiti istu vrijednost. Usporedbom izraza sa zagradama i bez njih učenik vidi kako redoslijed računskih operacija utječe na rezultat.' :
        'Slovo označava broj koji se može mijenjati od primjera do primjera. U jednom računu svako pojavljivanje istog slova mora dobiti istu vrijednost. Poređenjem izraza sa zagradama i bez njih učenik vidi kako redoslijed računskih operacija utiče na rezultat.',
      classroom: 'Pripremite kartice s brojevima iz prvog zadatka. Neka učenik prekrije slovo karticom i pročita nastali račun. U drugom dijelu zamolite ga da podvuče operaciju koju će prvu izvršiti. Kod priče nacrtajte kutije i posebno prikažite olovke na stolu. Zapišite izraz prije otkrivanja podatka o broju olovaka u kutiji.',
      talk: [hr ? 'Što ostaje kad je a nula?' :
        'Šta ostaje kad je a nula?', 'Koji bi broj u izrazu promijenio kada bi bilo više kutija?'],
      related: ['mathMultiStep', 'mathReviewLarge'],
    },
    mathSetOps: {
      title: 'Skupovi i podskupovi',
      text: hr ? 'Odredi presjek, uniju i razlike skupova pa istraži tko što čita.' :
        'Odredi presjek, uniju i razlike skupova pa istraži ko šta čita.',
      about: 'Dva skupa brojeva koriste se u prva dva zadatka. Učenik zapisuje četiri nova skupa i provjerava primjere podskupova. U trećem zadatku elemente predstavljaju djeca koja čitaju priče ili stripove.',
      learn: 'Kod presjeka tražimo ono što se javlja u oba skupa. U uniji svaki element zapisujemo samo jednom. Kod razlike je važno od kojeg skupa počinjemo. Provjera podskupa traži da se svaki njegov element pronađe u početnom skupu.',
      classroom: 'Nacrtajte dva kruga koja se preklapaju i pripremite kartice s brojevima. Prvo smjestite zajedničke brojeve. Zatim neka učenici prstom pokažu dio koji ostaje kada iz prvog skupa uklone elemente drugog. Kod priče ponovite postupak s imenima. Provjerite ima li neko dijete dvije kartice i razgovarajte o tome kako ga prebrojati samo jednom.',
      talk: ['Kada redoslijed skupova mijenja odgovor?', 'Kako provjeravaš pripada li cijeli podskup skupu A?'],
      related: ['mathSubsets', 'mathBridge'],
    },
    mathChords: {
      title: hr ? 'Tetiva, promjer i kružni luk' :
        'Tetiva, prečnik i kružni luk',
      text: hr ? 'Imenuj dužine, označi luk i isječak pa prebroj zajedničke točke.' :
        'Imenuj duži, označi luk i isječak pa prebroj zajedničke tačke.',
      about: hr ? 'Prvi crtež prikazuje tri dužine u istom krugu. Drugi odvaja dio kružnice od dijela kruga. Na dnu su tri para kružnica u različitim međusobnim položajima.' :
        'Prvi crtež prikazuje tri duži u istom krugu. Drugi odvaja dio kružnice od dijela kruga. Na dnu su tri para kružnica u različitim međusobnim položajima.',
      learn: hr ? 'Učenik promatra gdje leže krajevi dužine i prolazi li ona kroz središte. Tako otkriva zašto je promjer poseban slučaj tetive. Kod isječka je potrebno pratiti dva polumjera i luk koji spaja njihove krajeve. Podebljavanje i sjenčenje daju različite tragove na papiru.' :
        'Učenik posmatra gdje leže krajevi duži i prolazi li ona kroz centar. Tako otkriva zašto je prečnik poseban slučaj tetive. Kod isječka je potrebno pratiti dva poluprečnika i luk koji spaja njihove krajeve. Podebljavanje i sjenčenje daju različite tragove na papiru.',
      classroom: hr ? 'Prvo prekrijte desnu stranu s oznakama dužina i zatražite da učenici na slici pronađu središte. Neka prstom prijeđu od jednog kraja svake dužine do drugog. Na sljedećem crtežu prvo podebljajte luk, a zatim lagano osjenčite prostor. Kod parova kružnica neka učenici olovkom obilježe svako mjesto dodira ili presjeka prije brojanja.' :
        'Prvo prekrijte desnu stranu s oznakama duži i zatražite da učenici na slici pronađu centar. Neka prstom pređu od jednog kraja svake duži do drugog. Na sljedećem crtežu prvo podebljajte luk, a zatim lagano osjenčite prostor. Kod parova kružnica neka učenici olovkom obilježe svako mjesto dodira ili presjeka prije brojanja.',
      talk: [hr ? 'Koja tetiva prolazi kroz središte?' :
        'Koja tetiva prolazi kroz centar?', hr ? 'Što čini granicu isječka?' :
        'Šta čini granicu isječka?'],
      related: ['mathCircles', 'mathAnglePairs'],
    },
    mathAnglePairs: {
      title: hr ? 'Vrste kutova i parovi kutova' :
        'Vrste uglova i parovi uglova',
      text: hr ? 'Prepoznaj vrstu kuta i dopuni zadane mjere do 90° ili 180°.' :
        'Prepoznaj vrstu ugla i dopuni zadane mjere do 90° ili 180°.',
      about: hr ? 'Tri crteža pokazuju kutove različitog otvora. Poslije imenovanja učenik za šest kutova traži dopunu do pravog kuta, a za još šest dopunu do ispruženog kuta.' :
        'Tri crteža pokazuju uglove različitog otvora. Poslije imenovanja učenik za šest uglova traži dopunu do pravog ugla, a za još šest dopunu do ispruženog ugla.',
      learn: hr ? 'Pravi kut služi kao oslonac za procjenu veličine. Kod komplementnih i suplementnih parova učenik bira odgovarajuću ukupnu mjeru i računa koliko do nje nedostaje. Za provjeru može spojiti poznatu mjeru sa svojim rezultatom i vidjeti je li dobio traženu cjelinu.' :
        'Pravi ugao služi kao oslonac za procjenu veličine. Kod komplementnih i suplementnih parova učenik bira odgovarajuću ukupnu mjeru i računa koliko do nje nedostaje. Za provjeru može spojiti poznatu mjeru sa svojim rezultatom i vidjeti je li dobio traženu cjelinu.',
      classroom: hr ? 'Presavijte papir i njegovim pravim kutom provjerite prvi red. Prije drugog zadatka nacrtajte pravi kut i podijelite ga jednim krakom. Neka učenici pokažu poznati dio i dopunu. Za treći zadatak ispružite oba kraka duž istog pravca i ponovite postupak. Razgovarajte o posebnom primjeru u kojem su oba dijela jednaka.' :
        'Presavijte papir i njegovim pravim uglom provjerite prvi red. Prije drugog zadatka nacrtajte pravi ugao i podijelite ga jednim krakom. Neka učenici pokažu poznati dio i dopunu. Za treći zadatak ispružite oba kraka duž iste prave i ponovite postupak. Razgovarajte o posebnom primjeru u kojem su oba dijela jednaka.',
      talk: [hr ? 'Može li tupi kut imati dopunu do 90°?' :
        'Može li tupi ugao imati dopunu do 90°?', 'Koje dvije jednake mjere zajedno daju 180°?'],
      related: ['mathProtractor', 'mathTriangleAngles'],
    },
    mathProtractor: {
      title: hr ? 'Mjerenje i crtanje kutova' :
        'Mjerenje i crtanje uglova',
      text: hr ? 'Pripremi kutomjer i ravnalo. Izmjeri, nacrtaj i izračunaj kutove.' :
        'Pripremi uglomjer i lenjir. Izmjeri, nacrtaj i izračunaj uglove.',
      about: hr ? 'Na tri gotova crteža učenik čita mjeru kuta. Dva početna kraka služe za samostalno crtanje, a posljednji dio donosi šest računa s mjerama u stupnjevima.' :
        'Na tri gotova crteža učenik čita mjeru ugla. Dva početna kraka služe za samostalno crtanje, a posljednji dio donosi šest računa s mjerama u stepenima.',
      learn: hr ? 'Preciznost ovisi o položaju središta kutomjera i izboru skale. Jedan krak treba poravnati s oznakom nula. Procjena je li otvor manji ili veći od pravog kuta pomaže učeniku uočiti kada je pročitao broj s pogrešne skale.' :
        'Preciznost zavisi od položaja centra uglomjera i izbora skale. Jedan krak treba poravnati s oznakom nula. Procjena je li otvor manji ili veći od pravog ugla pomaže učeniku uočiti kada je pročitao broj s pogrešne skale.',
      classroom: hr ? 'Na prvom crtežu zajednički postavite kutomjer. Neka učenici pokažu nulu od koje kreću prije nego što očitaju mjeru. Kod crtanja prvo označite malu točku uz rub kutomjera, sklonite pribor pa povucite krak ravnalom. Zatražite da par ponovo izmjeri crtež. Pri provjeri uzmite u obzir debljinu linije i preciznost pribora.' :
        'Na prvom crtežu zajednički postavite uglomjer. Neka učenici pokažu nulu od koje kreću prije nego što očitaju mjeru. Kod crtanja prvo označite malu tačku uz rub uglomjera, sklonite pribor pa povucite krak lenjirom. Zatražite da par ponovo izmjeri crtež. Pri provjeri uzmite u obzir debljinu linije i preciznost pribora.',
      talk: [hr ? 'Kako biraš skalu kutomjera?' :
        'Kako biraš skalu uglomjera?', hr ? 'Na koju stranu treba ići drugi krak tupog kuta?' :
        'Na koju stranu treba ići drugi krak tupog ugla?'],
      related: ['mathAnglePairs', 'mathTriangleAngles'],
    },
    mathMirror: {
      title: 'Osna simetrija na mreži',
      text: hr ? 'Preslikaj dužinu, trokut i kuću na drugu stranu isprekidane linije.' :
        'Preslikaj duž, trougao i kuću na drugu stranu isprekidane linije.',
      about: hr ? 'Na tri mreže uspravna isprekidana linija označava os simetrije. Na prvoj slici treba prenijeti samo dva kraja dužine. Na sljedećim slikama broj označenih mjesta raste do pet.' :
        'Na tri mreže uspravna isprekidana linija označava osu simetrije. Na prvoj slici treba prenijeti samo dva kraja duži. Na sljedećim slikama broj označenih mjesta raste do pet.',
      learn: hr ? 'Dijete otkriva da su odgovarajuće točke jednako udaljene od osi. Kod uspravne osi ostaju u istom redu, a lijeva i desna strana mijenjaju mjesta. Redoslijed povezivanja prenesenih točaka odlučuje hoće li novi crtež sačuvati oblik početnog.' :
        'Dijete otkriva da su odgovarajuće tačke jednako udaljene od ose. Kod uspravne ose ostaju u istom redu, a lijeva i desna strana mijenjaju mjesta. Redoslijed povezivanja prenesenih tačaka odlučuje hoće li novi crtež sačuvati oblik početnog.',
      classroom: hr ? 'Pokrijte dvije donje mreže i zajedno prenesite jedan kraj dužine. Brojite polja od točke do osi pa od osi na drugu stranu. Neka učenik sam prenese drugi kraj. Prije spajanja vrhova kuće predložite da provjeri visinu krova i položaj donjeg ruba. Za završnu provjeru papir se može presaviti po osi i pogledati prema svjetlu.' :
        'Pokrijte dvije donje mreže i zajedno prenesite jedan kraj duži. Brojite polja od tačke do ose pa od ose na drugu stranu. Neka učenik sam prenese drugi kraj. Prije spajanja tjemena kuće predložite da provjeri visinu krova i položaj donjeg ruba. Za završnu provjeru papir se može presaviti po osi i pogledati prema svjetlu.',
      talk: [hr ? 'Koja točka je najbliža osi?' :
        'Koja tačka je najbliža osi?', 'Kako znaš da je krov ostao na istoj visini?'],
      related: ['mathQuads', 'mathSegments'],
    },
    mathTriangleAngles: {
      title: hr ? 'Vrste trokuta i treći kut' :
        'Vrste trouglova i treći ugao',
      text: hr ? 'Razvrstaj trokute prema stranicama i kutovima. Odredi kut koji nedostaje.' :
        'Razvrstaj trouglove prema stranicama i uglovima. Odredi ugao koji nedostaje.',
      about: hr ? 'U prvoj skupini zadane su duljine stranica. U drugoj su poznata po dva kuta, a u trećoj sva tri. Učenik bira podatke prema kojima će razvrstati trokut.' :
        'U prvoj grupi zadane su dužine stranica. U drugoj su poznata po dva ugla, a u trećoj sva tri. Učenik bira podatke prema kojima će razvrstati trougao.',
      learn: hr ? 'Za imenovanje prema stranicama treba prepoznati jednake duljine. Za imenovanje prema kutovima korisno je prvo pronaći najveći kut i usporediti ga s pravim. U srednjem dijelu učenik koristi zbroj od 180° da iz poznatih mjera pronađe preostalu.' :
        'Za imenovanje prema stranicama treba prepoznati jednake dužine. Za imenovanje prema uglovima korisno je prvo pronaći najveći ugao i uporediti ga s pravim. U srednjem dijelu učenik koristi zbir od 180° da iz poznatih mjera pronađe preostalu.',
      classroom: hr ? 'Dajte svakom paru papirni trokut. Neka odvoje njegova tri kuta i slože ih jedan uz drugi tako da se vrhovi poklope. Dobiveni prikaz koristite kao podsjetnik tijekom računanja. U završnom zadatku tražite da učenici podvuku mjeru koja im je pomogla u odluci i objasne kojim su se pravilom vodili.' :
        'Dajte svakom paru papirni trougao. Neka odvoje njegova tri ugla i slože ih jedan uz drugi tako da se tjemena poklope. Dobijeni prikaz koristite kao podsjetnik tokom računanja. U završnom zadatku tražite da učenici podvuku mjeru koja im je pomogla u odluci i objasne kojim su se pravilom vodili.',
      talk: [hr ? 'Što znaš ako su sve tri stranice jednake?' :
        'Šta znaš ako su sve tri stranice jednake?', hr ? 'Kako možeš provjeriti izračunati treći kut?' :
        'Kako možeš provjeriti izračunati treći ugao?'],
      related: ['mathAnglePairs', 'mathQuads'],
    },
    mathQuads: {
      title: hr ? 'Četverokuti i dijagonale' :
        'Četvorouglovi i dijagonale',
      text: hr ? 'Imenuj likove, ucrtaj dijagonale i istraži osi simetrije.' :
        'Imenuj likove, ucrtaj dijagonale i istraži ose simetrije.',
      about: hr ? 'Kvadrat, izduženi pravokutnik i trapez pojavljuju se u dva reda. Prvi je predviđen za imenovanje, a drugi za crtanje dijagonala. Na kraju učenik odgovara na četiri kratka pitanja.' :
        'Kvadrat, izduženi pravougaonik i trapez pojavljuju se u dva reda. Prvi je predviđen za imenovanje, a drugi za crtanje dijagonala. Na kraju učenik odgovara na četiri kratka pitanja.',
      learn: hr ? 'Učenik razlikuje stranice koje spajaju susjedne vrhove od dijagonala koje spajaju suprotne. Uspoređuje svojstva prva dva lika i ispituje koji se dijelovi mogu poklopiti presavijanjem. Posebno je važno uočiti koje osobine kvadrat dijeli s ostalim pravokutnicima.' :
        'Učenik razlikuje stranice koje spajaju susjedna tjemena od dijagonala koje spajaju suprotna. Poredi svojstva prva dva lika i ispituje koji se dijelovi mogu poklopiti presavijanjem. Posebno je važno uočiti koje osobine kvadrat dijeli s ostalim pravougaonicima.',
      classroom: hr ? 'Prije crtanja zamolite učenika da pokaže oba kraja prve dijagonale. Neka ravnalom povuče obje dužine i provjeri čine li pravi kut. Na posebnom papiru nacrtajte i izrežite prva dva lika. Presavijajte ih na različite načine pa uz svaki zapišite koliko ste puta dobili potpuno preklapanje. Vratite se na crteže i provjerite zaključak.' :
        'Prije crtanja zamolite učenika da pokaže oba kraja prve dijagonale. Neka lenjirom povuče obje duži i provjeri čine li pravi ugao. Na posebnom papiru nacrtajte i izrežite prva dva lika. Presavijajte ih na različite načine pa uz svaki zapišite koliko ste puta dobili potpuno preklapanje. Vratite se na crteže i provjerite zaključak.',
      talk: [hr ? 'Kako prepoznaješ suprotne vrhove?' :
        'Kako prepoznaješ suprotna tjemena?', hr ? 'Koje dijagonale mogu poslužiti kao osi simetrije?' :
        'Koje dijagonale mogu poslužiti kao ose simetrije?'],
      related: ['mathMirror', 'mathTriangleAngles'],
    },
    mathBridge: {
      title: 'Dodatno ponavljanje za predmetnu nastavu',
      text: hr ? 'Pronađi djelitelje, skrati razlomke i obrazloži odgovor o trokutu.' :
        'Pronađi djelioce, skrati razlomke i obrazloži odgovor o trouglu.',
      about: hr ? 'Priprema za predmetnu nastavu povezuje tri različita zadatka. Učenik prvo traži sve djelitelje četiri broja. Zatim skraćuje šest razlomaka i na kraju ispituje tvrdnju o dva prava kuta u trokutu.' :
        'Priprema za predmetnu nastavu povezuje tri različita zadatka. Učenik prvo traži sve djelioce četiri broja. Zatim skraćuje šest razlomaka i na kraju ispituje tvrdnju o dva prava ugla u trouglu.',
      learn: hr ? 'Sustavno traženje parova koji množenjem daju zadani broj smanjuje mogućnost da neki djelitelj ostane nezapažen. Ista vještina pomaže u pronalaženju zajedničkog djelitelja pri skraćivanju razlomka. Završni zadatak zahtijeva da učenik protumači dobivenu mjeru.' :
        'Organizovano traženje parova koji množenjem daju zadani broj smanjuje mogućnost da neki djelilac ostane nezapažen. Ista vještina pomaže u pronalaženju zajedničkog djelioca pri skraćivanju razlomka. Završni zadatak zahtijeva da učenik protumači dobijenu mjeru.',
      classroom: hr ? 'Neka učenici zapišu parove redom od jedinice. Kod kvadratnog broja zaustavite se na paru jednakih brojeva i provjerite koliko puta treba zapisati taj djelitelj. U drugom dijelu tražite da učenici uz izabrani razlomak pokažu jedan korak skraćivanja. Na kraju ostavite vremena za kratko objašnjenje riječima i razgovor o mogućem crtežu.' :
        'Neka učenici zapišu parove redom od jedinice. Kod kvadratnog broja zaustavite se na paru jednakih brojeva i provjerite koliko puta treba zapisati taj djelilac. U drugom dijelu tražite da učenici uz izabrani razlomak pokažu jedan korak skraćivanja. Na kraju ostavite vremena za kratko objašnjenje riječima i razgovor o mogućem crtežu.',
      talk: [hr ? 'Kako znaš da si pronašao sve djelitelje?' :
        'Kako znaš da si pronašao sve djelioce?', hr ? 'Što bi značilo da treći kut ima mjeru nula?' :
        'Šta bi značilo da treći ugao ima mjeru nula?'],
      related: ['mathDivisibility', 'mathTriangleAngles'],
    },
  };
}

function ageFor(id: PracticeId) {
  if (id === 'testMathRS4') return '4. razred';
  if (FIRST_MATH.some(v => v === id)) return '1. razred';
  if (FIRST_TWO_MATH.some(v => v === id)) return '1–2. razred';
  if (SECOND_MATH.some(v => v === id)) return '2. razred';
  if (THIRD_MATH.some(v => v === id)) return '3. razred';
  if (UPPER_MATH.some(v => v === id)) return '4–5. razred';
  return '5. razred';
}

function prepare(hr: boolean) {
  const data = entries(hr);
  const titles = {} as Record<PracticeId, { title: string; text: string }>;
  const about = {} as Record<PracticeId, { age: string; text: string }>;
  const guides = {} as Record<PracticeId, SheetGuide>;
  for (const id of PRACTICE_IDS) {
    const { title, text, about: description, ...guide } = data[id];
    const age = ageFor(id);
    const extra = age === '5. razred' && id !== 'mathVariables';
    titles[id] = { title: extra && id !== 'mathBridge' ? 'Dodatno · ' + title : title, text };
    about[id] = { age, text: description };
    guides[id] = { ...guide, links: 'Matematika, ' + age + '.' + (extra ? ' Dodatno gradivo za pripremu za predmetnu nastavu.' : '') };
  }
  return { titles, about, guides };
}

export const mathPractice = prepare(false);
export const mathPracticeHr = prepare(true);
