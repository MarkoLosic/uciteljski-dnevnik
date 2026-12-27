// Razredi kojima je list namijenjen, za filter u katalogu. Čita se iz uzrasta u „O ovom listu“
// („2–4. razred“, „Ages 5–7, Grade 1“, „4–8 Jahre“), da se isti podatak ne piše na dva mjesta.
export const LEVELS = ['preschool', '1', '2', '3', '4', '5'] as const;
export type Level = (typeof LEVELS)[number];

export const isLevel = (value: string | null): value is Level => LEVELS.some((level) => level === value);

const FIRST_GRADE_AGE = 6;

export function levelsOf(age: string | undefined): Level[] {
  const levels = new Set<Level>();
  for (const part of (age ?? '').split(',')) {
    const [from, to = from] = (part.match(/\d+/g) ?? []).map(Number);
    if (from === undefined) continue;
    if (/razred|grade|klasse/i.test(part)) {
      for (let grade = from; grade <= to; grade++) addGrade(levels, grade);
    } else {
      if (from < FIRST_GRADE_AGE) levels.add('preschool');
      // „4–8 godina“ = predškolci, 1. i 2. razred: prvi razred počinje sa šest godina.
      for (let a = Math.max(from, FIRST_GRADE_AGE); a < to; a++) addGrade(levels, a - FIRST_GRADE_AGE + 1);
    }
  }
  return LEVELS.filter((level) => levels.has(level));
}

function addGrade(levels: Set<Level>, grade: number) {
  const level = String(grade);
  if (isLevel(level)) levels.add(level);
}
