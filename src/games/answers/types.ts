import type { Dictionary } from '../../i18n/fullDictionary';

export type SheetTexts = Dictionary['games']['worksheet'];

export interface AnswerGroup {
  task?: number; // broj zadatka na listu
  title?: string; // umjesto broja zadatka (npr. strana lista)
  cols?: number; // raspored kao na listu: toliko odgovora u redu
  items: string[];
}

export type AnswerSheet = (ws: SheetTexts) => AnswerGroup[];

export const groupTitle = (ws: SheetTexts, { task, title }: AnswerGroup): string | null => title ?? (task ? ws.answers.task(task) : null);
