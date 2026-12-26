// <lastmod> u sitemap-u: datum se mijenja samo kad se promijeni sadržaj stranice.
// Za svaku stranicu lastmod.json čuva otisak (hash) sadržaja i datum kad je takav sadržaj prvi put napravljen.
// Vrijeme izmjene fajla i git istorija ne mogu poslužiti: Vercel pri svakom deploy-u klonira repo iznova, i to plitko.
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

type Zapis = [otisak: string, datum: string];
type Evidencija = Record<string, Zapis>;

export const otisak = (sadrzaj: unknown): string =>
  crypto.createHash('sha256').update(JSON.stringify(sadrzaj)).digest('hex').slice(0, 12);

// Samo tekst: izmjena CSS klasa ili rasporeda tagova nije izmjena sadržaja.
// Datumi se uzimaju iz datetime, jer ispis zavisi od verzije Node-a (ICU).
export const tekstIzHtml = (html: string): string =>
  html
    .replace(/<time datetime="([^"]*)">[^<]*<\/time>/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

// Crtež lista: SVG je sadržaj, pa ostaje markup, ali bez klasa i sa zaokruženim koordinatama.
// Slike ulaze preko svojih bajtova, da se vidi i zamjena crteža pod istim imenom.
export function crtezZaOtisak(html: string, publicDir: string): unknown {
  const slike = [...new Set([...html.matchAll(/(?:src|href)="(\/slike\/[^"]+)"/g)].map((m) => m[1]))].map((src) => {
    const fajl = path.join(publicDir, src);
    return [src, fs.existsSync(fajl) ? otisakFajla(fajl) : null];
  });
  const markup = html.replace(/ class="[^"]*"/g, '').replace(/-?\d+\.\d{3,}/g, (n) => String(Number(Number(n).toFixed(2))));
  return [markup, slike];
}

const fajlovi = new Map<string, string>();
function otisakFajla(fajl: string): string {
  let h = fajlovi.get(fajl);
  if (!h) {
    h = crypto.createHash('sha256').update(fs.readFileSync(fajl)).digest('hex').slice(0, 12);
    fajlovi.set(fajl, h);
  }
  return h;
}

export interface Lastmod {
  datum(putanja: string, sadrzaj: unknown): string | undefined;
  // Vraća putanje čiji sadržaj nije u evidenciji; kad je upis dozvoljen, usput je i snimi.
  zavrsi(): string[];
}

// upis = false (CI/Vercel): fajl se tamo ne može komitovati, pa bi današnji datum stizao pri svakom deploy-u.
// Zato izmijenjena stranica bez zapisa ostaje bez lastmod-a dok se lastmod.json ne komituje.
export function ucitajLastmod(fajl: string, upis: boolean): Lastmod {
  const stara: Evidencija = fs.existsSync(fajl) ? (JSON.parse(fs.readFileSync(fajl, 'utf8')) as Evidencija) : {};
  const nova: Evidencija = {};
  const izmijenjene: string[] = [];
  const danas = new Date().toISOString().slice(0, 10);

  return {
    datum(putanja, sadrzaj) {
      const h = otisak(sadrzaj);
      const zapis = stara[putanja];
      if (zapis?.[0] === h) {
        nova[putanja] = zapis;
        return zapis[1];
      }
      izmijenjene.push(putanja);
      nova[putanja] = [h, danas];
      return upis ? danas : undefined;
    },
    zavrsi() {
      if (upis) {
        const redovi = Object.keys(nova)
          .sort()
          .map((p) => `  ${JSON.stringify(p)}: ${JSON.stringify(nova[p])}`);
        const tekst = `{\n${redovi.join(',\n')}\n}\n`;
        if (!fs.existsSync(fajl) || fs.readFileSync(fajl, 'utf8') !== tekst) fs.writeFileSync(fajl, tekst);
      }
      return izmijenjene;
    },
  };
}
