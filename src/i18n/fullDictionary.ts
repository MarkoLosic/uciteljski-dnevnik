import type { CoreDictionary } from './locales/sr';
import type { WorksheetTexts } from './worksheetTexts/sr';

type CoreGames = CoreDictionary['games'];

// Rječnik zajedno sa tekstom radnih listova (`t.games.worksheet.sheets`, `about`, `guides`…).
export type Dictionary = Omit<CoreDictionary, 'games'> & {
  games: Omit<CoreGames, 'worksheet'> & { worksheet: CoreGames['worksheet'] & WorksheetTexts };
};

export function withWorksheetTexts(core: CoreDictionary, texts: WorksheetTexts): Dictionary {
  return { ...core, games: { ...core.games, worksheet: { ...core.games.worksheet, ...texts } } };
}
