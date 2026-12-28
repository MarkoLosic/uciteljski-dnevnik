import type { Locale } from '../i18n/config';

export const CATEGORIES = [
  'AI alati u nastavi',
  'Etika i AI',
  'Metode rada',
  'Radionice',
  'Za roditelje',
  'Primjeri iz svijeta',
  'Iskustva iz prakse',
  'Vijesti',
  'Resursi',
] as const;

export type Category = (typeof CATEGORIES)[number];

// Kategorija u URL-u filtera (`/blog?kategorija=resursi`); ista na svim jezicima.
export const CATEGORY_SLUGS: Record<Category, string> = {
  'AI alati u nastavi': 'ai-alati',
  'Etika i AI': 'etika',
  'Metode rada': 'metode',
  Radionice: 'radionice',
  'Za roditelje': 'za-roditelje',
  'Primjeri iz svijeta': 'iz-svijeta',
  'Iskustva iz prakse': 'iskustva',
  Vijesti: 'vijesti',
  Resursi: 'resursi',
};

export interface PostMeta {
  slug: string;
  locale: Locale; // iz imena foldera: content/posts/<jezik>/
  title: string;
  date: string; // ISO format: "YYYY-MM-DD"
  updated?: string; // datum posljednje veće izmjene (opciono, ≥ date)
  excerpt: string;
  category: Category;
  readingMinutes: number; // procena iz broja reči (vite.config.ts)
  image?: string; // putanja prve slike iz članka (za og:image)
}

export interface PostFrontmatter {
  title: string;
  date: string;
  updated?: string;
  excerpt: string;
  category: Category;
}
