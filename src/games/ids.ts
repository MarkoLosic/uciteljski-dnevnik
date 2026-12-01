// Deli se između rečnika (tekst igara), registra igara i vite.config.ts (sitemap), zato je u posebnom fajlu.
import type { Locale } from '../i18n/config';

export const GAME_IDS = [
  'balloons',
  'colors',
  'shapes',
  'trace',
  'dots',
  'maze',
  'memory',
  'pattern',
  'count',
  'sizes',
  'coloring',
  'letters',
] as const;

export type GameId = (typeof GAME_IDS)[number];

export const SKILLS = ['fine', 'eyeHand', 'logic', 'memory', 'counting'] as const;

export type Skill = (typeof SKILLS)[number];

export const TOY_COLORS = ['red', 'blue', 'yellow', 'green', 'purple', 'orange'] as const;

export type ToyColor = (typeof TOY_COLORS)[number];

export const SHAPES = ['circle', 'square', 'triangle', 'star', 'heart'] as const;

export type Shape = (typeof SHAPES)[number];

// Sličice iz things.ts; ovde je samo spisak imena da rečnici ne bi uvozili ikone (i JSX).
export const THING_IDS = ['cat', 'dog', 'fish', 'bird', 'rabbit', 'turtle', 'snail', 'apple', 'star', 'flower', 'sun'] as const;

export type Thing = (typeof THING_IDS)[number];

export interface GameText {
  title: string;
  short: string;
  howTo: string;
}

export function isGameId(value: unknown): value is GameId {
  return typeof value === 'string' && (GAME_IDS as readonly string[]).includes(value);
}

// Radni listovi za štampu. Listovi sa istim id kao igra su njene papirne verzije (GamePlay linkuje na njih).
export const WORKSHEET_IDS = [
  'coloringClassroom',
  'coloringSeasons',
  'coloringSpring',
  'coloringSummer',
  'coloringAutumn',
  'coloringWinter',
  'coloringAnimals',
  'coloringSafari',
  'coloringPets',
  'coloringUnderwater',
  'coloringSubmarine',
  'coloringVehicles',
  'coloringConstruction',
  'coloringDino',
  'coloringCastle',
  'coloringSpace',
  'coloringProfessions',
  'coloringSports',
  'coloringMusic',
  'coloringBakery',
  'coloringLatin',
  'coloringCyrillic',
  'colorByNumber',
  'coloringScenes',
  'coloringHandWash',
  'coloringTraffic',
  'coloringFood',
  'coloringRecycle',
  'coloringFeelings',
  'coloringCircus',
  'coloringJungle',
  'coloringRobot',
  'coloringGarden',
  'coloringPirates',
  'coloringFair',
  'timeDayParts',
  'timeSequence',
  'timeClock',
  'timeRoutine',
  'timeWeek',
  'timeYear',
  'timeClockRead',
  'timeClockMath',
  'timeDaysOrder',
  'timeCalendar',
  'homeWorkbookMath2',
  'winterBreakPack',
  'coloringWildAnimals',
  'coloringForestAnimals',
  'coloringPuppies',
  'coloringBunnies',
  'coloringCars',
  'coloringFruitVeg',
  'coloringLeaves',
  'coloringNumbers',
  'coloringBasketball',
  'coloringSummerDays',
  'coloringFamily',
  'coloringFathersDay',
  'coloringEarth',
  'coloringBicycle',
  'coloringWeather',
  'coloringManners',
  'coloringTools',
  'coloringFlowers',
  'coloringInsects',
  'coloringPizza',
  'writingHandbookLatin',
  'writingHandbookCyrillic',
  'mathNumberLine',
  'mathHouses',
  'mathAdd10',
  'mathSub10',
  'mathMissing',
  'mathAddSub20',
  'mathPyramids',
  'mathAddSub100',
  'mathMultiply',
  'mathDivide',
  'mathWordProblems',
  'mathFractions',
  'mathGeometry',
  'mathEvenOdd',
  'mathMoney',
  'mathRomanNumerals',
  'mathMultiplicationGrid',
  'trace',
  'dots',
  'maze',
  'numbers',
  'latin',
  'cyrillic',
  'initialLetterLatin',
  'initialLetterCyrillic',
  'letterMatchLatin',
  'letterMatchCyrillic',
  'syllablesLatin',
  'syllablesCyrillic',
  'scriptBridge',
  'lines',
  'waves',
  'outlines',
  'colors',
  'count',
  'quantity',
  'adding',
  'subtraction',
  'compareNumbers',
  'missingNumbers',
  'sizes',
  'pattern',
  'odd',
  'match',
  'shapes',
  'differences',
  'symmetry',
  'copy',
  'testGrade1',
  'testGrade2',
  'testGrade3',
  'testGrade4',
  'testGrade5',
  'testMathOperations',
  'testLanguageGrammar',
  'testNatureSociety',
  'testReadingComprehension',
  'testMultiplicationDivision',
] as const;

export type WorksheetId = (typeof WORKSHEET_IDS)[number];

// Listovi koji imaju smisla samo na nekim jezicima; ostali su na svim.
export const WORKSHEET_LOCALES: Partial<Record<WorksheetId, readonly Locale[]>> = {
  cyrillic: ['sr', 'bs', 'hr'],
  coloringCyrillic: ['sr', 'bs', 'hr'],
  initialLetterCyrillic: ['sr', 'bs', 'hr'],
  letterMatchCyrillic: ['sr', 'bs', 'hr'],
  syllablesCyrillic: ['sr', 'bs', 'hr'],
  scriptBridge: ['sr', 'bs', 'hr'],
  // Tekst je na srpskom (ijekavica), a novac u KM — za čitaoce iz BiH.
  homeWorkbookMath2: ['sr', 'bs'],
  writingHandbookLatin: ['sr', 'bs'],
  writingHandbookCyrillic: ['sr', 'bs'],
};

// Grupe na stranici igara; naslov grupe je u `t.games.worksheet.groups`.
export const WORKSHEET_GROUPS = {
  // Priručnici i vježbanke od više strana — posebna grupa, prva na stranici, da se lako nađu.
  books: ['winterBreakPack', 'coloringWildAnimals', 'coloringForestAnimals', 'coloringPuppies', 'coloringBunnies', 'coloringCars', 'coloringFruitVeg', 'coloringLeaves', 'coloringNumbers', 'coloringBasketball', 'coloringSummerDays', 'coloringFamily', 'coloringFathersDay', 'coloringEarth', 'coloringBicycle', 'coloringWeather', 'coloringManners', 'coloringTools', 'coloringFlowers', 'coloringInsects', 'coloringPizza', 'homeWorkbookMath2', 'writingHandbookLatin', 'writingHandbookCyrillic'],
  tests: [
    'testGrade1',
    'testGrade2',
    'testGrade3',
    'testGrade4',
    'testGrade5',
    'testMathOperations',
    'testLanguageGrammar',
    'testNatureSociety',
    'testReadingComprehension',
    'testMultiplicationDivision',
  ],
  coloring: [
    'coloringClassroom',
    'coloringSeasons',
    'coloringSpring',
    'coloringSummer',
    'coloringAutumn',
    'coloringWinter',
    'coloringAnimals',
    'coloringSafari',
    'coloringPets',
    'coloringUnderwater',
    'coloringSubmarine',
    'coloringVehicles',
    'coloringConstruction',
    'coloringDino',
    'coloringCastle',
    'coloringSpace',
    'coloringProfessions',
    'coloringSports',
    'coloringMusic',
    'coloringBakery',
    'coloringLatin',
    'coloringCyrillic',
    'colorByNumber',
    'coloringScenes',
    'coloringHandWash',
    'coloringTraffic',
    'coloringFood',
    'coloringRecycle',
    'coloringFeelings',
    'coloringCircus',
    'coloringJungle',
    'coloringRobot',
    'coloringGarden',
    'coloringPirates',
    'coloringFair',
    'colors',
  ],
  time: [
    'timeSequence',
    'timeDayParts',
    'timeRoutine',
    'timeClock',
    'timeClockRead',
    'timeClockMath',
    'timeWeek',
    'timeDaysOrder',
    'timeCalendar',
    'timeYear',
  ],
  writing: [
    'latin',
    'cyrillic',
    'initialLetterLatin',
    'initialLetterCyrillic',
    'letterMatchLatin',
    'letterMatchCyrillic',
    'syllablesLatin',
    'syllablesCyrillic',
    'scriptBridge',
    'numbers',
  ],
  motor: ['trace', 'lines', 'waves', 'outlines', 'dots', 'maze'],
  math: [
    'count',
    'quantity',
    'adding',
    'subtraction',
    'compareNumbers',
    'missingNumbers',
    'sizes',
    'mathNumberLine',
    'mathHouses',
    'mathAdd10',
    'mathSub10',
    'mathMissing',
    'mathAddSub20',
    'mathPyramids',
    'mathAddSub100',
    'mathMultiply',
    'mathDivide',
    'mathWordProblems',
    'mathFractions',
    'mathGeometry',
    'mathEvenOdd',
    'mathMoney',
    'mathRomanNumerals',
    'mathMultiplicationGrid',
  ],
  logic: ['pattern', 'odd', 'match', 'shapes', 'differences', 'symmetry', 'copy'],
} as const satisfies Record<string, readonly WorksheetId[]>;

export type WorksheetGroup = keyof typeof WORKSHEET_GROUPS;

export const WORKSHEET_GROUP_ORDER: WorksheetGroup[] = ['books', 'tests', 'coloring', 'time', 'writing', 'motor', 'math', 'logic'];

export function worksheetGroupOf(id: WorksheetId): WorksheetGroup {
  return WORKSHEET_GROUP_ORDER.find((g) => (WORKSHEET_GROUPS[g] as readonly string[]).includes(id)) ?? 'math';
}

export function isWorksheetId(value: unknown): value is WorksheetId {
  return typeof value === 'string' && (WORKSHEET_IDS as readonly string[]).includes(value);
}

export function hasWorksheet(id: GameId): id is GameId & WorksheetId {
  return isWorksheetId(id);
}

export function worksheetsFor(locale: Locale): WorksheetId[] {
  return WORKSHEET_IDS.filter((id) => WORKSHEET_LOCALES[id]?.includes(locale) ?? true);
}
