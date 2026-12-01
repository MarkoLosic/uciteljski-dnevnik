// Množina za srpski, bosanski i hrvatski: 1 list, 2 lista, 5 listova (21 list, 22 lista, 11–14 listova).
// Deli se sa vite.config.ts preko rečnika, pa ne sme uvoziti ništa zavisno od okruženja.
export function slavicPlural(n: number, one: string, few: string, many: string): string {
  const d = n % 10;
  const dd = n % 100;
  if (d === 1 && dd !== 11) return one;
  if (d >= 2 && d <= 4 && (dd < 12 || dd > 14)) return few;
  return many;
}
