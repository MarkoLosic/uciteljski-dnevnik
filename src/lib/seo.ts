import { siteConfig } from '../config/site';
import type { Dictionary } from '../i18n/dictionaries';
import type { GameId, WorksheetId } from '../games/ids';
import { categoryText, type WorksheetCategory } from '../games/categories';
import type { CountryFrontmatter } from '../types/country';

// Deli se između stranica (usePageMeta) i vite.config.ts (statični HTML po ruti, RSS),
// zato ne sme da uvozi ništa što zavisi od okruženja.

export interface PageMetaText {
  title: string | null; // bez imena sajta; `null` = početna („Ime sajta — tagline“)
  description: string;
}

export function documentTitle(title: string | null, t: Dictionary): string {
  return title ? `${title} — ${siteConfig.name}` : `${siteConfig.name} — ${t.site.tagline}`;
}

export const pageMeta = {
  home: (t: Dictionary): PageMetaText => ({ title: null, description: t.site.description }),
  blog: (t: Dictionary): PageMetaText => ({ title: t.blog.title, description: t.blog.description }),
  about: (t: Dictionary): PageMetaText => ({ title: t.about.title, description: t.about.description }),
  games: (t: Dictionary): PageMetaText => ({ title: t.games.title, description: t.games.intro }),
  game: (t: Dictionary, id: GameId): PageMetaText => ({
    title: `${t.games.list[id].title} — ${t.games.title}`,
    description: t.games.list[id].short,
  }),
  world: (t: Dictionary): PageMetaText => ({ title: t.world.title, description: t.world.description }),
  lektire: (t: Dictionary): PageMetaText => ({ title: t.lektire.title, description: t.lektire.description }),
  copyright: (t: Dictionary): PageMetaText => ({ title: t.copyright.title, description: t.copyright.description }),
  contact: (t: Dictionary): PageMetaText => ({ title: t.contact.title, description: t.contact.description }),
  country: (t: Dictionary, country: Pick<CountryFrontmatter, 'name' | 'excerpt'>): PageMetaText => ({
    title: `${country.name} — ${t.world.title}`,
    description: country.excerpt,
  }),
  worksheets: (t: Dictionary): PageMetaText => ({
    title: t.games.worksheet.sectionTitle,
    description: t.games.worksheet.sectionText,
  }),
  worksheetCategory: (t: Dictionary, category: WorksheetCategory): PageMetaText => ({
    title: categoryText(t.games.worksheet.categories, category).title,
    description: categoryText(t.games.worksheet.categories, category).description,
  }),
  worksheet: (t: Dictionary, id: WorksheetId): PageMetaText => ({
    title: `${t.games.worksheet.eyebrow}: ${t.games.worksheet.sheets[id].title}`,
    description: t.games.worksheet.about[id]?.text ?? t.games.worksheet.sheets[id].text,
  }),
};
