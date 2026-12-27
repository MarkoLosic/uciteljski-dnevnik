import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Brush, Clock, Gamepad2, GraduationCap, Languages, Leaf, Music, Palette, Printer } from 'lucide-react';
import Icon from '../components/Icon';
import { useLocale } from '../i18n/LocaleContext';
import { WORKSHEET_GROUP_ORDER, WORKSHEET_GROUPS, worksheetsFor, type WorksheetGroup } from '../games/ids';
import { usePageMeta } from '../lib/usePageMeta';
import { pageMeta } from '../lib/seo';
import WorksheetCard from '../components/WorksheetCard';
import { WORKSHEET_CATEGORY_IDS } from '../games/categories';

const GROUP_ORDER = WORKSHEET_GROUP_ORDER;

export default function WorksheetsPage() {
  const { locale, t, paths } = useLocale();
  const g = t.games;
  const sheetIds = worksheetsFor(locale);
  const [selectedGroup, setSelectedGroup] = useState<WorksheetGroup | 'all'>('all');

  const filter = g.worksheet.filter;

  usePageMeta(pageMeta.worksheets(t));

  const displayedGroups = selectedGroup === 'all' ? GROUP_ORDER : [selectedGroup];

  return (
    <div className="wrap pt-[96px] sm:pt-[130px]">
      <header className="max-w-[800px]">
        <div className="flex items-center gap-2">
          <span className="eyebrow">{g.worksheet.sectionEyebrow}</span>
        </div>
        <h1 className="page-title mt-2 mb-4 sm:mb-5">{g.worksheet.sectionTitle}</h1>
        <p className="text-base sm:text-xl text-muted leading-relaxed">{g.worksheet.sectionText}</p>
        <div className="mt-5 sm:mt-6 flex flex-wrap items-center gap-2.5">
          <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-xs sm:px-3.5 sm:py-1.5 sm:text-[13.5px] text-muted">
            <Printer aria-hidden="true" className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-accent" />
            {g.worksheet.catalogCount(sheetIds.length)}
          </p>
          <Link
            to={paths.games}
            className="focus-ring inline-flex items-center gap-2 rounded-full border border-accent/40 bg-surface-2 px-3 py-1 text-xs sm:px-3.5 sm:py-1.5 sm:text-[13.5px] font-semibold text-accent transition-colors hover:border-accent"
          >
            <Gamepad2 aria-hidden="true" className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            {t.nav.games}
          </Link>
        </div>
      </header>

      {/* Tematske stranice: posebne adrese sa uvodom, da ih pretraživači nađu (src/games/categories.ts). */}
      <nav aria-labelledby="teme-listova" className="mt-8 sm:mt-10">
        <h2 id="teme-listova" className="eyebrow">
          {g.worksheet.categoriesTitle}
        </h2>
        <ul className="mt-3 flex flex-wrap gap-2">
          {WORKSHEET_CATEGORY_IDS.map((category) => (
            <li key={category}>
              <Link
                to={paths.worksheetCategory(category)}
                className="focus-ring inline-flex items-center rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
              >
                {g.worksheet.categories[category].title}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* Filter kategorija: Horizontalno skrolovanje na telefonu, raspodela na većim ekranima */}
      <nav aria-label={filter.label} className="mt-8 sm:mt-10 flex gap-2 border-b border-line pb-3 sm:pb-4 overflow-x-auto no-scrollbar sm:flex-wrap">
        <button
          type="button"
          onClick={() => setSelectedGroup('all')}
          aria-pressed={selectedGroup === 'all'}
          className={`focus-ring inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-semibold transition-all ${
            selectedGroup === 'all'
              ? 'bg-accent text-accent-ink shadow-sm'
              : 'border border-line bg-surface text-muted hover:bg-surface-2 hover:text-ink'
          }`}
        >
          {filter.all} ({sheetIds.length})
        </button>
        {GROUP_ORDER.map((group) => {
          const count = WORKSHEET_GROUPS[group].filter((id) => sheetIds.includes(id)).length;
          if (count === 0) return null;
          const isActive = selectedGroup === group;
          return (
            <button
              key={group}
              type="button"
              onClick={() => setSelectedGroup(group)}
              aria-pressed={isActive}
              className={`focus-ring inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-semibold transition-all ${
                isActive
                  ? 'bg-accent text-accent-ink shadow-sm'
                  : 'border border-line bg-surface text-muted hover:bg-surface-2 hover:text-ink'
              }`}
            >
              {group === 'books' && <BookOpen aria-hidden="true" className="h-3.5 w-3.5 sm:h-4 sm:w-4" />}
              {group === 'tests' && <GraduationCap aria-hidden="true" className="h-3.5 w-3.5 sm:h-4 sm:w-4" />}
              {group === 'coloring' && <Palette aria-hidden="true" className="h-3.5 w-3.5 sm:h-4 sm:w-4" />}
              {group === 'time' && <Clock aria-hidden="true" className="h-3.5 w-3.5 sm:h-4 sm:w-4" />}
              {group === 'language' && <Languages aria-hidden="true" className="h-3.5 w-3.5 sm:h-4 sm:w-4" />}
              {group === 'world' && <Leaf aria-hidden="true" className="h-3.5 w-3.5 sm:h-4 sm:w-4" />}
              {group === 'art' && <Brush aria-hidden="true" className="h-3.5 w-3.5 sm:h-4 sm:w-4" />}
              {group === 'music' && <Music aria-hidden="true" className="h-3.5 w-3.5 sm:h-4 sm:w-4" />}
              {filter.groups[group]} ({count})
            </button>
          );
        })}
      </nav>

      {/* Spisak listova po grupama */}
      <div className="mt-8 sm:mt-10 space-y-10 sm:space-y-14">
        {displayedGroups.map((group) => {
          const ids = WORKSHEET_GROUPS[group].filter((id) => sheetIds.includes(id));
          if (!ids.length) return null;

          return (
            <section key={group} aria-labelledby={`naslov-${group}`}>
              <div className="mb-4 sm:mb-5 flex items-center justify-between border-b border-line/60 pb-2.5 sm:pb-3">
                <h2 id={`naslov-${group}`} className="text-lg font-bold tracking-tight sm:text-2xl flex items-center gap-2 sm:gap-2.5">
                  {group === 'books' && <BookOpen aria-hidden="true" className="h-5 w-5 sm:h-6 sm:w-6 text-accent" />}
                  {group === 'tests' && <GraduationCap aria-hidden="true" className="h-5 w-5 sm:h-6 sm:w-6 text-accent" />}
                  {group === 'coloring' && <Palette aria-hidden="true" className="h-5 w-5 sm:h-6 sm:w-6 text-accent" />}
                  {group === 'time' && <Clock aria-hidden="true" className="h-5 w-5 sm:h-6 sm:w-6 text-accent" />}
                  {group === 'language' && <Languages aria-hidden="true" className="h-5 w-5 sm:h-6 sm:w-6 text-accent" />}
                  {group === 'world' && <Leaf aria-hidden="true" className="h-5 w-5 sm:h-6 sm:w-6 text-accent" />}
                  {group === 'art' && <Brush aria-hidden="true" className="h-5 w-5 sm:h-6 sm:w-6 text-accent" />}
                  {group === 'music' && <Music aria-hidden="true" className="h-5 w-5 sm:h-6 sm:w-6 text-accent" />}
                  {g.worksheet.groups[group]}
                </h2>
                <span className="font-mono text-xs font-semibold text-muted">
                  {g.worksheet.groupCount(group, ids.length)}
                </span>
              </div>
              <ul className="grid gap-3.5 sm:gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {ids.map((id) => (
                  <li key={id}>
                    <WorksheetCard id={id} />
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>

      {/* Promotivni baner za digitalne igre */}
      <section className="pt-20 sm:pt-24" aria-labelledby="igre-promo">
        <div className="card border-accent/30 bg-surface-2/60 p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-[620px]">
            <span className="eyebrow">{g.eyebrow}</span>
            <h2 id="igre-promo" className="section-title mt-1.5 mb-2.5">
              {g.title}
            </h2>
            <p className="text-[15.5px] text-muted">{g.intro}</p>
          </div>
          <Link to={paths.games} className="btn btn-primary focus-ring shrink-0">
            <Gamepad2 aria-hidden="true" className="h-5 w-5" />
            {t.nav.games}
            <Icon name="arrow" />
          </Link>
        </div>
      </section>

      {/* Promotivni baner za pripreme */}
      <section className="pt-12 sm:pt-16 pb-16" aria-labelledby="pripreme-za-nastavu">
        <div className="card border-line p-6 sm:p-8">
          <span className="eyebrow">{t.pripremePromo.eyebrow}</span>
          <h2 id="pripreme-za-nastavu" className="section-title mt-2 mb-3">
            {t.pripremePromo.title}
          </h2>
          <p className="max-w-[760px] text-[15.5px] text-muted">{t.pripremePromo.desc}</p>
          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            <a href="/pripreme" className="btn btn-primary focus-ring">
              {t.pripremePromo.ctaAll}
              <Icon name="arrow" />
            </a>
            {[1, 2, 3, 4, 5].map((r) => (
              <a
                key={r}
                href={`/pripreme/${r}-razred`}
                className="btn btn-ghost focus-ring text-sm"
              >
                {t.pripremePromo.gradeLabel(r)}
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
