import { normalizeText, searchTerms } from './search';
import type { WorksheetGroup } from '../games/ids';

export const kinds = ['lessons', 'sheets', 'tests', 'games', 'parents', 'reading', 'posts', 'other'] as const;
export type Kind = (typeof kinds)[number];
export type Subject = WorksheetGroup | 'sport' | 'digital';
export interface Material {
  title: string;
  path: string;
  kind: Kind;
  subject?: Subject;
  grades?: string[];
  system?: string;
  keywords?: string;
}

export function parseQuery(input: string) {
  let grade = '';
  let program = '';
  const words = normalizeText(input)
    .replace(/\b(?:([1-5]|prvi|drugi|treci|cetvrti|peti)\s*(?:razred|klasse|grade)|(?:razred|klasse|grade)\s*([1-5]))\b/g,
      (_, before, after) => {
        const digit = before || after;
        const index = ['prvi', 'drugi', 'treci', 'cetvrti', 'peti'].indexOf(digit);
        grade = index < 0 ? digit : String(index + 1);
        return ' ';
      })
    .replace(/\b(rs|rpz|fbih|zjnpp)\b/g, (_, name) => {
      program = name === 'rs' || name === 'rpz' ? 'RS' : 'FBiH';
      return ' ';
    });
  const terms = searchTerms(words).filter((word) => !['i', 'u', 'za', 's', 'sa', 'do', 'the', 'for', 'und', 'fur'].includes(word));
  return { grade, program, terms };
}

export function indexMaterial(item: Material) {
  const title = normalizeText(item.title);
  const text = title + ' ' + normalizeText(item.keywords ?? '');
  return { ...item, normalized: title, text };
}

export function searchCatalog(
  items: ReturnType<typeof indexMaterial>[], terms: string[], grade: string, subject: string, program: string,
) {
  const groups = new Map<Kind, Material[]>();
  const has = (text: string, term: string) => /^\d+$/.test(term) ? (' ' + text + ' ').includes(' ' + term + ' ')
    : term.length < 4 ? (' ' + text).includes(' ' + term) : text.includes(term);
  const ranked: Material[][] = [[], [], []];
  for (const item of items) {
    if (grade && (item.grades ? !item.grades.includes(grade) : !terms.length)) continue;
    if (program && !item.system && !terms.length && !item.grades) continue;
    if (subject && item.subject !== subject) continue;
    if (program && item.system && item.system !== program) continue;
    if (!terms.every((term) => has(item.text, term))) continue;
    ranked[terms.every((term) => has(item.normalized, term)) ? 0 : terms.some((term) => has(item.normalized, term)) ? 1 : 2].push(item);
  }
  for (const rank of ranked) for (const item of rank) {
    const list = groups.get(item.kind) ?? [];
    list.push(item);
    groups.set(item.kind, list);
  }
  return groups;
}
