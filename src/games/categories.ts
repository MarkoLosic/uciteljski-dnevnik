import type { Locale } from '../i18n/config';
import type { WorksheetId } from './ids';

// Tematske stranice radnih listova (/radni-listovi/<slug>): uvodni tekst + linkovi na listove.
// Za razliku od WORKSHEET_GROUPS, list može biti u više kategorija (npr. 1. razred i godišnja doba).
// Deli se sa vite.config.ts, pa ne sme uvoziti ništa zavisno od okruženja.
export const WORKSHEET_CATEGORIES = {
  animals: [
    'coloringWildAnimals',
    'coloringForestAnimals',
    'coloringPuppies',
    'coloringBunnies',
    'coloringInsects',
    'coloringAnimals',
    'coloringPets',
    'coloringSafari',
    'coloringJungle',
    'coloringUnderwater',
    'coloringDino',
  ],
  seasons: [
    'coloringSeasons',
    'coloringSpring',
    'coloringSummer',
    'coloringSummerDays',
    'coloringAutumn',
    'coloringLeaves',
    'coloringWinter',
    'winterBreakPack',
    'coloringWeather',
    'coloringFlowers',
    'timeYear',
  ],
  preschool: [
    'trace',
    'lines',
    'waves',
    'outlines',
    'dots',
    'maze',
    'colors',
    'count',
    'quantity',
    'sizes',
    'shapes',
    'pattern',
    'odd',
    'match',
    'differences',
    'colorByNumber',
    'coloringNumbers',
    'winterBreakPack',
  ],
  grade1: [
    'testGrade1',
    'latin',
    'cyrillic',
    'initialLetterLatin',
    'initialLetterCyrillic',
    'letterMatchLatin',
    'letterMatchCyrillic',
    'syllablesLatin',
    'syllablesCyrillic',
    'numbers',
    'adding',
    'subtraction',
    'compareNumbers',
    'missingNumbers',
    'mathAdd10',
    'mathSub10',
    'mathMissing',
    'mathHouses',
    'mathAddSub20',
    'mathNumberLine',
    'timeDayParts',
    'timeWeek',
    'testMathOperations',
    'testNatureSociety',
  ],
  grade2: [
    'testGrade2',
    'homeWorkbookMath2',
    'mathAddSub100',
    'mathPyramids',
    'mathEvenOdd',
    'mathMoney',
    'mathMultiply',
    'mathMultiplicationGrid',
    'mathDivide',
    'mathWordProblems',
    'timeClock',
    'timeClockRead',
    'timeDaysOrder',
    'timeCalendar',
    'timeYear',
    'scriptBridge',
    'testMathOperations',
    'testLanguageGrammar',
    'testMultiplicationDivision',
    'testReadingComprehension',
  ],
  grade3: [
    'testGrade3',
    'mathMultiply',
    'mathMultiplicationGrid',
    'mathDivide',
    'mathWordProblems',
    'mathGeometry',
    'mathFractions',
    'mathRomanNumerals',
    'timeClockMath',
    'timeCalendar',
    'scriptBridge',
    'writingHandbookLatin',
    'writingHandbookCyrillic',
    'testMultiplicationDivision',
    'testLanguageGrammar',
    'testNatureSociety',
    'testReadingComprehension',
  ],
} as const satisfies Record<string, readonly WorksheetId[]>;

export type WorksheetCategory = keyof typeof WORKSHEET_CATEGORIES;

export const WORKSHEET_CATEGORY_IDS = Object.keys(WORKSHEET_CATEGORIES) as WorksheetCategory[];

// Slug ide iza slug-a radnih listova: /radni-listovi/bojanke-zivotinje, /en/worksheets/animal-coloring-pages.
// Id-jevi listova su camelCase, pa se slugovi sa crticom ne mogu poklopiti sa njima.
const SLAVIC_SLUGS: Record<WorksheetCategory, string> = {
  animals: 'bojanke-zivotinje',
  seasons: 'bojanke-godisnja-doba',
  preschool: 'za-predskolce',
  grade1: '1-razred',
  grade2: '2-razred',
  grade3: '3-razred',
};

export const WORKSHEET_CATEGORY_SLUGS: Record<Locale, Record<WorksheetCategory, string>> = {
  sr: SLAVIC_SLUGS,
  bs: SLAVIC_SLUGS,
  hr: SLAVIC_SLUGS,
  en: {
    animals: 'animal-coloring-pages',
    seasons: 'seasons-coloring-pages',
    preschool: 'preschool',
    grade1: 'grade-1',
    grade2: 'grade-2',
    grade3: 'grade-3',
  },
  de: {
    animals: 'ausmalbilder-tiere',
    seasons: 'ausmalbilder-jahreszeiten',
    preschool: 'vorschule',
    grade1: 'klasse-1',
    grade2: 'klasse-2',
    grade3: 'klasse-3',
  },
};

export function categoryFromSlug(locale: Locale, slug: string): WorksheetCategory | null {
  const slugs = WORKSHEET_CATEGORY_SLUGS[locale];
  return WORKSHEET_CATEGORY_IDS.find((c) => slugs[c] === slug) ?? null;
}

export function categoriesOf(id: WorksheetId): WorksheetCategory[] {
  return WORKSHEET_CATEGORY_IDS.filter((c) => (WORKSHEET_CATEGORIES[c] as readonly string[]).includes(id));
}

export interface CategoryText {
  title: string; // h1 i naslov stranice
  description: string; // meta opis (do ~160 znakova)
  intro: string[]; // uvodni pasusi
}

export type WorksheetCategoryTexts = Record<WorksheetCategory, CategoryText>;
