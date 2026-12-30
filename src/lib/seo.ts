import { siteConfig } from '../config/site';
import type { Dictionary } from '../i18n/fullDictionary';
import type { CoreDictionary } from '../i18n/locales/sr';
import type { GameId, WorksheetId } from '../games/ids';
import { categoryText, type WorksheetCategory } from '../games/categories';
import { TEKST } from '../roditelji/tekst';
import type { Tema } from '../roditelji/types';
import type { CountryFrontmatter } from '../types/country';

// Deli se između stranica (usePageMeta) i vite.config.ts (statični HTML po ruti, RSS),
// zato ne sme da uvozi ništa što zavisi od okruženja.

export interface PageMetaText {
  title: string | null; // bez imena sajta; `null` = početna („Ime sajta — tagline“)
  description: string;
}

export function documentTitle(title: string | null, t: CoreDictionary): string {
  return title ? `${title} — ${siteConfig.name}` : `${siteConfig.name} — ${t.site.tagline}`;
}

export const pageMeta = {
  home: (t: CoreDictionary): PageMetaText => ({ title: null, description: t.site.description }),
  blog: (t: CoreDictionary): PageMetaText => ({ title: t.blog.title, description: t.blog.description }),
  about: (t: CoreDictionary): PageMetaText => ({ title: t.about.title, description: t.about.description }),
  games: (t: CoreDictionary): PageMetaText => ({ title: t.games.title, description: t.games.intro }),
  game: (t: CoreDictionary, id: GameId): PageMetaText => ({
    title: `${t.games.list[id].title} — ${t.games.title}`,
    description: `${t.games.list[id].short} ${t.games.metaNote}`,
  }),
  world: (t: CoreDictionary): PageMetaText => ({ title: t.world.title, description: t.world.description }),
  lektire: (t: CoreDictionary): PageMetaText => ({ title: t.lektire.title, description: t.lektire.description }),
  tests: (): PageMetaText => ({ title: 'Generator provjera znanja', description: 'Napravite provjeru iz matematike za 1–5. razred. Izaberite oblast, težinu i grupe, podesite bodovanje i odštampajte zadatke i rješenja.' }),
  classroom: (): PageMetaText => ({ title: 'Interaktivna učionica', description: 'Alati za rad na tabli i projektoru. Pokrenite tajmer, podijelite razred u grupe ili vježbajte uz sat, brojevnu pravu i razlomke.' }),
  parents: (): PageMetaText => ({ title: `${TEKST.naslov}: gradivo za roditelje`, description: TEKST.opis }),
  parentsTonight: (): PageMetaText => ({ title: `${TEKST.veceras}: 10 minuta vježbe sa djetetom`, description: TEKST.vecerasOpis }),
  parentTopic: (tema: Tema): PageMetaText => ({ title: tema.naslov, description: tema.opis }),
  copyright: (t: CoreDictionary): PageMetaText => ({ title: t.copyright.title, description: t.copyright.description }),
  privacy: (t: CoreDictionary): PageMetaText => ({ title: t.privacy.title, description: t.privacy.description }),
  contact: (t: CoreDictionary): PageMetaText => ({ title: t.contact.title, description: t.contact.description }),
  country: (t: CoreDictionary, country: Pick<CountryFrontmatter, 'name' | 'excerpt'>): PageMetaText => ({
    title: `${country.name} — ${t.world.title}`,
    description: country.excerpt,
  }),
  worksheets: (t: CoreDictionary): PageMetaText => ({
    title: t.games.worksheet.sectionTitle,
    description: t.games.worksheet.sectionText,
  }),
  mathGenerator: (t: Dictionary): PageMetaText => ({
    title: t.games.worksheet.generator.title,
    description: t.games.worksheet.generator.description,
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
