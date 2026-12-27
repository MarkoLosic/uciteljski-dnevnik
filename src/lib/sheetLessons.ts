import type { Locale } from '../i18n/config';

// Pripreme koje idu uz radni list. Podatke pravi plugins/vezeListova.ts (/pripreme/listovi/<id>.json),
// a čitaju ih stranica lista i vite.config.ts (statični HTML).
export interface SheetLesson {
  title: string;
  grade: string;
  links: { system: string; url: string }[]; // ista tema u planu RS i/ili FBiH
}

export interface SheetLessons {
  lessons: SheetLesson[];
  all: { title: string; url: string }[]; // sve pripreme istih predmeta i razreda
}

// Pripreme su na našem jeziku, pa se na en i de ne prikazuju.
const LESSON_LOCALES: readonly Locale[] = ['sr', 'bs', 'hr'];
export const hasSheetLessons = (locale: Locale) => LESSON_LOCALES.includes(locale);

export const sheetLessonsUrl = (id: string) => `/pripreme/listovi/${id}.json`;

const isRecord = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null;
const isLink = (v: unknown, name: string) => isRecord(v) && typeof v[name] === 'string' && typeof v.url === 'string';

export function isSheetLessons(v: unknown): v is SheetLessons {
  return (
    isRecord(v) &&
    Array.isArray(v.lessons) &&
    Array.isArray(v.all) &&
    v.all.every((a) => isLink(a, 'title')) &&
    v.lessons.every(
      (l) =>
        isRecord(l) &&
        typeof l.title === 'string' &&
        typeof l.grade === 'string' &&
        Array.isArray(l.links) &&
        l.links.length > 0 &&
        l.links.every((k) => isLink(k, 'system')),
    )
  );
}
