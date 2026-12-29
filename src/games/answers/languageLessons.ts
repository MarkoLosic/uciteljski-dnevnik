// Rješenja listova iz subjects/languageLessons.tsx. Listovi za lektiru, opis, priču u slikama i pisana slova
// nemaju rješenja: odgovori zavise od teksta koji se obrađuje.
import type { WorksheetId } from '../ids';
import { DEGREES, DRAMA_TERMS, FROM_SMALL, IC_CIC, MEDIA_JOBS, NET_RULES, REAL_MAGIC, RHYMES, R_WORDS, SMALL_BIG, VOWEL_WORDS, type Match } from '../subjects/languageLessons';
import type { AnswerSheet } from './types';

const pairs = (list: Match | string[][]) => list.map(([a, b]) => `${a} – ${b}`);
const vowels = (word: string) => [...word].filter((ch) => 'aeiou'.includes(ch)).length;

export const languageLessonAnswers: Partial<Record<WorksheetId, AnswerSheet>> = {
  langFable: () => [
    { task: 1, items: ['puž: strpljiv, uporan, dobar', 'skakavac: hvalisav, podrugljiv, nepažljiv'] },
    { task: 2, items: ['B)  Upornost vrijedi više od hvalisanja.'] },
  ],
  langFairyTale: () => [{ task: 1, items: REAL_MAGIC.map(([s, magic]) => `${magic ? 'Č' : 'S'} – ${s}`) }],
  langPoem: () => [
    { task: 1, items: ['Pjesma ima 2 strofe i 8 stihova. Jedna strofa ima 4 stiha.'] },
    { task: 2, cols: 2, items: pairs(RHYMES) },
    { task: 3, items: ['npr. „po krovu polako pjesmu piše“ i „ode da spava u prvi mrak“'] },
  ],
  langDrama: () => [
    { task: 1, items: ['lica: Maja, Luka', 'Maja govori 3 puta', 'uputstva su riječi u zagradi: traži po torbi, šapatom, pokazuje prstom, opipa uho'] },
    { task: 2, items: pairs(DRAMA_TERMS) },
  ],
  langMedia: () => [
    { task: 2, items: pairs(MEDIA_JOBS) },
    { task: 3, items: NET_RULES.map(([s, yes]) => `${yes ? 'DA' : 'NE'} – ${s}`) },
  ],
  langVowels: () => [
    { task: 1, items: ['samoglasnici: A, E, I, O, U (5), a ostalih 25 su suglasnici'] },
    { task: 2, cols: 3, items: VOWEL_WORDS.map((w) => `${w} – ${vowels(w)}`) },
    { task: 3, items: [R_WORDS.filter(([, syllabic]) => syllabic).map(([w]) => w).join(', ')] },
    { task: 4, cols: 2, items: ['luk – lak ili lik', 'rak – rok', 'san – sin', 'bor – bar'] },
    { task: 5, items: ['npr. riba, kuća, voda'] },
  ],
  langNegation: () => [
    { task: 1, items: ['Ne idem u školu.', 'Nemam psa.', 'Neću sok od jabuke.', 'Nisam umoran.'] },
    { task: 2, cols: 2, items: ['ne radim', 'ne znam', 'neću', 'ne mogu', 'nemam', 'ne volim', 'nisam', 'nemoj'] },
    { task: 3, cols: 2, items: ['nesreća', 'nered', 'nestrpljiv', 'nepoznat'] },
    { task: 4, items: ['Znaš li ovu igru?', 'Voliš li čokoladu?', 'Ideš li na more?'] },
  ],
  langDirectSpeech: () => [
    { task: 1, items: ['Na pijaci smo kupili jabuke, kruške, šljive i grožđe.', 'U torbi imam ove stvari: knjigu, svesku, pernicu i užinu.', 'Čitam knjigu „Ježeva kućica“.'] },
    { task: 2, items: ['Mama pita: „Jesi li gladan?“', '„Dolazim odmah!“, viknu Luka.', '„Sutra“, reče baka, „idemo u šumu.“'] },
    { task: 3, items: ['Marko kaže da uči pjesmu.', 'Sestra reče da gleda film.', 'Učitelj pita ko čita.'] },
  ],
  langDiminutives: () => [
    { task: 1, items: SMALL_BIG.map((row) => row.join(' – ')) },
    { task: 2, cols: 2, items: pairs(FROM_SMALL) },
    { task: 3, cols: 2, items: pairs(IC_CIC) },
    { task: 4, items: ['stolica, ulica'] },
  ],
  langComparison: () => [
    { task: 1, cols: 2, items: DEGREES.map(([forms]) => forms.join(' – ')) },
    { task: 2, cols: 2, items: ['najjači', 'najljepši', 'viši', 'najjasniji'] },
    { task: 3, cols: 3, items: ['1. viši', '2. duža', '3. teži'] },
    { task: 4, items: ['npr. Ana je najbrža u našem razredu.'] },
  ],
};
