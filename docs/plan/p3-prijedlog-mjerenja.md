# P3 — prijedlog mjerenja posjeta

Status: **čeka potvrdu.** Ništa od ovoga nije uključeno na sajtu.

## 1. Google Search Console (preporučeno, besplatno)

Pokazuje koje riječi ljudi upisuju u Google prije nego što dođu na sajt, koje se stranice pojavljuju i koje imaju grešku. Na sajt se ne dodaje nikakav kod i ne prati se nijedan posjetilac.

Šta uradi vlasnik naloga:

1. U Search Console dodati svojstvo tipa **Domain**: `xn--uiteljskidnevnik-s7b.online`, bez `www` i `https`.
2. TXT zapis koji Google prikaže upisati u DNS domena (polje Host ostaje prazno ili `@`).
3. Kliknuti Verify. Zapis mora trajno ostati u DNS-u.
4. U dijelu Sitemaps prijaviti `https://www.xn--uiteljskidnevnik-s7b.online/sitemap.xml`.

## 2. Broj posjeta: Vercel Web Analytics (preporučeno)

| Pitanje | Odgovor |
|---|---|
| Kolačići | Ne koristi ih. |
| Prepoznavanje posjetioca | Otisak zahtjeva koji se odbacuje poslije 24 sata. Ne može se pratiti ista osoba iz dana u dan. |
| Šta se vidi | Broj posjeta po stranici, zemlja, uređaj i sajt sa kog je posjeta došla. |
| Cijena | Na planu Hobby 50.000 događaja mjesečno. Iznad toga prikupljanje se pauzira, bez naplate. |
| Izmjena na sajtu | Jedna mala skripta na stranicama sajta i na stranicama priprema. |

Događaji „odštampano“ ili „preuzeto“ ne bi se mjerili u prvom koraku.

**Šta ne predlažem:** Google Analytics, jer koristi kolačiće i traži traku za pristanak.

## 3. Šta bi se promijenilo kad se potvrdi

- uključivanje mjerenja u podešavanjima projekta na Vercelu (radi vlasnik);
- skripta na sajtu i u pripremama;
- nova stavka na stranici „Privatnost“. Tamo sada piše da nema praćenja posjetilaca, pa se tekst mora promijeniti **prije** uključivanja, na svih pet jezika.

## 4. Šta pratiti prvih mjesec dana

1. Deset najposjećenijih priprema i radnih listova.
2. Pojmove iz Google pretrage za koje se sajt prikazuje, a niko ne klikne.
3. Udio posjeta sa telefona.

## Izvori

- https://vercel.com/docs/analytics/privacy-policy
- https://vercel.com/docs/analytics/limits-and-pricing
- https://support.google.com/webmasters/answer/9008080
- https://support.google.com/webmasters/answer/34592
