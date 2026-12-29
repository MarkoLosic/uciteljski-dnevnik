// Brojanje posjeta (Vercel Web Analytics, bez kolačića). Skripta se dodaje svim HTML stranicama samo u produkcijskom
// buildu na Vercelu, pa se lokalni rad i pregledi grana ne broje. Uključuje se i u podešavanjima projekta na Vercelu.
// Prije svake izmjene uskladi stranicu „Privatnost“ (t.privacy) — tamo piše šta se broji, a šta ne.
import fs from 'node:fs';
import path from 'node:path';
import { LOCALES, localeInfo } from '../src/i18n/config';

const IGRE = [...new Set(LOCALES.map((l) => localeInfo[l].gamesSlug))].join('|');

// Iz adrese se šalje samo putanja: pojam iz pretrage i izbor filtera ostaju u browseru. Igre za djecu se ne broje.
const SKRIPTA = `<script>
      window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
      window.va('beforeSend', function (e) {
        var u = new URL(e.url);
        if (/^(\\/[a-z]{2})?\\/(${IGRE})(\\/|$)/.test(u.pathname)) return null;
        return Object.assign({}, e, { url: u.origin + u.pathname });
      });
    </script>
    <script defer src="/_vercel/insights/script.js"></script>
  `;

export const mjerenjeUkljuceno = (): boolean => process.env.VERCEL_ENV === 'production';

export function dodajMjerenje(dist: string): void {
  for (const ime of fs.readdirSync(dist, { recursive: true, encoding: 'utf8' })) {
    if (!ime.endsWith('.html')) continue;
    const fajl = path.join(dist, ime);
    const html = fs.readFileSync(fajl, 'utf8');
    if (!html.includes('</head>')) throw new Error(`mjerenje: ${ime} nema </head>`);
    fs.writeFileSync(fajl, html.replace('</head>', () => `  ${SKRIPTA}</head>`));
  }
}
