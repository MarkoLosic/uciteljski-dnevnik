# CLAUDE.md — Blog nastavnika (BiH): obrazovanje i AI u obrazovanju

> **Namena ovog fajla:** Ovo je kompletno, detaljno uputstvo za Claude Code. Claude Code automatski učitava ovaj fajl na početku svake sesije u ovom direktorijumu. Sadrži opis projekta, tehnološki stack, strukturu fajlova, TypeScript tipove, format članaka, logiku čitanja Markdowna, dizajn sistem, pravila za rad, plan izgradnje korak po korak, scenarije za formatiranje članaka, deployment i održavanje. **Ne briši i ne skraćuj ovaj fajl** — on je izvor istine za projekat. Ako menjaš arhitekturu, ažuriraj relevantne sekcije pre nego što nastaviš sa kodom.

---

## Sadržaj

1. Opis projekta
2. Tehnološki stack
3. Struktura fajlova
4. TypeScript tipovi
5. Format Markdown članaka
6. Logika čitanja članaka
7. Rutiranje
8. Dizajn sistem (Tailwind)
9. Komponente — detaljne specifikacije
10. Stranice — detaljne specifikacije
11. Pristupačnost (a11y)
12. SEO i meta podaci
13. Rukovanje greškama
14. Pravila za Claude Code
15. Formatiranje novih članaka (scenariji)
16. Plan izgradnje — korak po korak
17. Radni tok za dodavanje članaka
18. Proširenja (roadmap)
19. Deployment
20. Održavanje i kvalitet koda
21. Reference
22. Transparentnost sadržaja

> **Napomena:** Sekcije 15–22 još nisu upisane u ovaj fajl (originalni tekst je prekinut posle sekcije 14). Dopuniti kada korisnik dostavi ostatak.

---

## 1. Opis projekta

Ovo je **React + TypeScript blog sajt** koji vodi **Marko Lošić** iz Banje Luke (BiH) — **QA inženjer u IT-u** (6+ godina) i **profesor razredne nastave po struci** (8 meseci predavao u prvom razredu, OŠ Grahovo). Trenutno nije u učionici; piše o obrazovanju i tehnologiji u nastavi iz ugla nekoga ko je bio u oba sveta. Ne tvrditi u tekstovima da trenutno predaje. Blog se bavi temama **obrazovanja i upotrebe veštačke inteligencije u obrazovanju**, ali **ime sajta i identitet nisu AI-orijentisani** — sajt zvuči kao lični/profesionalni nastavnički blog, a AI je jedna od tema, ne cela poenta.

**Ključne činjenice:**
- Sav sadržaj (članci) čuva se kao **Markdown fajlovi** unutar `src/content/posts/`.
- **Nema baze podataka, nema CMS-a** — sve je u kodu i Git-u.
- Korisnik piše članke (tekst, beleške, sirovi sadržaj), a **Claude Code ih formatira** u ispravne `.md` fajlove sa frontmatterom (vidi sekciju 15).
- Claude Code izgrađuje i održava **kod** i **pomaže u formatiranju sadržaja**.
- Sajt je **višejezičan**: srpski (podrazumevani, latinica, **ijekavica** — kako se piše u Republici Srpskoj), engleski, hrvatski, bosanski i njemački — i interfejs i članci (sekcija 7.1).
- **Ton sajta:** ličan, topao, profesionalan, bez korporativnog žargona. Kao da nastavnik piše iz svoje učionice.

**Ime sajta:** `učiteljskidnevnik.online` (ranije `Iz učionice`). Ime se ne prevodi i piše se malim slovom, kao domen.

---

## 2. Tehnološki stack

| Sloj | Tehnologija | Verzija | Napomena |
|------|-------------|---------|----------|
| Framework | React | 18.x | Funkcionalne komponente + Hooks |
| Build alat | Vite | 5.x | `import.meta.glob` za čitanje fajlova |
| Jezik | TypeScript | 5.x | `strict: true`, bez `any` |
| Rutiranje | react-router-dom | 7.x | BrowserRouter, Routes, Route, Outlet |
| Markdown | react-markdown | 9.x | + `remark-gfm` za tabele, liste zadataka, strikethrough |
| Frontmatter | gray-matter | 4.x | Parsiranje YAML zaglavlja |
| Stilizovanje | Tailwind CSS | 3.x ili 4.x | Utility klase, Vite plugin |
| Ikone | lucide-react | najnovija | Lagane SVG ikone (opciono) |
| Deploy | Vercel | — | Automatski iz GitHub-a |

**Instalacija (referenca):**

```bash
npm create vite@latest ai-obrazovanje-blog -- --template react-ts
cd ai-obrazovanje-blog
npm install
npm install react-router-dom react-markdown remark-gfm gray-matter
npm install lucide-react
npm install -D tailwindcss @tailwindcss/vite @types/node
```

Napomena: `@types/node` je potreban za `path` module u `vite.config.ts` ako se koristi. Ako Tailwind 4.x, konfiguracija je drugačija nego 3.x — proveri zvaničnu dokumentaciju.

---

## 3. Struktura fajlova (obavezno poštovati)

```text
Učiteljski_dnevnik/            ← koren projekta (npm ime: uciteljski-dnevnik)
├── CLAUDE.md                  ← ovaj fajl
├── .github/workflows/provjere.yml # GitHub Actions: build + provjeri:zadatke + provjeri:rjesenja (vidi 14)
├── package.json
├── tsconfig.json              # app (src/), referencira tsconfig.node.json
├── tsconfig.node.json         # vite.config.ts + deljeni validator
├── vite.config.ts             # pluginovi markdown-posts (vidi 6) i seo-files (sitemap.xml, robots.txt, RSS, HTML po ruti — vidi 12)
├── lastmod.json               # otisak sadržaja + datum po stranici, za <lastmod> (pravi ga build, komituje se — vidi 12)
├── plugins/
│   ├── lastmod.ts             # računanje otiska i evidencija datuma
│   ├── pripremeStranice.ts    # statične stranice priprema: /pripreme/<slug>, po razredu i predmetu (vidi 10.8)
│   ├── podaciPriprema.ts      # spisak.js i podaci/<slug>.json za biblioteku priprema (vidi 10.8)
│   ├── verzijePriprema.ts     # otisak sadržaja u adresama skripti i stilova priprema: app.js?v=… (vidi 10.8)
│   └── vezeListova.ts         # pravila koja povezuju pripreme i radne listove, u oba smjera (vidi 10.8)
├── scripts/
│   ├── provjeri-zadatke.mjs   # validacija zadataka u banci priprema
│   ├── provjeri-rjesenja.mjs  # provjera rješenja uz radne listove (računi, brojevi na listu, svi jezici)
│   ├── generisi-og-listove.mjs # generiše 1200×630 JPG og:image kartice za radne listove koji je nemaju u public/slike/og-listovi/ (`-- --sve` pravi sve iznova)
│   ├── generisi-slicice.mjs   # sličice listova za katalog: public/slike/listovi/<id>.webp (samo koje nedostaju; `-- --sve` ili `-- <id>`)
│   ├── generisi-slike-clanaka.mjs # WebP verzije slika iz članaka: public/slike/clanci/ + dimenzije u src/lib/postImages.json (samo nove i zamijenjene; `-- --sve`; traži `cwebp`)
│   ├── izvezi-pripreme.mjs    # spisak svih priprema → docs/plan/pripreme.csv (`npm run izvezi:pripreme`, posle izmjene podaci.js)
│   └── indexnow.mjs           # šalje URL-ove iz dist/sitemap-*.xml na IndexNow API (Bing, ChatGPT Search, Copilot)
├── docs/plan/                 # plan unapređenja: stanje faza, odluke i šta čeka (stanje.md — ažurirati poslije svake faze), spisak grešaka (a3-greske.md), pripreme.csv, prijedlog mjerenja (nije dio sajta)
├── pripreme/                  # biblioteka priprema, bez Reacta (vidi 10.8)
│   ├── index.html, app.js, stil.css, zaglavlje.js # biblioteka
│   ├── stranica.js            # dugmad na stranici jedne pripreme
│   ├── moja-priprema.js       # obrazac za vlastitu pripremu
│   ├── podaci.js, admin.html  # izvor podataka i unos, samo lokalno (ne objavljuju se)
│   └── zadaci/                # banka zadataka za 3 nivoa
├── vercel.json                # SPA rewrite: sve rute → index.html
├── api/
│   └── contact.ts             # Vercel funkcija: kontakt forma → mejl preko Resend-a (sekcija 10.11)
├── index.html
├── .gitignore
├── README.md                  ← kratak opis za ljude (opciono)
├── public/
│   └── favicon.svg
└── src/
    ├── main.tsx               # ulazna tačka, BrowserRouter
    ├── App.tsx                # definicija ruta
    ├── index.css              # Tailwind direktive + globalni stilovi
    ├── vite-env.d.ts          # Vite tipovi
    ├── config/
    │   └── site.ts            # siteConfig: ime sajta, autor (ime, email), linkovi — isto na svim jezicima
    ├── i18n/
    │   ├── config.ts          # LOCALES, DEFAULT_LOCALE, localeInfo (ime, BCP 47 tag, slug „O meni“) — deli se sa vite.config.ts
    │   ├── paths.ts           # localeBase, pathsFor(locale), switchLocalePath
    │   ├── LocaleContext.tsx  # LocaleProvider + useLocale() → { locale, t, paths }
    │   ├── dictionaries.ts    # puni Record<Locale, Dictionary> za Node build (vite.config.ts)
    │   ├── clientDictionaries.ts # dinamičko učitavanje samo aktivnog jezika u browseru (bez teksta listova)
    │   ├── fullDictionary.ts  # Dictionary = CoreDictionary (locales/) + WorksheetTexts (worksheetTexts/)
    │   ├── useWorksheetLocale.ts # kao useLocale(), ali sa tekstom listova; samo za stranice listova (vidi 7.1)
    │   ├── worksheetTexts/    # po jeziku skuplja naslove, about, guides i teme listova — zaseban chunk
    │   ├── locales/           # sr.ts (izvor tipa Dictionary), en.ts, hr.ts, bs.ts, de.ts
    │   ├── worksheetAbout/    # „O ovom listu“ po jeziku (sr.ts; ostali jezici kad se prevede)
    │   ├── worksheetGuides/   # proširen tekst za listove (svih pet jezika) — vidi 10.5
    │   ├── subjectSheets.ts   # naslovi i uputstva za 484 lista po predmetima (sr, bs)
    │   ├── subjectSheetsHr.ts # isto na hrvatskom
    │   ├── languageLessonTexts.ts, languageLessonTextsHr.ts # sav tekst 15 listova iz languageLessons.tsx (sr/bs i hr)
    │   ├── mathGenerator/     # tekst generatora listića, po jeziku (vidi 10.12)
    │   ├── subjectText/       # prevod teksta u crtežima: types.ts, hr.ts + hrTests.ts, en.ts, de.ts (vidi 10.5)
    │   └── worksheetCategories/ # uvodni tekst tematskih stranica listova (4. i 5. razred samo sr, bs i hr) — vidi 10.5
    ├── types/
    │   ├── post.ts            # Post, PostMeta, Category
    │   └── country.ts         # COUNTRY_FACTS, CountryFrontmatter, CountryMeta
    ├── components/
    │   ├── Layout.tsx         # Header + ErrorBoundary/Suspense(Outlet) + Footer
    │   ├── ErrorBoundary.tsx  # hvata greške pri iscrtavanju (jedina klasna komponenta)
    │   ├── Header.tsx         # navigacija
    │   ├── Footer.tsx         # copyright, linkovi
    │   ├── PostCard.tsx       # kartica članka
    │   ├── CategoryBadge.tsx  # bedž kategorije
    │   ├── EmptyState.tsx     # prazno stanje (nema članaka)
    │   ├── ScrollToTop.tsx    # vraćanje pozicije i fokusa pri povratku
    │   ├── ThemeToggle.tsx    # preklopnik tamna/svetla tema
    │   ├── LanguageSwitcher.tsx # izbor jezika (dugme sa kodom + meni sa linkovima)
    │   ├── TableOfContents.tsx # sadržaj članka (## i ###), samo ako ima ≥ 3 sekcije ##
    │   ├── CodeBlock.tsx      # <pre> iz Markdowna sa dugmetom „Kopiraj“
    │   ├── ShareButtons.tsx   # deljenje članka: Viber, WhatsApp, Facebook, kopiraj link, navigator.share
    │   ├── Icon.tsx           # ikone sajta (lucide-react + GitHub/LinkedIn u istom stilu)
    │   ├── BackToTop.tsx      # plutajuće dugme „Nazad na vrh“ (posle 600px skrola)
    │   ├── QrCode.tsx         # SVG QR kod (crno na bijelom), koristi ga zaglavlje radnog lista
    │   ├── CountryCode.tsx    # dvoslovna oznaka zemlje (umesto emoji zastave)
    │   ├── ResultsTable.tsx   # tabela PISA / TIMSS / PIRLS + prosek OECD-a
    │   ├── SheetPaper.tsx     # jedna A4 strana lista: zaglavlje, QR kod, sadržaj, potpis (list i generator)
    │   ├── MathProgram.tsx    # izbor programa za listiće i provjere (vidi 10.12)
    │   ├── GeneratorPromo.tsx # poziv na generator u katalogu i na listovima iz računanja
    │   ├── SheetAnswers.tsx   # rješenja uz radni list i njihova strana za štampu (vidi 10.5)
    │   ├── SheetLessons.tsx   # pripreme za čas uz radni list (vidi 10.8)
    │   ├── worksheetGroupIcons.ts # ikona po grupi radnih listova
    │   ├── SearchInput.tsx    # polje za pretragu (blog, katalog listova)
    │   ├── WorksheetCard.tsx  # kartica radnog lista (katalog i tematske stranice)
    │   └── Motion.tsx         # animacije: MaskWords, Reveal, WordLight, CountUp, Statue, StackCards, FooterMark (sekcija 8.9)
    ├── pages/
    │   ├── Home.tsx           # početna
    │   ├── BlogList.tsx       # lista članaka
    │   ├── BlogPost.tsx       # pojedinačni članak
    │   ├── About.tsx          # o sajtu / o autoru
    │   ├── Games.tsx          # lista igara za predškolce
    │   ├── GamePlay.tsx       # jedna igra + ekran „Bravo!“
    │   ├── Tests.tsx          # ponovljive provjere znanja sa bodovanjem (vidi 10.12)
    │   ├── MathGenerator.tsx  # generator listića iz matematike (vidi 10.12)
    │   ├── Worksheet.tsx      # radni list za štampu (A4)
    │   ├── WorksheetsPage.tsx # katalog radnih listova
    │   ├── WorksheetCategoryPage.tsx # tematska stranica: uvod + kartice listova (npr. „Radni listovi za 1. razred“)
    │   ├── World.tsx          # Škole u svetu: kartice zemalja + tabela za poređenje
    │   ├── Country.tsx        # jedna zemlja: činjenice, tekst, izvori
    │   ├── Lektire.tsx        # lektire 1–5. razred (RS i FBiH) + preporuke i savjeti (sekcija 10.9)
    │   ├── Parents.tsx, ParentTopic.tsx, ParentsTonight.tsx # „Objasni djetetu“: spisak tema, jedna tema, „Pomoć za večeras“ (sekcija 10.14)
    │   ├── Copyright.tsx      # Autorska prava: šta je dozvoljeno, šta nije, navođenje izvora (sekcija 10.10)
    │   ├── Privacy.tsx        # Privatnost (sekcija 10.13)
    │   ├── Contact.tsx        # Kontakt forma (sekcija 10.11)
    │   └── NotFound.tsx       # 404
    ├── games/                 # igre za predškolce (sekcija 10.5)
    │   ├── ids.ts             # GAME_IDS, veštine, boje, oblici (deli se sa rečnicima)
    │   ├── categories.ts      # WORKSHEET_CATEGORIES (teme i razredi) + slugovi po jeziku (deli se sa vite.config.ts)
    │   ├── levels.ts          # levelsOf(uzrast): predškolci i razredi 1–5 za filter u katalogu
    │   ├── thumbnails.ts      # WORKSHEET_THUMBNAILS — sličice listova (kartice + og:image, deli se sa vite.config.ts)
    │   ├── registry.ts        # GameId → komponenta, ikona, boja kartice, veštine
    │   ├── shared.tsx         # toyHex, shuffle, ShapeIcon, RoundDots, useShake, useDragDrop
    │   ├── figures.ts         # PATHS, FIGURES, MAZES — dijele ih igra i njen radni list (bez koda za browser)
    │   ├── things.ts          # sličice (lucide) za pamćenje, brojanje, veličine
    │   ├── worksheets.tsx     # 21 radni list: igre na papiru, predpisanje, pisanje, brojevi, logika
    │   ├── translateTree.tsx  # prevodi listove čiji je tekst u JSX-u (testovi, matematika, bojanke)
    │   ├── sheetParts.tsx     # zajednički dijelovi crteža lista: Page, Task, Txt, Rule, Cell, Grid, seeded
    │   ├── subjects/          # listovi po predmetima, po 10: math, language, art, music, world; grades45.tsx = 13 listova za 4. i 5. razred; languageLessons.tsx = 15 za česte časove maternjeg jezika (vidi 10.5)
    │   ├── mathGenerator.ts   # pravila generatora: razredi, rasponi, zadaci iz broja listića (vidi 10.12)
    │   ├── answers/           # rješenja listova: index.ts (answersFor), basic.ts, subjects.ts, languageLessons.ts, grades45.ts, tests.ts (vidi 10.5)
    │   ├── wildAnimals.tsx    # bojanka „Divlje životinje“ (14 strana, naši SVG crteži)
    │   ├── imageColoringBooks.tsx # bojanke od autorovih ilustracija: „Šumske životinje“, „Štenci“, „Zečići“, „Auta“, „Voće i povrće“, „Lišće“, „Brojevi“, „Košarka“, „Ljeto“, „Porodica“, „Dan očeva“, „Planeta Zemlja“, „Bicikl“, „Vrijeme“, „Lijepo ponašanje“, „Alati“, „Cvijeće“, „Insekti“, „Pica“ (potpis upisan u slike)
    │   ├── packs.tsx          # paketi od postojećih listova (WORKSHEET_PACKS): „Paket za zimski raspust“
    │   ├── workbook.tsx       # vježbanka „Vježbam kod kuće — matematika, 2. razred“ (16 strana)
    │   ├── writingHandbook.tsx # priručnik „Kako nastaje priča“ za mlade pisce (15 strana, latinica i ćirilica)
    │   └── Balloons.tsx, ColorSort.tsx, ShapeMatch.tsx, Trace.tsx, ConnectDots.tsx,
    │       Maze.tsx, Memory.tsx, Pattern.tsx, Count.tsx, Sizes.tsx, Coloring.tsx, Letters.tsx
    ├── roditelji/             # teme za roditelje (sekcija 10.14): types.ts, teme.ts (sadržaj), tekst.ts (natpisi), TemaTekst.tsx, usePismo.ts, PismoDugme.tsx
    ├── lektire/               # sadržaj stranice Lektire (sekcija 10.9)
    │   ├── types.ts           # tipovi, LEKTIRE_LOCALES (sr, bs), LEKTIRE_SLUG, hasLektire
    │   ├── spiskovi.ts        # RS_DJELA, FBIH_DJELA — djela iz nastavnih programa
    │   ├── sr.ts, bs.ts       # napomene, preporuke, savjeti, izvori po jeziku
    │   └── index.ts           # LEKTIRE: Locale → sadržaj
    ├── lib/
    │   ├── posts.ts           # čitanje .md fajlova
    │   ├── frontmatter.ts     # validateFrontmatter, readingMinutes (deli se sa vite.config.ts)
    │   ├── seo.ts             # documentTitle, pageMeta.* — naslov/opis stranica (deli se sa vite.config.ts)
    │   ├── usePageMeta.ts     # naslov, opis, Open Graph i canonical po stranici
    │   ├── motion.ts          # motionEnabled, useInView, useScrollFrame (jedan listener skrola za sve animacije)
    │   ├── headings.ts        # extractHeadings, slugifyHeading — id-jevi naslova za sadržaj i sidra
    │   ├── postImages.ts      # WebP adrese, dimenzije i atributi slika iz članaka (deli se sa vite.config.ts); postImages.json pravi skripta
    │   ├── qr.ts              # encodeQr — QR kod bez biblioteke (bajt mod, nivo M, verzije 1–10)
    │   ├── perLocale.ts       # podaci u zasebnom chunk-u po jeziku (Suspense + keš)
    │   ├── useUrlFilters.ts   # pretraga i filteri u adresi (blog, katalog listova)
    │   ├── postMeta/, countryMeta/ # meta podaci članaka i zemalja, po jeziku (vidi 6)
    │   ├── search.ts          # pretraga bez dijakritika, velikih slova i pisma (katalog listova)
    │   ├── cyrillic.ts        # toCyrillic — latinica u ćirilicu
    │   ├── clipboard.ts       # copyText (Clipboard API + rezervna varijanta)
    │   ├── contact.ts         # teme, ograničenja i validacija kontakt forme (deli se sa api/contact.ts)
    │   ├── formatDate.ts      # formatiranje datuma (po jeziku)
    │   ├── sheetLessons.ts    # tipovi i provjera podataka za SheetLessons (deli se sa vite.config.ts)
    │   ├── countries.ts       # čitanje zemalja (isti obrazac kao posts.ts)
    │   └── countryFrontmatter.ts # validateCountry (deli se sa vite.config.ts)
    └── content/
        └── posts/             # OVDE SE DODAJU ČLANCI, po folderu za svaki jezik
            ├── sr/ai-u-nastavi-od-1-do-5-razreda.md
            ├── en/ai-u-nastavi-od-1-do-5-razreda.md   # prevod = isti slug
            └── hr/ bs/ de/ ...
        ├── countries/         # Škole u svetu: jedna zemlja = jedan .md (sekcija 10.7)
        │   └── sr/bosna-i-hercegovina.md, estonija.md, finska.md, holandija.md, japan.md, nemacka.md, singapur.md, slovenija.md
        └── world/             # zaključci ispod tabela na stranici Škole u svetu (bez frontmattera)
            └── sr/zakljucci.md
```

Napomena: Folder `src/content/posts/` je isključivo korisnikov sadržaj. Claude Code ga dira samo kada korisnik eksplicitno zatraži formatiranje novog članka (sekcija 15).

### 3.1. `src/config/site.ts`

Centralno mesto za ime sajta, opis, autora i linkove. Koristi ovo svuda umesto hardkodovanih stringova.

```typescript
export const siteConfig = {
  name: 'učiteljskidnevnik.online',
  tagline: 'O učionici i tehnologiji u nastavi',
  description:
    'Lični blog nastavnika iz Bosne i Hercegovine o obrazovanju, nastavnoj praksi i upotrebi veštačke inteligencije u učionici.',
  author: {
    name: 'Ime Prezime',
    role: 'Profesor razredne nastave',
    intro: '…',            // uvod na početnoj i „O meni"
    bio: 'Profesor razredne nastave sa iskustvom u IT-u. Pišem o učionici i tehnologiji u nastavi.',
    background: [{ title, text }, …], // „Ko sam ja" (IT, razredna nastava)
    email: 'kontakt@example.ba',
  },
  topics: [{ title, text }, …],  // „O čemu pišem"
  url: 'https://www.xn--uiteljskidnevnik-s7b.online',
  locale: 'sr-Latn-BA',
  social: {
    linkedin: '',
    twitter: '',
    github: '',
  },
} as const;
```

**Profili autora:** `siteConfig.social` (`linkedin`, `github`, `website` = lični sajt markolosic.github.io) — sve neprazne vrijednosti idu u JSON-LD `Person.sameAs`, a LinkedIn i GitHub i u footer, „O meni“ i okvir „O autoru“. Novi profil autora dodaje se samo ovdje.

**Ažurirano (višejezičnost):** `siteConfig` sada drži samo ono što je isto na svim jezicima: `name`, `author.name`, `url`, `social`. **Mejl autora namjerno nije u kodu** (ni u `siteConfig`) — kontakt ide samo kroz formu (sekcija 10.11); ne vraćati `mailto:` linkove. Prevodivi tekstovi (`tagline`, `author.role/location/intro/background`, `topics`) su u `src/i18n/locales/<jezik>.ts`. Komponente ih spajaju: `const author = { ...siteConfig.author, ...t.author }`.

**Pravilo:** Kada korisnik menja tekst o sebi, menjaj ga u **svih pet** rečnika.

---

## 4. TypeScript tipovi (`src/types/post.ts`)

Definiši sledeće interfejse i koristi ih svuda gde se radi sa člancima:

```typescript
export const CATEGORIES = [
  'AI alati u nastavi',
  'Etika i AI',
  'Metode rada',
  'Radionice',
  'Za roditelje',
  'Primjeri iz svijeta',
  'Iskustva iz prakse',
  'Vijesti',
  'Resursi',
] as const;

export type Category = (typeof CATEGORIES)[number];

// slug kategorije u filteru liste: /blog?kategorija=resursi
export const CATEGORY_SLUGS: Record<Category, string> = { … };

export interface PostMeta {
  slug: string;
  locale: Locale;     // iz foldera: content/posts/<jezik>/
  title: string;
  date: string;       // ISO format: "YYYY-MM-DD"
  excerpt: string;
  category: Category;
  readingMinutes: number; // računa plugin markdown-posts (~200 reči/min)
}

export interface PostFrontmatter {
  title: string;
  date: string;
  excerpt: string;
  category: Category;
}
```

**Pravila:**
- Nigde ne koristi `any`. Ako tip nije poznat, koristi `unknown` i suzi ga proverom.
- `Category` je union type iz `CATEGORIES` — dodavanje nove kategorije menja samo taj niz.
- `PostFrontmatter` je tip za rezultat gray-matter parsiranja; validiraj ga pre nego što ga pretvoriš u `PostMeta`.

---

## 5. Format Markdown članaka

Svaki članak je `.md` fajl u `src/content/posts/<jezik>/` (`sr`, `en`, `hr`, `bs`, `de`). Ime fajla postaje URL slug (npr. `sr/ai-u-nastavi.md` → `/blog/ai-u-nastavi`, `en/ai-u-nastavi.md` → `/en/blog/ai-u-nastavi`). **Prevod istog članka ima isto ime fajla** u folderu drugog jezika — po tome izbor jezika nalazi prevod. Članak bez prevoda se jednostavno ne pojavljuje na tom jeziku. `category` je uvek srpski ključ iz `CATEGORIES`; prevod oznake je u `t.categories`. Fajl van foldera jezika obara build.

### 5.1. Obavezan frontmatter

Na vrhu svakog fajla, između `---` linija:

```yaml
---
title: "Naslov članka"
date: "2026-10-27"
excerpt: "Kratak opis za listu članaka (1-2 rečenice)."
category: "AI alati u nastavi"
---
```

### 5.2. Pravila za frontmatter

| Polje | Tip | Pravilo |
|-------|-----|---------|
| `title` | string | 10–80 karaktera, bez tačke na kraju |
| `date` | string | ISO `YYYY-MM-DD`; ne u budućnosti |
| `excerpt` | string | 80–200 karaktera, 1–2 rečenice, bez Markdowna |
| `category` | string | Tačno jedna iz `CATEGORIES` (sekcija 4) |
| `updated` | string (opciono) | ISO `YYYY-MM-DD`, pod navodnicima; datum posljednje **veće** izmjene teksta (nove činjenice, ispravka). Ne smije biti prije `date` ni u budućnosti. Prikazuje se kao „Ažurirano …“ i ide u `dateModified`, `article:modified_time` i `<lastmod>` u sitemap-u. Ne dodavati za sitne ispravke slovnih grešaka. |

Ako bilo koje polje nedostaje ili je neispravno, `posts.ts` baca grešku sa imenom fajla (sekcija 6.3).

### 5.3. Pravila za slug (ime fajla)

- Mala slova, bez dijakritika (č→c, ć→c, ž→z, š→s, đ→dj).
- Reči razdvojene crticom (`-`), bez razmaka, bez podvlaka.
- Samo `a-z`, `0-9`, `-`. Bez tačaka, bez specijalnih znakova.
- Dužina: 3–80 karaktera.
- Primer: `kako-koristiti-chatgpt-u-nastavi.md` → `/blog/kako-koristiti-chatgpt-u-nastavi`.
- Ako slug već postoji, pitaj korisnika pre nego što prepišeš fajl.

### 5.4. Struktura sadržaja (preporuka, ne obaveza)

```markdown
## Uvod

Kratak uvod — zašto je tema važna, šta ćeš pokriti.

## Glavna sekcija 1

Tekst...

### Podsekcija

Tekst...

## Glavna sekcija 2

Tekst...

## Zaključak

Kratak zaključak ili pitanje čitaocima.
```

**Pravila:**
- `##` za glavne sekcije, `###` za podsekcije. Ne preskakati nivoe (`##` → `####`).
- Liste: `-` za nabrajanje, `1.` za numerisane.
- Linkovi: `[tekst](https://url)`.
- Naglašavanje: `**bold**` i `*italic*` štedljivo.
- Slike: `![alt tekst](/slike/ime.jpg)` — slike idu u `public/slike/`. **Posle nove ili zamijenjene slike pokreni `npm run generisi:slike`** i komituj `public/slike/clanci/` i `src/lib/postImages.json`; build pada ako WebP verzija nedostaje ili ne odgovara originalu. U Markdownu ostaje putanja originala (on je i `og:image`).
- Tabele: GFM tabele su podržane (`remark-gfm`).
- Liste zadataka: `- [ ]` i `- [x]` su podržane.

### 5.5. Primer celog članka

```markdown
---
title: "Zašto AI u obrazovanju nije samo trend"
date: "2026-10-27"
excerpt: "Kratak pregled stanja veštačke inteligencije u obrazovanju u Bosni i Hercegovini i regionu."
category: "Vijesti"
---

## Uvod

Veštačka inteligencija polako ulazi u učionice, ali...

## Šta to znači za nastavnike?

Prva stvar koju treba razumeti je...

### Praktični primer

- Alat 1: ...
- Alat 2: ...

## Zaključak

...
```

---

## 6. Logika čitanja članaka (`src/lib/posts.ts`)

**Važno — gray-matter se NE izvršava u browseru.** gray-matter zavisi od Node-ovog `Buffer`-a, pa bi u browseru pukao (`Buffer is not defined`). Zato frontmatter parsira Vite plugin `markdownPosts` u `vite.config.ts` (radi u Node-u): za svaki `.md` modul pozove `matter()`, pozove `validateFrontmatter()` i vrati `export default { data, content }`. Posledica: **neispravan članak obara `npm run build` i dev server** sa porukom iz sekcije 6.3.

Svaki `.md` se uvozi dvaput (code-splitting): `x.md?meta` → `{ data, readingMinutes }` i `x.md` → sirovi Markdown string (lazy, zaseban chunk po članku, učitava ga `BlogPost`). **Meta podaci su zaseban chunk po jeziku** (`src/lib/postMeta/<jezik>.ts`, isto i `countryMeta/`), a učitava ih `perLocale()` iz `src/lib/perLocale.ts`: `main.tsx` ih za aktivni jezik preuzme prije prvog iscrtavanja (`preloadPosts`), a pri promjeni jezika stranicu dok se učitavaju drži `<Suspense>` iz `Layout`-a. Novi jezik traži fajl i u `postMeta/` i u `countryMeta/`.

**Ne uvozi tekst članaka eager** — svih 5 jezika bi završilo u glavnom paketu.

`validateFrontmatter` živi u `src/lib/frontmatter.ts` i ne sme uvoziti ništa zavisno od okruženja (koristi ga i Node i browser). `posts.ts` ga ponovo poziva da bi dobio ispravan `PostFrontmatter` tip.

### 6.1. Parsiranje

Za svaki fajl:
1. Frontmatter parsira plugin `markdownPosts` (gray-matter, pri buildu).
2. Validiraj frontmatter (sekcija 6.3).
3. Slug = ime fajla bez `.md` (npr. `ai-u-nastavi.md` → `ai-u-nastavi`).
4. Sačuvaj sirovi Markdown sadržaj kao `content`.

### 6.2. Funkcije koje `posts.ts` mora da izloži

| Funkcija | Potpis | Opis |
|----------|--------|------|
| `getAllPosts` | `(locale: Locale): PostMeta[]` | Svi članci jezika, sortirano po `date` opadajuće |
| `getPostBySlug` | `(locale: Locale, slug: string): PostMeta \| null` | Podaci o članku ili `null` |
| `loadPostContent` | `(locale: Locale, slug: string): Promise<string> \| null` | Sirovi Markdown (lazy chunk) |
| `getRelatedPosts` | `(post: PostMeta, count: number): PostMeta[]` | Za kraj članka: ista kategorija, pa najnoviji |
| `getPostsByCategory` | `(locale: Locale, category: Category): PostMeta[]` | Filtrirano, sortirano po datumu |
| `getAllCategories` | `(locale: Locale): Category[]` | Kategorije sa bar jednim člankom, redom iz `CATEGORIES` |
| `getRecentPosts` | `(locale: Locale, count: number): PostMeta[]` | Najnovijih `count` članaka |

### 6.3. Validacija frontmattera

Funkcija `validateFrontmatter(data: unknown, filename: string): PostFrontmatter`:
- Baca `Error` sa porukom: `Neispravan frontmatter u "ime-fajla.md": <razlog>`.
- Proverava:
  - `title` je string, 10–80 karaktera, bez tačke na kraju.
  - `date` je string u formatu `YYYY-MM-DD` i nije u budućnosti. **Datum mora biti pod navodnicima** — bez njih YAML ga pretvara u `Date` objekat i validacija javlja grešku.
  - `excerpt` je string, 80–200 karaktera.
  - `category` je jedan od `CATEGORIES`.

### 6.4. Keširanje

Spisak članaka jezika se parsira i sortira jednom, pri učitavanju njegovog chunk-a, i ostaje u kešu `perLocale()`.

### 6.5. Sortiranje

Najnoviji članci prvi (po `date` opadajuće). Ako su datumi isti, sortiraj po `title` rastuće (stabilno sortiranje).

### 6.6. Formatiranje datuma (`src/lib/formatDate.ts`)

```typescript
export function formatDate(iso: string): string {
  const date = new Date(iso);
  return new Intl.DateTimeFormat('sr-Latn-BA', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}
```

Primer izlaza: `27. oktobar 2026.`

Stvarni potpis je `formatDate(iso, locale)` — koristi `localeInfo[locale].tag`. Implementacija dodaje `timeZone: 'UTC'`: `new Date('YYYY-MM-DD')` je UTC ponoć, pa bi bez toga čitaoci u zapadnim vremenskim zonama videli prethodni dan.

---

## 7. Rutiranje (`App.tsx`)

Koristi `react-router-dom`:

| Putanja | Komponenta | Opis |
|---------|------------|------|
| `/` | `<Home />` | Početna — naslov sajta, kratak opis, 3 najnovija članka |
| `/blog` | `<BlogList />` | Lista svih članaka (kartice) |
| `/blog/:slug` | `<BlogPost />` | Pojedinačni članak |
| `/o-meni` | `<About />` | O meni: IT iskustvo, razredna nastava, o blogu, kontakt |
| `/igre` | `<Games />` | Igre za predškolce (sekcija 10.5) |
| `/igre/:gameId` | `<GamePlay />` | Jedna igra; nepoznat `gameId` → `<NotFound />` |
| `/igre/radni-listovi/:sheetId` | `<Worksheet />` | Radni list za štampu (`WORKSHEET_IDS`; ćirilica samo sr i bs) |
| `/radni-listovi/generator-matematika` | `<MathGenerator />` | Generator listića (en `math-generator`, de `mathe-generator`; `mathGeneratorSlug`) |
| `/radni-listovi/<tema>` | `<WorksheetCategoryPage />` | Tematska stranica (`WORKSHEET_CATEGORY_SLUGS`, npr. `bojanke-zivotinje`, `1-razred`; en `grade-1`, de `klasse-1`); 4. i 5. razred samo na sr, bs i hr |
| `/skole-u-svetu` | `<World />` | Razredna nastava u svetu (sekcija 10.7) |
| `/skole-u-svetu/:countryId` | `<Country />` | Jedna zemlja |
| `/roditelji` | `<Parents />` | Za roditelje (samo sr i bs; sekcija 10.14) |
| `/roditelji/pomoc-za-veceras` | `<ParentsTonight />` | Jedna tema za 10 minuta; `?tema=<slug>` bira temu |
| `/roditelji/:temaSlug` | `<ParentTopic />` | Jedno objašnjenje; nepoznat slug → `<NotFound />` |
| `/lektire` | `<Lektire />` | Lektire 1–5. razred (samo sr i bs: `/lektire`, `/bs/lektire`) |
| `/kontakt` | `<Contact />` | Kontakt forma (en `/en/contact`, de `/de/kontakt`); `?tema=<id>` bira temu |
| `/privatnost` | `<Privacy />` | Privatnost (en `/en/privacy`, de `/de/datenschutz`) |
| `/autorska-prava` | `<Copyright />` | Autorska prava i pravila korišćenja (en `/en/copyright`, de `/de/urheberrecht`) |
| `*` | `<NotFound />` | 404 stranica |

Sve rute su umotane u `<Layout />` koji koristi `<Outlet />` (unutar `ErrorBoundary` i `Suspense`). `Home`, `BlogList` i `NotFound` su u glavnom paketu; `BlogPost` (react-markdown), `About`, `Games`, `GamePlay` i `Worksheet` se učitavaju preko `React.lazy`.

### 7.1. Jezici

- `App.tsx` pravi isti skup ruta za svaki jezik iz `LOCALES`, umotan u `<LocaleProvider locale>`. Srpski nema prefiks (`/`, `/blog`, `/o-meni`); ostali imaju (`/en`, `/en/blog`, `/en/about`, `/hr/o-meni`, `/bs/o-meni`, `/de/ueber-mich`). Slug stranice „O meni“ je u `localeInfo[locale].aboutSlug`, a stranice igara u `localeInfo[locale].gamesSlug` (`igre`, en `games`, de `spiele`; `gameId` je isti na svim jezicima), a radnih listova u `worksheetSlug` (`radni-listovi`, en `worksheets`, de `arbeitsblaetter`), a Škola u svetu u `worldSlug` (`skole-u-svetu`, hr/bs `skole-u-svijetu`, en `schools-worldwide`, de `schulen-weltweit`).
- **Linkove nikad ne hardkoduj** (`'/blog'`) — koristi `paths` iz `useLocale()`: `paths.home`, `paths.blog`, `paths.post(slug)`, `paths.about`, `paths.games`, `paths.game(id)`, `paths.worksheet(id)`, `paths.world`, `paths.country(id)`.
- **Tekst interfejsa nikad ne hardkoduj** — koristi `t` iz `useLocale()`. Novi string dodaj u `locales/sr.ts`, a TypeScript će tražiti isti ključ u ostala četiri rečnika.
- **Tekst radnih listova nije u osnovnom rječniku.** `t` iz `useLocale()` je `CoreDictionary`; `t.games.worksheet.sheets/about/guides/categories` postoje samo u `useWorksheetLocale()`, koji koriste stranice listova. Tako ostale stranice ne preuzimaju taj tekst — ne uvoziti `worksheetTexts/` u zajedničke komponente.
- `LocaleProvider` postavlja `<html lang>` na BCP 47 tag jezika.
- `LanguageSwitcher` vodi na istu stranicu na drugom jeziku (`switchLocalePath`); ako članak nema prevod, vodi na listu članaka tog jezika.
- Varijante: srpski = **ijekavica** (dijete, mjesec, vrijeme, poslije, prije, vježba, uvijek; ali srpska leksika: sedmica, tačno, hiljada, uveče, juče) — važi za interfejs, članke, zemlje i sve radne listove; ekavicu ne koristiti nigdje; hrvatski = ijekavica i hrvatska leksika (tjedan, točno, učitelj); bosanski = ijekavica i bosanska leksika (sedmica, tačno, historija); njemački = „Sie“ forma.
- Ime sajta (`siteConfig.name`) se ne prevodi.
- Za sada nema automatskog preusmeravanja po jeziku browsera.

**Napomena za BlogPost:** ako slug ne postoji, prikaži `<NotFound />` ili poruku „Članak nije pronađen" sa linkom na `/blog`.

`ScrollToTop` je u istoj `Suspense` granici kao `Outlet`. Pri povratku kroz istoriju obnavlja poziciju i fokus na otvorenoj kartici. Nova stranica počinje na vrhu ili na traženom sidru. Promjene filtera zamjenjuju trenutni zapis u istoriji.

---

## 8. Dizajn sistem (Tailwind)

Dizajn prati lični sajt autora **https://markolosic.github.io** (njegovi `styles.css` i `blog/blog.css`). Tamna tema je podrazumevana; svetla se bira preklopnikom u headeru. Pri izmenama dizajna to je referenca.

### 8.1. Paleta boja (CSS promenljive u `index.css`)

Boje su CSS promenljive na `:root` (tamna) i `:root[data-theme='light']` (svetla), izložene Tailwindu kroz `@theme inline` kao `bg-bg`, `bg-surface`, `bg-surface-2`, `border-line`, `border-line-strong`, `text-ink`, `text-muted`, `text-accent`, `text-accent-ink`, `text-accent-2`. **Ne koristi fiksne Tailwind boje (`blue-900`, `gray-600`…)** — ne menjaju se sa temom.

| Uloga | Promenljiva | Tamna | Svetla |
|-------|-------------|-------|--------|
| Pozadina | `--bg` | `#07090d` | `#f6f7fb` |
| Površina (kartice) | `--surface` | `#0d1118` | `#ffffff` |
| Površina 2 (pločice, aktivni link) | `--surface-2` | `#131a25` | `#eef1f7` |
| Tekst | `--text` | `#e9edf4` | `#0e1420` |
| Tekst sekundarni | `--muted` | `#8f99ab` | `#566074` |
| Akcenat (zeleni) | `--accent` | `#34d399` | `#047857` |
| Akcenat 2 (indigo) | `--accent-2` | `#8b9bff` | `#4b57d6` |
| Granice | `--border` / `--border-strong` | bela 8% / 16% | tamna 9% / 20% |

Svetli akcenat je `#047857` (emerald-700), ne `#059669` kao na originalu — zbog kontrasta teksta ≥ 4.5:1.

### 8.2. Tipografija

- Google Fonts (link u `index.html`): **Space Grotesk** za naslove (`font-head`), **Inter** za tekst (`font-sans`), **JetBrains Mono** za meta podatke, bedževe i „eyebrow" oznake (`font-mono`).
- Naslovi: krupni, `tracking` negativan (`-0.03em`), `clamp()` veličine (`.page-title`, `.section-title`).
- Telo članka: 18px, `line-height: 1.75`.
- Eyebrow iznad naslova sekcije: `.eyebrow` (mono, uppercase, akcent), npr. „01 — Ko sam ja".

### 8.3. Raspored

- Kontejner: utility `wrap` = `width: min(1160px, 100% - 40px)`, centrirano.
- Članci: `max-w-[780px]`.
- Header je fiksiran (plutajuća „pilula"), pa stranice počinju sa `pt-[130px]` (hero `pt-[120px]`).
- Kartice: `.card` (radius 20px, 1px granica, `--surface`), razmak u mrežama `gap-[18px]`.

### 8.4. Breakpoint-i

- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px

Testirati na: 375px, 768px, 1024px, 1440px. (Headless Chrome ne ide ispod ~500px — za 375px renderuj stranicu u iframe-u te širine.)

### 8.5. Globalni stilovi (`index.css`)

- `@import "tailwindcss";`, tokeni teme (8.1), fontovi u `@theme`.
- Pozadina: `.bg-glow` u `Layout` (dva zamućena kruga + mreža 64px) — fiksno iza sadržaja.
- Komponentne klase: `.card`, `.eyebrow`, `.section-title`, `.page-title`, `.btn` + `.btn-primary`/`.btn-ghost`, `.icon-tile`, `.cat`, `.status-dot`, `.photo-ring`/`.photo`, `.float-chip`; utility `wrap`, `grad` (gradijent tekst), `focus-ring`.
- Linkovi nasleđuju boju (`color: inherit`); u članku su u akcentnoj boji, podvučeni.
- Tema se postavlja inline skriptom u `index.html` pre prvog iscrtavanja: sačuvana (`localStorage.theme`) → sistemska → tamna.
- `prefers-reduced-motion` gasi sve animacije.

### 8.6. Stilizovanje Markdown sadržaja

Klasa `.prose` je **sopstvena** (u `index.css`, prati `blog.css` sa originala) — `@tailwindcss/typography` se ne koristi (uklonjen). U `BlogPost.tsx`: `<article className="prose">`. Pokriva naslove, liste (marker u akcentu), citate, kod, slike, tabele, liste zadataka.

### 8.9. Animacije (uzor: techx.rs)

- Bez biblioteka (ne GSAP): CSS prelazi + `IntersectionObserver` + jedan zajednički `requestAnimationFrame` listener skrola (`useScrollFrame` u `src/lib/motion.ts`). Komponente su u `src/components/Motion.tsx`, stilovi u `index.css` (blok „Pokret“).
- Inline skripta u `index.html` dodaje `html.has-motion` samo ako nije uključeno „smanji pokrete“. **Skrivena početna stanja pišu se samo pod `html.has-motion`** — bez JS-a i uz smanjene pokrete sve je odmah vidljivo, a hookovi ne rade ništa.
- Efekti: `MaskWords` (riječi naslova izlaze iz maske; `trigger="mount"` za hero, inače pri ulasku u ekran), `Reveal` (izranja 40px), `WordLight` (riječi izjave se pale dok se skroluje), `CountUp` (broj na početku teksta broji od nule; čitač ekrana čita konačnu vrijednost), `Statue` (kamena skulptura iz `public/slike/statue/`: izroni iz tame pri ulasku u ekran + paralaksa pri skrolu), `StackCards` (sticky kartice: nova se ispravlja iz nagiba, prethodna se smanjuje i tamni), `FooterMark` (veliki potpis u podnožju, slovo po slovo + svjetlo). Hero ima statičnu sovu i sjaj (`hero-halo`), a meni u zaglavlju „rolanje“ teksta (`nav-roll`).
- Točkić i dodir obrađuje preglednik. Animacije pri pomjeranju koriste zajednički `useScrollFrame`.
- **Skulpture** (`public/slike/statue/<ime>-{800,1400}.webp`; sova u heroju, „stubovi“ uz izjavu, po jedna u svakoj kartici stubova): autorove AI slike (2048×1360, kamen na crnom), kojima je crna pozadina pretvorena u providnu, pa rade u obje teme bez `mix-blend-mode`. Maska = pozadina povezana sa ivicom slike (flood fill), pa tamne sjene unutar predmeta ostaju neprovidne: `magick in.jpg \( +clone -colorspace gray -threshold 2.5% -morphology Open Disk:4 -morphology Close Disk:4 -bordercolor black -border 1 -fill red -draw "color 0,0 floodfill" -shave 1x1 -fill black -opaque red -fill white +opaque black -morphology Erode Disk:2 -blur 0x2.4 \) -alpha off -compose copy_opacity -composite out.png`, pa `-resize 800x`/`1400x` u WebP (`-quality 82 -define webp:alpha-quality=90`). Nova skulptura: ime u `StatueName` (`Motion.tsx`). Ne koristiti tuđe slike (npr. sa techx.rs).
- Easing je `--ease-expo` (≈ GSAP expo.out). Stilovi se pri skrolu pišu direktno u `style`, bez React state-a.
- Animacije su za sada na početnoj, u zaglavlju i podnožju; ostale stranice mogu koristiti iste komponente.

### 8.7. Fokus stanja (a11y)

Globalno `:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }`; utility `focus-ring` daje isto na elementima koji to eksplicitno traže.

---

## 9. Komponente — detaljne specifikacije

### 9.1. `Layout.tsx`

- Struktura: `<Header />` + `<main><ErrorBoundary key={pathname}><Suspense><Outlet /></Suspense></ErrorBoundary></main>` + `<Footer />`.
- Greška pri iscrtavanju (ili neuspelo učitavanje chunk-a posle deploy-a) prikazuje `t.error` sa dugmetom „Osveži stranicu“ umesto belog ekrana.
- Neuspjelo učitavanje chunk-a (tab otvoren prije novog deploy-a traži fajl sa starim hash-om) prvo hvata `vite:preloadError` u `main.tsx` i jednom sam osvježi stranicu (zaštita od petlje: `sessionStorage`, 10 s); tek ako ni to ne pomogne, vidi se `t.error`.
- `<main>` ima `min-h-screen` da footer bude na dnu.
- Sadrži `<ScrollToTop />` i `<BackToTop />` (tekst `t.backToTop`).

### 9.2. `Header.tsx`

- Plutajuća pilula: `fixed top-3.5`, centrirana, `rounded-full`, poluprozirna `bg-surface/70` + `backdrop-blur`; posle skrola dobija jaču granicu i senku.
- Levo: znak (zeleni kvadrat sa ikonom sveske i olovke, `Icon name="logo"`; isti znak je u `favicon.svg` i zaglavlju priprema) + `siteConfig.name` (ime skriveno na < 340px, ostaje za čitače ekrana).
- Glavne veze vode na početnu, pripreme, listove, igre, roditelje (sr/bs) i blog. „Više“ sadrži alate i dodatne stranice. Pretraga vodi na `#pretraga` na početnoj izabranog jezika. Zaglavlje statičke biblioteke održava se u `pripreme/index.html`, `stil.css` i `zaglavlje.js`.
- Meni sa svim stavkama se vidi od 1160px (`--breakpoint-nav` u `index.css`, isti prag u `pripreme/stil.css`); ispod toga je hamburger. Nova ili duža stavka → provjeri širinu na svih pet jezika. Ispod 380px ime je sitnije, a ispod 340px ostaje samo znak.

### 9.3. `Footer.tsx`

- Copyright: `© {new Date().getFullYear()} {siteConfig.name}. {t.footer.rights}`.
- Autor: `{t.footer.author}: {siteConfig.author.name}`.
- Linkovi: O meni, Kontakt (`paths.contact`, ne mailto), Autorska prava (`paths.copyright`), GitHub i LinkedIn (iz `siteConfig.social`, samo neprazni), RSS (`<jezik>/rss.xml`, samo ako jezik ima članke).

### 9.4. `PostCard.tsx`

Props:

```typescript
interface PostCardProps {
  post: PostMeta;
}
```

Struktura:
- `<Link to={paths.post(post.slug)} className="card …">` kao wrapper.
- Gore: `<CategoryBadge />` + `<time>` (`formatDate(post.date, locale)`).
- Naslov `<h3>` (`font-head`), excerpt (`text-muted`).
- Dole: „Pročitaj više →“ levo, `t.blog.readingTime(post.readingMinutes)` desno.

### 9.5. `CategoryBadge.tsx`

Props:

```typescript
interface CategoryBadgeProps {
  category: Category;
}
```

- Klasa `.cat` (mono, pilula, providna pozadina i granica iz boje `--c`); boja po kategoriji preko `[--c:…]`:

| Kategorija | Boja |
|------------|------|
| AI alati u nastavi | `--accent-2` (indigo) |
| Etika i AI | `--cat-purple` |
| Metode rada | `--cat-blue` |
| Radionice | `--cat-pink` |
| Za roditelje | `--cat-orange` |
| Primjeri iz svijeta | `--cat-teal` |
| Iskustva iz prakse | `--accent` (zelena) |
| Vijesti | `--cat-amber` |
| Resursi | `--muted` |

### 9.6. `EmptyState.tsx`

Props:

```typescript
interface EmptyStateProps {
  title: string;
  message: string;
  actionLabel?: string;
  actionTo?: string;
  headingLevel?: 1 | 2 | 3; // podrazumevano 2; 1 kada je EmptyState jedini sadržaj stranice
}
```

- Prikazuje se kada nema članaka (npr. prazan `src/content/posts/`).
- Centrirano, sa ikonom (opciono), naslovom, porukom i opcionim linkom.

### 9.7. `ScrollToTop.tsx`

- `useEffect` na `useLocation().pathname` → `window.scrollTo({ top: 0, behavior: 'instant' })`.
- Ne renderuje ništa (`return null`).

---

## 10. Stranice — detaljne specifikacije

### 10.1. `Home.tsx`

- Uvod sadrži naslov, sovu, pretragu i dva ulaza za učitelje i roditelje. Slijede alati, brojke, predstavljanje portala, razredi, koraci i najnoviji članci.
- `SiteSearch.tsx` učitava `/pretraga/<jezik>.json` tek nakon upita ili izbora filtera. Za sr, bs i hr učitava i zajednički indeks `/pretraga/pripreme.json`. Indekse generiše `vite.config.ts` iz podataka za stranice i pripreme. `src/lib/catalog.ts` obrađuje upit, oznake programa i razreda te grupiše rezultate. Dugme za filtere prikazuje broj aktivnih izbora, a Escape zatvara filtere i vraća fokus na dugme. Parametri `trazi`, `razred`, `predmet`, `sistem` i `vise` čuvaju izbor u adresi.
- Na početnoj se razred bira u filterima pretrage. Sajt ne pamti izbor razreda niti vodi spisak nedavno otvorenih materijala. Pri učitavanju aplikacije ili biblioteke brišu se stari zapisi `dnevnik_razred` i `dnevnik_nedavno_*`.

### 10.2. `BlogList.tsx`

- Naslov: „Blog" ili „Svi članci".
- Lista svih članaka preko `getAllPosts()`.
- Svaki članak u `<PostCard />`.
- Ako nema članaka: `<EmptyState />`.
- Pretraga (`SearchInput`, `?trazi=`) po naslovu, opisu i kategoriji, bez obzira na dijakritike i pismo (`lib/search.ts`). Stanje pretrage i filtera u adresi vodi `useUrlFilters` — isti hook koristi i katalog listova.
- Filter po kategoriji: pilule-linkovi („Sve“ + `getAllCategories`) u `<nav aria-label={t.blog.filterLabel}>`, stanje u URL-u `?kategorija=<CATEGORY_SLUGS>`; aktivni ima `aria-current="page"`. Prikazuje se samo ako postoje bar 2 kategorije.

### 10.3. `BlogPost.tsx`

- Uzmi `slug` iz `useParams()`.
- `getPostBySlug(slug)` — ako `null`, prikaži poruku „Članak nije pronađen" + link na `/blog`.
- Header članka: kategorija (bedž), datum, vreme čitanja, naslov, excerpt — odmah (iz `getPostBySlug`).
- Sadržaj: `loadPostContent()` u `useEffect`, pa `<ReactMarkdown remarkPlugins={[remarkGfm]} components={…}>` unutar `<article className="prose">`. Slike idu kroz `postImageProps` (WebP u dvije širine, upisane dimenzije da tekst ne skače); prva slika se učitava odmah, ostale sa `loading="lazy"`. Isto važi za statični HTML.
- Iznad teksta `<TableOfContents />` (iz `extractHeadings(markdown)`). Naslovi `##`/`###` dobijaju `id` (slug bez dijakritika, duplikati `-2`) i sidro `#`; komponenta naslova nalazi svoj id po broju linije (`node.position.start.line`). Pri učitavanju sa `#sekcija` u URL-u stranica skroluje na nju kada stigne tekst.
- Blokovi koda (`pre`) idu kroz `<CodeBlock />` sa dugmetom „Kopiraj“ (npr. promptovi).
- **Autor (signal povjerenja za pretraživače):** ispod excerpta potpis — fotografija, `t.blog.byline` + ime (link na „O meni“, `rel="author"`) i `t.author.role`; posle teksta okvir „O autoru“ (`t.blog.aboutAuthor`, `t.blog.authorBio`, link na „O meni“ i profili iz `siteConfig.social` sa `rel="me"`). Isto je i u statičnom HTML-u (`prerender`), uz `<meta name="author">`. Kad se mijenja tekst o autoru, mijenja se i `authorBio` u svih pet rječnika.
- Posle teksta `<ShareButtons />` — obični linkovi, bez skripti trećih strana i praćenja.
- Link „← Nazad na blog" na dnu, pa sekcija „Još sa bloga“ (`getRelatedPosts(post, 3)` u `<PostCard />`).

### 10.4. `About.tsx`

- Naslov: „O meni".
- `author.intro`, zatim sekcija za svaku stavku `author.background`.
- „O blogu" sa listom `siteConfig.topics`.
- Kontakt (email iz `siteConfig.author.email`).
- Svi tekstovi o autoru su u `src/config/site.ts` (označeno `KORISNIK:`), ne u komponentama.

### 10.5. `Games.tsx` i `GamePlay.tsx` — igre za predškolce

- Dvanaest kratkih interaktivnih igara za uzrast 3–6 (fina motorika, oko–ruka, logika, pamćenje, brojanje): baloni, razvrstavanje boja, oblici, praćenje staze, spajanje tačaka, lavirint, parovi, nizovi, brojanje, od malog do velikog, bojanje, slova.
- Igra je komponenta sa `GameProps` (`onWin`); runde vodi sama, `GamePlay` prikazuje ekran pobede („Igraj ponovo“ = remount preko `key`, „Sledeća“ = sledeći `GAME_IDS`).
- Nova igra: promijeni broj igara u `games.intro` u svih pet rječnika (na početnoj se brojevi igara i listova računaju sami), dodaj id u `GAME_IDS`, komponentu u `registry.ts` i tekst (`title`, `short`, `howTo`) u `t.games.list` u svih pet rečnika.
- Pravila: velike mete (dečji prst), greška samo „odmahne“ (`useShake`), bez tajmera i kazni. Prevlačenje ide kroz `useDragDrop` — radi i „dodirni predmet, pa dodirni cilj“ i tastatura. Boje igračaka (`toyHex`) su sadržaj i ne menjaju se sa temom.
- Bez zvuka, reklama i praćenja. Animacije poštuju `prefers-reduced-motion`.
- Radni listovi (`WORKSHEET_IDS`, 21): list sa istim id kao igra je njena papirna verzija (`trace`, `dots`, `maze`, `shapes`, `colors`, `count`, `pattern`, `sizes`; `GamePlay` linkuje na njih preko `hasWorksheet`); `trace`/`dots`/`maze` dele data sa igrom (`PATHS`, `FIGURES`, `MAZES`). `numbers`, `latin`, `cyrillic` su listovi za pisanje (`WritingRow`: crni uzorak, sive kopije za precrtavanje, linije). Ostali listovi su jedan SVG širine 600 i visine ≤ 660 (`Page`), sa fiksnim (ne nasumičnim) rasporedom da se isto štampaju. Na stranici igara su grupisani po `WORKSHEET_GROUPS` (naslovi u `t.games.worksheet.groups`). `WORKSHEET_LOCALES` ograničava list na jezike (ćirilica: sr, bs); abeceda za `latin` je u `t.games.worksheet.alphabet` (en/de imaju svoju), a list `colors` koristi `t.games.colorNames`. Novi list: id u `WORKSHEET_IDS` i u jednu grupu, komponenta u `worksheets` (`worksheets.tsx`), `title`/`text` u svih pet rečnika.
- Grupa `time` (Spoznaja vremena: `timeSequence`, `timeDayParts`, `timeRoutine`, `timeClock`, `timeWeek`, `timeYear`) i smislene bojanke (`coloringHandWash`, `coloringTraffic`, `coloringFood`, `coloringRecycle`, `coloringFeelings`) crtaju se u kodu (`worksheets.tsx`); isto važi za vežbe uz te lekcije (`timeClockRead`, `timeClockMath`, `timeDaysOrder`, `timeCalendar`) i matematiku sa mnogo zadataka (`mathAdd10`…`mathDivide` po 2 × 48 zadataka iz generatora sa fiksnim semenom — `DRILL_SETS`, da se štampa uvek isto; `mathHouses`, `mathPyramids`, `mathNumberLine`, `mathWordProblems` sa tekstom zadataka u `labels.wordProblems`). Pitanja u `labels.calendarTasks` važe za kalendar od 30 dana koji počinje u sredu (`CALENDAR_START`); natpisi na njima (dani, meseci, delovi dana, osećanja…) su u `t.games.worksheet.labels` i stižu kroz `SheetContext.labels` — imena dana i mjeseci su u rečnicima (ne iz `Intl`), da svaki jezik ima tačno svoje oblike (npr. hr: siječanj).
- **Listovi po predmetima** (`src/games/subjects/`, 484 lista, od toga 92 za Fizičko i zdravstveno vaspitanje u `sport.tsx`, 87 za Muzičku kulturu u `musicLab.tsx`, 88 za Likovnu kulturu u `artStudio.tsx`, 35 za Digitalni svijet u `digital.tsx`, 44 za Moju okolinu i Prirodu i društvo u `worldPractice.tsx`, 23 za maternji jezik u `languagePractice.tsx`, 24 za matematiku u `mathEarly.tsx`, `mathPractice.tsx` i `mathExtraGeometry.tsx`, 13 za računanje do 1000, geometriju i mjere u `mathThousand.tsx`, po 10 za matematiku, srpski, likovno, muzičko i svijet oko nas, 13 za 4. i 5. razred u `grades45.tsx` i 15 za česte časove maternjeg jezika u `languageLessons.tsx`; priče i pjesma na njima su naš tekst, a pisana slova nemaju uzorak jer nema školskog pisanog fonta): matematika je u grupi `math`, ostali u grupama `language`, `art`, `music`, `sport`, `digital` i `world`. Postoje **na sr, bs i hr** (`WORKSHEET_LOCALES`). Tekst u crtežima piše se na srpskom, a na hrvatski ga pri iscrtavanju prevodi `SheetTranslationContext` u `Txt`, po tabeli `src/i18n/subjectText/hr.ts` (ključ = tačan tekst sa crteža; pri izmjeni teksta mijenja se i ključ — `provjeri:rjesenja` javlja ključ kojeg više nema). Listovi iz jezika imaju dvije strane, latinicu i ćirilicu (`toCyrillic`) — ćirilični tekst je širi, pa provjeri da ne izlazi iz okvira. Naslov i uputstvo su u `src/i18n/subjectSheets.ts` i `subjectSheetsHr.ts`, a ne u rječnicima. Novi takav list: komponenta u `subjects/<predmet>.tsx`, id u `ids.ts` (spisak, jezici, grupa), razredi u `categories.ts`, naslov, „O ovom listu“ i proširen tekst (sr, bs, hr), prevod crteža (`subjectText/hr.ts`), pa `npm run generisi:og` (kartica prikazuje sam list).
- **Fizičko i zdravstveno vaspitanje** ima 92 lista uz 140 priprema. `SPORT_GRADES` bilježi stvarni razred, a `SPORTSKE_TEME` u `plugins/vezeListova.ts` puni naslov pripreme. U pripremama se predmet vodi kao „Tjelesni i zdravstveni odgoj“. Katalog i pretraga koriste istu oblast `sport`. Tekstovi i smjernice su u `src/i18n/sportTexts.ts`. Crteži iz `src/games/subjects/sport.tsx` služe za rad na papiru. Provjeri veze naredbom `npm run provjeri:rjesenja`.
- **Muzička kultura** ima 87 novih listova za 138 priprema. `MUSIC_LAB_GRADES` bilježi razred, a `MUZICKE_TEME` u `plugins/vezeListova.ts` puni naslov pripreme. Pri promjeni naslova provjeri vezu naredbom `npm run provjeri:rjesenja`. Tekstovi i smjernice su u `src/i18n/musicLabTexts.ts`. Listovi koriste notne znakove iz `music.tsx`. Za slušanje i pjevanje učitelj bira primjer iz pripreme.
- **Likovna kultura** ima 88 predložaka uz 142 pripreme. `ART_STUDIO_GRADES` bilježi stvarni razred, a `LIKOVNE_TEME` u `plugins/vezeListova.ts` početak naslova časa. Isti naslov u istom razredu koristi jedan predložak za oba programa. `src/i18n/artStudioTexts.ts` daje lokalizovane zadatke, primjere, kriterije i oznake za štampu smjernica. `src/games/subjects/artStudio.tsx` sadrži crteže. `npm run provjeri:rjesenja` provjerava da svaka tema ima svoj predložak u odgovarajućem razredu.
- **Digitalni svijet** ima grupu `digital` u katalogu i pretrazi. `DIGITAL_GRADES` i `DIGITAL_IDS` određuju uzrast i redoslijed listova. Vodiči su u `src/i18n/digitalTexts.ts`, a hrvatski prevod crteža i rješenja u `subjectText/hr.ts`. Digitalni svijet i Moja okolina dijele predloške iz `activityParts.tsx`. Test `npm run provjeri:rjesenja` prati veze sa svih 39 priprema, kategorije po razredu i putanje kroz lavirinte na tri jezika.
- **Moja okolina i Priroda i društvo** koriste `WORLD_GRADES` i `WORLD_PRACTICE_IDS` u `ids.ts`. Vodiči i uputstva su u `src/i18n/worldPracticeTexts.ts`, a prevod zadataka na hrvatski u `subjectText/hr.ts`. Provjera veza i rješenja za oba programa dio je naredbe `npm run provjeri:rjesenja`. Zajednički `SheetFooter` u `MaterialCredit.tsx` čuva potpis i napomenu o autorskim pravima na svakoj stranici zadataka i rješenja. `npm run provjeri:interfejs` provjerava i zaglavlje te QR kod učeničkih listova pri štampi.
- **Jezičke vježbe** u `src/games/subjects/languagePractice.tsx` koriste `LANGUAGE_GRADES` u `ids.ts` za uzrast i kategorije. Uputstva i vodiči su u `src/i18n/languagePracticeTexts.ts`, a hrvatski prevod zadataka u `subjectText/hr.ts`. Vježbe imaju latinicu i ćirilicu na sr i bs te latinicu na hr. `npm run provjeri:rjesenja` prati veze svih priprema iz maternjeg jezika, preslovljavanje i grupe odgovora. Uz otvoreno pitanje može stajati primjer ili kriterij za provjeru.
- **Provjera štampe** nakon builda. `npm run provjeri:stampu` provjerava januarske dopune na tri jezika u Chromiumu. Za pojedine listove koristi npr. `npm run provjeri:stampu -- testMathRS2 testMathRS4`.
- **Matematika do 1000** koristi identifikatore `THOUSAND_IDS` u `src/games/ids.ts`. Crteži i rješenja nastaju iz istih odjeljaka u `src/games/subjects/mathThousand.tsx`. Naslovi, uputstva i vodiči su u `src/i18n/mathThousandTexts.ts`, a prevod teksta unutar crteža u `src/i18n/subjectText/hr.ts`. Veze u `plugins/vezeListova.ts` koriste `razredBanke` za premještene časove. `npm run provjeri:rjesenja` provjerava ima li svaka priprema iz matematike u RS i FBiH tematski list s rješenjima. Dodatni listovi koriste `PRACTICE_IDS` i `src/i18n/mathPracticeTexts.ts`. Zajednički raspored zadataka i odvojenog ključa je u `practiceParts.tsx`.
- **Proširen tekst lista** (`src/i18n/worksheetGuides/<jezik>.ts`, kroz `t.games.worksheet.guides`): za najvažnije listove `learn` (šta dijete uči), `classroom` (kako na času), `talk` (pitanja za razgovor), `links` (predmet i razred), `related` (id-jevi srodnih listova — stranica sama ispisuje njihove naslove kao linkove, pa se imena listova ne pišu rukom u tekst) i opciono `imageAlt` (opis prave ilustracije; bez njega alt = naslov + uzrast). Zajedno sa „O ovom listu“ 150–300 riječi. Piše se **samo o onome što je stvarno na listu**. Prikazuje se ispod listova (da h1 ostane prvi naslov), ne štampa se, i ide u statični HTML. Svi listovi imaju proširen tekst na svim jezicima na kojima postoje: sr i bs (622), hr (619; bez vježbanke i oba priručnika za pisanje), en i de (118). **Novi list → dodaj i njegov proširen tekst** na svakom od tih jezika. List dostupan samo na nekim jezicima (npr. `homeWorkbookMath2`) ne smije se pominjati u tekstu jezika na kojem ne postoji.
- **Prevod testova, dijela matematike i slikovnih bojanki** (`treeSheets` u `worksheets.tsx`): tekst je upisan u JSX na srpskom, a `translateTree` ga za hr, en i de mijenja po tabeli `src/i18n/subjectText/<jezik>.ts` (hr testovi su u `hrTests.ts`). Ključ je tačan tekst sa lista, sa jednim `_` umjesto linije i `[ ]` umjesto praznog polja; u istoj tabeli je i prevod rješenja. Zadaci iz jezika na en i de nisu doslovan prevod, nego isti tip zadatka u toj gramatici. Komponente ovih listova **ne smiju koristiti hookove**. `provjeri:rjesenja` javlja neprevedeno i zastarjele ključeve.
- **Računski znaci:** množenje je „·“, dijeljenje „:“; na engleskom ih `englishSigns` mijenja u „×“ i „÷“. „×“ se inače piše samo u dimenzijama.
- **Natpisi na ilustracijama:** ne na stranom jeziku. Dvije slike sa srpskim natpisom imaju verziju `-prazno.jpg` za en i de (`blankSigns`).
- **Katalog listova** (`WorksheetsPage`): pretraga (naslov, uputstvo, „O ovom listu“, grupa, predmet; prvo pogoci u naslovu), filter po razredu i po oblasti. Na telefonu su razredi dugmad, a oblasti su u padajućoj listi. Izbor je u adresi (`?trazi=`, `?razred=`, `?oblast=`). Razred se čita iz `age` u „O ovom listu“ (`levelsOf`), pa uzrast piši kao „2–4. razred“ ili „4–7 godina“ (en „Grades 2–4“, de „2.–4. Klasse“), isto na svim jezicima. Kartica prikazuje sličicu pravog lista: **posle novog ili izmijenjenog crteža pokreni `npm run generisi:slicice`** (za izmijenjen list `-- <id>`); build pada ako sličica nedostaje.
- **Rješenja uz listove** (`src/games/answers/`, `answersFor(id, ws)`): grupe po zadatku, sa istim brojem kolona kao na listu (`cols`). Što se može, računa se iz istih podataka iz kojih se crta list (zato su te konstante izvezene iz `worksheets.tsx` i `subjects/`); testovi i tekst upisan u crtež imaju ručno pisana rješenja, pa se pri izmjeni zadatka mijenja i rješenje. Prikazuju se ispod lista, zatvorena (`<details>`) da ih dijete ne vidi odmah, i nikad se ne štampaju uz list: dugme „Štampaj rješenja“ štampa samo stranu sa rješenjima (mora stati na jedan A4). Ulaze i u statični HTML i u otisak za `lastmod`. Bojanke, crtanje, pisanje slova i slobodni zadaci nemaju rješenja; paket ih skuplja iz svojih listova, a vježbanka ima svoju stranu. **Novi ili izmijenjen list sa zadacima → dodaj rješenja i pokreni `npm run provjeri:rjesenja`.**
- **Tematske stranice** (`src/games/categories.ts`): `WORKSHEET_CATEGORIES` (životinje, godišnja doba, predškolci i razredi od 1. do 5.; list može biti u više tema), slugovi po jeziku u `WORKSHEET_CATEGORY_SLUGS` (sa crticom, pa se ne poklapaju sa camelCase id-jevima listova; u `App.tsx` statične rute imaju prednost nad `:sheetId`). Naslov, meta opis i uvodni pasusi su u `src/i18n/worksheetCategories/<jezik>.ts`. **4. i 5. razred postoje samo na sr, bs i hr** (`CATEGORY_LOCALES`), jer na en i de ima svega nekoliko listova za taj uzrast; zato teme jezika uvijek uzimaj kroz `categoriesFor(locale)`, a tekst kroz `categoryText()`. Izbor jezika sa teme koje na drugom jeziku nema vodi na katalog listova. Uvod ne smije pominjati list kojeg na tom jeziku nema. Nova tema: id + spisak u `WORKSHEET_CATEGORIES`, slug u svih 5 jezika, tekst na svim jezicima na kojima tema postoji — sitemap, hreflang, statični HTML, JSON-LD (`CollectionPage`) i breadcrumb nastaju sami iz `pageGroups()`.
- **Pravila za testove i zadatke:** opis (uputstvo, „O ovom listu“, prošireni tekst) navodi samo teme koje su na listu; rješenje se ne smije vidjeti u zadatku (parovi za spajanje su izmiješani, dat je najviše jedan primjer); ime i datum su samo u zaglavlju lista, ne i u `TestFrame`; decimalni brojevi se pišu zarezom, a tačka odvaja hiljade.
- Grupa `books` („Priručnici i vježbanke“) je prva na stranici radnih listova i drži izdanja od više strana (vježbanka i priručnik); nova takva izdanja idu u nju, a ne u tematske grupe.
- **Paketi** (`packs.tsx`, `WORKSHEET_PACKS`): izdanje složeno od prve strane postojećih listova, jedan list = jedan dan. `Worksheet.tsx` daje svakoj takvoj strani zaglavlje njenog lista (naslov, uputstvo, eyebrow „Dan N“), pa staje na A4 isto kao sam list. Vlastite strane paketa: prva (plan) ide na početak, ostale (diploma) na kraj. U paket idu samo listovi od jedne strane koji postoje na svim jezicima paketa. „Paket za zimski raspust“ (`winterBreakPack`) = plan + 12 dana + diploma; tekst je u `t.games.worksheet.labels.winterPack`.
- **Bojanka „Divlje životinje“** (`coloringWildAnimals`, `wildAnimals.tsx`, grupa `books`): naslovna strana, 12 životinja (svaka: scena + životinja + ime u slovima za bojenje + zanimljivost ispod) i strana za crtanje. Crteži su naši (SVG u kodu) — **ne precrtavati tuđe bojanke**. Bez vodenog žiga (autor ga ne želi); u donjem desnom uglu svake slike je mali potpis. Imena i zanimljivosti su u `t.games.worksheet.labels.wildAnimals`. Nova životinja: id u `WILD_ANIMALS`, komponenta u `ANIMALS`, scena u `SCENES`, tekst u svih pet rječnika.
- **Bojanke od autorovih ilustracija** (`imageColoringBooks.tsx`, grupa `books`): „Šumske životinje“ (`coloringForestAnimals`, `public/slike/bojanke/sumske-zivotinje/`) „Štenci“ (`coloringPuppies`, `public/slike/bojanke/stenci/`) „Zečići“ (`coloringBunnies`, `public/slike/bojanke/zecici/`), „Auta“ (`coloringCars`, `auta/`), „Voće i povrće“ (`coloringFruitVeg`, `voce-i-povrce/`), „Lišće“ (`coloringLeaves`, `lisce/`) „Brojevi“ (`coloringNumbers`, `brojevi/`, 0–9 + naslovni crtež = 11 strana) i bojanke od 7 strana (`coloringBasketball` `kosarka/`, `coloringSummerDays` `ljeto/` — `coloringSummer` je stara SVG bojanka, `coloringFamily` `porodica/`, `coloringFathersDay` `dan-oceva/`, `coloringEarth` `planeta-zemlja/`, `coloringBicycle` `bicikl/`, `coloringWeather` `vrijeme/`, `coloringManners` `lijepo-ponasanje/`, `coloringTools` `alati/`, `coloringFlowers` `cvijece/`, `coloringInsects` `insekti/`, `coloringPizza` `pica/`); slike `NN-ime.jpg` (896×1200, sivo, izvučene iz autorovog PDF-a sa `pdfimages -png`; crtež drugačijeg formata se ne kroji, nego smanji u gornjih 896×1160 i dopuni bijelim: `magick in.png -colorspace Gray -resize 896x1160 -background white -gravity center -extent 896x1160 -gravity north -extent 896x1200 …`, da potpis ne pređe preko okvira crteža). U slike ide i crtež sa naslovne strane PDF-a, a obojene korice i zadnja strana PDF-a ne. Bez vodenog žiga (autor ga ne želi); mali potpis „© Marko Lošić · www.učiteljskidnevnik.online“ u donjem desnom uglu je **upisan u sliku** ImageMagickom (`magick … -gravity southeast -annotate +40+16 …`, font Noto Sans; kod novih bojanki `-pointsize 16 -fill '#555555' -annotate +40+12`). Nova slika ide kroz isti postupak. Tekst ispod slike je u `t.games.worksheet.labels.forestAnimals` (ime + zanimljivost) i `labels.puppies` / `bunnies` / `cars` / `fruitVeg` / `leaves` / `numbers` (naslov + pitanje za razgovor). Brojevi za hitne slučajeve u tekstu su po zemlji jezika (sr/bs: 122/123, hr: 192/193, de: 110/112, en bez broja). Nova bojanka ide kroz `pagesFrom(folder, FILES, labels.x)` (redoslijed strana = redoslijed ključeva u `FILES`). U novijim PDF-ovima `pdfimages` izvuče i dvije sive slike sjenke kartica (prva i posljednja, 300 ppi) — one se preskaču. Nova bojanka: folder sa slikama, niz id-jeva i fajlova + funkcija `*Pages` u `imageColoringBooks.tsx`, id u `WORKSHEET_IDS` i grupi `books`, tekst u svih pet rječnika, opis u `worksheetAbout`, sličica (jpg) u `thumbnails.ts`.
- **QR kod u zaglavlju svake strane** (`.sheet-qr`, desno od naslova): vodi na adresu tog lista (`siteConfig.url` + `paths.worksheet(id)`), tekst ispod je `t.games.worksheet.qr`. Na ekranu < 640px se ne prikazuje. Pri izmjeni zaglavlja provjeri da nijedan list nije dobio stranu više (uporedi broj strana PDF-a prije i poslije).
- Vježbanka `homeWorkbookMath2` (`workbook.tsx`, samo sr i bs jer je novac u KM): plan vježbanja, 12 dana po jedna strana sa likom Njuška, koker španijela (SVG `Njusko`), Veliki izazov, diploma i rješenja za roditelje. Brojevi u zadacima su u nizovima na vrhu fajla, a rješenja se iz njih računaju — pri izmjeni zadatka mijenja se samo niz.
- Priručnik „Kako nastaje priča“ (`writingHandbookLatin` / `writingHandbookCyrillic`, `writingHandbook.tsx`, sr i bs): uvod sa mapom, 12 tema (pravilo pisaca, primjer „Iz radionice“, preporuka „Pročitaj“, vježbe), plan priče i strana za pisanje sa listom za provjeru. Tekst se piše latinicom, a ćirilična verzija nastaje funkcijom `toCyrillic`. Primjeri su naš tekst — ne prepisivati odlomke iz knjiga zaštićenih autorskim pravom, nego knjigu samo preporučiti.
- Svaki list vraća niz strana; `Worksheet.tsx` svaku umotava u `.sheet` (A4, uvek beo papir sa fiksnim bojama) sa zaglavljem i prelomom strane. Pri štampi se header, footer i pozadina sakrivaju (`print:hidden`). Na dnu svake strane je autorski potpis (`.sheet-footer`: „© godina Marko Lošić · www.učiteljskidnevnik.online“ + `t.games.worksheet.copyright`), u donjoj margini lista — sadržaj strane ne smije ući u donjih 14 mm. **Svaka strana mora stati na jedan A4** — proveri sa `chromium --headless --no-pdf-header-footer --print-to-pdf`. Naslov i uputstvo su u `t.games.worksheet.sheets`. Opis „O ovom listu“ za roditelje i učitelje (uzrast + 2–3 rečenice, ne štampa se, koristi se i kao meta opis) je u `src/i18n/worksheetAbout/<jezik>.ts` i stiže kroz `t.games.worksheet.about`; jezik bez opisa ima `about: {}` i prikazuje samo uputstvo. Novi list → dodaj i njegov opis.

### 10.7. `World.tsx` i `Country.tsx` — Škole u svetu

- Ugao: **razredna nastava** (prvi razredi), ne celo školstvo. BiH je referentna tačka (`reference: true`, ide prva i istaknuta je u tabeli).
- Zemlja je `.md` u `src/content/countries/<jezik>/<id>.md`; prevod = isto ime fajla. Plugin `markdown-posts` po putanji (`/content/countries/`) poziva `validateCountry` umesto `validateFrontmatter` — neispravna zemlja obara build. `src/lib/countryFrontmatter.ts` i `src/types/country.ts` su u `tsconfig.node.json`.
- Frontmatter: `name`, `code` (ISO, npr. `FI`), `excerpt` (80–200), `checked` (datum provere podataka, pod navodnicima), `reference` (opciono), `keyIdea`, `facts` (tačno ključevi iz `COUNTRY_FACTS`: `schoolStart`, `compulsory`, `tracking`, `primaryTeacher`, `teacherEducation`, `grading`, `testing`; svaki ≤ 240 karaktera), `results` (brojevi: `pisa: { year, math, reading, science }`, `timss: { year, math, science }`, `pirls: { year, reading }` — izostavljen blok = zemlja nije učestvovala), `resultsNote` (opciono), `sources` (bar jedan `{ title, url }`, `https://`). Telo: tekst sa `##` sekcijama, završava sa „Šta bismo mogli preuzeti“.
- Prosek OECD-a za PISA je konstanta `PISA_OECD_AVERAGE` u `src/lib/countries.ts` — ažuriraj je sa novim PISA ciklusom (i `year` u zemljama). TIMSS/PIRLS nemaju prosek OECD-a (centralna tačka skale 500).
- Zaključci ispod tabela: `src/content/world/<jezik>/zakljucci.md` (bez frontmattera, `##` naslovi); učitava ih `loadWorldSummary`.
- **Svaka činjenica mora imati izvor** (Eurydice, OECD, ministarstvo). Kad nisi siguran, formuliši oprezno („pravila se razlikuju po entitetima“) umesto da izmišljaš broj. Ne tvrditi da autor trenutno predaje.
- Pregled: kartice + tabela za poređenje (`COUNTRY_FACTS` × zemlje, prva kolona lepljiva, vodoravni skrol) + `<ResultsTable />` (redosled po PISA matematici; stariji ciklus = siva vrednost sa godinom) + zaključci. Zemlja: ključna ideja, kartice činjenica, rezultati, tekst, izvori, `<ShareButtons />`, ostale zemlje.
- Jezik bez zemalja: stranica prikazuje `EmptyState` sa linkom na srpsku verziju (`noindex`), link nije u headeru/footeru, a stranica nije u sitemap-u. Link je u headeru (na < 1160px u hamburger meniju) i u footeru.
- Nova činjenica: ključ u `COUNTRY_FACTS` + oznaka u `t.world.facts` (svih pet rečnika) + vrednost u svakoj zemlji.

### 10.8. Pripreme (`pripreme/`) — zadaci za 3 nivoa

- Zaglavlje priprema (`index.html`, `admin.html`, stil u `stil.css`, meni na telefonu u `zaglavlje.js`) je kopija zaglavlja sajta (`Header.tsx`): iste stavke, isti nazivi i iste boje. **Kad se mijenja meni sajta, mijenja se i ovdje.** Alati priprema (LAT/ĆIR, Generator) su u traci ispod zaglavlja, ne u meniju.
- Biblioteka dnevnih priprema je statična aplikacija u `pripreme/` (`podaci.js` = 1.626 priprema, `app.js` = prikaz); Vite je kopira u `dist/`. Adresa biblioteke je `/pripreme` (ne `/pripreme/index.html`, to preusmjerava `vercel.json`); putanje u njenim HTML fajlovima su apsolutne (`/pripreme/stil.css`), da rade i bez kose crte na kraju.
- **Radnje na stranici pripreme** (`/pripreme/<slug>`, `pripreme/stranica.js`): Kopiraj, Word, Odštampaj i „Više“ rade na samoj stranici. `app.js` i banka zadataka učitavaju se tek kad zatrebaju (`<template id="skriptePripreme">`, da build označi verziju), a koriste se preko `window.AlatiPripreme`. Isti raspored je u prozoru biblioteke; na telefonu su vidljiva samo četiri dugmeta. Nova radnja ide u „Više“, na oba mjesta.
- **Kantonalni programi** u `plugins/kantoni.ts` povezuju teme po ID-u i razredu s izvorom. Opšta zbirka ostaje dostupna bez parametra `kanton`. Kopirani link prenosi izabrani kanton. „Moja priprema“ čuva oznaku programa u polju `program` i pri izboru drugog časa koristi njegov raspored. Pri otvaranju starog nacrta prepoznaje i naziv iz polja `kanton`. Nakon dopune pokreni `npm run izvezi:pripreme` da se osvježe obje tabele. Detalji su u `docs/plan/faza-2-fbih.md`.
- **Preslovljavanje priprema** koristi `preslovi(tekst, jedinica)` iz `pripreme/app.js`. Za sadržaj časa proslijedi jedinicu da se u prikazu i izvozu očuvaju rimske oznake i primjeri latiničnih slova. Regresijske provjere su u `npm run provjeri:interfejs`.
- **Program (RS/FBiH) se pamti** u `localStorage.pripreme_program`. Linkovi iz razreda i predmeta nose `?razred=&predmet=<slug predmeta>&sistem=` (`bibliotekaPutanja`).
- **Moja priprema** (`/pripreme/moja-priprema`, HTML u `pripremeStranice.ts`, logika u `moja-priprema.js`): obrazac za učitelje, od nule ili od gotove pripreme (`?od=<slug>`). Tekst ostaje samo na uređaju (`pripreme_moja`). Ako je druga kartica izmijenila nacrt, upis se čuva odvojeno pod `pripreme_moja_kopija_…`. Izbor verzije i brisanje odnose se na jedan nacrt. Učiteljev tekst ne nosi autorski potpis sajta; prilagođena priprema nosi „Prilagođeno prema pripremi sa…“.
- **`admin.html` i `podaci.js` se ne objavljuju** (rade samo uz `npm run dev`); `/pripreme/admin.html` preusmjerava na „Moja priprema“. Javni tekst ne smije pominjati slug ni nazive fajlova.
- **Podaci biblioteke** (`plugins/podaciPriprema.ts`): stranica `/pripreme` učitava samo `spisak.js` (kartice, filteri, pretraga), a tok časa stiže iz `/pripreme/podaci/<slug>.json` kad se priprema otvori (`otvoriModalPoSlugu` u `app.js`, zato je `async`). Oba pravi build (dev server na zahtjev) iz `podaci.js`, koji ostaje jedini izvor; cijelog ga učitava samo `admin.html`. Novo polje koje treba kartici ili pretrazi dodaje se u `POLJA_SPISKA`.
- Kartice učitavaju osnovu zadataka. Pri otvaranju pripreme `ucitajBanku` paralelno sa tokom časa učitava skriptu za predmet iz `#skripteZadataka`. Tri predmeta dijele `ostalo.js`. Biblioteka u adresi čuva filtere, a u `history.state.limit` broj prikazanih kartica.
- **Verzije skripti priprema** (`plugins/verzijePriprema.ts`): `/pripreme/*.js` i `*.css` keširaju se 24 sata, pa build u HTML-u na njihove adrese dodaje otisak sadržaja (`?v=…`). Bez toga bi stari `app.js` iz keša radio sa novim podacima (priprema bez toka časa). U izvornim fajlovima adrese se pišu bez verzije.
- **Statične stranice priprema** (`plugins/pripremeStranice.ts`, poziva ga `seo-files`): biblioteka otvara pripremu preko `#priprema=<slug>`, a pretraživači sve iza `#` odbacuju. Zato build pravi `/pripreme/<slug>` (cijela priprema u HTML-u + zadaci za 3 nivoa bez rješenja + JSON-LD `LearningResource` i `BreadcrumbList`; dugme vodi u biblioteku), `/pripreme/<r>-razred` i `/pripreme/<r>-razred/<predmet>` (sve pripreme po cjelinama), i dodaje ih u sitemap. Zaglavlje i skriptu teme uzima iz `pripreme/index.html`. U dev serveru se prave na zahtjev. Linkovi na razred u Reactu idu na `/pripreme/<r>-razred`.
- **Veze priprema i radnih listova** su na jednom mjestu, u `plugins/vezeListova.ts`: `PRAVILA` (predmet → razredi + regex nad **nazivom časa** → listovi baš za tu temu) i `OPSTE` (ide uz svaki čas predmeta). Iz toga nastaju: blok „Radni listovi za ovaj čas“ na stranici pripreme i u prozoru biblioteke (`/pripreme/veze.js`), i sekcija „Pripreme za čas uz ovaj list“ na radnom listu (`SheetLessons.tsx`, podaci `/pripreme/listovi/<id>.json`, tekst u `t.games.worksheet.lessons`; samo sr, bs i hr, najviše 8 časova, samo iz `PRAVILA`). Oba fajla pravi build (dev server na zahtjev), ne komituju se. Čas bez pravog lista ostaje bez teme — ne dodavati približne veze. Build pada ako pravilo ne nađe nijedan čas ili ako list po uzrastu („N–M. razred“ u „O ovom listu“) nije za taj razred. Veze se ne štampaju i ne ulaze u otisak za `lastmod`. **Nov radni list ili tema časa → dodaj pravilo.**
- **Naslov i opis pripreme za pretraživače** (`naslovi`, `opisPripreme`): naziv časa ide prvi, skraćen, pa razred i plan, bez imena sajta; u opisu je naziv ispred cilja (cilj je često isti za cijeli predmet). Build pada ako dvije stranice priprema imaju isti naslov ili opis.
- **Ne tvrditi da pripreme pokrivaju cijelu školsku godinu, godišnji fond časova ili da su potpuno usklađene sa programom**; tačan opis je „pripreme za ključne nastavne jedinice“.
- **Slug pripreme mora biti jedinstven** (adresa stranice i ključ za `#priprema=`); build i `provjeri:zadatke` padaju na duplikat. Slova koja se bez dijakritika poklope razlikuju se ovako: š → `sh`, ž → `zh`, č → `ch`, ć → `cj`. Nov predmet → dodaj ga u `PREDMETI` u `pripremeStranice.ts`, u filter (`index.html`, `admin.html`) i u `grupaPredmeta` (`osnova.js`); nov fajl banke i u spiskove skripti (`index.html`, `admin.html`, `pripremeStranice.ts` na dva mjesta, `provjeri-zadatke.mjs`).
- **Digitalni svijet** postoji samo za RS, od 2. do 5. razreda (39 priprema; program: str. 417–424). Stranice predmeta zato navode samo programe koji imaju pripreme (`programi()`). Svaki čas ima i varijantu bez računara; za vizuelno programiranje koristi se Scratch.
- Zadaci za I, II i III nivo **nisu šablon po predmetu**, nego dolaze iz banke `pripreme/zadaci/` (`osnova.js` + `matematika.js`, `jezik.js`, `priroda.js`, `ostalo.js`, `digitalni.js`): svaka tema časa ima svoje pravilo (`t:` regex nad nazivom časa, `r:` razredi). Prvo pravilo koje odgovara se koristi — specifičnija pravila idu ispred opštijih.
- **Word izvoz** učitava `docx` i `FileSaver` sa CDN-a tek na klik, sa zaključanom verzijom i `integrity` otiskom (`ucitajDocxBiblioteke` u `app.js`); nova verzija traži i nov otisak, inače izvoz ne radi.
- **Autorski potpis na štampi:** priprema (`@page @bottom-center` u `stil.css` + `.print-credit` na kraju), oba listića za učenike iz `app.js` (isto, `.credit`) i Word izvoz (`Footer` u `generisiDocxPripremu`). Izuzetak je „Moja priprema“. Novi izvoz ili štampa mora dobiti isti potpis.
- Zadaci su pisani **za učenika** (kratka naredba, jedna radnja, konkretni brojevi i riječi); ishodi iz plana su za učitelja i ne idu na učenički listić.
- Računi se pišu oznakama (`[[34 + 5]]`, `[[x + 24 = 60 | 36]]`, `[[14 + 3 ? 20 - 2]]`, `[[= 4 + 5]]`, `[[! rješenje]]`…, opis u `osnova.js`); banka ih računa i provjerava, a rješenja vidi samo učitelj.
- **Svi predmeti za RS su raspoređeni po Pravilniku o NPP iz 2024.**, pa je isti čas u RS često razred kasnije nego u FBiH. Premješten čas u `podaci.js` ima `stariSlug` (ranija adresa; build pada ako je `vercel.json` ne preusmjerava) i `razredBanke` (razred za koji su pisani njegovi zadaci i veze sa listovima). Redoslijed časova na stranici predmeta je redoslijed u `podaci.js`, ne `id`. Gradivo van programa (6. razred) je u cjelini „Dodatno“ na kraju 5. razreda. RS sistematizacije iz prirode zovu se „…iz Moje okoline“ (2, 3) i „…iz Prirode i društva“ (4, 5), pa imaju svoje zadatke. RS 2. razred računa do 20: listovi iznad toga su u `IZNAD_2_RAZREDA_RS` (`vezeListova.ts`). U muzičkoj se note uvode tek u 4. razredu RS (abeceda tonova u 5), a u fizičkom su fudbal i rukomet u 2, košarka i odbojka u 3, sve četiri igre u 4. i 5. razredu. Šta je u kojem razredu: `docs/plan/faza-2-npp-rs.md`.
- Posle svake izmene banke ili `podaci.js`: **`npm run provjeri:zadatke`** — prolazi kroz sve pripreme i javlja temu bez svojih zadataka, netačan račun, ostatke HTML-a (`&nbsp;`), ćirilicu usred latinice i brojeve prevelike za razred (FBiH 1: ≤ 20, 2: ≤ 100, 3: ≤ 1000; RS 1: ≤ 10, 2. i 3: ≤ 100, 4: ≤ 1000).

### 10.9. `Lektire.tsx` — lektire za 1–5. razred

- Stranica postoji samo na jezicima iz `LEKTIRE_LOCALES` (sr, bs); na ostalima ruta ne postoji, link nije u headeru/footeru, a izbor jezika vodi na početnu. Slug je isti (`lektire`).
- Spiskovi (`src/lektire/spiskovi.ts`) se **prepisuju iz nastavnih programa**, ne iz sjećanja: RS = Pravilnik o NPP (Službeni glasnik RS, Publikacija br. 3, 30. 8. 2024, str. 19 i 25–37; za I razred nema propisane lektire); FBiH = NPP Kantona Sarajevo (2018) — ostali kantoni se mogu razlikovati; za FBiH 2. razred program ne propisuje lektiru, pa su djela sa spiskova škola u KS. Izvori su u `sr.ts` (`lektireIzvori`).
- Pri izmjeni programa: promijeni spisak, napomene u `sr.ts` i `bs.ts` i datum `checked` u oba.
- Preporuke (van spiska) ne smiju ponavljati djela sa spiskova; savjeti su za roditelje i učitelje.
- Statični HTML (`prerender`, `kind: 'lektire'`) sadrži cijeli spisak za pretraživače; stranica je u sitemap-u sa hreflang sr/bs.
- Link „Lektire“ je i u zaglavlju priprema (`pripreme/index.html`, `admin.html`).

### 10.10. `Copyright.tsx` — autorska prava

- Slug je `localeInfo[locale].copyrightSlug` (`autorska-prava`, en `copyright`, de `urheberrecht`); link je u footeru.
- Tekst je u `t.copyright` (svih pet rječnika): vlasnik sajta i sadržaja (jedini vlasnik je autor; pripreme su autorsko djelo rađeno po javnim programima RS i FBiH; niko drugi nije vlasnik ni zastupnik), šta je dozvoljeno (besplatna, nekomercijalna upotreba u učionici i kod kuće), šta traži pisanu dozvolu, šta nije dozvoljeno ni uz dozvolu (`never`: lažno predstavljanje, potpisivanje tuđeg djela), kako navesti izvor, sadržaj drugih autora (lektire, ikone, fontovi), prijava preuzetog sadržaja.
- Datum posljednje izmjene je `siteConfig.copyrightUpdated` — **promijeni ga kad god se mijenjaju pravila**. Primjer navođenja izvora koristi `siteConfig.displayDomain`.
- Statični HTML (`prerender`, `kind: 'copyright'`) sadrži cijeli tekst; stranica je u sitemap-u na svih pet jezika.
- Nova vrsta sadržaja (npr. fotografije drugih autora) → dodaj stavku u `others.items`.

### 10.11. `Contact.tsx` — kontakt forma

- Forma (ime, mejl za odgovor, tema iz `CONTACT_TOPICS`, poruka) šalje JSON na `POST /api/contact`. Validacija je u `src/lib/contact.ts` i ista je u browseru i na serveru.
- `api/contact.ts` je Vercel funkcija (Web `Request`/`Response`, bez dodatnih paketa) koja šalje mejl preko Resend REST API-ja. `reply_to` = mejl pošiljaoca, pa „Odgovori“ ide direktno njemu. Import iz `src/` mora imati ekstenziju `.js` (ES modul na Vercelu).
- **Promjenljive okruženja na Vercelu** (Settings → Environment Variables): `RESEND_API_KEY`, `CONTACT_TO_EMAIL` (adresa primaoca), opciono `CONTACT_FROM_EMAIL` (bez verifikovanog domena ostaje `onboarding@resend.dev`, koji smije slati samo na mejl Resend naloga). Lokalno: `.env.local` (u `.gitignore`).
- Zaštita od spama: skriveno polje `website` (zamka), minimalno vrijeme popunjavanja (`CONTACT_LIMITS.minFillMs`), provjera `Origin` = isti host. Bot dobija „uspjeh“ da ne pokušava ponovo.
- U `npm run dev` plugin `contact-api-dev` (u `vite.config.ts`) poziva istu funkciju; bez `RESEND_API_KEY` poruka se samo ispiše u terminal.
- Linkovi na formu: footer, „O meni“ (ikona i dugme), „Autorska prava“ (`?tema=collaboration` i `?tema=copyright`). Linkovi šalju `state={{ from: pathname }}`, pa u mejlu piše sa koje je stranice poruka poslata.
- **„Prijavi grešku“** je na svakoj stranici pripreme (`prijavaGreske` u `pripremeStranice.ts`) i u prozoru biblioteke (`app.js`): `/kontakt?tema=bug&stranica=/pripreme/<slug>`. `internalPage()` prihvata samo putanju na ovom sajtu; forma je prikazuje i šalje kao `page`, a u mejlu stiže puna adresa.
- Nova tema: id u `CONTACT_TOPICS`, oznaka u `t.contact.topics` (svih pet rječnika) i u `TOPIC_LABELS` u `api/contact.ts`.

### 10.12. `MathGenerator.tsx` i `Tests.tsx` — listići i provjere iz matematike

- `MathProgram.tsx` čita `sistem` iz veze ili izbor `pripreme_program` iz biblioteke. Program u vezi ima prednost. Starije veze sa brojem listića bez programa zadržavaju prvobitne raspone. Novi izbor u generatoru važi za tu vezu.
- Za RS se koriste `RS_ADD` i `RS_MUL` prema rasporedu iz `docs/plan/faza-2-npp-rs.md`. FBiH do provjere kantonalnih programa koristi opšte raspone. Izbor programa je vidljiv na sr, bs i hr.
- Na `/provjere` i `/bs/provjere` veza sadrži verziju generatora, broj provjere, postavke grupa i bodovanja. Pri promjeni algoritma sačuvaj ponašanje starih veza. `PROVJERI_WEBKIT=1 npm run provjeri:interfejs` dodatno provjerava ključne tokove u WebKitu ako je instaliran.

- Učitelj bira razred, račun, raspon brojeva, prelaz preko desetice, šta se traži (rezultat ili nepoznati broj), broj zadataka i grupe (1, A–B ili A–D). „Novi zadaci“ daje nov broj listića (seme, 0–99999).
- **Zadaci zavise samo od izbora i broja listića** (`makeProblems`), a oboje je u adresi (`PARAMS`), pa se isti listić i njegova rješenja mogu ponovo otvoriti. Izmjena redoslijeda poziva `rnd()` mijenja sve ranije sačuvane listiće — ne dirati bez razloga.
- Šta je dozvoljeno po razredu je u `ADD_MAX` i `MUL_MAX`; neispravan izbor iz adrese `settingsFrom` vraća na najbliži dozvoljen. Dijeljenje je uvijek bez ostatka.
- QR kod vodi na generator bez broja listića, da dijete ne dođe do rješenja. Rješenja: kao kod listova, zatvorena i na svojoj strani, po jedna za svaku grupu.
- Radi na svih pet jezika (en: × i ÷). `GENERATOR_LINKS` u `Worksheet.tsx` povezuje stalne listove iz računanja sa istim izborom u generatoru.
- `npm run provjeri:rjesenja` provjerava svaki dozvoljen izbor: tačnost, raspon, prelaz i ponavljanje.
- `MathGenerator.tsx` ne smije uvoziti `games/answers` ni `worksheets.tsx` (tipovi su u `answers/types.ts`), inače stranica učitava crteže svih listova.

### 10.13. `Privacy.tsx` — privatnost

- Tekst je u `t.privacy` (svih pet rječnika, `sections`), slug u `localeInfo[locale].privacySlug`, datum u `siteConfig.privacyUpdated`; statični HTML pravi `prerender` (`kind: 'privacy'`).
- **Tekst mora odgovarati onome što sajt stvarno radi.** Novi servis, kolačić, `localStorage` ključ ili mjerenje posjeta → prvo promijeni ovu stranicu na svih pet jezika i datum.

### 10.14. `src/roditelji/` — stranice za roditelje

- Postoje samo na sr i bs (`RODITELJI_LOCALES`), sa istim tekstom, pa koristi samo riječi koje su ispravne u oba jezika. Natpisi su u `roditelji/tekst.ts`, ne u rječnicima. Na hr, en i de „Ja sam roditelj“ na početnoj vodi na katalog listova.
- **Tema** (`TEME` u `teme.ts`) ima osam dijelova: šta dijete uči, provjeri šta zna, objasni za 5 minuta (uradi + reci), kako se radi u školi, česta greška, pet zadataka, kada stati, dalje. Uz to ide `veceras` sa tri zadatka. Build pada ako broj zadataka nije tačan ili ako povezana priprema ne postoji.
- **Razred teme se upisuje samo iz službenog programa**, sa nazivom dokumenta i stranicom u `program` (`url` se izostavlja kad dokument nema javnu adresu). Ako izvora nema, tema se ne objavljuje.
- Pisati kao učitelj koji razgovara s roditeljem: kratko, konkretno, sa stvarima iz kuće. Bez poruka da dijete „kasni“ ili da je roditelj kriv, bez obećanja o ocjeni; za teškoće koje traju uputiti na učitelja. Bez imena djece, naloga i ocjena.
- Tri smjera povezivanja nastaju iz `listovi` i `pripreme` u temi: tema vodi na listove i pripreme, radni list prikazuje `TEKST.uzList`, a stranica pripreme blok „Za roditelje“ (`pripremeStranice.ts`).
- `TemaTekst.tsx` ne smije koristiti hookove: iscrtava ga i `vite.config.ts` za statični HTML.
- Ćirilica nastaje preslovljavanjem (`usePismo`), a izbor je zajednički sa pripremama (`localStorage.pripreme_pismo`).
- Štampa: `.stampa-roditelji` (`@page roditelji`), tema na dva lista (objašnjenje, pa zadaci sa rješenjima na dnu), „Pomoć za večeras“ na jednom. „Pomoć za večeras“ mora stati i na jedan ekran telefona (390 × 844).
- Nova tema: unos u `TEME`; ruta, sitemap, statični HTML, JSON-LD i `llms.txt` nastaju sami. **Ostale teme se pišu tek poslije vlasnikovih komentara na prve tri.**

### 10.6. `NotFound.tsx`

- Veliki „404".
- Poruka: „Stranica nije pronađena."
- Link „Nazad na početnu" → `/`.

---

## 11. Pristupačnost (a11y)

- **Slike:** obavezan `alt` tekst. Za dekorativne slike `alt=""`.
- **Kontrast:** tekst na pozadini mora imati kontrast ≥ 4.5:1 (WCAG AA).
- **Fokus:** svi interaktivni elementi imaju vidljiv fokus (sekcija 8.7).
- **Semantički HTML:** `<header>`, `<nav>`, `<main>`, `<article>`, `<footer>`, `<h1>`–`<h3>` u logičnom redosledu.
- **Jedan `<h1>` po stranici.**
- **Linkovi:** tekst linka mora imati smisao i van konteksta (ne „klikni ovde").
- **Forme (ako ih bude):** `<label>` povezan sa inputom.
- **Jezik:** `<html lang="sr-Latn-BA">` u `index.html`; `LocaleProvider` ga menja po ruti. Stavke u izboru jezika imaju `lang` i `hrefLang`.

---

## 12. SEO i meta podaci

- `index.html`: `<title>`, `<meta name="description">`, `<meta name="viewport">`, Open Graph tagovi (`og:title`, `og:description`, `og:type`, `og:url`) — podrazumevane vrednosti i ono što vide pregledi linkova bez JS-a.
- **Svaka stranica poziva `usePageMeta({ title, description })`** (`src/lib/usePageMeta.ts`, bez dodatne biblioteke): postavlja `document.title` („Naslov — učiteljskidnevnik.online“), description, `og:*` i `<link rel="canonical">`. Članak koristi `type: 'article'`; 404 i nepostojeći članak `noindex: true`. Opisi stranica su u rečnicima (`site.description`, `blog.description`, `about.description`).
- Naslov i opis stranica su u `src/lib/seo.ts` (`pageMeta.home(t)`, `pageMeta.game(t, id)`…) i koriste ih i stranice i `vite.config.ts`. Nova stranica → dodaj `pageMeta.*` i grupu u `pageGroups()`.
- Radni listovi su na `paths.worksheet(id)` (`/radni-listovi/<id>`, en `/en/worksheets/<id>`…); stare adrese `/igre/radni-listovi/*` i `/bojanke/*` trajno (301) preusmjerava `vercel.json`.
- Plugin `seo-files` u `vite.config.ts` pri `npm run build` iz `pageGroups()` (jezici, slugovi, igre, radni listovi, članci, zemlje) pravi:
  - `sitemap.xml` (Sitemap Index koji ukazuje na `sitemap-stranice.xml`, `sitemap-radni-listovi.xml` sa `<image:image>` oznakama za Google Slike i `sitemap-pripreme.xml`), `robots.txt`, te `llms.txt` i `llms-full.txt` (GEO indeks sajta za AI pretraživače);
  - RSS po jeziku: `/rss.xml`, `/en/rss.xml`… (samo jezici sa člancima);
  - **statični HTML po ruti** (`dist/<putanja>/index.html`): kopija `index.html` sa pravim `lang`, `<title>`, description, `og:*`, canonical, `hreflang` linkovima i RSS linkom; za članak `og:type=article`, `article:published_time` i `og:image` = prva slika iz teksta, a za svaki radni list `og:image` iz `worksheetOgImage(id)`. Vercel prvo služi statične fajlove, pa tek onda SPA rewrite — zato pregledi linkova (Viber, Facebook, WhatsApp) vide naslov, opis i sličicu baš te stranice. Ako se promeni `index.html`, regexi u `pageHtml()` moraju i dalje da nađu tagove (inače build pada).
- **`<lastmod>` se mijenja samo kad se promijeni sadržaj stranice.** Članak (`updated ?? date`), zemlja i lektire (`checked`) i „Autorska prava“ (`copyrightUpdated`) koriste datum iz sadržaja. Sve ostale stranice, radni listovi i pripreme koriste `lastmod.json`: `npm run build` izračuna otisak sadržaja (tekst stranice; za list i sam crtež i slike; za pripremu njeni podaci i zadaci) i upiše današnji datum samo tamo gdje se otisak promijenio. **Posle izmjene sadržaja pokreni build i komituj `lastmod.json`.** Na Vercelu (`CI`/`VERCEL`) fajl se samo čita: izmijenjena stranica bez zapisa ide u sitemap bez `<lastmod>`, uz upozorenje u logu. Ne koristiti `mtime`, git istoriju ni datum builda (Vercel klonira repo iznova i plitko). `worksheets.tsx` i fajlovi koje uvozi izvršavaju se i u Node-u, pa ne smiju uvoziti ništa sa `import.meta.glob` (npr. `LocaleContext`).
- Domen: `https://www.učiteljskidnevnik.online`, u kodu uvijek kao punycode `https://www.xn--uiteljskidnevnik-s7b.online` (sitemap, canonical i og:* moraju biti ASCII). Bez `www` i `http` preusmjerava Vercel; stara adresa `uciteljski-dnevnik-roan.vercel.app` trajno (301) preusmjerava na domen (`vercel.json`, uslov `has: host`). Ako se domen promeni, menja se u `siteConfig.url`, `index.html` i `pripreme/index.html` (`og:url`, `og:image`, `canonical`) i u preusmjeravanju u `vercel.json`. Dok je `siteConfig.url` placeholder (`example.`), sitemap se ne pravi.
- Slika za deljenje linkova: `public/slike/og-slika.jpg` (1200×630), postavljena u `index.html`.
- **Tekst u statičnom HTML-u:** `prerender()` u `vite.config.ts` upisuje u `#root` kompletan sadržaj i interne linkove za sve vrste stranica (početna, lista bloga, pojedinačni članak, katalog i pojedinačni radni listovi sa sekcijom „O ovom listu“, igre, „O meni“, „Lektire“, „Autorska prava“, „Škole u svijetu“ sa uporednim tabelama i zaključcima, te kompletne činjenice, PISA/TIMSS/PIRLS rezultate i izvore svake zemlje). To omogućava pretraživačima i AI alatima koji ne izvršavaju JS (Bing, ChatGPT, Perplexity, Claude) da pročitaju cijeli sajt i prate sve interne veze; React ga pri pokretanju zamijeni (`createRoot`, ne `hydrateRoot`).
- **JSON-LD** (`structuredData()` u `vite.config.ts`): početna = `WebSite` (sa `alternateName` za IDN domen i `SearchAction` ka `/pripreme?pretraga=...`) + `Person` (`#autor`), „O meni“ = `ProfilePage`, članak = `BlogPosting` (sa `wordCount`, `timeRequired` i `citation`), zemlja = `Article` (sa `citation` ka zvaničnim izvorima), katalog listova / bloga / lektira / svijeta = `CollectionPage`, radni list i igra = `LearningResource`, uz `BreadcrumbList` na svim unutrašnjim rutama. Pripreme imaju `LearningResource` / `CollectionPage` + `BreadcrumbList` (sekcija 10.8).
- **og:image po stranici:** članak = prva slika iz teksta; radni list = `worksheetOgImage(id)` iz `src/games/thumbnails.ts` (postojeća JPG ilustracija ili 1200×630 kartica iz `public/slike/og-listovi/<id>.jpg`, generisana pomoću `npm run generisi:og`); ostalo = `og-slika.jpg`. `usePageMeta.ts` sinhronizuje `og:image`, `hreflang` i čisti zastarjeli JSON-LD pri klijentskoj SPA navigaciji.
- **Pravi 404:** `vercel.json` više nema rewrite „sve → index.html“; svaka ruta ima svoj statični `index.html`, a sve ostalo dobija `dist/404.html` (status 404, `noindex`, SPA prikaže `NotFound`). **Posljedica: nova vrsta stranice MORA ući u `pageGroups()`**, inače pri direktnom otvaranju vraća 404.
- **Sigurnosna zaglavlja** (`vercel.json`, sve stranice): `nosniff`, `Referrer-Policy`, `X-Frame-Options: SAMEORIGIN` (drugi sajt ne može prikazati naš u okviru) i `Permissions-Policy` (kamera, mikrofon i lokacija isključeni — ako ih neka igra zatreba, promijeniti ovdje). CSP nije postavljen: traži popis svih inline skripti i CDN-a za Word izvoz.
- **Opis igre za pretraživače** = `short` + `t.games.metaNote`.
- **Keširanje** (`vercel.json`): `/assets/*` ima hash u imenu, pa se čuva godinu dana (`immutable`); u taj folder ne stavljati fajlove sa stalnim imenom.
- Semantički HTML (sekcija 11) pomaže SEO.

---

## 13. Rukovanje greškama

- **Neispravan frontmatter:** `posts.ts` baca `Error` sa imenom fajla i razlogom (sekcija 6.3). Ovo se vidi pri buildu — bolje nego da sajt prikaže polomljen članak.
- **Nepostojeći slug:** `BlogPost` prikazuje poruku „Članak nije pronađen" + link na `/blog`.
- **Prazan folder članaka:** `EmptyState` na `Home` i `BlogList`.
- **Greške pri buildu:** Claude Code pokreće `npm run build` posle većih izmena i popravlja pre nego što nastavi.
- **Runtime greške:** `ErrorBoundary` u `Layout` (sekcija 9.1) — poruka iz `t.error` + dugme za osvežavanje.

---

## 14. Pravila za Claude Code

1. **Ne diraj fajlove u `src/content/posts/` bez eksplicitnog zahteva korisnika.** Ti fajlovi su sadržaj. Jedini izuzetak je formatiranje novih članaka na zahtev korisnika (sekcija 15) — tada kreiraš ili menjaš `.md` fajl, ali uvek prema korisnikovom tekstu.
2. **Sav kod je TypeScript.** Ne koristi `.jsx`/`.js` za nove fajlove. Strogi režim (`strict: true` u `tsconfig.json`). Bez `any`.
3. **Koristi funkcionalne komponente i React Hooks** (ne class komponente; jedini izuzetak je `ErrorBoundary`, jer React nema hook za to). Tipiziraj props interfejsima.
4. **Pre dodavanja nove funkcionalnosti, proveri** da li već postoji slična komponenta ili funkcija — ne dupliraj kod.
5. **Posle većih izmena, pokreni `npm run build`** (uključuje `tsc -b && vite build`) da proveriš da nema grešaka, a posle izmena listova ili priprema i `npm run provjeri:rjesenja` / `provjeri:zadatke`. Isto to pokreće GitHub na svaki push na `main` i svaki pull request (`.github/workflows/provjere.yml`). Ako build padne, popravi pre nego što nastaviš.
6. **Kada menjaš strukturu fajlova, ažuriraj ovaj CLAUDE.md** (sekcija 3 i relevantne sekcije).
7. **Ne instaliraj nove biblioteke bez eksplicitnog odobrenja korisnika.** Ako predlažeš novu zavisnost, objasni zašto.
8. **Ne postavljaj analitiku, kolačiće, niti bilo kakvo praćenje** bez eksplicitnog zahteva.
9. **Sav tekst interfejsa ide kroz rečnike** (`src/i18n/locales/*.ts`, sekcija 7.1) — srpski (latinica) je izvor, uz prevode na engleski, hrvatski, bosanski i njemački.
10. **Commit poruke i komentari u kodu** mogu biti na srpskom ili engleskom — konzistentno unutar fajla.
11. **Koristi `siteConfig`** za ime sajta, opis, autora — ne hardkoduj stringove.
12. **Koristi `formatDate`** za prikaz datuma — ne formatuj ručno.
13. **Koristi `CategoryBadge`** za prikaz kategorije — ne piši inline stilove.
14. **Testiraj responsivnost** pre nego što završiš veći zadatak (375px, 768px, 1024px).
15. **Ne dodaj komentare koji samo ponavljaju kod** (npr. `// postavlja state`). Komentari samo za ne-očigledne odluke.
