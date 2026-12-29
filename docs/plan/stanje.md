# Stanje plana

Zadnja izmjena: 29. 12. 2026. Ovdje se poslije svake faze upisuje šta je završeno, šta je odlučeno i šta čeka. Oznake zadataka su iz dokumenta „Plan implementacije: učiteljskidnevnik.online“ (PDF kod vlasnika).

## Faze

| Faza | Stanje | Napomena |
|---|---|---|
| 0. Priprema | djelimično | P1 i P2 završeni (`pripreme.csv`, 1.436 redova). P3 nije: posjete se ne mjere i nema početnih brojki za 28 dana. |
| 1. Hitne ispravke | završeno, objavljeno 29. 12. 2026. | A1–A4; spisak grešaka je u `a3-greske.md`. Dostava prijave greške na mejl nije isprobana. |
| 2. Usklađivanje s programima | nije počelo | Programi za matematiku su nađeni (vidi „Razred tema u programu“); ostali predmeti čekaju. |
| 3. Lakše korištenje | završeno, objavljeno 29. 12. 2026. | C1–C5. |
| 4. Pilot za roditelje | prve tri teme spremne, nije objavljeno | Grana `plan/faza-4`. D1, D2, D4, D5 i tri teme iz D3. Ostalih 17 tema čeka komentare vlasnika, a D6 pet roditelja. |
| 5. Rast | nije počelo | |

Verzija prije plana: git oznaka `prije-plana-2026-12-29`.

## Odluke vlasnika

- Dio za roditelje je besplatan.
- Službeni programi dodaju se naknadno.
- Vercel Web Analytics se ne koristi. Vlasnik želi Google Analytics (vidi `p3-prijedlog-mjerenja.md`).

## Čeka vlasnika

- [ ] Oznaka Google Analytics (`G-…`). Uz nju idu traka za pristanak i nov tekst o privatnosti na pet jezika. Otvoreno: da li izuzeti igre za djecu (prijedlog: da).
- [ ] Search Console: prijaviti sitemap i poslije 28 dana zapisati početne brojke.
- [ ] Poslati probnu poruku kroz kontakt formu i probnu prijavu greške sa jedne pripreme.
- [ ] Službeni programi za RS i Kanton Sarajevo, 1–5. razred.
- [ ] Učitelj koji potvrđuje svaki završeni razred (uslov za fazu 2).
- [ ] Neko ko dobro zna jezik da pregleda testove na engleskom, njemačkom i hrvatskom.
- [ ] Komentari na prve tri teme za roditelje i odobrenje za objavu.
- [ ] Pet roditelja za probu (faza 4).

## Razred tema u programu

| Tema | Razred | Republika Srpska | Kanton Sarajevo (Kurikulum, 2024) |
|---|---|---|---|
| Sastav broja do 10 | 1. | NPP 2014, str. 21. Noviji program za 1. razred (Pravilnik iz 2023) nije nađen: **nejasno**, treba potvrda. | str. 8 |
| Šta je množenje | 3. | Nastavni program, 3. razred, str. 6 | str. 14 |
| Dijeljenje s ostatkom | 4. | Nastavni program, 4. razred, str. 6 | str. 17. Odluka od 19. 6. 2025. za 4. razred nije nađena: **nejasno**. |

**Neslaganje za fazu 2:** naše pripreme imaju pojam množenja u 2. razredu, a dijeljenje s ostatkom u 3. Oba programa ih imaju razred kasnije. Pripreme nisu mijenjane.

Izvori: programi RS od 2. razreda su na https://rpz-rs.org/np-os-redovna-nastava/ (ZIP za matematiku i za srpski), a Kanton Sarajevo na https://mo.ks.gov.ba/sites/mo.ks.gov.ba/files/2024-08/Matematika.pdf.

## Nije isprobano

- Stranice za roditelje u Safariju i na pravom telefonu.

- Word, kopiranje i štampa u Safariju i na pravom telefonu; provjereni su samo u Chromeu, na jednoj pripremi.
