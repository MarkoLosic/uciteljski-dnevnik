/**
 * Likovna kultura, Muzička kultura i Tjelesni i zdravstveni odgoj.
 * Ovdje su zadaci praktični (rad, pjevanje, vježba), pa se biraju po vrsti aktivnosti iz naziva časa.
 */
(function (B) {
  'use strict';

  function naslov(naziv) {
    const n = naziv.match(/„[^“”]+[“”]/g) || [];
    return n.length ? n.slice(0, 2).join(' ili ') : '';
  }

  // Likovni problem: dio naziva prije motiva u navodnicima („Osnovne boje (crvena, žuta, plava)“).
  function likovniProblem(naziv) {
    return naziv.split('„')[0].replace(/[\s–:-]+$/, '').trim();
  }

  B.dodaj('likovna', [
    {
      id: 'l-izlozba', t: /sistematizacija|izlo.ba/i,
      o: ['Izaberi svoj najljepši rad iz ove godine.', 'Potpiši rad: ime, prezime i naziv rada.'],
      s: ['Napiši uz rad koju si tehniku koristio/la.', 'Pomozi da se radovi lijepo poredaju na izložbi.'],
      n: ['Predstavi svoj rad posjetiocima izložbe u 2–3 rečenice.', 'Izaberi rad druga koji ti se dopada i reci zašto.'],
    },
    {
      id: 'l-rad',
      f: (m, j, r) => {
        const motiv = naslov(j.naziv) || 'sa časa';
        const problem = likovniProblem(j.naziv);
        return {
          o: [(r <= 2 ? 'Nacrtaj, naslikaj ili oblikuj motiv ' : 'Uradi rad na motiv ') + motiv + ' prema uputstvu učitelja.', 'Koristi materijal sa časa i popuni cijeli papir (ili cijeli oblik).'],
          s: ['Primijeni u svom radu ono što smo učili: ' + problem + '.', 'Dovrši rad sa detaljima i potpiši ga.'],
          n: r <= 2
            ? ['Reci razredu šta si napravio/la i šta ti se na radu najviše dopada.', 'Pronađi na radu druga jednu stvar koja ti se dopada i reci zašto.']
            : ['Napiši 2–3 rečenice o svom radu: šta prikazuje, koju tehniku si koristio/la i šta je bilo najteže.', 'Uporedi svoj rad sa radom druga: po čemu se razlikuju?'],
        };
      },
    },
  ]);

  B.dodaj('muzicka', [
    {
      id: 'mu-rs-ljestvica-solmizacija', r: [4], t: /c-dur ljestvica od DO1 do DO2/i,
      o: ['Napiši nazive tonova C-dur ljestvice.  [[! do, re, mi, fa, sol, la, si, do]]', 'Otpjevaj C-dur ljestvicu uzlazno.'],
      s: ['Dopuni: do, re, __, fa, sol, __, si, do.  [[! mi i la]]', 'Otpjevaj C-dur ljestvicu uzlazno i silazno.'],
      n: ['Upiši C-dur ljestvicu u linijski sistem.', 'Na kojoj su liniji mi i sol?  [[! mi na prvoj, sol na drugoj]]'],
    },
    {
      id: 'mu-rs-2-1', r: [2], t: /^Narodni instrumenti – Frula, gusle i tambura: „Frulaški razgovor“ \(B\. Dugić\)/i,
      o: ['Nacrtaj frulu i tamburu.', 'U koji instrument se duva: u frulu ili u gusle?  [[! u frulu]]'],
      s: ['Spoji: frula, gusle, tambura → duvam, vučem gudalo, trzam žicu.  [[! frula – duvam; gusle – vučem gudalo; tambura – trzam žicu]]', 'Pokretom pokaži kako se svira svaki instrument.'],
      n: ['Slušaj odlomak i objasni po čemu si prepoznao/la instrument.', 'Reci čime su gusle slične violini.  [[! imaju gudalo; violina ima četiri žice, a gusle najčešće jednu]]'],
    },
    {
      id: 'mu-rs-2-2', r: [2], t: /^Izrada dječijih instrumenata – Zvečke i muzički štapići/i,
      o: ['Napravi zvečku i odsviraj njome četiri ravnomjerna udarca.', 'Pokaži kako tvoja zvečka zvuči tiho, a kako glasno.'],
      s: ['Uporedi dvije zvečke i reci čime su punjene ako jedna zvuči glasnije.', 'Prati poznatu pjesmu zvečkom.'],
      n: ['Smisli ritam od četiri dobe za zvečku i nauči druga da ga ponovi.', 'Nacrtaj instrument koji bi još mogao napraviti od starih stvari i napiši šta ti treba.'],
    },
    {
      id: 'mu-rs-2-3', r: [2], t: /^Muzičko pitanje i odgovor – Sviranje tijelom i čašama/i,
      o: ['Ponovi ritam: pljesak, pljesak, koljena, pljesak.', 'Otpljeskaj četiri ravnomjerne dobe.'],
      s: ['Učitelj ili drug pljeska četiri dobe, a ti odgovori drugačijim ritmom.', 'Izvedi niz: kucni, kucni, okreni, spusti – četiri puta bez greške.'],
      n: ['Smisli pitanje i odgovor od po četiri dobe i zapiši ih crticama i tačkama.', 'Prati pjesmu nizom sa čašama i zadrži isti tempo do kraja.'],
    },
    {
      id: 'mu-rs-3-4', r: [3], t: /^Slušanje himni – Himna Republike Srpske, himna Bosne i Hercegovine i himna Svetom Savi/i,
      o: ['Kako se ponašamo dok se izvodi himna?  [[! stojimo mirno i ne razgovaramo]]', 'Prepoznaj himnu Republike Srpske po početku melodije.'],
      s: ['Kada pjevamo himnu Svetom Savi?  [[! na Svetog Savu, 27. januara]]', 'Koja od tri himne se izvodi bez teksta?  [[! himna BiH]]'],
      n: ['Napiši dvije prilike u kojima se izvodi himna.', 'Uporedi tempo i raspoloženje dvije himne koje smo slušali.'],
    },
    {
      id: 'mu-rs-3-5', r: [3], t: /^Pjevane brojalice – Naglašen i nenaglašen dio takta: „Pliva patka preko Save“/i,
      o: ['Izgovaraj brojalicu i jače udari na prvu dobu.', 'Broj uz pljesak: jedan, dva, jedan, dva. Koji broj je jači?  [[! jedan]]'],
      s: ['Označi jake dobe: 1 2 1 2 1 2.  [[! svaka jedinica]]', 'Sviraj bubnjem jake, a štapićima slabe dobe.'],
      n: ['Pokaži pokretom tri dobe: jaku i dvije slabe.', 'Smisli brojalicu od dva stiha i podvuci slogove na jakoj dobi.'],
    },
    {
      id: 'mu-rs-3-6', r: [3], t: /^Slušanje muzike – Solista, hor i orkestar; uloga dirigenta/i,
      o: ['Ko pjeva sam: solista ili hor?  [[! solista]]', 'Nacrtaj dirigenta ispred orkestra.'],
      s: ['Spoji: samo glas, samo instrumenti, glas i instrumenti → instrumentalna, vokalna, vokalno-instrumentalna muzika.  [[! samo glas – vokalna; samo instrumenti – instrumentalna; oboje – vokalno-instrumentalna]]', 'Napiši dvije stvari koje dirigent pokazuje.  [[! npr. početak, brzinu, jačinu]]'],
      n: ['Diriguj odjeljenjem tako da pjesma počne tiho, a završi glasno.', 'Objasni razliku između hora i orkestra.  [[! u horu mnogi pjevaju, u orkestru mnogi sviraju]]'],
    },
    {
      id: 'mu-rs-3-7', r: [3], t: /^Izrada dječijih instrumenata – Mali bubanj i daire/i,
      o: ['Odsviraj na svom instrumentu četiri ravnomjerne dobe.', 'Šta na bubnju treperi kad ga udarimo?  [[! opna (zategnuti balon)]]'],
      s: ['Prati pjesmu: bubanj svira svaku dobu, daire svaku drugu.', 'Kako zvuk bubnja postaje viši?  [[! kad opnu više zategnemo]]'],
      n: ['Smisli pratnju za prvu strofu poznate pjesme i izvedi je sa drugom.', 'Napiši kratko uputstvo za izradu svog instrumenta u tri koraka.'],
    },
    {
      id: 'mu-rs-3-8', r: [3], t: /^Zvučna priča i pozorište sjenki – „Oluja u šumi“/i,
      o: ['Proizvedi zvuk kiše i zvuk vjetra bez instrumenta.', 'Poredaj: grmi, ptice pjevaju, počinje kiša.  [[! ptice pjevaju, počinje kiša, grmi]]'],
      s: ['Napiši čime bi dočarao/la grom, a čime korake po lišću.', 'Izvedi zvuk koji se postepeno pojačava.'],
      n: ['Napiši priču od četiri rečenice i uz svaku nacrtaj znak za zvuk.', 'Vodi grupu kao dirigent: pokaži početak, pojačavanje i kraj.'],
    },
    {
      id: 'mu-rs-4-9', r: [4], t: /^Produžena nota – Tačka pored note, luk i korona/i,
      o: ['Koliko doba traje polovina sa tačkom?  [[! 3 dobe]]', 'Nacrtaj notu sa koronom.'],
      s: ['Koliko doba traju dvije polovine spojene lukom?  [[! 4 dobe]]', 'Pronađi u notama pjesme jednu produženu notu i otpjevaj je tačno.'],
      n: ['Napiši takt 3/4 u kojem je samo jedna nota.  [[! polovina sa tačkom]]', 'Objasni razliku između luka i korone.  [[! luk sabira trajanje dvije note; koronu držimo duže po volji izvođača ili dirigenta]]'],
    },
    {
      id: 'mu-rs-4-10', r: [4], t: /^Znak za ponavljanje, prima volta i sekunda volta/i,
      o: ['Nacrtaj znak za ponavljanje.', 'Šta radimo kad dođemo do znaka za ponavljanje?  [[! vraćamo se i ponavljamo dio]]'],
      s: ['Kojim redom sviramo taktove A, B, prima volta 1, sekunda volta 2?  [[! A, B, 1, A, B, 2]]', 'Otpjevaj pjesmu sa ponavljanjem i prati note prstom.'],
      n: ['Napiši melodiju ili ritam od četiri takta sa znakom za ponavljanje.', 'Objasni drugu zašto se drugi put preskače prima volta.  [[! ona je završetak samo za prvi put]]'],
    },
    {
      id: 'mu-rs-4-11', r: [4], t: /^Muzički oblici – Marš, valcer i poloneza \(V\. A\. Mocart, F\. Šopen\)/i,
      o: ['Uz koju muziku koračamo: uz marš ili valcer?  [[! uz marš]]', 'Broj uz valcer: jedan, dva, tri.'],
      s: ['U kom taktu je valcer?  [[! 3/4]]', 'Spoji: Turski marš, Poloneza → Šopen, Mocart.  [[! Turski marš – Mocart; Poloneza – Šopen]]'],
      n: ['Uporedi valcer i polonezu: šta im je isto, a šta različito?  [[! isti takt 3/4; valcer se njiše, poloneza je svečana i dostojanstvena]]', 'Smisli kratak niz pokreta za marš i za valcer.'],
    },
    {
      id: 'mu-rs-4-12', r: [4], t: /^Tonsko slikanje – „Bumbarov let“ \(N\. Rimski-Korsakov\)/i,
      o: ['Oponašaj glasom let bumbara, prvo tiho, pa glasnije.', 'Da li je tempo „Bumbarovog leta“ brz ili spor?  [[! brz]]'],
      s: ['Smisli zvučnu sliku voza koji polazi i ubrzava.', 'Napiši dvije riječi koje opisuju muziku koju smo slušali.'],
      n: ['Zapiši svoju zvučnu sliku linijama i tačkama, pa je izvedi po zapisu.', 'Objasni kako kompozitor pokazuje da se bumbar udaljava.  [[! muzika postaje tiša]]'],
    },
    {
      id: 'mu-rs-5-13', r: [5], t: /^Predstavljanje tonova abecedom – C1, D1, E1, F1, G1, A1, H1, C2/i,
      o: ['Dopuni: C, D, E, __, G, A, __, C.  [[! F i H]]', 'Otpjevaj C-dur ljestvicu abecedom.'],
      s: ['Napiši abecedne nazive za MI, SOL i LA.  [[! E, G, A]]', 'Upiši u linijski sistem note E1 i G1.'],
      n: ['Prevedi melodiju u solmizaciju: C, E, G, E, C.  [[! do, mi, sol, mi, do]]', 'Napiši melodiju od četiri tona slovima i odsviraj je na metalofonu.'],
    },
    {
      id: 'mu-rs-5-14', r: [5], t: /^Brojanje i taktiranje u taktu 2\/4, 3\/4 i 4\/4 – nota sa tačkom, korona, luk i znak za ponavljanje/i,
      o: ['Pokaži rukom kako se taktira na 2.', 'Koliko doba ima takt 4/4?  [[! 4]]'],
      s: ['Koja nota nedostaje u taktu 3/4 ako je upisana polovina?  [[! četvrtina]]', 'Taktiraj na 3 dok drug pjeva.'],
      n: ['Napiši po jedan pun takt u 2/4, 3/4 i 4/4 sa različitim notama.', 'Otpjevaj pjesmu sa ponavljanjem i pravilno izdrži koronu dok taktiraš.'],
    },
    {
      id: 'mu-rs-5-15', r: [5], t: /^Muzički oblici – Menuet i simfonija: „Mala noćna muzika“ \(V\. A\. Mocart\) i „Dječija simfonija“/i,
      o: ['U kom taktu je menuet?  [[! 3/4]]', 'Ko izvodi simfoniju: orkestar ili jedan svirač?  [[! orkestar]]'],
      s: ['Šta znači Allegro, a šta Largo?  [[! Allegro – brzo, Largo – sporo]]', 'Navedi dva dječija instrumenta iz „Dječije simfonije“.  [[! npr. zvečka, bubanj, trubica, kukavica]]'],
      n: ['Uporedi menuet i valcer: šta je isto, a šta različito?  [[! isti broj doba; menuet je sporiji i starija dvorska igra]]', 'Opiši odlomak simfonije koristeći tri riječi iz muzičkog rječnika.'],
    },
    {
      id: 'mu-rs-5-16', r: [5], t: /^Rukovet – S\. St\. Mokranjac: Deveta rukovet i „Pjesme sa Zmijanja“ \(V\. Milošević\)/i,
      o: ['Ko pjeva rukovet: hor ili solista na gitari?  [[! hor]]', 'Otpjevaj jednu strofu narodne pjesme.'],
      s: ['Objasni svojim riječima šta je rukovet.  [[! niz narodnih pjesama povezanih u jednu cjelinu za hor]]', 'Ko je napisao petnaest rukoveti?  [[! Stevan Stojanović Mokranjac]]'],
      n: ['Izaberi tri narodne pjesme za svoju rukovet i objasni redoslijed.', 'Zašto su kompozitori zapisivali narodne pjesme?  [[! da se sačuvaju i da ih drugi mogu izvoditi]]'],
    },
    {
      id: 'mu-rs-5-17', r: [5], t: /^Muzička improvizacija – Dijalog dječijih instrumenata i pokret uz muziku/i,
      o: ['Odgovori na ritam druga ritmom iste dužine.', 'Izvedi instrumentom šapat, a zatim svađu.'],
      s: ['Dovrši melodiju C, D, E, G, ... tako da zvuči završeno.  [[! npr. E, D, C – završetak na C]]', 'U paru izvedi dijalog od četiri pitanja i odgovora.'],
      n: ['Napiši stih od dva reda i smisli mu melodiju od tonova C, D, E, G, A.', 'Osmisli pokrete za dijalog dva instrumenta i objasni ih.'],
    },
    {
      id: 'mu-rs-1-18', r: [1], t: /^Muzičko stvaralaštvo – Sviranje tijelom i izrada zvečke/i,
      o: ['Proizvedi dva zvuka tijelom.', 'Zatresi zvečku kad učitelj podigne ruku.'],
      s: ['Ponovi lanac od tri zvuka.', 'Sviraj zvečkom tiho, pa glasno.'],
      n: ['Smisli lanac od četiri zvuka i nauči druga.', 'Prati pjesmu zvečkom od početka do kraja.'],
    },
    {
      id: 'mu-linijski', t: /linijski sistem/i,
      o: ['Nacrtaj linijski sistem (5 linija) i violinski ključ.', 'Koliko linija i koliko praznina ima linijski sistem?  [[! 5 linija i 4 praznine]]'],
      s: ['Upiši note DO, MI i SOL u linijski sistem.', 'Pokaži na notnom primjeru gdje je violinski ključ.'],
      n: ['Napiši u linijski sistem prvih nekoliko nota poznate pjesme.', 'Zašto se violinski ključ zove i G-ključ?  [[! počinje na liniji tona G (sol)]]'],
    },
    {
      id: 'mu-trajanje', t: /trajanje (tonova|nota)/i,
      o: ['Nacrtaj polovinu, četvrtinu i osminu note.', 'Koja nota traje duže: polovina ili četvrtina?  [[! polovina]]'],
      s: ['Koliko četvrtina traje jedna polovina?  [[! 2]]', 'Otpljeskaj ritam: četvrtina, četvrtina, polovina.'],
      n: ['Napiši ritam od 4 dobe sa četvrtinama i osminama i otpljeskaj ga.', 'Nacrtaj pauzu za četvrtinu i pauzu za polovinu.'],
    },
    {
      id: 'mu-ljestvica', t: /ljestvic/i,
      o: ['Napiši tonove C-dur ljestvice solmizacijom.  [[! do, re, mi, fa, sol, la, si, do]]', 'Otpjevaj C-dur ljestvicu uzlazno.'],
      s: ['Otpjevaj C-dur ljestvicu uzlazno i silazno.', 'Napiši abecedne nazive tonova C-dur ljestvice.  [[! c, d, e, f, g, a, h, c]]'],
      n: ['Koja je razlika između dur i mol ljestvice po zvuku?  [[! dur zvuči vedro, mol tužnije]]', 'Upiši C-dur ljestvicu u linijski sistem.'],
    },
    {
      id: 'mu-takt', t: /vrste taktova|ritam i takt/i,
      o: ['Koliko četvrtina ima u taktu 3/4?  [[! 3]]', 'Taktiraj rukom dvodijelni takt.'],
      s: ['Taktiraj dvodijelni i trodijelni takt dok pjevaš poznatu pjesmu.', 'Koliko osmina stane u takt 2/4?  [[! 4]]'],
      n: ['Napiši jedan takt 4/4 sa različitim notama.', 'Koji takt ima valcer: 2/4 ili 3/4?  [[! 3/4]]'],
    },
    {
      id: 'mu-dinamika-tempo', t: /tempo|dinamik/i,
      o: ['Otpjevaj poznatu pjesmu glasno, pa tiho.', 'Kucaj dobu brzo, pa sporo.'],
      s: ['Šta znače oznake p i f?  [[! p (piano) — tiho, f (forte) — glasno]]', 'Kakav je tempo kompozicije koju slušamo: brz, umjeren ili spor?'],
      n: ['Izvedi brojalicu tako da postepeno postaje sve glasnija (crescendo).', 'Smisli kako bi muzikom prikazao/la oluju, a kako miran dan.'],
    },
    {
      id: 'mu-solmizacija', t: /po notnom tekstu|solmizacij/i,
      o: ['Otpjevaj tonove DO, RE, MI, FA, SOL.', 'Pjevaj pjesmu po notama uz pomoć učitelja.'],
      s: ['Otpjevaj prvi red pjesme po notama samostalno.', 'Pokaži rukom visinu tonova dok pjevaš.'],
      n: ['Napiši note prvog takta pjesme u linijski sistem.', 'Otpjevaj pjesmu po notama i taktiraj.'],
    },
    {
      id: 'mu-koncert', t: /koncert|kviz|sistematizacija/i,
      o: ['Otpjevaj svoju omiljenu pjesmu iz ove godine.', 'Prepoznaj pjesmu po melodiji.'],
      s: ['Prepoznaj 3 pjesme ili kompozicije po melodiji i napiši njihove nazive.', 'Pripremi sa grupom jednu pjesmu za koncert.'],
      n: ['Pripremi nastup za koncert: pjevanje ili sviranje uz pratnju.', 'Najavi jednu tačku koncerta (naziv pjesme i izvođači).'],
    },
    {
      id: 'mu-narodna', t: /narodn/i,
      o: ['Nauči korake narodnog kola i igraj sa razredom.', 'Otpjevaj jednu narodnu dječiju pjesmu.'],
      s: ['Navedi jedan tradicionalni instrument.  [[! npr. frula, tamburica, gusle, šargija]]', 'Otpjevaj narodnu pjesmu i prati se pljeskanjem.'],
      n: ['Pitaj baku ili djeda za jednu narodnu pjesmu i zapiši njen naslov.', 'Uporedi narodnu i umjetničku pjesmu: po čemu se razlikuju?'],
    },
    {
      id: 'mu-brojalica', t: /brojalic|ritam/i,
      f: (m, j) => {
        const t = naslov(j.naziv);
        return {
          o: ['Izgovaraj brojalicu ' + (t || 'sa časa') + ' i kucaj dobu rukom.', 'Izgovaraj brojalicu zajedno sa razredom.'],
          s: ['Kucaj ritam riječi štapićima dok izgovaraš brojalicu.', 'Izgovori brojalicu samostalno.'],
          n: ['Smisli svoju brojalicu od 4 stiha i izvedi je.', 'Izvedi brojalicu tako da jedna grupa kuca dobu, a druga ritam.'],
        };
      },
    },
    {
      id: 'mu-instrumenti', t: /prepoznavanje muzi.kih instrumen|upoznavanje instrumen|gudački i duvački|orkest|ansambl|glasovi u horu|sviranje na orfovom/i,
      o: ['Nacrtaj instrument koji ti se najviše dopada i napiši njegov naziv.', 'Prepoznaj po zvuku jedan instrument koji pušta učitelj.'],
      s: ['Razvrstaj: violina, truba, bubanj, flauta → gudački / duvački / udaraljke  [[! gudački: violina; duvački: truba, flauta; udaraljke: bubanj]]', 'Napiši naziv kompozicije koju smo slušali i ime kompozitora.'],
      n: ['Koji instrument bi ti izabrao/la da predstavlja tebe? Objasni.', 'Odsviraj kratak ritam na udaraljkama.'],
    },
    {
      id: 'mu-stvaralastvo', t: /stvarala.tv|improvizacij|komponovan/i,
      o: ['Otpljeskaj ritam svog imena.', 'Smisli ritam od 4 dobe i otpljeskaj ga.'],
      s: ['Smisli melodiju za dva stiha i otpjevaj je.', 'Ozvuči kratku priču udaraljkama (vjetar, koraci, kiša).'],
      n: ['Komponuj kratku melodiju i zapiši je notama ili crtežom.', 'Izvedi svoju melodiju pred razredom.'],
    },
    {
      id: 'mu-zvukovi', t: /zvukovi/i,
      o: ['Oponašaj visok i nizak zvuk glasom.', 'Kucni tiho, pa glasno po klupi.'],
      s: ['Razvrstaj glasove: ptica, medvjed → visok / nizak  [[! ptica visok, medvjed nizak]]', 'Nađi u učionici predmet koji daje dug zvuk i predmet koji daje kratak zvuk.'],
      n: ['Napravi „orkestar“ od predmeta iz učionice sa drugovima.', 'Zatvori oči i prepoznaj 3 zvuka iz okoline.'],
    },
    {
      id: 'mu-pjesma',
      f: (m, j) => {
        const t = naslov(j.naziv);
        const pjesma = t ? 'pjesmu ' + t : 'pjesmu sa časa';
        if (/slu.anj|slu.aj/i.test(j.naziv)) {
          return {
            o: ['Slušaj ' + (t ? 'kompoziciju ' + t : 'kompoziciju sa časa') + ' i nacrtaj šta zamišljaš.', 'Da li je muzika vesela ili tužna?'],
            s: ['Kakav je tempo (brz ili spor) i dinamika (glasno ili tiho)?', 'Koje instrumente ili glasove prepoznaješ?'],
            n: ['Napiši ili reci šta si osjećao/la dok si slušao/la muziku.', 'Pokretima tijela prikaži karakter kompozicije.'],
          };
        }
        return {
          o: ['Pjevaj ' + pjesma + ' zajedno sa razredom.', 'Kucaj dobu dok pjevaš.'],
          s: ['Otpjevaj prvu strofu samostalno ili u paru.', 'Pjevaj pjesmu i prati se na udaraljkama.'],
          n: ['Smisli pokrete za pjesmu i izvedi ih dok pjevaš.', 'Otpjevaj pjesmu izražajno — tiše i glasnije gdje to odgovara tekstu.'],
        };
      },
    },
  ]);

  const TZO_POSEBNO = [
    [/tr.anj|sprint|kros|start/i, 'Istrči stazu najbrže što možeš i zapiši svoje vrijeme ili mjesto.'],
    [/skok|preskak|vija/i, 'Izmjeri dužinu svog skoka (ili broj preskoka) i zapiši rezultat.'],
    [/bacanj|gađanj|hvatanj|lopt|šut|.ut na/i, 'Pogodi cilj ili uhvati loptu bar 3 puta od 5 pokušaja.'],
    [/ravnote|gred|klup/i, 'Pređi gredu ili klupu do kraja bez silaska.'],
    [/kolut|parter|gimnast|svije.a|vis i upor|penjanj|pu.anj/i, 'Izvedi vježbu pravilno uz pomoć druga ili učitelja.'],
    [/ples|kolo|ritmi|aerobik/i, 'Nauči korake i izvedi ih uz muziku sa razredom.'],
    [/poligon/i, 'Prođi poligon bez greške i bez rušenja prepreka.'],
    [/igr|.tafet|turnir|višeboj/i, 'Igraj fer, poštuj pravila i bodri svoj tim.'],
    [/postrojavanj|hodanj/i, 'Postroji se u vrstu i kolonu na znak učitelja.'],
    [/mjerenj|vježbi oblikovanja|držanj|korektiv/i, 'Uradi vježbe za pravilno držanje tijela kod kuće 5 dana.'],
  ];

  B.dodaj('tjelesni', [
    {
      id: 't-rs-2-1', r: [2], t: /^Mjerenje visine i mase i osam motoričkih testova/i,
      o: ['Skoči udalj iz mjesta dva puta i zapamti bolji skok.', 'Pokaži kako stojimo dok nam mjere visinu.  [[! bez obuće, uspravno, uz zid, pogled pravo]]'],
      s: ['Zapiši svoje rezultate za skok i trčanje.', 'Pomozi drugu: broj mu podizanja trupa.'],
      n: ['Izaberi jednu vježbu koju želiš popraviti i vježbaj je dvije sedmice.', 'Objasni zašto svoj rezultat poredimo sa svojim ranijim rezultatom.  [[! da vidimo koliko smo napredovali]]'],
    },
    {
      id: 't-rs-2-2', r: [2], t: /^Gimnastika na tlu – Most, vaga i premet strance \(„zvijezda“\)/i,
      o: ['Održi vagu tri sekunde uz zid.', 'Podigni kukove iz ležanja na leđima i polako se spusti.'],
      s: ['Izvedi most uz pomoć učitelja.', 'Održi vagu tri sekunde na lijevoj i na desnoj nozi.'],
      n: ['Izvedi zvijezdu preko linije uz čuvanje.', 'Objasni drugu kojim redom idu ruke i noge u zvijezdi.  [[! ruka, ruka, noga, noga]]'],
    },
    {
      id: 't-rs-2-3', r: [2], t: /^Osnove fudbala – Udarac, primanje i vođenje lopte/i,
      o: ['Dodaj loptu drugu unutrašnjom stranom stopala pet puta.', 'Zaustavi loptu đonom.'],
      s: ['Vodi loptu oko četiri čunja bez rušenja.', 'Pogodi mali gol tri puta od pet pokušaja.'],
      n: ['Vodi loptu lijevom i desnom nogom naizmjenično.', 'Smisli igru sa vođenjem lopte i objasni pravila.'],
    },
    {
      id: 't-rs-2-4', r: [2], t: /^Osnove rukometa – Držanje, dodavanje, hvatanje i vođenje lopte/i,
      o: ['Uhvati loptu od druga pet puta.', 'Vodi loptu u mjestu deset puta.'],
      s: ['Dodaj loptu jednom rukom na udaljenosti od četiri metra.', 'Vodi loptu u hodu oko četiri čunja.'],
      n: ['Vodi loptu bez gledanja u nju.', 'Objasni zašto je pri dodavanju desnom rukom naprijed lijeva noga.  [[! zbog ravnoteže i jačeg zamaha]]'],
    },
    {
      id: 't-rs-2-5', r: [2], t: /^Igre na otvorenom – Hvatalice i prirodni poligon u parku ili na livadi/i,
      o: ['Pređi poligon hodom do kraja.', 'Pokaži gdje je granica prostora za igru.'],
      s: ['Pređi poligon trčeći i bez diranja prepreka.', 'Navedi dva pravila za igru u prirodi.  [[! npr. ostajemo unutar granica, ne bacamo otpad]]'],
      n: ['Smisli jednu prepreku od onoga što već postoji u prirodi.', 'Objasni zašto uzbrdo trčimo sporije nego po ravnom.'],
    },
    {
      id: 't-rs-3-6', r: [3], t: /^Praćenje rasta i razvoja – Mjerenje i motorički testovi, lični karton napretka/i,
      o: ['Upiši u karton svoj rezultat u skoku iz mjesta.', 'Uradi podizanje trupa pravilno pet puta.'],
      s: ['Uporedi današnji i raniji rezultat u jednom testu.', 'Koja vježba mjeri brzinu, a koja snagu: trčanje na 20 m, podizanje trupa?  [[! trčanje – brzinu; podizanje trupa – snagu]]'],
      n: ['Napravi plan vježbanja za jednu sedmicu.', 'Objasni zašto testove ponavljamo na isti način.  [[! da bi se rezultati mogli porediti]]'],
    },
    {
      id: 't-rs-3-7', r: [3], t: /^Igre na otvorenom – Badminton, bicikl i trotinet: bezbjedna vožnja i igra/i,
      o: ['Pokaži kako se pravilno stavlja kaciga.', 'Odbij lopticu reketom tri puta.'],
      s: ['Pređi slalom i zaustavi se na liniji.', 'Navedi tri dijela zaštitne opreme.  [[! kaciga, štitnici za koljena, štitnici za laktove]]'],
      n: ['Odigraj sa drugom deset dodavanja u badmintonu.', 'Nacrtaj poligon za trotinet i označi početak, prepreke i cilj.'],
    },
    {
      id: 't-rs-3-8', r: [3], t: /^Osnove šaha – Tabla, figure i prvi potezi \(čas za loše vrijeme\)/i,
      o: ['Koliko polja ima šahovska tabla?  [[! 64]]', 'Pokaži kako se kreće top.'],
      s: ['Kako se kreće lovac?  [[! ukoso, koliko želi slobodnih polja]]', 'Odigraj bitku pješaka sa drugom.'],
      n: ['Postavi sve figure na početna mjesta bez slike.', 'Objasni razliku između kretanja i uzimanja pješaka.  [[! kreće se pravo, uzima ukoso]]'],
    },
    {
      id: 't-rs-4-9', r: [4], t: /^Gimnastika na tlu – Kolut naprijed iz raskoračnog stava, most i stav na šakama uz pomoć/i,
      o: ['Izvedi kolut naprijed niz kosu strunjaču.', 'Podigni se u most uz pomoć.'],
      s: ['Izvedi kolut naprijed iz raskoračnog stava.', 'Izdrži most tri sekunde.'],
      n: ['Poveži raskoračni kolut, most i „svijeću“ u kratak sastav.', 'Objasni šta radi onaj ko čuva druga pri stavu na šakama.  [[! stoji sa strane i drži noge (butine) dok drug ne siđe]]'],
    },
    {
      id: 't-rs-4-10', r: [4], t: /^Sportske igre \(Fudbal\) – Udarci, primanje i vođenje lopte cik-cak/i,
      o: ['Dodaj i primi loptu deset puta u paru.', 'Vodi loptu između čunjeva hodajući.'],
      s: ['Vodi loptu cik-cak trčeći, bez rušenja čunjeva.', 'Pogodi gol hrptom stopala dva puta od četiri pokušaja.'],
      n: ['Primi loptu u kretanju i odmah je dodaj.', 'Smisli vježbu koja spaja vođenje, dodavanje i udarac.'],
    },
    {
      id: 't-rs-4-11', r: [4], t: /^Sportske igre \(Odbojka\) – Odbijanje prstima i čekićem, donji servis i mini-odbojka/i,
      o: ['Odbij loptu prstima iznad sebe tri puta.', 'Pokaži položaj ruku za čekić.'],
      s: ['Odigraj sa drugom pet odbijanja zaredom.', 'Prebaci loptu preko mreže donjim servisom tri puta od pet.'],
      n: ['Naizmjenično odbijaj prstima i čekićem.', 'Objasni kada biramo čekić, a kada prste.  [[! čekić za niske i jake lopte, prste za visoke]]'],
    },
    {
      id: 't-rs-4-12', r: [4], t: /^Igre na otvorenom – Izlet, pješačenje i orijentaciona igra u prirodi/i,
      o: ['Nabroj četiri stvari koje nosimo na izlet.  [[! npr. voda, užina, kapa, jakna]]', 'Pronađi na skici mjesto gdje stojiš.'],
      s: ['Vodi grupu od jedne do druge tačke po skici.', 'Šta radiš ako se odvojiš od grupe?  [[! stanem, ostanem na mjestu i zovem]]'],
      n: ['Nacrtaj skicu školskog dvorišta sa četiri tačke za igru.', 'Smisli vježbu za svaku tačku tako da se rade i noge i ruke.'],
    },
    {
      id: 't-rs-4-13', r: [4], t: /^Zdravstveno vaspitanje – Pravilno držanje tijela, lična higijena i ritam dana/i,
      o: ['Pokaži pravilno sjedenje na stolici.', 'Kako nosimo školsku torbu?  [[! na oba ramena]]'],
      s: ['Razvrstaj: presvlačenje u sportsku odjeću, pranje ruku, suva majica → prije / poslije časa.  [[! prije: sportska odjeća; poslije: pranje ruku, suva majica]]', 'Uradi tri vježbe za leđa po osam puta.'],
      n: ['Napravi svoj raspored dana sa učenjem, kretanjem, odmorom i snom.', 'Objasni kako dugo sjedenje utiče na leđa i šta možemo uraditi.  [[! leđa se umaraju i krive; ustajemo, istežemo se i krećemo]]'],
    },
    {
      id: 't-rs-5-14', r: [5], t: /^Igre na otvorenom – Sportske igre na travi i poligon u prirodi/i,
      o: ['Pređi poligon svojim tempom do kraja.', 'Navedi dvije koristi kretanja na otvorenom.  [[! npr. svjež vazduh, jačanje organizma]]'],
      s: ['Pređi poligon dva puta i uporedi vremena.', 'Učestvuj u obje igre i poštuj pravila.'],
      n: ['Osmisli poligon od pet zadataka koji koristi samo ono što postoji u prirodi.', 'Objasni kako neravan teren mijenja kretanje lopte i igrača.'],
    },
    {
      id: 't-rs-5-15', r: [5], t: /^Zdravstveno vaspitanje – Rad srca i pluća pri vježbanju; kada ne treba vježbati/i,
      o: ['Izmjeri svoj puls u mirovanju.', 'Da li srce pri trčanju kuca brže ili sporije?  [[! brže]]'],
      s: ['Izmjeri puls prije i poslije poskoka i uporedi brojeve.', 'Navedi dvije situacije kada ne treba vježbati.  [[! npr. temperatura, vrtoglavica, povreda]]'],
      n: ['Nacrtaj stubičasti dijagram svog pulsa u mirovanju, poslije hodanja i poslije trčanja.', 'Objasni zašto pri naporu brže dišemo.  [[! mišićima treba više kiseonika]]'],
    },
    {
      id: 't-rs-5-16', r: [5], t: /^Zdravstveno vaspitanje – Ishrana i vježbanje, postupak kod povrede i štetnost duvana, alkohola i droge/i,
      o: ['Koji je broj hitne pomoći?  [[! 124]]', 'Šta pijemo dok vježbamo?  [[! vodu]]'],
      s: ['Poredaj korake: hladan oblog, stani, pozovi učitelja.  [[! stani, pozovi učitelja, hladan oblog]]', 'Napiši koji organi najviše trpe zbog pušenja.  [[! pluća i srce]]'],
      n: ['Sastavi zdravu užinu za dan sa treningom i objasni izbor.', 'Napiši tri načina da odbiješ nešto štetno.'],
    },
    {
      id: 't-rs-1-17', r: [1], t: /^Koliko sam porastao – Mjerenje visine i mase i prvi motorički testovi/i,
      o: ['Skoči sunožno iz mjesta dva puta.', 'Pokaži kako stojimo dok nam mjere visinu.  [[! bez obuće, uspravno, uz zid]]'],
      s: ['Istrči stazu najbrže što možeš.', 'Reci dvije stvari koje nam pomažu da rastemo.  [[! npr. san, zdrava hrana, kretanje]]'],
      n: ['Pokaži drugu test natraške i objasni pravilo.', 'Izaberi vježbu koju želiš ponavljati kod kuće.'],
    },
    {
      id: 't-rs-1-18', r: [1], t: /^Gimnastika na tlu – Povaljka na leđima, elementi „svijeće“ i mosta, vaga/i,
      o: ['Zaljuljaj se u „kolijevci“ četiri puta.', 'Podigni kukove u mostić.'],
      s: ['Izdrži „svijeću“ uz pomoć dok brojiš do tri.', 'Stani na jednu nogu uz zid i broji do tri.'],
      n: ['Izvedi redom: kolijevka, svijeća, mostić.', 'Objasni zašto je brada na grudima kad se ljuljamo.  [[! da ne udarimo glavom i da leđa budu okrugla]]'],
    },
    {
      id: 't-rs-1-19', r: [1], t: /^Ritmika i ples – Kretanje uz muziku, igra sa trakama i jednostavno kolo/i,
      o: ['Hodaj uz sporu muziku i stani kad muzika stane.', 'Napravi trakom krug u vazduhu.'],
      s: ['Odigraj korak kola udesno i ulijevo.', 'Pokaži trakom kišu, talas i krug.'],
      n: ['Smisli pokret za sredinu kola i pokaži ga drugovima.', 'Uvježbaj korak kola sa ukućanima.'],
    },
    {
      id: 't-rs-1-20', r: [1], t: /^Igre na otvorenom – Hvatalice, školica i staza u školskom dvorištu/i,
      o: ['Pređi stazu hodom.', 'Pokaži gdje je mjesto okupljanja.'],
      s: ['Preskoči cijelu školicu bez stajanja na liniju.', 'Reci jedno pravilo igre „Ledena baba“.'],
      n: ['Smisli novu prepreku za stazu.', 'Objasni drugu pravila školice.'],
    },
    {
      id: 't-vjezba',
      f: (m, j, r) => {
        const posebno = (TZO_POSEBNO.find((p) => p[0].test(j.naziv)) || [null, 'Izvedi vježbu samostalno 3 puta, pravilno i sigurno.'])[1];
        return {
          o: ['Pažljivo pogledaj kako učitelj pokazuje vježbu, pa je ponovi polako.', 'Čekaj svoj red i pazi na drugove oko sebe.'],
          s: [posebno, 'Izvedi vježbu samostalno 3 puta, pravilno i sigurno.'],
          n: ['Pokaži vježbu drugovima i pomozi im da je pravilno izvedu.', r <= 2 ? 'Smisli novu igru sa istim kretanjem i objasni je drugovima.' : 'Smisli težu varijantu vježbe i objasni kako se izvodi.'],
        };
      },
    },
  ]);
})(typeof window !== 'undefined' ? window.BankaZadataka : globalThis.BankaZadataka);
