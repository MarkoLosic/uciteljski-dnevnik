# Pripreme po programima u Federaciji BiH

Pregled od 1. 1. 2027. obuhvata 718 priprema od prvog do petog razreda. Za 369 priprema postoji tematska veza s barem jednim programom. Preostalih 349 dostupno je u opštoj zbirci.

U biblioteci izaberite **Federacija BiH**, zatim program, razred i predmet. Ispod izbora su veze do dokumenata za prikazane predmete. Na primjer, priprema 430 o množenju kao zbiru jednakih sabiraka u opštoj zbirci ima oznaku drugog razreda. U prikazu za KS je u trećem. Priprema 710 o dijeljenju s ostatkom u KS je u četvrtom razredu.

[Pregled po pripremama](faza-2-fbih.csv) sadrži izvorni razred, predloženi razred po programu i adresu izvornog časa. Prazno polje znači da veza nije utvrđena. Ista priprema može se pojaviti u više kolona.

| Oznaka | Program i primjer izvora | Povezanih priprema |
|---|---|---:|
| KS | [Kanton Sarajevo, matematika](https://mo.ks.gov.ba/sites/mo.ks.gov.ba/files/2025-09/Matematika.pdf) | 353 |
| TK | [Tuzlanski kanton, 2024.](https://cms.pztz.ba/userfiles/pztz/files/OsnovniOdgojObrazovanje/Dokumenti_OO/Kurikulum/KurikulumOsnovneSkole-TK-2024.pdf) | 310 |
| ZDK | [Zeničko-dobojski kanton, 2025.](https://pedzavodzenica.ba/wp-content/uploads/2025/08/Nastavni_plan_i_okvirni_program_za_osnovnu_skolu-10072025.pdf) | 353 |
| BPK | [Bosansko-podrinjski kanton Goražde, dokumenti po razredima](https://pzbpkgorazde.ba/npp/osnovno-obrazovanje/) | 321 |
| SBK | [Srednjobosanski kanton, matematika na bosanskom jeziku](https://kurikulum.mozks-ksb.ba/sites/default/files/2026-08/MATEMATIKA.pdf) | 351 |
| KSB | [Kanton Središnja Bosna, matematika na hrvatskom jeziku](https://kurikulum.mozks-ksb.ba/sites/default/files/2025-07/PREDMETNI%20KURIKULUM%20Matematika%20_0.pdf) | 289 |
| ZZOO | [Predmetni kurikul na hrvatskom jeziku, matematika](https://kurikulum-zzoo.ba/hr/matematika/pk4/matematika-ishodi-ucenja) | 289 |

SBK i KSB su dva programa istog kantona. ZZOO je zaseban izbor za škole koje koriste taj kurikul. Za Unsko-sanski, Hercegovačko-neretvanski, Posavski, Zapadnohercegovački i Kanton 10 ostaje provjeriti kantonalne dokumente i odluke o primjeni.

## Šta obuhvata poređenje

- Obuhvaćeni su matematika, jezik i književnost, moja okolina odnosno priroda i društvo, likovna i muzička kultura te tjelesni odgoj. Izbor je djelimičan. Za pojedine predmete i razrede još nema povezanih časova.
- Raspored je prijedlog po temi časa. Zajedničke teme više programa dijele iste pripreme. Za pojedine programe treba još provjeriti nastavne ishode, izbor književnih i muzičkih djela, jezičku varijantu, redoslijed pisama i primjerenost vježbi. Prije upotrebe treba provjeriti izdanje koje primjenjuje škola.
- Prikaz po programu prilagođava razred i njegove oznake u tekstu, štampi i obrascu. Izvorna stranica, pripadajući zadaci i povezani listovi čuvaju sadržaj opšte zbirke. Oznaka uzrasta na zasebnom listu može se razlikovati.
- Za dopune urediti [raspored i izvore](../../plugins/kantoni.ts), pokrenuti `npm run izvezi:pripreme`, zatim `npm run build` i `npm run provjeri:interfejs`. Broj stranice u vezi označava početak odjeljka u PDF čitaču i može se razlikovati od štampanog broja.
