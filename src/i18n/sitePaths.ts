// Adrese koje koriste i React i statično zaglavlje priprema, bez import.meta.glob.
import { DEFAULT_LOCALE, localeInfo, type Locale } from './config';
import { LEKTIRE_SLUG } from '../lektire/types';
import { RODITELJI_SLUG, VECERAS_SLUG } from '../roditelji/types';
import { WORKSHEET_CATEGORY_SLUGS, type WorksheetCategory } from '../games/categories';

export function localeBase(locale: Locale): string {
  return locale === DEFAULT_LOCALE ? '' : `/${locale}`;
}

export function pathsFor(locale: Locale) {
  const base = localeBase(locale);
  return {
    home: base || '/',
    blog: `${base}/blog`,
    post: (slug: string) => `${base}/blog/${slug}`,
    about: `${base}/${localeInfo[locale].aboutSlug}`,
    games: `${base}/${localeInfo[locale].gamesSlug}`,
    game: (id: string) => `${base}/${localeInfo[locale].gamesSlug}/${id}`,
    worksheets: `${base}/${localeInfo[locale].worksheetSlug}`,
    mathGenerator: `${base}/${localeInfo[locale].worksheetSlug}/${localeInfo[locale].mathGeneratorSlug}`,
    worksheet: (id: string) => `${base}/${localeInfo[locale].worksheetSlug}/${id}`,
    worksheetCategory: (category: WorksheetCategory) =>
      `${base}/${localeInfo[locale].worksheetSlug}/${WORKSHEET_CATEGORY_SLUGS[locale][category]}`,
    world: `${base}/${localeInfo[locale].worldSlug}`,
    country: (id: string) => `${base}/${localeInfo[locale].worldSlug}/${id}`,
    lektire: `${base}/${LEKTIRE_SLUG}`,
    tests: `${base}/provjere`,
    classroom: `${base}/ucionica`,
    parents: `${base}/${RODITELJI_SLUG}`,
    parentTopic: (slug: string) => `${base}/${RODITELJI_SLUG}/${slug}`,
    parentsTonight: `${base}/${RODITELJI_SLUG}/${VECERAS_SLUG}`,
    copyright: `${base}/${localeInfo[locale].copyrightSlug}`,
    contact: `${base}/${localeInfo[locale].contactSlug}`,
    privacy: `${base}/${localeInfo[locale].privacySlug}`,
  };
}

export type Paths = ReturnType<typeof pathsFor>;
