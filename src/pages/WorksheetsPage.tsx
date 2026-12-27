import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Gamepad2, Printer, Search as SearchIcon } from 'lucide-react';
import Icon from '../components/Icon';
import { useLocale } from '../i18n/LocaleContext';
import { WORKSHEET_GROUP_ORDER, WORKSHEET_GROUPS, worksheetGroupOf, worksheetsFor, type WorksheetGroup, type WorksheetId } from '../games/ids';
import { isLevel, LEVELS, levelsOf } from '../games/levels';
import { matchesAll, normalizeText, searchTerms } from '../lib/search';
import { usePageMeta } from '../lib/usePageMeta';
import { pageMeta } from '../lib/seo';
import EmptyState from '../components/EmptyState';
import WorksheetCard from '../components/WorksheetCard';
import { GROUP_ICONS } from '../components/worksheetGroupIcons';
import { categoriesFor, categoryText } from '../games/categories';

// Filter je u adresi, da se izbor može podijeliti i da „nazad“ sa lista vrati isti spisak.
const PARAMS = { query: 'trazi', level: 'razred', group: 'oblast' } as const;

export default function WorksheetsPage() {
  const { locale, t, paths } = useLocale();
  const g = t.games;
  const ws = g.worksheet;
  const filter = ws.filter;
  const [params, setParams] = useSearchParams();
  usePageMeta(pageMeta.worksheets(t));

  const urlQuery = params.get(PARAMS.query) ?? '';
  const [query, setQuery] = useState(urlQuery);
  const sentQuery = useRef(urlQuery);

  const setFilter = useCallback(
    (name: string, value: string | null) => {
      const next = new URLSearchParams(window.location.search);
      if (value) next.set(name, value);
      else next.delete(name);
      setParams(next, { replace: true });
    },
    [setParams],
  );

  // Kucanje filtrira odmah, a u adresu ide tek kad se zastane.
  useEffect(() => {
    if (query === sentQuery.current) return;
    const timer = setTimeout(() => {
      sentQuery.current = query;
      setFilter(PARAMS.query, query);
    }, 300);
    return () => clearTimeout(timer);
  }, [query, setFilter]);

  // Adresu je promijenio neko drugi (npr. klik na ovu stranicu u meniju).
  useEffect(() => {
    if (urlQuery === sentQuery.current) return;
    sentQuery.current = urlQuery;
    setQuery(urlQuery);
  }, [urlQuery]);

  const clear = () => {
    sentQuery.current = '';
    setQuery('');
    setParams({}, { replace: true });
  };

  const sheets = useMemo(
    () =>
      worksheetsFor(locale).map((id) => {
        const about = ws.about[id];
        const title = normalizeText(ws.sheets[id].title);
        const rest = [ws.sheets[id].text, about?.text ?? '', ws.groups[worksheetGroupOf(id)], ws.guides[id]?.links ?? ''].join(' ');
        return { id, title, text: `${title} ${normalizeText(rest)}`, levels: levelsOf(about?.age) };
      }),
    [locale, ws],
  );

  const levelParam = params.get(PARAMS.level);
  const level = isLevel(levelParam) ? levelParam : null;
  const group = WORKSHEET_GROUP_ORDER.find((x) => x === params.get(PARAMS.group)) ?? null;
  const levels = LEVELS.filter((l) => sheets.some((s) => s.levels.includes(l)));

  const terms = searchTerms(query);
  const matching = sheets.filter((s) => (level === null || s.levels.includes(level)) && matchesAll(s.text, terms));
  const found = [...matching.filter((s) => matchesAll(s.title, terms)), ...matching.filter((s) => !matchesAll(s.title, terms))].map((s) => s.id);
  const inGroup = (name: WorksheetGroup) => WORKSHEET_GROUPS[name].filter((id) => found.includes(id));
  const shown = group === null ? found : found.filter((id) => worksheetGroupOf(id) === group);
  const filtered = query !== '' || level !== null || group !== null;

  return (
    <div className="wrap pt-[96px] sm:pt-[130px]">
      <header className="max-w-[800px]">
        <div className="flex items-center gap-2">
          <span className="eyebrow">{ws.sectionEyebrow}</span>
        </div>
        <h1 className="page-title mt-2 mb-4 sm:mb-5">{ws.sectionTitle}</h1>
        <p className="text-base sm:text-xl text-muted leading-relaxed">{ws.sectionText}</p>
        <div className="mt-5 sm:mt-6 flex flex-wrap items-center gap-2.5">
          <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-xs sm:px-3.5 sm:py-1.5 sm:text-[13.5px] text-muted">
            <Printer aria-hidden="true" className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-accent" />
            {ws.catalogCount(sheets.length)}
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
          {ws.categoriesTitle}
        </h2>
        <ul className="mt-3 flex flex-wrap gap-2">
          {categoriesFor(locale).map((category) => (
            <li key={category}>
              <Link
                to={paths.worksheetCategory(category)}
                className="focus-ring inline-flex items-center rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
              >
                {categoryText(ws.categories, category).title}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <search className="mt-8 block sm:mt-10">
        <div className="relative max-w-[560px]">
          <SearchIcon aria-hidden="true" className="pointer-events-none absolute top-1/2 left-4 h-[18px] w-[18px] -translate-y-1/2 text-muted" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label={filter.search}
            placeholder={filter.placeholder}
            autoComplete="off"
            className="focus-ring h-12 w-full rounded-full border border-line-strong bg-surface pr-5 pl-11 text-base text-ink placeholder:text-muted"
          />
        </div>

        <FilterRow label={filter.level}>
          <FilterButton active={level === null} onClick={() => setFilter(PARAMS.level, null)}>
            {filter.anyLevel}
          </FilterButton>
          {levels.map((l) => (
            <FilterButton key={l} active={level === l} onClick={() => setFilter(PARAMS.level, l)}>
              {l === 'preschool' ? filter.preschool : filter.grade(l)}
            </FilterButton>
          ))}
        </FilterRow>

        <FilterRow label={filter.label}>
          <FilterButton active={group === null} onClick={() => setFilter(PARAMS.group, null)}>
            {filter.all} ({found.length})
          </FilterButton>
          {WORKSHEET_GROUP_ORDER.map((g) => {
            const count = inGroup(g).length;
            // Izabrana oblast ostaje vidljiva i bez rezultata, da se može isključiti.
            if (count === 0 && g !== group) return null;
            const GroupIcon = GROUP_ICONS[g];
            return (
              <FilterButton key={g} active={g === group} onClick={() => setFilter(PARAMS.group, g)}>
                <GroupIcon aria-hidden="true" className="h-4 w-4" />
                {filter.groups[g]} ({count})
              </FilterButton>
            );
          })}
        </FilterRow>
      </search>

      <div className="mt-5 flex min-h-9 flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-4 text-sm">
        <p role="status" className="font-semibold">
          {filter.results(shown.length)}
        </p>
        {filtered && (
          <button type="button" onClick={clear} className="focus-ring rounded font-semibold text-accent underline underline-offset-2">
            {filter.clear}
          </button>
        )}
      </div>

      {shown.length === 0 ? (
        <div className="mt-8">
          <EmptyState title={filter.emptyTitle} message={filter.emptyText} />
        </div>
      ) : terms.length > 0 ? (
        // Pretraga: jedna lista, prvo listovi kojima je tražena riječ u naslovu.
        <div className="mt-6">
          <h2 className="sr-only">{filter.results(shown.length)}</h2>
          <CardGrid ids={shown} />
        </div>
      ) : (
        <div className="mt-8 space-y-10 sm:space-y-14">
          {WORKSHEET_GROUP_ORDER.filter((g) => group === null || g === group).map((g) => {
            const ids = inGroup(g);
            if (ids.length === 0) return null;
            const GroupIcon = GROUP_ICONS[g];
            return (
              <section key={g} aria-labelledby={`naslov-${g}`}>
                <div className="mb-4 flex items-center justify-between gap-4 border-b border-line/60 pb-2.5 sm:mb-5 sm:pb-3">
                  <h2 id={`naslov-${g}`} className="flex items-center gap-2 text-lg font-bold tracking-tight sm:gap-2.5 sm:text-2xl">
                    <GroupIcon aria-hidden="true" className="h-5 w-5 shrink-0 text-accent sm:h-6 sm:w-6" />
                    {ws.groups[g]}
                  </h2>
                  <span className="shrink-0 font-mono text-xs font-semibold text-muted">{ws.groupCount(g, ids.length)}</span>
                </div>
                <CardGrid ids={ids} />
              </section>
            );
          })}
        </div>
      )}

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

function CardGrid({ ids }: { ids: readonly WorksheetId[] }) {
  return (
    <ul className="grid gap-3.5 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
      {ids.map((id) => (
        <li key={id}>
          <WorksheetCard id={id} />
        </li>
      ))}
    </ul>
  );
}

// Na telefonu se dugmad skroluju vodoravno, na širem ekranu prelaze u novi red.
function FilterRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div role="group" aria-label={label} className="mt-5">
      <p aria-hidden="true" className="mb-2 text-sm font-semibold text-muted">
        {label}
      </p>
      <div className="no-scrollbar -m-1 flex gap-2 overflow-x-auto p-1 sm:flex-wrap">{children}</div>
    </div>
  );
}

function FilterButton({ active, onClick, children }: { active: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`focus-ring inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-2 text-sm font-semibold transition-colors ${
        active ? 'border-accent bg-accent text-accent-ink' : 'border-line bg-surface text-muted hover:bg-surface-2 hover:text-ink'
      }`}
    >
      {children}
    </button>
  );
}
