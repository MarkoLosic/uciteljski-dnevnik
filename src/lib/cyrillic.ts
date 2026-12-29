// Preslovljavanje latinice u ćirilicu; bez zavisnosti (koriste ga listovi, stranice za roditelje i vite.config.ts).
const DIGRAPHS: [string, string][] = [
  ['DŽ', 'Џ'], ['Dž', 'Џ'], ['dž', 'џ'],
  ['LJ', 'Љ'], ['Lj', 'Љ'], ['lj', 'љ'],
  ['NJ', 'Њ'], ['Nj', 'Њ'], ['nj', 'њ'],
];
const LETTERS: Record<string, string> = {
  A: 'А', B: 'Б', V: 'В', G: 'Г', D: 'Д', Đ: 'Ђ', E: 'Е', Ž: 'Ж', Z: 'З', I: 'И', J: 'Ј', K: 'К', L: 'Л', M: 'М', N: 'Н',
  O: 'О', P: 'П', R: 'Р', S: 'С', T: 'Т', Ć: 'Ћ', U: 'У', F: 'Ф', H: 'Х', C: 'Ц', Č: 'Ч', Š: 'Ш',
  a: 'а', b: 'б', v: 'в', g: 'г', d: 'д', đ: 'ђ', e: 'е', ž: 'ж', z: 'з', i: 'и', j: 'ј', k: 'к', l: 'л', m: 'м', n: 'н',
  o: 'о', p: 'п', r: 'р', s: 'с', t: 'т', ć: 'ћ', u: 'у', f: 'ф', h: 'х', c: 'ц', č: 'ч', š: 'ш',
};

// U našim tekstovima nema riječi u kojima su „dž“, „lj“ i „nj“ dva glasa (npr. „nadživjeti“), pa je preslovljavanje jednoznačno.
export function toCyrillic(text: string): string {
  let out = text;
  for (const [lat, cyr] of DIGRAPHS) out = out.split(lat).join(cyr);
  return [...out].map((ch) => LETTERS[ch] ?? ch).join('');
}
