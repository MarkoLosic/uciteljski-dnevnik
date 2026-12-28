import type { Locale } from '../i18n/config';

interface Entry<T> {
  promise: Promise<void>;
  value?: { data: T };
  error?: unknown;
}

// Podaci koji se učitavaju posebno za svaki jezik (zaseban chunk po jeziku).
// `read` se zove pri iscrtavanju: dok podataka nema, stranicu drži <Suspense> iz Layout-a.
export function perLocale<T>(load: (locale: Locale) => Promise<T>) {
  const cache: Partial<Record<Locale, Entry<T>>> = {};

  const start = (locale: Locale): Entry<T> => {
    const existing = cache[locale];
    if (existing) return existing;
    const entry: Entry<T> = {
      promise: load(locale).then(
        (data) => {
          entry.value = { data };
        },
        (error: unknown) => {
          entry.error = error;
        },
      ),
    };
    cache[locale] = entry;
    return entry;
  };

  return {
    preload: (locale: Locale): Promise<void> => start(locale).promise,
    read: (locale: Locale): T => {
      const entry = start(locale);
      if (entry.error) throw entry.error;
      if (!entry.value) throw entry.promise;
      return entry.value.data;
    },
  };
}
