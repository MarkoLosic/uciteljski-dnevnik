import type { Locale } from './config';
import { withWorksheetTexts, type Dictionary } from './fullDictionary';
import { sr } from './locales/sr';
import { en } from './locales/en';
import { hr } from './locales/hr';
import { bs } from './locales/bs';
import { de } from './locales/de';
import { worksheetTextsSr } from './worksheetTexts/sr';
import { worksheetTextsEn } from './worksheetTexts/en';
import { worksheetTextsHr } from './worksheetTexts/hr';
import { worksheetTextsBs } from './worksheetTexts/bs';
import { worksheetTextsDe } from './worksheetTexts/de';

// Svi jezici odjednom: samo za Node (build i skripte). U browseru ide clientDictionaries.ts.
export const dictionaries: Record<Locale, Dictionary> = {
  sr: withWorksheetTexts(sr, worksheetTextsSr),
  en: withWorksheetTexts(en, worksheetTextsEn),
  hr: withWorksheetTexts(hr, worksheetTextsHr),
  bs: withWorksheetTexts(bs, worksheetTextsBs),
  de: withWorksheetTexts(de, worksheetTextsDe),
};

export type { Dictionary };
