import { DEFAULT_LOCALE, localeInfo, type Locale } from './config';
import { hasPost } from '../lib/posts';
import { hasCountry } from '../lib/countries';
import { isGameId, isWorksheetId, worksheetsFor } from '../games/ids';
import { LEKTIRE_SLUG, hasLektire } from '../lektire/types';
import { RODITELJI_SLUG, VECERAS_SLUG, hasRoditelji } from '../roditelji/types';
import { WORKSHEET_CATEGORY_SLUGS, categoriesFor, categoryFromSlug, type WorksheetCategory } from '../games/categories';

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

const isParentsPath = (rest: string) => rest === `/${RODITELJI_SLUG}` || rest.startsWith(`/${RODITELJI_SLUG}/`);

export type Paths = ReturnType<typeof pathsFor>;

// Ista stranica na drugom jeziku. Članak bez prevoda vodi na listu članaka tog jezika,
// a zemlja bez prevoda na stranicu Škole u svetu.
export function switchLocalePath(pathname: string, from: Locale, to: Locale): string {
  const target = pathsFor(to);
  const base = localeBase(from);
  const rest = (pathname.startsWith(base) ? pathname.slice(base.length) : pathname).replace(/\/+$/, '');

  if (rest === '') return target.home;
  if (rest === '/blog') return target.blog;
  if (rest === `/${localeInfo[from].aboutSlug}`) return target.about;
  if (rest === `/${localeInfo[from].copyrightSlug}`) return target.copyright;
  if (rest === `/${localeInfo[from].contactSlug}`) return target.contact;
  if (rest === `/${localeInfo[from].privacySlug}`) return target.privacy;

  const worksheetSlug = localeInfo[from].worksheetSlug;
  if (rest === `/${worksheetSlug}` || rest === '/bojanke') return target.worksheets;
  if (rest === `/${worksheetSlug}/${localeInfo[from].mathGeneratorSlug}`) return target.mathGenerator;
  const directSheetMatch = new RegExp(`^/(?:${worksheetSlug}|bojanke)/([^/]+)$`).exec(rest);
  const category = directSheetMatch ? categoryFromSlug(from, directSheetMatch[1]) : null;
  if (category) return categoriesFor(to).includes(category) ? target.worksheetCategory(category) : target.worksheets;
  if (directSheetMatch) {
    const id = directSheetMatch[1];
    return isWorksheetId(id) && worksheetsFor(to).includes(id) ? target.worksheet(id) : target.worksheets;
  }

  const gamesSlug = localeInfo[from].gamesSlug;
  if (rest === `/${gamesSlug}`) return target.games;
  const sheetMatch = new RegExp(`^/${gamesSlug}/${localeInfo[from].worksheetSlug}/([^/]+)$`).exec(rest);
  if (sheetMatch) {
    const id = sheetMatch[1];
    return isWorksheetId(id) && worksheetsFor(to).includes(id) ? target.worksheet(id) : target.worksheets;
  }
  const gameMatch = new RegExp(`^/${gamesSlug}/([^/]+)$`).exec(rest);
  if (gameMatch) {
    const id = gameMatch[1];
    return isGameId(id) ? target.game(id) : target.games;
  }

  const worldSlug = localeInfo[from].worldSlug;
  if (rest === `/${worldSlug}`) return target.world;
  const countryMatch = new RegExp(`^/${worldSlug}/([^/]+)$`).exec(rest);
  if (countryMatch) return hasCountry(to, countryMatch[1]) ? target.country(countryMatch[1]) : target.world;

  if (rest === `/${LEKTIRE_SLUG}`) return hasLektire(to) ? target.lektire : target.home;
  // Teme imaju isti slug na svim jezicima na kojima postoje.
  if (isParentsPath(rest) || rest === '/provjere' || rest === '/ucionica') return hasRoditelji(to) ? `${localeBase(to)}${rest}` : target.worksheets;

  const postMatch = /^\/blog\/([^/]+)$/.exec(rest);
  if (postMatch) {
    const slug = postMatch[1];
    return hasPost(to, slug) ? target.post(slug) : target.blog;
  }
  return target.home;
}

// Tačan ekvivalent stranice za <link rel="alternate" hreflang="...">:
// vraća null ako stranica ne postoji na ciljnom jeziku (npr. ćirilični list na EN/DE ili /lektire na EN/DE).
export function alternatePathForLocale(pathname: string, from: Locale, to: Locale): string | null {
  const target = pathsFor(to);
  const base = localeBase(from);
  const rest = (pathname.startsWith(base) ? pathname.slice(base.length) : pathname).replace(/\/+$/, '');

  if (rest === '') return target.home;
  if (rest === '/blog') return target.blog;
  if (rest === `/${localeInfo[from].aboutSlug}`) return target.about;
  if (rest === `/${localeInfo[from].copyrightSlug}`) return target.copyright;
  if (rest === `/${localeInfo[from].contactSlug}`) return target.contact;
  if (rest === `/${localeInfo[from].privacySlug}`) return target.privacy;

  const worksheetSlug = localeInfo[from].worksheetSlug;
  if (rest === `/${worksheetSlug}` || rest === '/bojanke') return target.worksheets;
  if (rest === `/${worksheetSlug}/${localeInfo[from].mathGeneratorSlug}`) return target.mathGenerator;
  const directSheetMatch = new RegExp(`^/(?:${worksheetSlug}|bojanke)/([^/]+)$`).exec(rest);
  const category = directSheetMatch ? categoryFromSlug(from, directSheetMatch[1]) : null;
  if (category) return categoriesFor(to).includes(category) ? target.worksheetCategory(category) : null;
  if (directSheetMatch) {
    const id = directSheetMatch[1];
    return isWorksheetId(id) && worksheetsFor(to).includes(id) ? target.worksheet(id) : null;
  }

  const gamesSlug = localeInfo[from].gamesSlug;
  if (rest === `/${gamesSlug}`) return target.games;
  const sheetMatch = new RegExp(`^/${gamesSlug}/${localeInfo[from].worksheetSlug}/([^/]+)$`).exec(rest);
  if (sheetMatch) {
    const id = sheetMatch[1];
    return isWorksheetId(id) && worksheetsFor(to).includes(id) ? target.worksheet(id) : null;
  }
  const gameMatch = new RegExp(`^/${gamesSlug}/([^/]+)$`).exec(rest);
  if (gameMatch) {
    const id = gameMatch[1];
    return isGameId(id) ? target.game(id) : null;
  }

  const worldSlug = localeInfo[from].worldSlug;
  if (rest === `/${worldSlug}`) return target.world;
  const countryMatch = new RegExp(`^/${worldSlug}/([^/]+)$`).exec(rest);
  if (countryMatch) return hasCountry(to, countryMatch[1]) ? target.country(countryMatch[1]) : null;

  if (rest === `/${LEKTIRE_SLUG}`) return hasLektire(to) ? target.lektire : null;
  if (isParentsPath(rest) || rest === '/provjere' || rest === '/ucionica') return hasRoditelji(to) ? `${localeBase(to)}${rest}` : null;

  const postMatch = /^\/blog\/([^/]+)$/.exec(rest);
  if (postMatch) {
    const slug = postMatch[1];
    return hasPost(to, slug) ? target.post(slug) : null;
  }
  return null;
}
