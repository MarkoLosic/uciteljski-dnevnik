import type { Locale } from './config';
import { loadDictionary } from './clientDictionaries';
import { withWorksheetTexts, type Dictionary } from './fullDictionary';
import { perLocale } from '../lib/perLocale';
import { useLocale } from './LocaleContext';
import type { WorksheetTexts } from './worksheetTexts/sr';

const loaders: Record<Locale, () => Promise<WorksheetTexts>> = {
  sr: () => import('./worksheetTexts/sr').then((m) => m.worksheetTextsSr),
  en: () => import('./worksheetTexts/en').then((m) => m.worksheetTextsEn),
  hr: () => import('./worksheetTexts/hr').then((m) => m.worksheetTextsHr),
  bs: () => import('./worksheetTexts/bs').then((m) => m.worksheetTextsBs),
  de: () => import('./worksheetTexts/de').then((m) => m.worksheetTextsDe),
};

const texts = perLocale(async (locale): Promise<Dictionary> => {
  const [core, sheetTexts] = await Promise.all([loadDictionary(locale), loaders[locale]()]);
  return withWorksheetTexts(core, sheetTexts);
});

export const preloadWorksheetTexts = texts.preload;

// Kao useLocale(), ali `t` sadrži i tekst radnih listova.
export function useWorksheetLocale() {
  const { locale, paths } = useLocale();
  return { locale, paths, t: texts.read(locale) };
}
