// „Objasni djetetu“: stranice za roditelje. Bez React-a i import.meta — koriste ih i vite.config.ts i plugins/.
import type { Locale } from '../i18n/config';
import type { WorksheetId } from '../games/ids';

// Gradivo je iz programa u BiH, pa stranice postoje samo na srpskom i bosanskom. Tekst je isti na oba jezika:
// pisati samo riječima koje su ispravne u oba.
export const RODITELJI_LOCALES: readonly Locale[] = ['sr', 'bs'];
export const RODITELJI_SLUG = 'roditelji';
export const VECERAS_SLUG = 'pomoc-za-veceras';
export const TEMA_PARAM = 'tema';
export const hasRoditelji = (locale: Locale) => RODITELJI_LOCALES.includes(locale);

export interface Korak {
  uradi: string;
  reci: string;
}

export interface Zadatak {
  tekst: string;
  rjesenje: string;
}

export interface Tema {
  slug: string; // adresa: /roditelji/<slug>
  razred: number;
  predmet: string;
  naslov: string; // pitanje kako ga roditelj traži na Googleu
  kratko: string; // naziv na karticama i linkovima
  opis: string; // meta opis, 80–160 karaktera
  uci: string;
  // Gdje tema stoji u službenom programu. Bez dokumenta i strane tema se ne objavljuje.
  program: { naziv: string; url?: string }[];
  provjeri: { pitanje: string; ako: string };
  objasni: { treba: string; koraci: Korak[] };
  crtez: { grupe: number[]; ostatak?: number; opis: string };
  skola: { koraci: string[]; napomena?: string };
  greske: { kako: string; ispravi: string }[];
  zadaci: Zadatak[]; // tačno pet, od lakšeg ka težem
  stani: string[];
  // Deset minuta: mora stati na jedan ekran telefona i jedan list
  veceras: { pitaj: string; pokazi: string; reci: string; zadaci: Zadatak[] };
  listovi: WorksheetId[];
  pripreme: { naziv: string; rs: string; fbih: string }[]; // slugovi priprema iste lekcije
}
