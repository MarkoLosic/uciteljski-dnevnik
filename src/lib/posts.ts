import { CATEGORIES, type Category, type PostMeta } from '../types/post';
import { localeInfo, type Locale } from '../i18n/config';
import { validateFrontmatter } from './frontmatter';
import { perLocale } from './perLocale';

// Frontmatter parsira plugin markdown-posts u vite.config.ts. Isti .md fajl se uvozi dvaput:
// `?meta` (naslov, datum… — jedan mali chunk po jeziku, postMeta/<jezik>.ts) i bez upita (tekst — zaseban chunk,
// učitava se tek kad se članak otvori). Putanja: content/posts/<jezik>/<slug>.md.
const metaLoaders: Record<Locale, () => Promise<{ default: Record<string, unknown> }>> = {
  sr: () => import('./postMeta/sr'),
  en: () => import('./postMeta/en'),
  hr: () => import('./postMeta/hr'),
  bs: () => import('./postMeta/bs'),
  de: () => import('./postMeta/de'),
};

const contentModules = import.meta.glob('../content/posts/*/*.md', { import: 'default' }) as Record<
  string,
  () => Promise<string>
>;

interface RawMeta {
  data: unknown;
  readingMinutes: number;
  image?: string;
}

const posts = perLocale(async (locale): Promise<PostMeta[]> => {
  const modules = (await metaLoaders[locale]()).default as Record<string, RawMeta>;
  return Object.entries(modules)
    .map(([filepath, { data, readingMinutes, image }]): PostMeta => {
      const filename = filepath.replace(/\?.*$/, '').split('/').slice(-1)[0];
      const frontmatter = validateFrontmatter(data, `${locale}/${filename}`);
      return { slug: filename.replace(/\.md$/, ''), locale, ...frontmatter, readingMinutes, image };
    })
    .sort((a, b) =>
      a.date === b.date ? a.title.localeCompare(b.title, localeInfo[locale].tag) : b.date.localeCompare(a.date),
    );
});

export const preloadPosts = posts.preload;

const contentOf = (locale: Locale, slug: string) => contentModules[`../content/posts/${locale}/${slug}.md`];

// Postoji li članak na jeziku — bez učitavanja podataka tog jezika (izbor jezika, hreflang, podnožje).
export function hasPost(locale: Locale, slug: string): boolean {
  return contentOf(locale, slug) !== undefined;
}

export function hasPosts(locale: Locale): boolean {
  return Object.keys(contentModules).some((file) => file.startsWith(`../content/posts/${locale}/`));
}

export function getAllPosts(locale: Locale): PostMeta[] {
  return posts.read(locale);
}

export function getPostBySlug(locale: Locale, slug: string): PostMeta | null {
  return getAllPosts(locale).find((post) => post.slug === slug) ?? null;
}

// Sirovi Markdown članka; `null` ako članak ne postoji.
export function loadPostContent(locale: Locale, slug: string): Promise<string> | null {
  return contentOf(locale, slug)?.() ?? null;
}

export function getPostsByCategory(locale: Locale, category: Category): PostMeta[] {
  return getAllPosts(locale).filter((post) => post.category === category);
}

export function getAllCategories(locale: Locale): Category[] {
  const used = new Set(getAllPosts(locale).map((post) => post.category));
  return CATEGORIES.filter((category) => used.has(category));
}

export function getRecentPosts(locale: Locale, count: number): PostMeta[] {
  return getAllPosts(locale).slice(0, count);
}

// Za kraj članka: prvo iz iste kategorije, pa najnoviji ostali.
export function getRelatedPosts(post: PostMeta, count: number): PostMeta[] {
  const others = getAllPosts(post.locale).filter((p) => p.slug !== post.slug);
  const same = others.filter((p) => p.category === post.category);
  return [...same, ...others.filter((p) => p.category !== post.category)].slice(0, count);
}
