// Rješenja uz radne listove: koristi ih stranica lista i statični HTML (vite.config.ts), pa ovdje nema koda za browser.
import type { WorksheetId } from '../ids';
import { WORKSHEET_PACKS } from '../packs';
import { basicAnswers } from './basic';
import { grades45Answers } from './grades45';
import { subjectAnswers } from './subjects';
import { testAnswers } from './tests';
import type { AnswerGroup, AnswerSheet, SheetTexts } from './types';

export type { AnswerGroup, SheetTexts };

const ANSWERS: Partial<Record<WorksheetId, AnswerSheet>> = { ...basicAnswers, ...testAnswers, ...subjectAnswers, ...grades45Answers };

export const groupTitle = (ws: SheetTexts, { task, title }: AnswerGroup): string | null => title ?? (task ? ws.answers.task(task) : null);

// Prazan niz = na listu nema šta da se provjeri (bojanke, crtanje, slobodno pisanje).
export function answersFor(id: WorksheetId, ws: SheetTexts): AnswerGroup[] {
  const pack = WORKSHEET_PACKS[id];
  if (!pack) return ANSWERS[id]?.(ws) ?? [];
  return pack.flatMap((sid, i) =>
    (ANSWERS[sid]?.(ws) ?? []).map((group) => ({
      cols: group.cols,
      items: group.items,
      title: [`${ws.labels.winterPack.day} ${i + 1} — ${ws.sheets[sid].title}`, groupTitle(ws, group)].filter(Boolean).join(', '),
    })),
  );
}
