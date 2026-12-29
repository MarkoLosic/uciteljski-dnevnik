import type { WorksheetId } from '../../games/ids';

// Prevod teksta upisanog u crteže listova (src/games/, izvorno na srpskom): izvorni tekst → tekst na jeziku lista.
// `sheets` ima prednost nad `common`. Čega ovdje nema, isto je na oba jezika.
export interface SubjectText {
  common: Readonly<Record<string, string>>;
  sheets: Partial<Record<WorksheetId, Readonly<Record<string, string>>>>;
  englishSigns?: true; // množenje × i dijeljenje ÷ umjesto · i :
  blankSigns?: true; // na slikama sa natpisom na srpskom table su prazne
}

export type SheetTranslation = Readonly<{ table: Readonly<Record<string, string>>; englishSigns: boolean }>;

export function sheetTranslation(text: SubjectText | null, id: WorksheetId): SheetTranslation | null {
  return text ? { table: { ...text.common, ...text.sheets[id] }, englishSigns: text.englishSigns ?? false } : null;
}

const entry = ({ table }: SheetTranslation, key: string): string | undefined => (Object.hasOwn(table, key) ? table[key] : undefined);

const signs = (s: string, { englishSigns }: SheetTranslation): string =>
  englishSigns
    ? s
        .replace(/^·$/, '×')
        .replace(/^:$/, '÷')
        .replace(/(?<=[\d\]_xa²]|[\d_b]\)) · (?=[\d(_xb])/g, ' × ')
        .replace(/(?<=[\d_x]|[\d_]\)) : (?=[\d(_x])/g, ' ÷ ')
    : s;

export const translateText = (text: string, translation: SheetTranslation): string => entry(translation, text) ?? text;

// Ključ za tekst iz JSX-a: linije za pisanje su „_“, a prazna polja „[ ]“, da dužina linije ne ulazi u ključ.
export const treeKey = (s: string): string => s.replace(/_+/g, '_').replace(/\s+/g, ' ').trim();

export function translateSheetText(text: string, translation: SheetTranslation): string {
  const found = entry(translation, treeKey(text));
  if (found === undefined) return signs(text, translation);
  // Linije i polja zadržavaju dužinu iz izvornog teksta, redom kojim se pojavljuju.
  const lines = text.match(/_+/g) ?? [];
  const boxes = text.match(/\[\s+\]/g) ?? [];
  const lead = text.match(/^\s*/)?.[0] ?? '';
  const tail = text.match(/\s*$/)?.[0] ?? '';
  const translated = found
    .replace(/_/g, () => lines.shift() ?? '____')
    .replace(/\[ \]/g, () => boxes.shift() ?? '[ \u00a0 ]')
    .replace(/ ➔ /g, ' \u00a0➔\u00a0 ')
    .replace(/ \| /g, ' \u00a0|\u00a0 ');
  return signs(lead + translated + tail, translation);
}

// Rješenja se često slažu od više riječi („krava – tele“), pa se, ako cijelog teksta nema u tabeli, prevode dijelovi.
export function translateAnswer(text: string, translation: SheetTranslation): string {
  const whole = entry(translation, text);
  if (whole !== undefined) return signs(whole, translation);
  return signs(
    text
      .split(/( – |:\s+|,\s+| → )/)
      .map((part) => entry(translation, part) ?? part)
      .join(''),
    translation,
  );
}
