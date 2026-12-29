// Skripte i stilovi biblioteke priprema imaju stalna imena i keširaju se 24 sata. Zato build na njihove adrese
// dodaje otisak sadržaja (app.js?v=1a2b3c4d): poslije objave browser ne može spojiti stari app.js sa novim podacima.
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const ADRESA = /((?:src|href)=")(\/pripreme\/[^"?#]+\.(?:js|css))"/g;

/** Poziva se na kraju builda, kad su svi fajlovi u `<dist>/pripreme` već upisani. */
export function dodajVerzije(dist: string): void {
  const otisci = new Map<string, string>();
  const otisak = (adresa: string): string => {
    let v = otisci.get(adresa);
    if (!v) {
      v = crypto.createHash('sha256').update(fs.readFileSync(path.join(dist, adresa))).digest('hex').slice(0, 8);
      otisci.set(adresa, v);
    }
    return v;
  };
  const dir = path.join(dist, 'pripreme');
  for (const ime of fs.readdirSync(dir, { recursive: true, encoding: 'utf8' })) {
    if (!ime.endsWith('.html')) continue;
    const fajl = path.join(dir, ime);
    const html = fs.readFileSync(fajl, 'utf8');
    fs.writeFileSync(fajl, html.replace(ADRESA, (_, atribut: string, adresa: string) => `${atribut}${adresa}?v=${otisak(adresa)}"`));
  }
}
