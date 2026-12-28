import { DEFAULT_LOCALE, isLocale, type Locale } from './config';
import type { CoreDictionary } from './locales/sr';

const cache: Partial<Record<Locale, CoreDictionary>> = {};

const loaders: Record<Locale, () => Promise<CoreDictionary>> = {
  sr: () => import('./locales/sr').then((m) => m.sr),
  en: () => import('./locales/en').then((m) => m.en),
  hr: () => import('./locales/hr').then((m) => m.hr),
  bs: () => import('./locales/bs').then((m) => m.bs),
  de: () => import('./locales/de').then((m) => m.de),
};

export function getCachedDictionary(locale: Locale): CoreDictionary | undefined {
  return cache[locale];
}

export async function loadDictionary(locale: Locale): Promise<CoreDictionary> {
  return (cache[locale] ??= await loaders[locale]());
}

export function detectLocaleFromPath(pathname: string): Locale {
  const first = pathname.split('/').filter(Boolean)[0];
  return isLocale(first) ? first : DEFAULT_LOCALE;
}

export type { CoreDictionary };
