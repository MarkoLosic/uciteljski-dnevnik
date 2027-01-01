import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { useLocale } from '../i18n/LocaleContext';
import { QUERY_PARAM, useUrlFilters } from '../lib/useUrlFilters';
import { indexMaterial, kinds, parseQuery, searchCatalog, type Kind, type Material, type Subject } from '../lib/catalog';
import { GRADES as grades, operationsFor, type Program } from '../games/mathGenerator';
import { WORKSHEET_GROUP_ORDER } from '../games/ids';
import { hasRoditelji } from '../roditelji/types';
import { clearRecent, readRecent } from '../lib/recent';

const cache = new Map<string, Promise<ReturnType<typeof indexMaterial>[]>>();
function loadIndex(name: string) {
  const cached = cache.get(name);
  if (cached) return cached;
  const request = fetch('/pretraga/' + name + '.json').then(async (response) => {
    if (!response.ok) throw new Error();
    const data: Material[] = await response.json();
    return data.map(indexMaterial);
  }).catch((error) => {
    cache.delete(name);
    throw error;
  });
  cache.set(name, request);
  return request;
}

function storage(key: string) {
  try { return localStorage.getItem(key) ?? ''; } catch { return ''; }
}

const pageSize = 15;
const selectStyle = 'focus-ring min-h-11 min-w-0 rounded-xl border border-line-strong bg-surface px-2.5 text-[15px] text-ink';
const valid = (choices: readonly string[], value: string | null) => value && choices.includes(value) ? value : '';

function recentItems(locale: Parameters<typeof readRecent>[0], local: boolean) {
  return [...readRecent(locale), ...(local ? readRecent('pripreme') : [])]
    .sort((a, b) => b.at - a.at).slice(0, 5);
}

export default function SiteSearch({ children }: { children: ReactNode }) {
  const { locale, t, paths } = useLocale();
  const c = t.catalog;
  const filters = t.games.worksheet.filter;
  const local = hasRoditelji(locale) || locale === 'hr';
  const { query, setQuery, params, setFilter, clear } = useUrlFilters('vise');
  const [favorite, setFavorite] = useState(() => valid(grades, storage('dnevnik_razred')));
  const [recent, setRecent] = useState(() => recentItems(locale, local));
  useEffect(() => {
    const refresh = () => {
      setRecent(recentItems(locale, local));
      setFavorite(valid(grades, storage('dnevnik_razred')));
    };
    window.addEventListener('pageshow', refresh);
    window.addEventListener('storage', refresh);
    return () => {
      window.removeEventListener('pageshow', refresh);
      window.removeEventListener('storage', refresh);
    };
  }, [locale, local]);
  const parsed = useMemo(() => parseQuery(query), [query]);
  const grade = params.get('razred') === 'svi' ? '' : valid(grades, params.get('razred')) || parsed.grade;
  const subject = valid([...WORKSHEET_GROUP_ORDER, 'sport', 'digital'], params.get('predmet'));
  const program = local && params.get('sistem') !== 'svi' ? valid(['RS', 'FBiH'], params.get('sistem')) || parsed.program : '';
  const active = Boolean(query.trim() || grade || subject || program);
  const [items, setItems] = useState<ReturnType<typeof indexMaterial>[]>();
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const pending = query !== (params.get(QUERY_PARAM) ?? '');
  const [expanded, amount] = (pending ? '' : params.get('vise') ?? '').split('-');
  const limit = Number.isSafeInteger(Number(amount)) ? Math.max(3, Number(amount)) : 3;
  const labels: Record<Kind, string> = {
    lessons: t.nav.pripreme + (locale === 'sr' ? '' : ' · SR'), sheets: t.nav.worksheets,
    tests: c.tests, games: t.nav.games, parents: c.parents, reading: t.nav.lektire, posts: t.nav.blog, other: c.other,
  };
  const subjectLabel = (s: Subject) => s === 'digital' || s === 'sport' ? c[s] : filters.groups[s];
  useEffect(() => {
    if (!active || items) return;
    let live = true;
    setFailed(false);
    const indexes = local ? [locale, 'pripreme'] : [locale];
    Promise.all(indexes.map(loadIndex)).then((data) => {
      if (live) setItems(data.flat());
    }).catch(() => { if (live) setFailed(true); });
    return () => { live = false; };
  }, [active, items, locale, local, attempt]);

  const op = parsed.terms.map((term) => {
    if (/^(mnozen|multipli|malnehm)/.test(term)) return 'mul';
    if (/^(dijeljen|division|divid|teil)/.test(term)) return 'div';
    if (/^(sabiran|zbrajan|addit)/.test(term)) return 'add';
    if (/^(oduziman|subtra)/.test(term)) return 'sub';
  }).find(Boolean);
  const savedProgram = valid(['RS', 'FBiH'], storage('pripreme_program'));
  const generatorProgram = (program || (local && params.get('sistem') !== 'svi' && savedProgram) || 'Svi') as Program;
  const chosenGrade = grades.find((g) => g === grade);
  const compatible = !op || !chosenGrade || operationsFor(chosenGrade, generatorProgram).includes(op);
  const results = useMemo(() => {
    const data = compatible ? items : items?.filter((item) => item.path !== paths.tests && item.path !== paths.mathGenerator);
    return searchCatalog(active ? data ?? [] : [], parsed.terms, grade, subject, program);
  }, [active, items, compatible, paths.tests, paths.mathGenerator, parsed, grade, subject, program]);
  const count = [...results.values()].reduce((sum, group) => sum + group.length, 0);
  const change = (key: string, value: string) => {
    const inferred = key === 'razred' ? parsed.grade : key === 'sistem' ? parsed.program : '';
    setFilter(key, value || (inferred ? 'svi' : null));
  };
  const gradeQuery = new URLSearchParams();
  if (favorite) gradeQuery.set('razred', favorite);
  if (savedProgram) gradeQuery.set('sistem', savedProgram);
  const url = (item: Material) => {
    if (item.path !== paths.tests && item.path !== paths.mathGenerator) return item.path;
    const next = new URLSearchParams();
    if (grade) next.set('razred', grade);
    else if (op === 'mul' || op === 'div') next.set('razred', '3');
    if (local) next.set('sistem', generatorProgram);
    if (op) next.set(item.path === paths.tests ? 'oblast' : 'racun', op);
    return next.size ? item.path + '?' + next : item.path;
  };
  return (
    <div id="pretraga" className="mt-4 scroll-mt-24 sm:mt-7">
      <form role="search" aria-label={c.label} className="max-w-[750px]" onSubmit={(e) => {
        e.preventDefault();
        if (!active) return;
        const status = document.getElementById('rezultati');
        status?.focus({ preventScroll: true });
        status?.scrollIntoView({ block: 'start' });
      }}>
        <div className="flex items-center gap-1 rounded-2xl border border-line-strong bg-surface p-1.5 pl-4 focus-within:border-accent focus-within:ring-2 focus-within:ring-accent/25">
          <Search size={20} className="shrink-0 text-muted" aria-hidden="true" />
          <input type="search" aria-label={c.label} placeholder={c.placeholder} value={query} autoComplete="off"
            className="h-11 min-w-0 flex-1 bg-transparent px-2 text-base outline-none placeholder:text-muted"
            onChange={(e) => setQuery(e.target.value)} />
          <button type="submit" aria-label={c.submit} className="focus-ring flex h-11 items-center rounded-xl bg-accent px-3 font-semibold text-accent-ink sm:px-5">
            <span className="hidden sm:inline">{c.submit}</span><ArrowUpRight className="sm:hidden" size={20} aria-hidden="true" />
          </button>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          <select className={selectStyle + ' flex-1'} aria-label={filters.level} value={grade} onChange={(e) => change('razred', e.target.value)}>
            <option value="">{c.allGrades}</option>
            {grades.map((g) => <option key={g} value={g}>{filters.grade(g)}</option>)}
          </select>
          <select className={selectStyle + ' flex-1'} aria-label={c.subject} value={subject} onChange={(e) => change('predmet', e.target.value)}>
            <option value="">{c.allSubjects}</option>
            {([...WORKSHEET_GROUP_ORDER, ...(local ? ['sport', 'digital'] as const : [])]).map((s) =>
              <option key={s} value={s}>{subjectLabel(s)}</option>)}
          </select>
          {local && <select className={selectStyle + ' max-sm:w-full sm:flex-1'} aria-label={c.program} value={program} onChange={(e) => change('sistem', e.target.value)}>
            <option value="">{c.allPrograms}</option><option value="RS">RS</option><option value="FBiH">FBiH</option>
          </select>}
        </div>
      </form>
      {active && <section className="mt-5 max-w-[960px]">
        <div className="flex items-center justify-between gap-3">
          <h2 id="rezultati" role="status" tabIndex={-1} className="scroll-mt-24 text-base font-semibold">
            {failed ? c.failed : !items ? c.loading : count ? c.results + ' · ' + count : c.empty}
          </h2>
          <button type="button" className="focus-ring flex min-h-11 items-center gap-1 text-sm font-semibold text-accent" onClick={() => {
            clear(); document.querySelector<HTMLInputElement>('#pretraga input')?.focus();
          }}><X size={17} className="shrink-0" />{filters.clear}</button>
        </div>
        {failed && <button className="btn btn-ghost" onClick={() => setAttempt(attempt + 1)}>{c.retry}</button>}
        {kinds.map((kind) => {
          const group = results.get(kind);
          if (!group) return null;
          const visible = expanded === kind ? limit : 3;
          const more = Math.min(pageSize, group.length - visible);
          return (
            <section key={kind} className="mt-5 border-t border-line pt-4">
              <h3 className="font-head text-lg font-semibold">{labels[kind]} <span className="text-sm text-muted">({group.length})</span></h3>
              <ul className="mt-2 divide-y divide-line">
                {group.slice(0, visible).map((item, i) => {
                  const link = url(item);
                  const info = [item.system, item.grades?.length === 5 ? c.allGrades : item.grades?.map((g) => g === 'preschool' ? filters.preschool : filters.grade(g)).join(', ')].filter(Boolean).join(' · ');
                  const content = <><span>{item.title}{info && <small className="mt-1 block text-muted">{info}</small>}</span><ArrowUpRight size={18} className="shrink-0 text-accent" /></>;
                  const style = 'focus-ring flex min-h-12 items-center justify-between gap-3 py-2 font-medium hover:text-accent';
                  return <li key={link + i}>{kind === 'lessons' ? <a href={link} className={style}>{content}</a>
                    : <Link to={link} className={style}>{content}</Link>}</li>;
                })}
              </ul>
              {group.length > 3 && <button className="focus-ring min-h-11 text-sm font-semibold text-accent"
                onClick={() => setFilter('vise', more > 0 ? kind + '-' + (visible + more) : null)}>
                {more > 0 ? c.showMore + ' (' + more + ')' : '− ' + labels[kind]}
              </button>}
            </section>
          );
        })}
      </section>}
      {children}
      {!active && <div className="mt-4">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-semibold">
          <label className="flex items-center gap-2 text-muted">{c.grade}
            <select value={favorite} className="focus-ring min-h-10 rounded-lg bg-transparent text-ink" onChange={(e) => {
              const value = e.target.value;
              setFavorite(value);
              try { localStorage.setItem('dnevnik_razred', value); } catch { /* Samo na ovoj stranici. */ }
            }}>
              <option value="">{c.none}</option>
              {grades.map((g) => <option key={g} value={g}>{filters.grade(g)}</option>)}
            </select>
          </label>
          {favorite && <>
            {local && <a href={'/pripreme?' + gradeQuery} className="focus-ring text-accent">{t.nav.pripreme} {savedProgram} →</a>}
            <Link className="focus-ring text-accent" to={paths.worksheets + '?razred=' + favorite}>{t.nav.worksheets} →</Link>
            {hasRoditelji(locale) && <Link className="focus-ring text-accent" to={paths.tests + '?' + gradeQuery}>{c.tests} →</Link>}
          </>}
        </div>
        {recent.length > 0 && <div className="mt-4 max-w-[750px] border-t border-line pt-3">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-head text-lg font-semibold">{c.recent}</h2>
            <button className="focus-ring min-h-10 text-sm text-muted hover:underline" onClick={() => { clearRecent(); setRecent([]); }}>{c.clear}</button>
          </div>
          <ul className="grid gap-x-6 sm:grid-cols-2">
            {recent.map((item) => <li key={item.path} className="min-w-0">
              <a href={item.path} title={item.title} className="focus-ring block truncate py-2 text-sm font-medium text-accent hover:underline">{item.title}</a>
            </li>)}
          </ul>
        </div>}
      </div>}
    </div>
  );
}
