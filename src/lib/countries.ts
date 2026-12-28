import type { Locale } from '../i18n/config';
import { localeInfo } from '../i18n/config';
import type { CountryMeta } from '../types/country';
import { PISA_OECD_AVERAGE } from '../types/country';
import { validateCountry } from './countryFrontmatter';
import { perLocale } from './perLocale';

export { PISA_OECD_AVERAGE };

// Isti obrazac kao posts.ts: frontmatter parsira plugin markdown-posts (vite.config.ts),
// `?meta` je jedan chunk po jeziku (countryMeta/<jezik>.ts), tekst se učitava tek kad se zemlja otvori.
// Putanja: content/countries/<jezik>/<id>.md — prevod ima isto ime fajla.
const metaLoaders: Record<Locale, () => Promise<{ default: Record<string, unknown> }>> = {
  sr: () => import('./countryMeta/sr'),
  en: () => import('./countryMeta/en'),
  hr: () => import('./countryMeta/hr'),
  bs: () => import('./countryMeta/bs'),
  de: () => import('./countryMeta/de'),
};

const contentModules = import.meta.glob('../content/countries/*/*.md', { import: 'default' }) as Record<
  string,
  () => Promise<string>
>;

// Uvod i zaključci za stranicu Škole u svetu: content/world/<jezik>/zakljucci.md (bez frontmattera).
const summaryModules = import.meta.glob('../content/world/*/*.md', { import: 'default' }) as Record<
  string,
  () => Promise<string>
>;

export function loadWorldSummary(locale: Locale): Promise<string> | null {
  return summaryModules[`../content/world/${locale}/zakljucci.md`]?.() ?? null;
}

const countries = perLocale(async (locale): Promise<CountryMeta[]> => {
  const modules = (await metaLoaders[locale]()).default as Record<string, { data: unknown }>;
  return (
    Object.entries(modules)
      .map(([filepath, { data }]): CountryMeta => {
        const filename = filepath.replace(/\?.*$/, '').split('/').slice(-1)[0];
        return { id: filename.replace(/\.md$/, ''), locale, ...validateCountry(data, `${locale}/${filename}`) };
      })
      // Referentna zemlja (BiH) prva, ostale po imenu.
      .sort((a, b) =>
        a.reference !== b.reference ? (a.reference ? -1 : 1) : a.name.localeCompare(b.name, localeInfo[locale].tag),
      )
  );
});

const contentOf = (locale: Locale, id: string) => contentModules[`../content/countries/${locale}/${id}.md`];

export function getAllCountries(locale: Locale): CountryMeta[] {
  return countries.read(locale);
}

export function getCountry(locale: Locale, id: string): CountryMeta | null {
  return getAllCountries(locale).find((c) => c.id === id) ?? null;
}

// Bez učitavanja podataka o zemljama (meni, podnožje, izbor jezika).
export function hasCountries(locale: Locale): boolean {
  return Object.keys(contentModules).some((file) => file.startsWith(`../content/countries/${locale}/`));
}

export function hasCountry(locale: Locale, id: string): boolean {
  return contentOf(locale, id) !== undefined;
}

export function loadCountryContent(locale: Locale, id: string): Promise<string> | null {
  return contentOf(locale, id)?.() ?? null;
}
