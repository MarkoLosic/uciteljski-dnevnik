# Stanje plana

Zadnja izmjena: 1. 1. 2027. Ovdje se poslije svake faze upisuje šta je završeno, šta je odlučeno i šta čeka. Oznake zadataka su iz dokumenta „Plan implementacije: učiteljskidnevnik.online“ (PDF kod vlasnika).

## Faze

| Faza | Stanje | Napomena |
|---|---|---|
| 0. Priprema | djelimično | P1 i P2 završeni (`pripreme.csv`, 1.617 redova). P3 nije: posjete se ne mjere i nema početnih brojki za 28 dana. |
| 1. Hitne ispravke | završeno, objavljeno 29. 12. 2026. | A1–A4; spisak grešaka je u `a3-greske.md`. Dostava prijave greške na mejl nije isprobana. |
| 2. Usklađivanje s programima | RS spojena na `main` 31. 12. 2026; Federacija čeka | Program za RS (2024) dostavljen i upoređen: `faza-2-npp-rs.md`, `faza-2-matematika-rs.csv`. Matematika, srpski (`faza-2-srpski-rs.csv`) i Moja okolina / Priroda i društvo (`faza-2-priroda-rs.csv`) za RS su premješteni i dopunjeni, a Digitalni svijet je nov predmet sa 39 priprema (30. 12. 2026). Likovna, muzička i fizičko su usklađeni 31. 12. 2026 (`faza-2-vjestine-rs.csv`). Čeka pregled učitelja. Federacija čeka dokument. |
| 3. Lakše korištenje | završeno, objavljeno 29. 12. 2026. | C1–C5. |
| 4. Pilot za roditelje | prve tri teme spojene na `main` 30. 12. 2026. | D1, D2, D4, D5 i tri teme iz D3. Ostalih 17 tema čeka komentare vlasnika, a D6 pet roditelja. |
| 5. Rast | nije počelo | |

Verzija prije plana: git oznaka `prije-plana-2026-12-29`.

## Dopuna radnih listova od 1. 1. 2027.

Fizičko i zdravstveno vaspitanje dobilo je 92 nova lista uz svih 140 priprema. Za istu temu i razred oba programa koriste zajednički list. Različiti naslovi imaju zasebne zadatke. Svaki list ima tri zadatka i odvojene smjernice. Broj listova u katalogu sada je 611 na srpskom i bosanskom i 608 na hrvatskom. Predstoje pregled učitelja i objava.

| Razred | Pripreme RS | Pripreme FBiH | Zajednički listovi | Ukupno novih listova |
| --- | ---: | ---: | ---: | ---: |
| 1. | 16 | 12 | 12 | 16 |
| 2. | 17 | 12 | 12 | 17 |
| 3. | 15 | 12 | 9 | 18 |
| 4. | 17 | 12 | 7 | 22 |
| 5. | 15 | 12 | 8 | 19 |
| Ukupno | 80 | 60 | 48 | 92 |

Muzička kultura dobila je 87 novih listova za 138 priprema (78 RS i 60 FBiH). Od prvog do petog razreda dostupno je redom 13, 16, 18, 20 i 20 listova na srpskom, bosanskom i hrvatskom. Učitelj bira primjer za slušanje i pjevanje. Smjernice za pregled štampaju se odvojeno. Prije dodavanja Fizičkog zbirka je imala 519 listova na srpskom i bosanskom i 516 na hrvatskom. Predstoje pregled učitelja i objava.

Likovna kultura dobila je 88 novih predložaka za 142 pripreme (82 RS i 60 FBiH). Istoimeni časovi u istom razredu dijele predložak. Za svaki razred redom dostupno je 13, 17, 16, 21 i 21 novih listova na srpskom, bosanskom i hrvatskom. Smjernice za pregled sadrže kriterij za probnu vježbu, primjer i prijedlog za razgovor. Štampaju se odvojeno od zadataka. Pregled učitelja i objava još predstoje.

Digitalni svijet ima 35 novih A4 listova za 2–5. razred na srpskom, bosanskom i hrvatskom. Svih 39 priprema za RS vodi do zadataka i zasebnih rješenja. Među njima su četiri provjere od po šest bodova, šest vježbi za Scratch i projekat o ponovnoj upotrebi papira u tri etape. Listovi se mogu naći po predmetu i razredu. Pregled učitelja, isprobavanje zadataka u Scratchu i objava još predstoje.

Moja okolina i Priroda i društvo dobile su 44 nova lista na srpskom, bosanskom i hrvatskom, uključujući četiri ogleda i tri provjere od po sedam bodova. Svaka od 157 priprema za RS i 120 za FBiH sada vodi do najmanje jednog lista s rješenjima ili primjerima odgovora. Na svakoj stranici zadataka i rješenja ostaju naziv sajta, potpis autora i napomena o autorskim pravima. Učenički listovi imaju i QR kod. Pregled učitelja i objava još predstoje.

Maternji jezik i književnost sada ima tematski list s ključem ili primjerom odgovora uz svaku od 252 pripreme za RS i 230 za FBiH. Dodana su 23 lista i povezani su postojeći materijali. Prije dopune 71 priprema nije imala tematski list. Nova vježba uz lektiru daje primjer analize postupka lika koji učenik primjenjuje na djelo iz čitanke. Pregled učitelja i objava su još otvoreni.

Svih 211 postojećih priprema iz matematike za RS i 188 za FBiH ima barem jedan tematski radni list s rješenjima. Nakon prvih 13 listova za računanje do 1000, geometriju i mjere dodana su još 24 lista na srpskom, bosanskom i hrvatskom. Deset je za prva tri razreda, a 14 za starije učenike. Rješenja se štampaju odvojeno. Provjera veza je dio naredbe `npm run provjeri:rjesenja`.

Ovo je pokrivenost postojeće biblioteke. Usklađivanje s kantonalnim programima, dopuna tema iz plana za RS i pregled učitelja ostaju otvoreni.

## Odluke vlasnika

- Dio za roditelje je besplatan.
- Službeni programi dodaju se naknadno.
- Vercel Web Analytics se ne koristi. Vlasnik želi Google Analytics (vidi `p3-prijedlog-mjerenja.md`).

## Čeka vlasnika

- [ ] Oznaka Google Analytics (`G-…`). Uz nju idu traka za pristanak i nov tekst o privatnosti na pet jezika. Otvoreno: da li izuzeti igre za djecu (prijedlog: da).
- [ ] Search Console: prijaviti sitemap i poslije 28 dana zapisati početne brojke.
- [ ] Poslati probnu poruku kroz kontakt formu i probnu prijavu greške sa jedne pripreme.
- [x] Službeni program za RS, 1–5. razred (dostavljen 30. 12. 2026).
- [x] Odluka o premještanju časova matematike za RS (odobreno 30. 12. 2026).
- [ ] Učitelj da pregleda 23 nova časa matematike za 2. razred RS prije objave.
- [ ] Službeni programi za Kanton Sarajevo, 1–5. razred.
- [ ] Učitelj koji potvrđuje svaki završeni razred (uslov za fazu 2).
- [ ] Neko ko dobro zna jezik da pregleda testove na engleskom, njemačkom i hrvatskom.
- [ ] Komentari na prve tri teme za roditelje i odobrenje za objavu.
- [ ] Pet roditelja za probu (faza 4).

## Razred tema u programu

| Tema | Razred | Republika Srpska | Kanton Sarajevo (Kurikulum, 2024) |
|---|---|---|---|
| Sastav broja do 10 | 1. | Pravilnik 2024, str. 16–17 | str. 8 |
| Šta je množenje | 3. | Pravilnik 2024, str. 281 | str. 14 |
| Dijeljenje s ostatkom | 4. | Pravilnik 2024: 3. razred, str. 282, i 4. razred, str. 285 | str. 17. Odluka od 19. 6. 2025. za 4. razred nije nađena: **nejasno**. |

**Neslaganje za fazu 2:** naše pripreme imaju pojam množenja u 2. razredu, a dijeljenje s ostatkom u 3. Program RS ima množenje u 3, a dijeljenje s ostatkom u 3. i 4. razredu; program KS ih ima u 3. i 4. Pripreme za RS su usklađene 30. 12. 2026, za Federaciju nisu.

Izvori: programi RS od 2. razreda su na https://rpz-rs.org/np-os-redovna-nastava/ (ZIP za matematiku i za srpski), a Kanton Sarajevo na https://mo.ks.gov.ba/sites/mo.ks.gov.ba/files/2024-08/Matematika.pdf.

## Nije isprobano

- Stranice za roditelje u Safariju i na pravom telefonu.

- Word, kopiranje i štampa u Safariju i na pravom telefonu; provjereni su samo u Chromeu, na jednoj pripremi.
