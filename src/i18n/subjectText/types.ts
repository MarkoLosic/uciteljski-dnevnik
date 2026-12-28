import type { WorksheetId } from '../../games/ids';

// Prevod teksta upisanog u crteže listova po predmetima (src/games/subjects/, izvorno na srpskom):
// izvorni tekst → tekst na jeziku lista. `sheets` ima prednost nad `common`. Čega ovdje nema, isto je na oba jezika.
export interface SubjectText {
  common: Readonly<Record<string, string>>;
  sheets: Partial<Record<WorksheetId, Readonly<Record<string, string>>>>;
}

export type SheetTranslation = Readonly<Record<string, string>>;

export function sheetTranslation(text: SubjectText | null, id: WorksheetId): SheetTranslation | null {
  return text ? { ...text.common, ...text.sheets[id] } : null;
}

// Rješenja se često slažu od više riječi („krava – tele“), pa se, ako cijelog teksta nema u tabeli, prevode dijelovi.
export function translateAnswer(text: string, translation: SheetTranslation): string {
  if (Object.hasOwn(translation, text)) return translation[text];
  return text
    .split(/( – |:\s+|,\s+| → )/)
    .map((part) => (Object.hasOwn(translation, part) ? translation[part] : part))
    .join('');
}
