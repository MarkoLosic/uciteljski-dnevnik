/**
 * Digitalni svijet (samo RS, 2–5. razred) — zadaci po temama, prema Pravilniku o NPP iz 2024. (str. 417–424).
 * Svi se mogu uraditi u svesci, bez računara.
 */
(function (B) {
  'use strict';

  B.dodaj('digitalni', [
    {
      id: 'd-2uredjaji', r: [2], t: /^Šta je digitalno, a šta nije – uređaji u kući i školi$/i,
      o: ['Zaokruži digitalne uređaje: tablet, čekić, računar, svijeća.  [[! tablet, računar]]', 'Nacrtaj jedan digitalni uređaj iz učionice.'],
      s: ['Napiši 2 digitalna uređaja iz kuće i čemu služe.', 'Koji uređaj štampa tekst na papir?  [[! štampač]]'],
      n: ['Napiši kako se tablet koristi za igru, a kako za učenje.', 'Smisli zagonetku o jednom digitalnom uređaju.'],
    },
    {
      id: 'd-2zanimanja', r: [2], t: /^Digitalni uređaji u različitim zanimanjima$/i,
      o: ['Ko koristi kasu: prodavač ili pekar koji mijesi hljeb?  [[! prodavač]]', 'Nacrtaj ljekara ili učitelja sa digitalnim uređajem.'],
      s: ['Poveži: fotograf, vozač, prodavač – navigacija, kasa, fotoaparat.  [[! fotograf – fotoaparat, vozač – navigacija, prodavač – kasa]]', 'Napiši jedno zanimanje i uređaj koji mu pomaže.'],
      n: ['Kako je vozač nalazio put prije navigacije?  [[! npr. pomoću karte i putokaza]]', 'Napiši 3 rečenice o zanimanju kojim bi se bavio/la i uređaju koji bi koristio/la.'],
    },
    {
      id: 'd-2pametni', r: [2], t: /^Pametni uređaji i stvaranje pomoću njih$/i,
      o: ['Zaokruži pametne uređaje: tablet, pametni sat, kašika.  [[! tablet, pametni sat]]', 'Šta pitaš druga prije nego što ga slikaš?  [[! npr. Smijem li te slikati?]]'],
      s: ['Napiši 2 stvari koje može pametni telefon, a stari nije mogao.', 'Poveži: sat, televizor – gledam film, brojim korake.  [[! sat – brojim korake, televizor – gledam film]]'],
      n: ['Zašto pametni uređaj nije pametan kao čovjek?  [[! radi samo ono što su ljudi programirali]]', 'Napiši naslov i dvije rečenice o fotografiji koju bi napravio/la.'],
    },
    {
      id: 'd-2udzbenik', r: [2], t: /^Štampani i digitalni udžbenik$/i,
      o: ['U kojem udžbeniku možeš čuti zvuk?  [[! u digitalnom]]', 'Koji udžbenik radi bez struje?  [[! štampani]]'],
      s: ['Napiši 2 stvari koje imaju oba udžbenika.  [[! npr. tekst i slike]]', 'Napiši jedno pravilo za čuvanje knjige i jedno za čuvanje tableta.'],
      n: ['Koji bi udžbenik ponio/la na izlet i zašto?', 'Uporedi štampani i digitalni udžbenik u 3 rečenice.'],
    },
    {
      id: 'd-2internet', r: [2], t: /^Komunikacija, internet i pretraživanje$/i,
      o: ['Zaokruži šta šaljemo preko uređaja: SMS poruka, razglednica, video-poziv.  [[! SMS poruka, video-poziv]]', 'Šta kažeš na početku telefonskog razgovora?  [[! pozdravim i predstavim se]]'],
      s: ['Napiši jednu razliku između pisma i poruke na telefonu.  [[! npr. poruka stiže odmah]]', 'Napiši 2 pojma koja bi potražio/la uz pomoć odraslog.'],
      n: ['Objasni drugu šta je internet.  [[! mreža povezanih uređaja širom svijeta]]', 'Zašto QR kod očitavamo samo uz odraslu osobu?  [[! ne znamo gdje vodi]]'],
    },
    {
      id: 'd-2zdravlje', r: [2], t: /^Digitalni uređaji i zdravlje$/i,
      o: ['Šta se umara od dugog gledanja u ekran? Zaokruži: oči, kosa, vrat.  [[! oči, vrat]]', 'Nacrtaj jednu igru bez ekrana.'],
      s: ['Napiši 2 pravila za pravilno sjedenje.  [[! npr. leđa uz naslon, stopala na podu]]', 'Pokaži drugu dvije vježbe za pauzu.'],
      n: ['Zašto ne gledamo u ekran pred spavanje?  [[! teže zaspimo i lošije spavamo]]', 'Napiši robotu Pikiju 3 savjeta.'],
    },
    {
      id: 'd-2podaci', r: [2], t: /^Moji lični podaci$/i,
      o: ['Zaokruži šta čuvaš za sebe: adresa, omiljena boja, broj telefona.  [[! adresa, broj telefona]]', 'Kome kažeš ako te nepoznata osoba pita gdje živiš?  [[! roditeljima ili učitelju]]'],
      s: ['Koja su 3 lična podatka? Napiši vrste, ne svoje podatke.  [[! npr. adresa, broj telefona, datum rođenja]]', 'Drug iz igrice traži ime tvoje škole. Šta radiš?  [[! ne odgovaram i kažem odraslom]]'],
      n: ['Zašto nepoznatom ne govorimo kad smo sami kod kuće?', 'Napiši 3 savjeta za mlađeg brata ili sestru.'],
    },
    {
      id: 'd-2bonton', r: [2], t: /^Lijepo ponašanje i bezbjednost u digitalnom svijetu$/i,
      o: ['Zaokruži pristojnu poruku: „Dođi odmah!“ ili „Molim te, dođi.“  [[! „Molim te, dođi.“]]', 'Koja su tri koraka kad te sadržaj uplaši?  [[! stani, zatvori, reci]]'],
      s: ['Popravi poruku: „Ne znaš ti ništa!“', 'Gdje odlažemo pokvaren telefon?  [[! na mjesto za elektronski otpad]]'],
      n: ['Dopuni: Imam pravo da me niko ne vrijeđa, a dužan sam da ___.  [[! ni ja nikoga ne vrijeđam]]', 'Napiši 3 pravila lijepog ponašanja za razred.'],
    },
    {
      id: 'd-2koraci', r: [2], t: /^Algoritam – korak po korak do cilja$/i,
      o: ['Poredaj: obrišem ruke, pokvasim ruke, nasapunam ruke.  [[! pokvasim, nasapunam, obrišem]]', 'Nacrtaj strelicu koja pokazuje desno.  [[! →]]'],
      s: ['Podijeli pranje zuba na 4 koraka.', 'Šta je algoritam?  [[! uputstvo korak po korak do cilja]]'],
      n: ['Nacrtaj mrežu 4 × 4, start, cilj i 2 prepreke i napiši put strelicama.', 'Nađi dva različita puta do istog cilja. Koji je kraći?'],
    },
    {
      id: 'd-2greska', r: [2], t: /^Pronađi grešku i napravi svoj algoritam$/i,
      o: ['Koji je korak suvišan: uzmem četkicu, stavim pastu, otvorim kišobran, perem zube?  [[! otvorim kišobran]]', 'Poredaj: pojedem jabuku, operem jabuku.  [[! operem, pojedem]]'],
      s: ['Napiši algoritam za pakovanje torbe u 4 koraka.', 'Šta radiš kad robot udari u prepreku?  [[! provjerim korake i popravim pogrešan]]'],
      n: ['Napiši algoritam sa jednom namjernom greškom i daj drugu da je nađe.', 'Ispravi: posadim sjeme, zalijem, iskopam rupu.  [[! iskopam rupu, posadim sjeme, zalijem]]'],
    },
    {
      id: 'd-3platforma', r: [3], t: /^Učenje uz pomoć digitalnih uređaja – platforma za učenje$/i,
      o: ['Čemu služi platforma za učenje?  [[! za učenje, zadatke i obavještenja]]', 'Šta upisuješ da se prijaviš?  [[! korisničko ime i lozinku]]'],
      s: ['Poredaj: pošaljem zadatak, prijavim se, uradim zadatak.  [[! prijavim se, uradim, pošaljem]]', 'Napiši jednu prednost učenja iz knjige i jednu uz uređaj.'],
      n: ['Napiši uputstvo za druga koji prvi put otvara platformu (5 koraka).', 'Šta ćeš uraditi ako zadatak nije stigao učitelju?'],
    },
    {
      id: 'd-3slika', r: [3], t: /^Digitalna slika – crtanje, uređivanje i čuvanje$/i,
      o: ['Kojim alatom bojimo cijelu površinu?  [[! kantom sa bojom]]', 'Oboji polja u mreži 5 × 5 tako da nastane slovo T.'],
      s: ['Napiši redom: sačuvam sliku, nacrtam oblike, obojim ih.  [[! nacrtam, obojim, sačuvam]]', 'Koje je ime slike jasnije: „slika1“ ili „zimska-kuca“? Zašto?'],
      n: ['Napiši uputstvo za crtanje kuće od oblika u 5 koraka.', 'Zašto digitalna slika izgleda kockasto kad je jako uvećamo?  [[! sastavljena je od sitnih obojenih kvadratića]]'],
    },
    {
      id: 'd-3animacija', r: [3], t: /^Pokretna slika – kako crtež oživi$/i,
      o: ['Od čega nastaje pokretna slika?  [[! od niza sličica koje se brzo smjenjuju]]', 'Nacrtaj 3 sličice lopte koja pada.'],
      s: ['Poredaj sličice: cvijet, sjeme, stabljika.  [[! sjeme, stabljika, cvijet]]', 'Zašto sličice u nizu moraju biti slične?  [[! da pokret bude gladak]]'],
      n: ['Napravi plan za pokretnu sliku od 6 sličica: šta se mijenja na svakoj?', 'Objasni mlađem učeniku kako nastaje crtani film.'],
    },
    {
      id: 'd-3povezivanje', r: [3], t: /^Povezivanje digitalnih uređaja$/i,
      o: ['Kako se povezuju bežične slušalice i telefon?  [[! blututom]]', 'Nacrtaj znak za vaj-faj.'],
      s: ['Treba li internet: video-poziv, štampanje preko kabla?  [[! da; ne]]', 'Napiši jednu prednost povezivanja uređaja.'],
      n: ['Zašto se ne povezujemo na nepoznatu mrežu?  [[! neko može doći do naših podataka]]', 'Nacrtaj kućnu mrežu sa 4 uređaja i označi kako su povezani.'],
    },
    {
      id: 'd-3komunikacija', r: [3], t: /^Digitalna komunikacija – prednosti, rizici i internet bonton$/i,
      o: ['Zaokruži oblike digitalne komunikacije: imejl, video-poziv, razglednica.  [[! imejl, video-poziv]]', 'Na šta liči poruka pisana SAMO VELIKIM SLOVIMA?  [[! na vikanje]]'],
      s: ['Napiši jednu prednost i jedan rizik digitalne komunikacije.', 'Popravi poruku: „ŠTA JE ZA ZADAĆU???“'],
      n: ['Zašto pisana poruka lako izazove nesporazum?  [[! ne čujemo glas i ne vidimo lice]]', 'Napiši 4 pravila internet bontona za svoje odjeljenje.'],
    },
    {
      id: 'd-3lozinka', r: [3], t: /^Lozinka i bezbjednost podataka na uređaju$/i,
      o: ['Koja je lozinka jača: 123456 ili Lav9pliva!Morem?  [[! Lav9pliva!Morem]]', 'Ko smije znati tvoju lozinku?  [[! roditelji]]'],
      s: ['Napiši 2 osobine jake lozinke.  [[! npr. duga je i ima različite znakove]]', 'Šta radiš poslije rada na školskom računaru?  [[! odjavim se]]'],
      n: ['Smisli jaku lozinku za lik iz bajke i objasni zašto je jaka.', 'Neko je saznao tvoju lozinku. Napiši šta radiš, korak po korak.'],
    },
    {
      id: 'd-3vrijeme', r: [3], t: /^Plan dana i radni prostor za učenje uz digitalne uređaje$/i,
      o: ['Zaokruži šta pomaže pri učenju: uredan sto, upaljen televizor, dobro svjetlo.  [[! uredan sto, dobro svjetlo]]', 'Šta radimo prvo: zadaću ili igricu?  [[! zadaću]]'],
      s: ['Napiši 4 stavke svog plana za popodne.', 'Šta radiš u pauzi od ekrana? Napiši 2 primjera.'],
      n: ['Popravi raspored: igrica, igrica, večera, zadaća, spavanje.', 'Napiši 3 savjeta za učenje bez smetnji.'],
    },
    {
      id: 'd-3otpad', r: [3], t: /^Elektronski otpad i zaštita životne sredine$/i,
      o: ['Zaokruži elektronski otpad: stari punjač, tegla, pokvaren telefon.  [[! stari punjač, pokvaren telefon]]', 'Gdje odlažemo stare baterije?  [[! u posebne kutije za baterije]]'],
      s: ['Zašto telefon ne bacamo u običnu kantu?  [[! štetne materije mogu zagaditi zemljište i vodu]]', 'Izaberi: popravi, pokloni ili recikliraj — tablet koji radi, a ne treba ti.  [[! pokloni]]'],
      n: ['Smisli poruku za plakat o elektronskom otpadu.', 'Napiši plan akcije prikupljanja starih baterija u školi (4 koraka).'],
    },
    {
      id: 'd-3ponavljanje', r: [3], t: /^Algoritmi sa koracima koji se ponavljaju$/i,
      o: ['PONOVI 3 PUTA: pljesni. Koliko puta plješćeš?  [[! 3]]', 'Nacrtaj niz: krug, krug, zvijezda — ponovi 2 puta.'],
      s: ['Zapiši kraće: skoči, čučni, skoči, čučni, skoči, čučni.  [[! ponovi 3 puta: skoči, čučni]]', 'Navedi radnju iz dana u kojoj se koraci ponavljaju.'],
      n: ['Koliko je pokreta u zapisu PONOVI 4 PUTA: skoči, pljesni, okreni se?  [[! 12]]', 'Napiši algoritam kojim robot obilazi kvadrat.  [[! ponovi 4 puta: idi naprijed, okreni se desno]]'],
    },
    {
      id: 'd-3scratch', r: [3], t: /^Prvi program u Scratchu – upravljam likom$/i,
      o: ['Šta pokreće program: zelena zastavica ili crveno dugme?  [[! zelena zastavica]]', 'Nacrtaj 3 bloka kojima lik ide i pozdravlja.'],
      s: ['Lik ide 5 puta po 10 koraka. Koliko koraka pređe?  [[! 50]]', 'Poredaj: reci „Stigao sam!“, klikni zastavicu, idi 10 koraka.  [[! klikni zastavicu, idi 10 koraka, reci „Stigao sam!“]]'],
      n: ['Napiši program od 5 blokova i objasni šta lik radi.', 'Lik se ne pomjera kad klikneš zastavicu. Šta ćeš provjeriti?  [[! npr. da li je početni blok spojen sa ostalima]]'],
    },
    {
      id: 'd-4tastatura', r: [4], t: /^Program za uređivanje teksta i tastatura$/i,
      o: ['Kojim tasterom praviš razmak između riječi?  [[! razmaknicom]]', 'Kojim tasterom prelaziš u novi red?  [[! tasterom Enter]]'],
      s: ['Kako napišeš jedno veliko slovo?  [[! držim Shift i pritisnem slovo]]', 'Ispravi tekst: „danas  je lijep dan .“  [[! Danas je lijep dan.]]'],
      n: ['Šta se desi kad ostane uključen Caps Lock?  [[! sva slova su velika]]', 'Napiši 3 rečenice u kojima upoređuješ pisanje rukom i na računaru.'],
    },
    {
      id: 'd-4uredjivanje', r: [4], t: /^Uređivanje i čuvanje tekstualnog dokumenta$/i,
      o: ['Šta radiš prije nego što promijeniš boju slova?  [[! označim tekst]]', 'Izaberi bolje ime dokumenta: „aaa“ ili „pozivnica-priredba“.  [[! pozivnica-priredba]]'],
      s: ['Koja je razlika između kopiranja i isijecanja?  [[! isječeni tekst ne ostaje na starom mjestu]]', 'Poredaj: otvorim dokument, sačuvam, zatvorim, izmijenim.  [[! sačuvam, zatvorim, otvorim, izmijenim]]'],
      n: ['Napiši pozivnicu i označi šta bi podebljao/la, a šta podvukao/la. Objasni zašto.', 'Zašto tekst sa mnogo boja i vrsta slova nije dobar?  [[! teško se čita]]'],
    },
    {
      id: 'd-4tekstslika', r: [4], t: /^Dodavanje teksta na digitalnu sliku$/i,
      o: ['Kojim je slovom često označen alat za tekst?  [[! slovom A]]', 'Koja se slova bolje vide na žutoj podlozi: bijela ili crna?  [[! crna]]'],
      s: ['Napiši tekst čestitke do 8 riječi.', 'Napiši 2 pravila za tekst na slici.  [[! npr. malo teksta, velika slova]]'],
      n: ['Zašto pravopis provjeravamo prije nego što kliknemo van okvira?  [[! tekst postaje dio slike i ne može se lako ispraviti]]', 'Skiciraj plakat i objasni gdje si stavio/la tekst i zašto.'],
    },
    {
      id: 'd-4kljucne', r: [4], t: /^Ključne riječi i traženje informacija na internetu$/i,
      o: ['Podvuci ključne riječi: „Gdje živi bijeli medvjed?“  [[! živi, bijeli medvjed]]', 'Šta otvara internet stranice: pregledač ili bojanka?  [[! pregledač]]'],
      s: ['Koja je pretraga bolja za recept: „kolač“ ili „kolač od jabuka recept“?  [[! kolač od jabuka recept]]', 'Napiši ključne riječi za pitanje: „Koliko je visoka planina Maglić?“  [[! Maglić, visina]]'],
      n: ['Dvije stranice daju različite podatke. Šta radiš?  [[! provjerim treći izvor i ko je autor]]', 'Napiši pitanje iz prirode i tri pretrage, od najšire do najuže.'],
    },
    {
      id: 'd-4ugled', r: [4], t: /^Digitalni tragovi i digitalni ugled$/i,
      o: ['Zaokruži šta ostavlja digitalni trag: komentar, slika na internetu, razgovor na odmoru.  [[! komentar, slika na internetu]]', 'Napiši jednu poruku koja o tebi ostavlja lijep utisak.'],
      s: ['Popravi poruku: „ej kad je test“', 'Zašto objavljena slika teško nestane?  [[! neko ju je mogao sačuvati ili proslijediti]]'],
      n: ['Napiši 3 pitanja koja sebi postavljaš prije slanja poruke.', 'Drug želi da objavi tvoju sliku. Šta mu kažeš i zašto?'],
    },
    {
      id: 'd-4pegi', r: [4], t: /^Primjereni digitalni sadržaji i PEGI oznake$/i,
      o: ['Šta pokazuje broj u PEGI oznaci?  [[! za koji uzrast je igra primjerena]]', 'Imaš 10 godina. Koja je igra za tebe: 7 ili 16?  [[! 7]]'],
      s: ['Poredaj oznake od najmanje: 16, 3, 12, 18, 7.  [[! 3, 7, 12, 16, 18]]', 'Napiši 2 znaka da sadržaj nije za tebe.'],
      n: ['Drug kaže: „Igra sa oznakom 18 je samo teža.“ Šta mu odgovaraš?  [[! broj govori o sadržaju, a ne o težini igre]]', 'Napiši preporuku za jednu dobru igru ili stranicu (4 rečenice).'],
    },
    {
      id: 'd-4nasilje', r: [4], t: /^Digitalno nasilje – prepoznajem i tražim pomoć$/i,
      o: ['Zaokruži digitalno nasilje: ruganje u grupi, čestitka, objavljivanje tuđe slike bez dozvole.  [[! ruganje u grupi, objavljivanje tuđe slike bez dozvole]]', 'Kome se obraćaš ako te neko vrijeđa na internetu?  [[! roditelju, učitelju ili drugoj odrasloj osobi kojoj vjerujem]]'],
      s: ['Po čemu se šala razlikuje od nasilja?  [[! kod šale se svi smiju i niko nije povrijeđen]]', 'Zašto ružnu poruku ne brišemo odmah?  [[! ona je dokaz]]'],
      n: ['Napiši poruku podrške drugu kojem se rugaju.', 'Vidiš da se u grupi rugaju drugarici. Napiši šta radiš, korak po korak.'],
    },
    {
      id: 'd-4vrijeme', r: [4], t: /^Moj plan korišćenja digitalnih uređaja$/i,
      o: ['Koliko sati ima jedan dan?  [[! 24]]', 'Napiši 2 aktivnosti bez ekrana koje voliš.'],
      s: ['Ana je uz ekran bila od 17.00 do 18.30. Koliko je to minuta?  [[! 90]]', 'Napiši 2 znaka da je neko predugo pred ekranom.  [[! npr. umor, nervoza]]'],
      n: ['Napravi plan za subotu sa učenjem, igrom napolju i zabavom uz ekran.', 'Napiši drugu 3 savjeta kako da smanji vrijeme uz igrice.'],
    },
    {
      id: 'd-4ponavljanje', r: [4], t: /^Ponavljanje u vizuelnom programskom jeziku$/i,
      o: ['Koliko puta lik ponavlja „idi, okreni se“ da obiđe kvadrat?  [[! 4]]', 'Zaokruži dio koji se ponavlja: skoči, pljesni, skoči, pljesni.  [[! skoči, pljesni]]'],
      s: ['PONOVI 5 PUTA: idi 20 koraka. Koliko koraka pređe lik?  [[! 100]]', 'Zapiši kraće: naprijed, zvuk, naprijed, zvuk, naprijed, zvuk.  [[! ponovi 3 puta: naprijed, zvuk]]'],
      n: ['Program za kvadrat ponavlja korake 3 puta. Šta će lik obići i kako to ispraviti?  [[! tri stranice; treba ponoviti 4 puta]]', 'Napiši program sa ponavljanjem za lik koji hoda i mijenja kostim.'],
    },
    {
      id: 'd-4grananje', r: [4], t: /^Algoritmi koji se granaju – ako, onda, inače$/i,
      o: ['Dopuni: AKO pada kiša, ONDA nosim ___.  [[! kišobran]]', 'Na semaforu je crveno za pješake. Prelaziš ili čekaš?  [[! čekam]]'],
      s: ['Napiši jednu svoju odluku u obliku AKO – ONDA – INAČE.', 'Ispravi: AKO sam žedan, ONDA jedem hljeb, INAČE pijem vodu.  [[! AKO sam žedan, ONDA pijem vodu]]'],
      n: ['Nacrtaj algoritam sa jednim pitanjem i dva puta: „Je li zadaća gotova?“', 'Lik pita koliko je 6 · 7. Napiši šta radi kad je odgovor tačan, a šta kad nije.  [[! ako je 42, kaže „Tačno!“, inače „Pokušaj ponovo“]]'],
    },
    {
      id: 'd-5slika', r: [5], t: /^Slika u tekstualnom dokumentu$/i,
      o: ['Šta pišemo ispod slike?  [[! šta je na slici i izvor]]', 'Zašto je naslov veći od ostalog teksta?  [[! da se lako uoči]]'],
      s: ['Zašto veličinu slike mijenjamo povlačenjem ugla?  [[! da se slika ne izobliči]]', 'Poredaj: podesim sliku, umetnem sliku, izaberem sliku.  [[! izaberem, umetnem, podesim]]'],
      n: ['Smiješ li u rad staviti svaku sliku sa interneta? Objasni.  [[! ne, slika ima autora i treba dozvola ili slobodna slika uz izvor]]', 'Skiciraj stranicu sa naslovom, dva pasusa i slikom i objasni raspored.'],
    },
    {
      id: 'd-5prezentacija', r: [5], t: /^Program za izradu prezentacija$/i,
      o: ['Kako se zove jedna stranica prezentacije?  [[! slajd]]', 'Šta je bolje na slajdu: tri kratke stavke ili cijela strana teksta?  [[! tri kratke stavke]]'],
      s: ['Napiši 3 pravila za dobar slajd.  [[! npr. krupna slova, malo teksta, slika uz temu]]', 'Isplaniraj 3 slajda o svojoj omiljenoj životinji.'],
      n: ['Zašto govornik ne treba da čita slajdove?  [[! publika tekst vidi, a govornik ga objašnjava]]', 'Skrati u najviše 5 riječi: „Vuk je životinja koja živi u čoporu i hrani se mesom.“  [[! npr. živi u čoporu, jede meso]]'],
    },
    {
      id: 'd-5zajednicki', r: [5], t: /^Rad na zajedničkom dokumentu$/i,
      o: ['Koliko osoba može uređivati zajednički dokument: samo jedna ili više?  [[! više]]', 'Šta radiš ako želiš da promijeniš tuđi dio?  [[! predložim promjenu u komentaru]]'],
      s: ['Napiši 3 pravila za rad na zajedničkom dokumentu.', 'Napiši koristan komentar na rečenicu: „Škola je velika.“'],
      n: ['Neko je greškom obrisao tuđi dio. Kako tim to mirno rješava?', 'Podijeli zadatke za četvoročlani tim koji pravi vodič kroz mjesto.'],
    },
    {
      id: 'd-5projekat', r: [5], t: /^Projekat – od ideje do plana$/i,
      o: ['Šta dolazi prvo: plan ili predstavljanje?  [[! plan]]', 'Izaberi temu projekta i napiši zašto te zanima.'],
      s: ['Poredaj faze: izrada, izbor teme, predstavljanje, plan.  [[! izbor teme, plan, izrada, predstavljanje]]', 'Pretvori temu „neželjena pošta“ u istraživačko pitanje.'],
      n: ['Napravi plan projekta za 4 člana: zadatak, ko ga radi i rok.', 'Zašto u anketi ne smijemo pitati koja je nečija lozinka?  [[! lozinka je tajna i čuva lične podatke]]'],
    },
    {
      id: 'd-5istrazivanje', r: [5], t: /^Istraživanje za projekat – provjera i navođenje izvora$/i,
      o: ['Šta je sumnjivo u poruci „Kliknite odmah i upišite lozinku“?  [[! žurba i traženje lozinke]]', 'Napiši jedan izvor za projekat: knjiga, osoba ili stranica.'],
      s: ['Napiši 3 pitanja kojima provjeravaš tekst sa interneta.  [[! npr. Ko je autor? Kad je objavljeno? Potvrđuje li to još neko?]]', 'Prepričaj jednu rečenicu iz udžbenika svojim riječima.'],
      n: ['Zašto navodimo izvor?  [[! da pokažemo čije je i da drugi mogu provjeriti]]', 'Napiši upozorenje za učenike o neželjenoj pošti (4 rečenice).'],
    },
    {
      id: 'd-5predstavljanje', r: [5], t: /^Izrada i predstavljanje projekta$/i,
      o: ['Napiši jedan savjet za bezbjedan internet iz projekta tvog tima.', 'Napiši jednu pohvalu za rad drugog tima.'],
      s: ['Poredaj izlaganje: izvori, pitanje projekta, šta smo saznali.  [[! pitanje projekta, šta smo saznali, izvori]]', 'Napiši jedno pitanje koje bi postavio/la drugom timu.'],
      n: ['Napiši šta je u saradnji tima bilo dobro, a šta biste sljedeći put promijenili.', 'Publika te pita nešto što ne znaš. Kako odgovaraš?  [[! npr. ne znam sada, provjerićemo i javiti]]'],
    },
    {
      id: 'd-5operatori', r: [5], t: /^Operatori u vizuelnom programskom jeziku$/i,
      o: ['Koji znak u programu znači množenje?  [[! *]]', 'Tačno ili netačno: 9 > 12?  [[! netačno]]'],
      s: ['Šta daje 20 / 4, a šta 8 = 8?  [[! 5; tačno]]', 'Razvrstaj na računanje i upoređivanje: +, >, *, =.  [[! računanje: +, *; upoređivanje: >, =]]'],
      n: ['Program pušta samo one koji imaju najmanje 10 godina. Dopuni uslov: godine > ___.  [[! 9]]', 'Zašto program provjeravamo brojevima oko granice, npr. 119, 120 i 121?  [[! tu se greška najlakše otkrije]]'],
    },
    {
      id: 'd-5promjenljive', r: [5], t: /^Promjenljive – računar pamti podatke$/i,
      o: ['Poeni su 0. Promijeni za 5. Koliko sada iznose?  [[! 5]]', 'Koje ime više govori: „x“ ili „poeni“?  [[! poeni]]'],
      s: ['Postavi poeni na 10, promijeni za 5, promijeni za −2. Koliko je?  [[! 13]]', 'Koja je razlika između „postavi na 1“ i „promijeni za 1“?  [[! prvo uvijek daje 1, drugo dodaje 1]]'],
      n: ['U igri rezultat stalno ostaje 1. Koji je blok pogrešan?  [[! „postavi na 1“ umjesto „promijeni za 1“]]', 'Smisli igru sa promjenljivima „poeni“ i „životi“ i napiši kad se koja mijenja.'],
    },
    {
      id: 'd-5kviz', r: [5], t: /^Pravim svoj kviz, priču ili igricu$/i,
      o: ['Napiši jedno pitanje za kviz i tačan odgovor.', 'Šta u kvizu pamti broj tačnih odgovora?  [[! promjenljiva „poeni“]]'],
      s: ['Napiši plan kviza od 3 pitanja: pitanje, odgovor i broj poena.', 'Poredaj: isprobam, isplaniram, popravim, napravim.  [[! isplaniram, napravim, isprobam, popravim]]'],
      n: ['Smisli priču sa dva kraja: na koje pitanje igrač odgovara i šta se dalje dešava?', 'Zašto prvo pravimo najmanju verziju koja radi?  [[! lakše nađemo grešku, pa dodajemo dalje]]'],
    },
  ]);
})(typeof window !== 'undefined' ? window.BankaZadataka : globalThis.BankaZadataka);
