// Rješenja uz radne listove: koristi ih stranica lista i statični HTML (vite.config.ts), pa ovdje nema koda za browser.
import { sheetTranslation, translateAnswer, type SheetTranslation } from '../../i18n/subjectText/types';
import { digitalAnswers } from '../subjects/digital';
import { SPORT_IDS, MUSIC_LAB_IDS, ART_STUDIO_IDS, DIGITAL_IDS, WORLD_PRACTICE_IDS, LANGUAGE_PRACTICE_IDS, PRACTICE_IDS, THOUSAND_IDS, type WorksheetId } from '../ids';
import { worldPracticeAnswers } from '../subjects/worldPractice';
import { languagePracticeAnswers } from '../subjects/languagePractice';
import { practiceAnswers } from '../subjects/mathPractice';
import { thousandAnswers } from '../subjects/mathThousand';
import { WORKSHEET_PACKS } from '../packs';
import { basicAnswers } from './basic';
import { grades45Answers } from './grades45';
import { languageLessonAnswers } from './languageLessons';
import { subjectAnswers } from './subjects';
import { testAnswers } from './tests';
import { groupTitle, type AnswerGroup, type AnswerSheet, type SheetTexts } from './types';

export { groupTitle, type AnswerGroup, type SheetTexts };

const ANSWERS: Partial<Record<WorksheetId, AnswerSheet>> = { ...basicAnswers, ...testAnswers, ...subjectAnswers, ...grades45Answers, ...languageLessonAnswers };
for (const id of [...ART_STUDIO_IDS, ...MUSIC_LAB_IDS, ...SPORT_IDS]) {
  ANSWERS[id] = (ws) => {
    const { criterion, example, response } = ws.sheets[id];
    return [criterion, example, response].map((item, i) => ({ task: i + 1, cols: 1, items: [item] }));
  };
}
for (const id of DIGITAL_IDS) ANSWERS[id] = () => digitalAnswers(id);
for (const id of WORLD_PRACTICE_IDS) ANSWERS[id] = () => worldPracticeAnswers(id);
for (const id of LANGUAGE_PRACTICE_IDS) ANSWERS[id] = () => languagePracticeAnswers(id);
for (const id of PRACTICE_IDS) ANSWERS[id] = () => practiceAnswers(id);
for (const id of THOUSAND_IDS) ANSWERS[id] = () => thousandAnswers(id);

function translated(groups: AnswerGroup[], translation: SheetTranslation | null): AnswerGroup[] {
  if (!translation) return groups;
  return groups.map((group) => ({
    ...group,
    title: group.title && translateAnswer(group.title, translation),
    items: group.items.map((item) => translateAnswer(item, translation)),
  }));
}

// Prazan niz = na listu nema šta da se provjeri (bojanke, crtanje, slobodno pisanje).
export function answersFor(id: WorksheetId, ws: SheetTexts): AnswerGroup[] {
  const pack = WORKSHEET_PACKS[id];
  if (!pack) return translated(ANSWERS[id]?.(ws) ?? [], sheetTranslation(ws.subjectText, id));
  return pack.flatMap((sid, i) =>
    translated(ANSWERS[sid]?.(ws) ?? [], sheetTranslation(ws.subjectText, sid)).map((group) => ({
      cols: group.cols,
      items: group.items,
      title: [`${ws.labels.winterPack.day} ${i + 1} — ${ws.sheets[sid].title}`, groupTitle(ws, group)].filter(Boolean).join(', '),
    })),
  );
}
