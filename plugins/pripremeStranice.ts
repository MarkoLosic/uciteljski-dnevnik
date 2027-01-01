// Statične stranice biblioteke priprema (za pretraživače i preglede linkova).
// Biblioteka u pripreme/index.html otvara pripremu preko #priprema=<slug>, a Google sve iza # odbacuje,
// pa bez ovoga za njega postoji samo jedna stranica. Pri buildu iz istih podataka (podaci.js + banka zadataka)
// nastaju:
//   /pripreme/<razred>-razred                 — predmeti razreda
//   /pripreme/<razred>-razred/<predmet>       — sve pripreme predmeta po cjelinama (RS i FBiH)
//   /pripreme/<slug>                          — jedna priprema sa kopiranjem, Wordom i štampom (pripreme/stranica.js)
//   /pripreme/moja-priprema                   — obrazac za vlastitu pripremu (pripreme/moja-priprema.js)
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { siteConfig } from '../src/config/site';
import { tekstIzHtml } from './lastmod';
import { vezeCasa, type Veza } from './vezeListova';
import { izborProgramaFBiH } from './kantoni';
import { TEKST } from '../src/roditelji/tekst';
import { TEME, temaZaPripremu } from '../src/roditelji/teme';
import { RODITELJI_SLUG } from '../src/roditelji/types';

export interface Priprema {
  id: number;
  slug: string;
  sistem: string[];
  razred: string;
  predmet: string;
  cjelina: string;
  naziv: string;
  tipCasa: string;
  cilj: string;
  ishodi: string;
  metodeOblici: string;
  uvodniDio: string;
  glavniDio: string;
  zavrsniDio: string;
  korelacija: string;
  stariSlug?: string; // ranija adresa premještene pripreme; preusmjerava je vercel.json
  razredBanke?: string; // razred za koji su pisani zadaci i veze sa listovima, kad je čas premješten
}

interface Nivo {
  lista: string[];
}

interface Zadaci {
  o: Nivo;
  s: Nivo;
  n: Nivo;
}

interface Banka {
  zaJedinicu(jedinica: Priprema): Zadaci | null;
}

export interface StranicaPripreme {
  path: string;
  html: string;
  sadrzaj: unknown; // ono od čega zavisi lastmod
}

const PREDMETI: Record<string, { slug: string; kratko: string }> = {
  'Maternji jezik i književnost': { slug: 'maternji-jezik', kratko: 'Maternji jezik' },
  Matematika: { slug: 'matematika', kratko: 'Matematika' },
  'Moja okolina / Priroda i društvo': { slug: 'moja-okolina-priroda-i-drustvo', kratko: 'Moja okolina / Priroda i društvo' },
  'Likovna kultura': { slug: 'likovna-kultura', kratko: 'Likovna kultura' },
  'Muzička kultura': { slug: 'muzicka-kultura', kratko: 'Muzička kultura' },
  'Tjelesni i zdravstveni odgoj': { slug: 'tjelesni-i-zdravstveni-odgoj', kratko: 'Tjelesni i zdravstveni odgoj' },
  'Digitalni svijet': { slug: 'digitalni-svijet', kratko: 'Digitalni svijet' }, // samo RS, od 2. razreda
};

const SISTEMI: Record<string, { kratko: string; puno: string; bedz: string }> = {
  RS: { kratko: 'RS', puno: 'Republika Srpska (RPZ)', bedz: 'badge-system-rs' },
  FBiH: { kratko: 'FBiH', puno: 'Federacija BiH (ZJNPP)', bedz: 'badge-system-fbih' },
};

// Predmet koji postoji samo u jednom programu ne smije pominjati drugi.
function programi(jedinice: Priprema[]) {
  const ima = Object.keys(SISTEMI).filter((sis) => jedinice.some((j) => j.sistem[0] === sis));
  return {
    ima,
    kratko: ima.join(' i '),
    planovi: ima.length > 1 ? 'po nastavnim planovima Republike Srpske i Federacije BiH' : `po nastavnom planu: ${SISTEMI[ima[0]].puno}`,
    oznaka: ima.map((sis) => (sis === 'RS' ? 'RPZ (RS)' : 'ZJNPP (FBiH)')).join(' i '),
  };
}

const RAZREDI = ['1', '2', '3', '4', '5'];

const NIVOI: [keyof Zadaci, string, string][] = [
  ['o', 'level-osnovni', 'I nivo — osnovni'],
  ['s', 'level-srednji', 'II nivo — srednji'],
  ['n', 'level-napredni', 'III nivo — napredni'],
];

const BIBLIOTEKA = '/pripreme';
const razredPutanja = (r: string) => `${BIBLIOTEKA}/${r}-razred`;
export const predmetPutanja = (r: string, predmet: string) => `${razredPutanja(r)}/${PREDMETI[predmet].slug}`;
export const pripremaPutanja = (j: Priprema) => `${BIBLIOTEKA}/${j.slug}`;
export const MOJA_PRIPREMA = `${BIBLIOTEKA}/moja-priprema`;
// Biblioteka sa već izabranim razredom i predmetom; bez programa važi onaj koji je učitelj ranije izabrao (app.js).
const bibliotekaPutanja = (r: string, predmet?: string, sistem?: string) =>
  `${BIBLIOTEKA}?razred=${r}${predmet ? `&amp;predmet=${PREDMETI[predmet].slug}` : ''}${sistem ? `&amp;sistem=${sistem}` : ''}`;

export function ucitajPripreme(dir: string): { jedinice: Priprema[]; banka: Banka } {
  const kontekst = vm.createContext({ console });
  for (const f of ['osnova', 'matematika', 'jezik', 'priroda', 'ostalo', 'digitalni']) {
    const fajl = path.join(dir, 'zadaci', `${f}.js`);
    vm.runInContext(fs.readFileSync(fajl, 'utf8'), kontekst, { filename: fajl });
  }
  const jedinice = vm.runInContext(
    `${fs.readFileSync(path.join(dir, 'podaci.js'), 'utf8')};nastavneJedinice`,
    kontekst,
  ) as Priprema[];
  const banka = (kontekst as { BankaZadataka?: Banka }).BankaZadataka;
  if (!banka) throw new Error('pripreme: banka zadataka (BankaZadataka) nije učitana');

  const vidjeni = new Map<string, number>();
  for (const j of jedinice) {
    const prije = vidjeni.get(j.slug);
    if (prije !== undefined) throw new Error(`pripreme: slug "${j.slug}" imaju i #${prije} i #${j.id} — mora biti jedinstven`);
    vidjeni.set(j.slug, j.id);
    if (j.slug === 'moja-priprema') throw new Error(`pripreme: #${j.id} ima rezervisan slug "${j.slug}"`);
    if (!/^[a-z0-9-]+$/.test(j.slug)) throw new Error(`pripreme: #${j.id} ima neispravan slug "${j.slug}"`);
    if (!PREDMETI[j.predmet]) throw new Error(`pripreme: #${j.id} ima nepoznat predmet "${j.predmet}" (dodaj ga u PREDMETI)`);
    if (!SISTEMI[j.sistem[0]]) throw new Error(`pripreme: #${j.id} ima nepoznat sistem "${j.sistem[0]}"`);
    if (!RAZREDI.includes(j.razred)) throw new Error(`pripreme: #${j.id} ima nepoznat razred "${j.razred}"`);
  }
  return { jedinice, banka };
}

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// JSON-LD unutar <script>: `<` kao \u003c da tekst ne može zatvoriti tag.
const jsonLd = (podaci: unknown) =>
  `<script type="application/ld+json">${JSON.stringify(podaci).replace(/</g, '\\u003c')}</script>`;

function skrati(tekst: string, max: number): string {
  const t = tekst.replace(/\s+/g, ' ').trim();
  if (t.length <= max) return t;
  const rez = t.slice(0, max - 1);
  return `${rez.slice(0, rez.lastIndexOf(' ')).replace(/[,;:.–-]+$/, '')}…`;
}

// Naslov u rezultatima pretrage: naziv časa ide prvi i skraćuje se, da se vide i razred i nastavni plan (Google prikaže
// oko 60 znakova). Bez imena sajta. Puni naziv je u <h1>. Ako se dva skraćena naslova poklope, oba dobijaju puni naziv.
const NAZIV_U_NASLOVU = 48;
const naslovPripreme = (j: Priprema, naziv: string) => `${naziv} – priprema, ${j.razred}. razred ${SISTEMI[j.sistem[0]].kratko}`;

// Rez usred navodnika ili zagrade („Moja…) izgleda kao greška, pa se odbacuje i započeti dio.
function skratiNaziv(naziv: string): string {
  const kratko = skrati(naziv, NAZIV_U_NASLOVU);
  if (!kratko.endsWith('…') || naziv.endsWith('…')) return kratko;
  const otvoreno = Math.max(
    kratko.lastIndexOf('„') > kratko.lastIndexOf('“') ? kratko.lastIndexOf('„') : -1,
    kratko.lastIndexOf('(') > kratko.lastIndexOf(')') ? kratko.lastIndexOf('(') : -1,
  );
  return otvoreno >= 20 ? `${kratko.slice(0, otvoreno).replace(/[\s,;:.–-]+$/, '')}…` : kratko;
}

function naslovi(jedinice: Priprema[]): Map<Priprema, string> {
  const kratki = new Map(jedinice.map((j) => [j, naslovPripreme(j, skratiNaziv(j.naziv))]));
  const broj = new Map<string, number>();
  for (const n of kratki.values()) broj.set(n, (broj.get(n) ?? 0) + 1);
  return new Map([...kratki].map(([j, n]) => [j, (broj.get(n) ?? 0) > 1 ? naslovPripreme(j, j.naziv) : n]));
}

// Naziv časa ide ispred cilja: cilj je često isti za cijeli predmet, pa bi opisi bili jednaki.
const opisPripreme = (j: Priprema) =>
  skrati(`Priprema za ${j.razred}. razred (${SISTEMI[j.sistem[0]].kratko}): ${j.naziv}${/[.!?…]$/.test(j.naziv) ? '' : '.'} ${j.cilj}`, 160);

const sistemOf = (j: Priprema) => SISTEMI[j.sistem[0]];

// Zaglavlje i skripta teme se uzimaju iz pripreme/index.html, da sve stranice priprema imaju isti meni.
function izvuci(html: string, re: RegExp, opis: string): string {
  const m = re.exec(html);
  if (!m) throw new Error(`pripreme: u index.html nije nađen ${opis}`);
  return m[0];
}

interface Okvir {
  zaglavlje: string;
  temaSkripta: string;
}

function okvirIz(dir: string): Okvir {
  const index = fs.readFileSync(path.join(dir, 'index.html'), 'utf8');
  return {
    zaglavlje: izvuci(index, /<header class="site-header">[\s\S]*?<\/header>/, 'header.site-header'),
    temaSkripta: izvuci(index, /<script>\s*\(function \(\) \{[\s\S]*?localStorage[\s\S]*?<\/script>/, 'inline skripta teme'),
  };
}

interface Stranica {
  putanja: string;
  naslov: string;
  bezImenaSajta?: boolean;
  opis: string;
  mrvice: [string, string][]; // [naziv, putanja]; posljednja = trenutna stranica
  sadrzaj: string;
  zaLastmod?: unknown; // bez ovoga: tekst iz sadrzaj
  ld?: unknown;
  skripte?: string; // HTML ispred zaglavlje.js
}

function stranicaHtml(okvir: Okvir, s: Stranica): string {
  const url = `${siteConfig.url}${s.putanja}`;
  const punNaslov = s.bezImenaSajta ? s.naslov : `${s.naslov} — ${siteConfig.name}`;
  const mrvice = s.mrvice
    .map(([naziv, p], i) =>
      i === s.mrvice.length - 1
        ? `<li><span aria-current="page">${esc(naziv)}</span></li>`
        : `<li><a href="${p}">${esc(naziv)}</a></li>`,
    )
    .join('');
  const mrviceLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: s.mrvice.map(([naziv, p], i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: naziv,
      item: `${siteConfig.url}${p === '/' ? '' : p}`,
    })),
  };

  return `<!doctype html>
<html lang="sr-Latn-BA" data-theme="light">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <title>${esc(punNaslov)}</title>
    <meta name="description" content="${esc(s.opis)}" />
    <link rel="canonical" href="${url}" />
    <meta property="og:title" content="${esc(punNaslov)}" />
    <meta property="og:description" content="${esc(s.opis)}" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${url}" />
    <meta property="og:site_name" content="${esc(siteConfig.name)}" />
    <meta property="og:locale" content="sr_Latn_BA" />
    <meta property="og:image" content="${siteConfig.url}/slike/og-slika.jpg" />
    <meta name="twitter:card" content="summary_large_image" />
    ${okvir.temaSkripta}
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link rel="preload" as="style" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&family=Space+Grotesk:wght@600;700&display=swap" />
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&family=Space+Grotesk:wght@600;700&display=swap" rel="stylesheet" media="print" onload="this.media='all'" />
    <noscript><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&family=Space+Grotesk:wght@600;700&display=swap" rel="stylesheet" /></noscript>
    <link rel="stylesheet" href="/pripreme/stil.css" />
    ${jsonLd(mrviceLd)}${s.ld ? `\n    ${jsonLd(s.ld)}` : ''}
  </head>
  <body>
    ${okvir.zaglavlje}

    <main class="container static-page">
      <nav class="crumbs" aria-label="Putanja"><ol>${mrvice}</ol></nav>
${s.sadrzaj}
    </main>

    <footer class="site-footer">
      <div class="container footer-inner">
        <p>© ${new Date().getFullYear()} ${esc(siteConfig.name)} — Biblioteka nastavnih priprema za osnovne škole u BiH. Autor: <a href="/o-meni">${esc(siteConfig.author.name)}</a></p>
        <p><a href="${BIBLIOTEKA}">Biblioteka priprema</a> · ${RAZREDI.map((r) => `<a href="${razredPutanja(r)}">${r}. razred</a>`).join(' · ')} · <a href="/privatnost">Privatnost</a></p>
      </div>
    </footer>
    <script>
      (function () {
        var d = document.getElementById('dugmeTema');
        if (!d) return;
        d.addEventListener('click', function () {
          var nova = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
          document.documentElement.dataset.theme = nova;
          try { localStorage.setItem('theme', nova); } catch (e) {}
        });
      })();
    </script>
    <script src="/pripreme/zaglavlje.js"></script>${s.skripte ? `\n${s.skripte}` : ''}
  </body>
</html>
`;
}

const mrviceBiblioteke: [string, string][] = [
  ['Početna', '/'],
  ['Pripreme', BIBLIOTEKA],
];

function bedzevi(j: Priprema): string {
  const tip = j.tipCasa
    .toLowerCase()
    .replace(/đ/g, 'dj')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
  return [
    `<span class="badge badge-grade">${j.razred}. razred</span>`,
    `<span class="badge badge-subject">${esc(PREDMETI[j.predmet].kratko)}</span>`,
    `<span class="badge ${sistemOf(j).bedz}">${esc(sistemOf(j).puno)}</span>`,
    `<span class="badge badge-type-${tip}">${esc(j.tipCasa)}</span>`,
  ].join('');
}

function listaLinkova(jedinice: Priprema[], trenutna?: Priprema): string {
  return `<ul class="lesson-links">${jedinice
    .map((j) =>
      j === trenutna
        ? `<li><span aria-current="page">${esc(j.naziv)}</span> <span class="lesson-links-type">${esc(j.tipCasa)}</span></li>`
        : `<li><a href="${pripremaPutanja(j)}">${esc(j.naziv)}</a> <span class="lesson-links-type">${esc(j.tipCasa)}</span></li>`,
    )
    .join('')}</ul>`;
}

function sekcija(naslov: string, tekst: string, trajanje?: string): string {
  return `      <section class="lesson-section">
        <h2 class="lesson-section-header"><span>${esc(naslov)}</span>${trajanje ? `<span>${esc(trajanje)}</span>` : ''}</h2>
        <div class="lesson-section-content">${esc(tekst.trim())}</div>
      </section>`;
}

// Semantičko uvezivanje pripreme sa odgovarajućim A4 radnim listovima, diferenciranim testovima i lektirama.
function listaListova(naslov: string, listovi: Veza[]): string {
  if (listovi.length === 0) return '';
  return `      <section class="static-block">
        <h2 class="static-title">${esc(naslov)}</h2>
        <ul class="lesson-links">${listovi.map((l) => `<li><a href="${l.url}">${esc(l.naslov)}</a></li>`).join('')}</ul>
      </section>`;
}

// Kontakt forma sa temom „greška“ i adresom pripreme (Contact.tsx čita oba parametra). Isti link pravi i app.js.
const prijavaGreske = (j: Priprema) => `/kontakt?tema=bug&amp;stranica=${pripremaPutanja(j)}`;

const TOAST = '    <div id="toastKontejner" class="toast-container" aria-live="polite"></div>';
const NASLOV_DOKUMENTA = 'PISMENA PRIPREMA ZA REALIZACIJU NASTAVNOG ČASA';
const POTPISI = `      <div class="print-signatures">
        <div class="signature-line">Pregledao / Pedagog ili direktor škole</div>
        <div class="signature-line">Potpis realizatora (učitelja/ice)</div>
      </div>
      <p class="print-credit">© ${new Date().getFullYear()} ${esc(siteConfig.author.name)} · www.učiteljskidnevnik.online · Zabranjeno objavljivanje i prodaja bez dozvole autora.</p>`;

// Tri glavne radnje i „Više“: isti raspored kao u prozoru biblioteke (index.html). Radnje izvodi pripreme/stranica.js.
function radnjePripreme(j: Priprema): string {
  return `<div class="lesson-actions" id="radnjePripreme" data-slug="${j.slug}">
            <button type="button" class="btn btn-primary" data-radnja="kopiraj">📋 Kopiraj<span class="wide-only"> za e-Dnevnik</span></button>
            <button type="button" class="btn btn-secondary" data-radnja="word">⬇ Word<span class="wide-only"> (.docx)</span></button>
            <button type="button" class="btn btn-outline" data-radnja="stampa">🖨 Odštampaj</button>
            <button type="button" class="btn btn-subtle more-toggle" aria-expanded="false" aria-controls="viseRadnji">Više <span aria-hidden="true">▾</span></button>
            <div class="more-actions" id="viseRadnji">
              <button type="button" class="btn btn-outline" data-radnja="listic">📝 Radni listić za učenike (A4)</button>
              <button type="button" class="btn btn-subtle" data-radnja="sacuvaj">☆ Sačuvaj</button>
              <a class="btn btn-subtle" href="${MOJA_PRIPREMA}?od=${j.slug}" rel="nofollow">✏️ Prilagodi pripremu</a>
              <button type="button" class="btn btn-subtle" data-radnja="pismo">🔤 Prebaci na ćirilicu</button>
              <button type="button" class="btn btn-subtle" data-radnja="link">🔗 Kopiraj link</button>
              <a class="btn btn-subtle" href="${bibliotekaPutanja(j.razred, j.predmet, j.sistem[0])}">📚 ${esc(PREDMETI[j.predmet].kratko)} u biblioteci</a>
            </div>
          </div>`;
}

const poljeSkole = (id: string, oznaka: string, placeholder: string) =>
  `<label class="school-meta-item"><span class="school-meta-label">${oznaka}</span><input id="${id}" class="school-meta-input" placeholder="${placeholder}" autocomplete="off" /></label>`;

const PODACI_SKOLE = `      <details id="podaciSkole" class="school-details">
        <summary>Škola, učitelj i datum (za štampu i Word)</summary>
        <div class="print-school-header">
          <div class="print-doc-title">${NASLOV_DOKUMENTA}</div>
          <div class="school-meta-grid">
            ${poljeSkole('poljeSkola', 'Osnovna škola:', 'Upišite naziv škole')}
            ${poljeSkole('poljeDatum', 'Datum održavanja:', 'Upišite datum')}
            ${poljeSkole('poljeUcitelj', 'Realizator (učitelj/ica):', 'Upišite ime i prezime')}
            ${poljeSkole('poljeOdjeljenje', 'Odjeljenje:', 'npr. III-2')}
          </div>
        </div>
      </details>`;

function skriptePripreme(j: Priprema): string {
  const { id, slug, stariSlug, sistem, razred, predmet, cjelina, naziv, tipCasa, cilj, ishodi } = j;
  const osnovno = { id, slug, stariSlug, sistem, razred, predmet, cjelina, naziv, tipCasa, cilj, ishodi };
  const fajlovi = [...['osnova', 'matematika', 'jezik', 'priroda', 'ostalo', 'digitalni'].map((f) => `zadaci/${f}`), 'app'];
  return `    <script type="application/json" id="osnovnoPripreme">${JSON.stringify(osnovno).replace(/</g, '\\u003c')}</script>
    <template id="skriptePripreme">${fajlovi.map((f) => `<script src="/pripreme/${f}.js"></script>`).join('')}</template>
    <script src="/pripreme/stranica.js"></script>`;
}

function stranicaPripreme(j: Priprema, zadaci: Zadaci | null, cjelina: Priprema[], predmetNiz: Priprema[], naslov: string): Stranica {
  const sis = sistemOf(j);
  const predmet = PREDMETI[j.predmet];
  const otvori = `${BIBLIOTEKA}#priprema=${encodeURIComponent(j.slug)}`;
  const i = predmetNiz.indexOf(j);
  const prethodna = predmetNiz[i - 1];
  const sljedeca = predmetNiz[i + 1];

  const nivoi = zadaci
    ? `      <section class="levels-section static-levels" aria-labelledby="naslovNivoa">
        <h2 id="naslovNivoa" class="levels-section-title">Zadaci za 3 nivoa postignuća</h2>
        <p class="levels-section-subtitle">Zadaci za učenike na osnovnom, srednjem i naprednom nivou. Rješenja i radni listić za štampu su u <a href="${otvori}">punoj pripremi</a>.</p>
        <div class="levels-grid">
${NIVOI.map(
  ([k, klasa, oznaka]) => `          <div class="level-card ${klasa}">
            <h3 class="level-card-head"><span>${oznaka}</span></h3>
            <div class="level-card-body"><ol class="level-task-list">${zadaci[k].lista.map((z) => `<li>${esc(z)}</li>`).join('')}</ol></div>
          </div>`,
).join('\n')}
        </div>
      </section>`
    : '';

  const veze = vezeCasa(j);
  const tema = temaZaPripremu(j.slug);
  const zaRoditelje = tema
    ? `      <section class="static-block">
        <h2 class="static-title">Za roditelje</h2>
        <p><a href="/${RODITELJI_SLUG}/${tema.slug}">${esc(tema.naslov)}</a>. ${esc(TEKST.uzListTekst)}</p>
      </section>`
    : '';
  const povezaniBlok = [
    zaRoditelje,
    listaListova('Radni listovi za ovaj čas', veze.tema),
    listaListova(veze.tema.length > 0 ? 'Još uz ovaj predmet' : 'Uz ovaj predmet', veze.opste),
  ]
    .filter(Boolean)
    .join('\n\n');

  const ostale = cjelina.length > 1
    ? `      <section class="static-block">
        <h2 class="static-title">Ostali časovi iz cjeline „${esc(j.cjelina)}“</h2>
${listaLinkova(cjelina, j)}
      </section>`
    : '';

  const sadrzaj = `      <header class="hero-card static-hero">
        <div>
          <div class="card-badges">${bedzevi(j)}</div>
          <h1 class="hero-title">${esc(j.naziv)}</h1>
          <p class="hero-desc">Dnevna priprema za čas — ${esc(j.predmet)}, ${j.razred}. razred osnovne škole, nastavni plan: ${esc(sis.puno)}.</p>
          ${radnjePripreme(j)}
        </div>
      </header>

${PODACI_SKOLE}

      <table class="method-table" aria-label="Metodički podaci o času">
        <tbody>
          <tr><th scope="row">Nastavni predmet</th><td>${esc(j.predmet)}</td></tr>
          <tr><th scope="row">Nastavni plan</th><td>${esc(sis.puno)}</td></tr>
          <tr><th scope="row">Nastavna tema / cjelina</th><td>${esc(j.cjelina)}</td></tr>
          <tr><th scope="row">Nastavna jedinica</th><td><strong>${esc(j.naziv)}</strong></td></tr>
          <tr><th scope="row">Tip časa</th><td>${esc(j.tipCasa)}</td></tr>
          <tr><th scope="row">Oblici i metode rada</th><td>${esc(j.metodeOblici)}</td></tr>
          <tr><th scope="row">Međupredmetna korelacija</th><td>${esc(j.korelacija)}</td></tr>
        </tbody>
      </table>

${sekcija('🎯 Cilj časa', j.cilj)}
${sekcija('✅ Očekivani ishodi učenja', j.ishodi)}
${sekcija('1. Uvodni dio časa', j.uvodniDio, '7–10 min')}
${sekcija('2. Glavni dio časa', j.glavniDio, '25–30 min')}
${sekcija('3. Završni dio časa', j.zavrsniDio, '8–10 min')}
${POTPISI}

${nivoi}

      <nav class="static-pager" aria-label="Prethodni i sljedeći čas">
        ${prethodna ? `<a href="${pripremaPutanja(prethodna)}"><span>← Prethodni čas</span>${esc(prethodna.naziv)}</a>` : '<span></span>'}
        ${sljedeca ? `<a class="next" href="${pripremaPutanja(sljedeca)}"><span>Sljedeći čas →</span>${esc(sljedeca.naziv)}</a>` : '<span></span>'}
      </nav>

${povezaniBlok}

${ostale}

      <p class="report-error"><a href="${prijavaGreske(j)}" rel="nofollow">⚠️ Prijavi grešku u ovoj pripremi</a></p>
${TOAST}`;

  return {
    putanja: pripremaPutanja(j),
    naslov,
    bezImenaSajta: true,
    opis: opisPripreme(j),
    mrvice: [
      ...mrviceBiblioteke,
      [`${j.razred}. razred`, razredPutanja(j.razred)],
      [predmet.kratko, predmetPutanja(j.razred, j.predmet)],
      [j.naziv, pripremaPutanja(j)],
    ],
    sadrzaj,
    skripte: skriptePripreme(j),
    // Bez linkova na susjedne časove i prateće listove: njihova izmjena nije izmjena ove pripreme.
    zaLastmod: [j, zadaci && NIVOI.map(([k]) => zadaci[k].lista)],
    ld: {
      '@context': 'https://schema.org',
      '@type': 'LearningResource',
      name: j.naziv,
      description: j.cilj,
      url: `${siteConfig.url}${pripremaPutanja(j)}`,
      inLanguage: 'sr-Latn-BA',
      learningResourceType: 'Lesson plan',
      educationalLevel: `${j.razred}. razred osnovne škole`,
      about: j.predmet,
      teaches: j.ishodi,
      isAccessibleForFree: true,
      license: `${siteConfig.url}/autorska-prava`,
      audience: { '@type': 'EducationalAudience', educationalRole: 'teacher' },
      isPartOf: { '@type': 'WebSite', name: siteConfig.name, url: siteConfig.url },
      author: { '@type': 'Person', name: siteConfig.author.name, url: `${siteConfig.url}/o-meni` },
    },
  };
}

function stranicaPredmeta(r: string, predmet: string, jedinice: Priprema[]): Stranica {
  const p = PREDMETI[predmet];
  const program = programi(jedinice);
  const poSistemu = program.ima.map((sis) => {
    const niz = jedinice.filter((j) => j.sistem[0] === sis);
    const cjeline = new Map<string, Priprema[]>();
    for (const j of niz) cjeline.set(j.cjelina, [...(cjeline.get(j.cjelina) ?? []), j]);
    return `      <section class="static-block">
        <h2 class="static-title">${esc(SISTEMI[sis].puno)} <span class="static-count">${niz.length} priprema</span></h2>
        <p><a href="${bibliotekaPutanja(r, predmet, sis)}">Pretraži ove pripreme u biblioteci →</a></p>
${[...cjeline]
  .map(([cjelina, lista]) => `        <h3 class="static-subtitle">${esc(cjelina)}</h3>\n${listaLinkova(lista)}`)
  .join('\n')}
      </section>`;
  });

  return {
    putanja: predmetPutanja(r, predmet),
    naslov: `${p.kratko} — pripreme za ${r}. razred (${program.kratko})`,
    opis: skrati(
      `${jedinice.length} dnevnih priprema za čas: ${predmet}, ${r}. razred osnovne škole, ${program.planovi}. Cilj, ishodi, tok časa i zadaci za 3 nivoa.`,
      160,
    ),
    mrvice: [...mrviceBiblioteke, [`${r}. razred`, razredPutanja(r)], [p.kratko, predmetPutanja(r, predmet)]],
    sadrzaj: `      <header class="hero-card static-hero">
        <div>
          <span class="hero-eyebrow">${r}. razred · ${program.oznaka}</span>
          <h1 class="hero-title">${esc(predmet)} — pripreme za ${r}. razred</h1>
          <p class="hero-desc">Sve dnevne pripreme iz predmeta ${esc(predmet)} za ${r}. razred, poredane po nastavnim cjelinama, kako idu kroz školsku godinu. Svaku pripremu možete kopirati za e-Dnevnik, odštampati ili preuzeti u Wordu.</p>
          <div class="static-actions">
            <a class="btn btn-primary" href="${bibliotekaPutanja(r, predmet)}">Pretraži u biblioteci</a>
            <a class="btn btn-outline" href="${razredPutanja(r)}">Svi predmeti za ${r}. razred</a>
            <a class="btn btn-outline" href="/radni-listovi/testGrade${r}">Diferencirani test za ${r}. razred</a>
          </div>
        </div>
      </header>
${poSistemu.join('\n')}`,
    ld: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: `${p.kratko} — pripreme za ${r}. razred (${program.kratko})`,
      url: `${siteConfig.url}${predmetPutanja(r, predmet)}`,
      inLanguage: 'sr-Latn-BA',
      isAccessibleForFree: true,
      about: predmet,
      educationalLevel: `${r}. razred osnovne škole`,
      author: { '@type': 'Person', name: siteConfig.author.name, url: `${siteConfig.url}/o-meni` },
    },
  };
}

function stranicaRazreda(r: string, jedinice: Priprema[]): Stranica {
  const predmeti = Object.keys(PREDMETI).filter((p) => jedinice.some((j) => j.predmet === p));
  const kartice = predmeti
    .map((p) => {
      const niz = jedinice.filter((j) => j.predmet === p);
      const primjeri = niz.filter((j) => j.sistem[0] === 'RS').slice(0, 3);
      return `        <a class="hub-card" href="${predmetPutanja(r, p)}">
          <span class="hub-card-title">${esc(p)}</span>
          <span class="hub-card-count">${niz.length} priprema · ${programi(niz).kratko}</span>
          <span class="hub-card-examples">${primjeri.map((j) => esc(j.naziv)).join(' · ')} …</span>
        </a>`;
    })
    .join('\n');

  return {
    putanja: razredPutanja(r),
    naslov: `Pripreme za ${r}. razred osnovne škole (RS i FBiH)`,
    opis: skrati(
      `${jedinice.length} dnevnih priprema za ${r}. razred: ${predmeti.map((p) => PREDMETI[p].kratko.toLowerCase()).join(', ')}. Po nastavnim planovima Republike Srpske i Federacije BiH.`,
      160,
    ),
    mrvice: [...mrviceBiblioteke, [`${r}. razred`, razredPutanja(r)]],
    sadrzaj: `      <header class="hero-card static-hero">
        <div>
          <span class="hero-eyebrow">Razredna nastava · RPZ (RS) i ZJNPP (FBiH)</span>
          <h1 class="hero-title">Pripreme za ${r}. razred osnovne škole</h1>
          <p class="hero-desc">${jedinice.length} dnevnih priprema za ključne nastavne jedinice, po nastavnim planovima Republike Srpske (RPZ) i Federacije BiH (ZJNPP). Izaberite predmet.</p>
          <div class="static-actions">
            <a class="btn btn-primary" href="${bibliotekaPutanja(r)}">Otvori biblioteku za ${r}. razred</a>
            <a class="btn btn-outline" href="/radni-listovi/testGrade${r}">Diferencirani test za ${r}. razred</a>
            <a class="btn btn-outline" href="/lektire#razred-${r}">Lektira za ${r}. razred</a>
          </div>
        </div>
      </header>
      <div class="hub-grid">
${kartice}
      </div>
      <nav class="static-block" aria-label="Drugi razredi">
        <h2 class="static-title">Drugi razredi</h2>
        <p class="hub-grades">${RAZREDI.filter((x) => x !== r).map((x) => `<a class="btn btn-outline" href="${razredPutanja(x)}">${x}. razred</a>`).join(' ')}</p>
      </nav>`,
    ld: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: `Pripreme za ${r}. razred osnovne škole (RS i FBiH)`,
      url: `${siteConfig.url}${razredPutanja(r)}`,
      inLanguage: 'sr-Latn-BA',
      isAccessibleForFree: true,
      educationalLevel: `${r}. razred osnovne škole`,
      author: { '@type': 'Person', name: siteConfig.author.name, url: `${siteConfig.url}/o-meni` },
    },
  };
}

// ---- Moja priprema: obrazac za učitelje ----

const opcije = (stavke: [string, string][]) => stavke.map(([v, naziv]) => `<option value="${esc(v)}">${esc(naziv)}</option>`).join('');
const OPCIJE_RAZREDA = opcije(RAZREDI.map((r) => [r, `${r}. razred`]));
const OPCIJE_PREDMETA = opcije(Object.keys(PREDMETI).map((p) => [p, p]));

const poljeObrasca = (ime: string, oznaka: string, unos: string) =>
  `<div class="form-field"><label for="moja-${ime}">${oznaka}</label>${unos}</div>`;
const red = (ime: string, oznaka: string, placeholder = '') =>
  poljeObrasca(ime, oznaka, `<input id="moja-${ime}" name="${ime}" class="form-input" placeholder="${esc(placeholder)}" autocomplete="off" />`);
const tekst = (ime: string, oznaka: string, placeholder: string, redova: number) =>
  poljeObrasca(ime, oznaka, `<textarea id="moja-${ime}" name="${ime}" class="form-textarea" rows="${redova}" placeholder="${esc(placeholder)}"></textarea>`);
const izbor = (ime: string, oznaka: string, stavke: string) =>
  poljeObrasca(ime, oznaka, `<select id="moja-${ime}" name="${ime}" class="form-select">${stavke}</select>`);

function stranicaMojaPriprema(): Stranica {
  const redTabele = (natpis: string, polje: string) => `<tr><th data-natpis="${natpis}"></th><td data-polje="${polje}"></td></tr>`;
  const dio = (natpis: string, polje: string) =>
    `<section class="lesson-section"><h2 class="lesson-section-header" data-natpis="${natpis}"></h2><div class="lesson-section-content" data-polje="${polje}"></div></section>`;
  const meta = (natpis: string, polje: string) =>
    `<div class="school-meta-item"><span class="school-meta-label" data-natpis="${natpis}"></span><span class="school-meta-value" data-polje="${polje}"></span></div>`;

  return {
    putanja: MOJA_PRIPREMA,
    naslov: 'Moja priprema za čas: obrazac za Word i štampu',
    opis: 'Napišite svoju pripremu za čas ili prilagodite gotovu: popunite polja, pa je preuzmite u Wordu, odštampajte ili kopirajte za e-Dnevnik. Bez naloga.',
    mrvice: [...mrviceBiblioteke, ['Moja priprema', MOJA_PRIPREMA]],
    sadrzaj: `      <header class="hero-card static-hero">
        <div>
          <span class="hero-eyebrow">Za učitelje · bez naloga</span>
          <h1 class="hero-title">Moja priprema za čas</h1>
          <p class="hero-desc">Popunite polja ili počnite od gotove pripreme, pa je preuzmite u Wordu, odštampajte ili kopirajte za e-Dnevnik. Tekst ostaje samo na vašem uređaju.</p>
        </div>
      </header>

      <form id="mojaPriprema" class="form-card" onsubmit="return false">
        <div id="izborNacrta" class="form-field" hidden>
          <label for="nacrti">Sačuvane verzije na ovom uređaju</label>
          <select id="nacrti" class="form-select"></select>
          <small>Izaberite verziju za uređivanje. Ostale verzije ostaju sačuvane.</small>
        </div>
        <p id="stanjeNacrta" class="draft-state" aria-live="polite"></p>
        <details id="gotovaPriprema" class="school-details">
          <summary>Počni od gotove pripreme</summary>
          <div class="form-grid-2">
            <div class="form-field"><label for="gotovaRazred">Razred</label><select id="gotovaRazred" class="form-select">${OPCIJE_RAZREDA}</select></div>
            <div class="form-field"><label for="gotovaPredmet">Predmet</label><select id="gotovaPredmet" class="form-select">${OPCIJE_PREDMETA}</select></div>
          </div>
          <div class="form-field"><label for="gotovaCas">Čas</label><select id="gotovaCas" class="form-select" disabled></select><small>Prikazani su časovi za nastavni program izabran ispod.</small></div>
          <button type="button" id="gotovaUcitaj" class="btn btn-outline" disabled>Učitaj u obrazac</button>
        </details>

        <h2 class="form-section-title">Osnovni podaci</h2>
        ${red('naziv', 'Naziv časa (nastavna jedinica)', 'npr. Dijeljenje brojem 5')}
        <div class="form-grid-2">
          ${izbor('razred', 'Razred', OPCIJE_RAZREDA)}
          ${izbor('predmet', 'Predmet', OPCIJE_PREDMETA)}
          ${izbor('program', 'Nastavni program', opcije(Object.entries(SISTEMI).map(([k, v]) => [k, v.puno])) +
            '<optgroup label="Programi u Federaciji BiH">' + opcije(izborProgramaFBiH) + '</optgroup>')}
          ${izbor('tipCasa', 'Tip časa', opcije(['Obrada', 'Utvrđivanje', 'Ponavljanje', 'Sistematizacija'].map((x) => [x, x])))}
        </div>
        ${red('cjelina', 'Nastavna tema / cjelina', 'npr. Množenje i dijeljenje do 100')}
        ${red('metodeOblici', 'Oblici i metode rada', 'npr. frontalni, rad u paru; razgovor, demonstracija')}
        ${red('korelacija', 'Povezanost sa drugim predmetima', 'npr. Likovna kultura')}

        <h2 class="form-section-title">Cilj i ishodi</h2>
        ${tekst('cilj', 'Cilj časa', 'Šta želite postići na ovom času?', 3)}
        ${tekst('ishodi', 'Očekivani ishodi', 'Učenik će moći da: …', 3)}

        <h2 class="form-section-title">Tok časa</h2>
        ${tekst('uvodniDio', 'Uvodni dio', 'npr. (8 min) Ponavljanje kroz igru …', 4)}
        ${tekst('glavniDio', 'Glavni dio', 'npr. (27 min) Obrada i vježba …', 7)}
        ${tekst('zavrsniDio', 'Završni dio', 'npr. (10 min) Provjera i domaći zadatak …', 4)}

        <h2 class="form-section-title">Zaglavlje dokumenta</h2>
        <div class="form-grid-2">
          ${red('skola', 'Osnovna škola')}
          ${red('ucitelj', 'Učitelj/ica')}
          ${red('odjeljenje', 'Odjeljenje', 'npr. III-2')}
          ${red('datum', 'Datum održavanja')}
          ${izbor('pismo', 'Pismo dokumenta', opcije([['lat', 'Kako je napisano'], ['cir', 'Prebaci u ćirilicu']]))}
        </div>

        <div class="lesson-actions own-actions">
          <button type="button" id="mojaWord" class="btn btn-primary">⬇ Word<span class="wide-only"> (.docx)</span></button>
          <button type="button" id="mojaStampa" class="btn btn-outline">🖨 Odštampaj</button>
          <button type="button" id="mojaKopiraj" class="btn btn-outline">📋 Kopiraj<span class="wide-only"> za e-Dnevnik</span></button>
          <button type="button" id="mojaObrisi" class="btn btn-subtle">Obriši ovaj nacrt</button>
        </div>
      </form>

      <div id="stampaPripreme" class="print-only">
        <div class="print-school-header"><div class="print-doc-title" data-natpis="${NASLOV_DOKUMENTA}"></div>
          <div class="school-meta-grid">${meta('Osnovna škola:', 'skola')}${meta('Datum održavanja:', 'datum')}${meta('Realizator (učitelj/ica):', 'ucitelj')}${meta('Razred i odjeljenje:', 'razred')}</div>
        </div>
        <table class="method-table"><tbody>${redTabele('Nastavni predmet:', 'predmet')}${redTabele('Nastavni plan:', 'program')}${redTabele('Nastavna tema / cjelina:', 'cjelina')}${redTabele('Nastavna jedinica:', 'naziv')}${redTabele('Tip časa:', 'tipCasa')}${redTabele('Oblici i metode rada:', 'metodeOblici')}${redTabele('Međupredmetna korelacija:', 'korelacija')}</tbody></table>
        ${dio('Cilj časa', 'cilj')}${dio('Očekivani ishodi učenja', 'ishodi')}${dio('1. Uvodni dio časa', 'uvodniDio')}${dio('2. Glavni dio časa', 'glavniDio')}${dio('3. Završni dio časa', 'zavrsniDio')}
        <div class="print-signatures"><div class="signature-line" data-natpis="Pregledao / Pedagog ili direktor škole"></div><div class="signature-line" data-natpis="Potpis realizatora (učitelja/ice)"></div></div>
        <p id="mojPotpis" class="print-only draft-credit"></p>
      </div>
${TOAST}`,
    zaLastmod: 'moja-priprema 1', // povećaj broj kad se obrazac primjetno promijeni
    // učiteljev tekst ne nosi potpis autora sajta u podnožju strane (stil.css)
    skripte: `    <style>@page { @bottom-center { content: none; } }</style>
    <template id="skriptaSpiska"><script src="/pripreme/spisak.js"></script></template>
    <script src="/pripreme/app.js"></script>
    <script src="/pripreme/moja-priprema.js"></script>`,
  };
}

// Stara adresa premještene pripreme mora voditi na novu, a ne smije biti adresa neke druge pripreme.
function provjeriPreusmjeravanja(jedinice: Priprema[], slugovi: Set<string>, dir: string): void {
  const { redirects } = JSON.parse(fs.readFileSync(path.join(dir, '..', 'vercel.json'), 'utf8')) as {
    redirects: { source: string; destination: string }[];
  };
  const mapa = new Map(redirects.map((r) => [r.source, r.destination]));
  for (const j of jedinice) {
    if (mapa.has(pripremaPutanja(j))) throw new Error(`vercel.json: preusmjerava postojeću pripremu "${j.slug}"`);
    if (!j.stariSlug) continue;
    if (slugovi.has(j.stariSlug)) throw new Error(`pripreme: stari slug "${j.stariSlug}" (#${j.id}) koristi druga priprema`);
    if (mapa.get(`${BIBLIOTEKA}/${j.stariSlug}`) !== pripremaPutanja(j)) {
      throw new Error(`vercel.json: nedostaje preusmjeravanje ${BIBLIOTEKA}/${j.stariSlug} → ${pripremaPutanja(j)}`);
    }
  }
}

export function napraviStranicePriprema(dir: string): StranicaPripreme[] {
  const { jedinice, banka } = ucitajPripreme(dir);
  const okvir = okvirIz(dir);
  const naslovPoCasu = naslovi(jedinice);
  const stranice: Stranica[] = [stranicaMojaPriprema()];
  const slugovi = new Set(jedinice.map((j) => j.slug));
  provjeriPreusmjeravanja(jedinice, slugovi, dir);
  for (const p of TEME.flatMap((t) => t.pripreme)) {
    for (const slug of [p.rs, p.fbih]) if (!slugovi.has(slug)) throw new Error(`roditelji: ne postoji priprema "${slug}"`);
  }

  for (const r of RAZREDI) {
    const razred = jedinice.filter((j) => j.razred === r);
    if (razred.length === 0) continue;
    stranice.push(stranicaRazreda(r, razred));
    for (const predmet of Object.keys(PREDMETI)) {
      const niz = razred.filter((j) => j.predmet === predmet);
      if (niz.length === 0) continue;
      stranice.push(stranicaPredmeta(r, predmet, niz));
      for (const sis of Object.keys(SISTEMI)) {
        const predmetNiz = niz.filter((j) => j.sistem[0] === sis);
        for (const j of predmetNiz) {
          const cjelina = predmetNiz.filter((x) => x.cjelina === j.cjelina);
          stranice.push(stranicaPripreme(j, banka.zaJedinicu(j), cjelina, predmetNiz, naslovPoCasu.get(j) ?? j.naziv));
        }
      }
    }
  }
  for (const polje of ['naslov', 'opis'] as const) {
    const vidjeni = new Map<string, string>();
    for (const s of stranice) {
      const prije = vidjeni.get(s[polje]);
      if (prije) throw new Error(`pripreme: ${prije} i ${s.putanja} imaju isti ${polje} za pretraživače: "${s[polje]}"`);
      vidjeni.set(s[polje], s.putanja);
    }
  }
  return stranice.map((s) => ({
    path: s.putanja,
    html: stranicaHtml(okvir, s),
    sadrzaj: s.zaLastmod ?? tekstIzHtml(s.sadrzaj),
  }));
}
