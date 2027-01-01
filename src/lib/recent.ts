import { useEffect } from 'react';
import { useLocale } from '../i18n/LocaleContext';
import type { Locale } from '../i18n/config';

export type Recent = { title: string; path: string; at: number };
const key = 'dnevnik_nedavno_';

export function readRecent(locale: Locale | 'pripreme'): Recent[] {
  try {
    const list = JSON.parse(localStorage.getItem(key + locale) ?? '[]');
    return Array.isArray(list) ? list.filter((item) =>
      typeof item?.title === 'string' && typeof item.path === 'string' && Number.isFinite(item.at) &&
      /^\/[a-z0-9-]+(?:\/|\?|$)/i.test(item.path) && !item.path.includes('\\') &&
      new URL(item.path, location.origin).origin === location.origin).slice(0, 5) : [];
  } catch {
    return [];
  }
}

export function clearRecent() {
  try {
    for (const locale of ['sr', 'bs', 'hr', 'en', 'de', 'pripreme']) localStorage.removeItem(key + locale);
  } catch { /* Memorija preglednika nije dostupna. */ }
}

// Čuvamo samo adrese javnih materijala. Bez imena, odgovora, nacrta i upita za pretragu.
export function useRecent(title: string | undefined, path: string) {
  const { locale } = useLocale();
  useEffect(() => {
    if (!title || !path) return;
    try {
      // Izmjene istog listića ostaju na jednom mjestu u spisku.
      const identity = (url: string) => url.replace(/\?(?:.*&)?(?:provjera|listic)=.*/, '');
      const rest = readRecent(locale).filter((item) => identity(item.path) !== identity(path));
      localStorage.setItem(key + locale, JSON.stringify([{ title, path, at: Date.now() }, ...rest].slice(0, 5)));
    } catch { /* Privatni prozor. */ }
  }, [locale, title, path]);
}
