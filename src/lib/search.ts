// Pretraga bez obzira na velika slova, dijakritike i pismo: „zivotinje“, „Životinje“ i „животиње“ su isto.
const CYRILLIC: Record<string, string> = {
  а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', ђ: 'd', е: 'e', ж: 'z', з: 'z', и: 'i', ј: 'j', к: 'k', л: 'l', љ: 'lj', м: 'm',
  н: 'n', њ: 'nj', о: 'o', п: 'p', р: 'r', с: 's', т: 't', ћ: 'c', у: 'u', ф: 'f', х: 'h', ц: 'c', ч: 'c', џ: 'dz', ш: 's',
};

export function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .replace(/[а-џ]/g, (letter) => CYRILLIC[letter] ?? letter)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ|dj/g, 'd')
    .replace(/ß/g, 'ss')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

// Riječi upita bez zadnjeg samoglasnika, da „životinja“ nađe i „životinje“.
export function searchTerms(query: string): string[] {
  return normalizeText(query)
    .split(' ')
    .filter(Boolean)
    .map((word) => (word.length > 4 ? word.replace(/[aeiou]$/, '') : word));
}

// `text` je već normalizovan. Riječi od 1–3 slova traže se samo na početku riječi („sat“ ne nalazi „desatak“).
export function matchesAll(text: string, terms: string[]): boolean {
  return terms.every((term) => (term.length > 3 ? text.includes(term) : ` ${text}`.includes(` ${term}`)));
}
