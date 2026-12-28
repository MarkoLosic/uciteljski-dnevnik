import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { getAllCategories, getAllPosts } from '../lib/posts';
import { useLocale } from '../i18n/LocaleContext';
import PostCard from '../components/PostCard';
import EmptyState from '../components/EmptyState';
import SearchInput from '../components/SearchInput';
import { usePageMeta } from '../lib/usePageMeta';
import { QUERY_PARAM, useUrlFilters } from '../lib/useUrlFilters';
import { matchesAll, normalizeText, searchTerms } from '../lib/search';
import { pageMeta } from '../lib/seo';
import { CATEGORY_SLUGS, type Category } from '../types/post';

const FILTER_PARAM = 'kategorija';

export default function BlogList() {
  const { locale, t, paths } = useLocale();
  const { params, query, setQuery, clear } = useUrlFilters();
  usePageMeta(pageMeta.blog(t));

  const categories = getAllCategories(locale);
  const active = categories.find((c) => CATEGORY_SLUGS[c] === params.get(FILTER_PARAM)) ?? null;

  const posts = useMemo(
    () =>
      getAllPosts(locale).map((post) => {
        const title = normalizeText(post.title);
        return { post, title, text: `${title} ${normalizeText(`${post.excerpt} ${t.categories[post.category]}`)}` };
      }),
    [locale, t],
  );

  const terms = searchTerms(query);
  const matching = posts.filter((p) => matchesAll(p.text, terms));
  // Prvo članci kojima je tražena riječ u naslovu, pa ostali; unutar toga ostaje redoslijed po datumu.
  const found = [...matching.filter((p) => matchesAll(p.title, terms)), ...matching.filter((p) => !matchesAll(p.title, terms))];
  const shown = found.filter(({ post }) => !active || post.category === active);

  const filterLink = (category: Category | null, label: string) => {
    const current = category === active;
    const count = category ? found.filter(({ post }) => post.category === category).length : found.length;
    // Izabrana kategorija ostaje vidljiva i bez rezultata, da se može isključiti.
    if (count === 0 && category && !current) return null;
    const search = new URLSearchParams();
    if (query) search.set(QUERY_PARAM, query);
    if (category) search.set(FILTER_PARAM, CATEGORY_SLUGS[category]);
    return (
      <li key={category ?? 'all'}>
        <Link
          to={{ pathname: paths.blog, search: search.toString() }}
          aria-current={current ? 'page' : undefined}
          className={`focus-ring inline-block rounded-full border px-3.5 py-1.5 font-mono text-[13px] font-medium transition-colors ${
            current ? 'border-accent bg-surface-2 text-ink' : 'border-line text-muted hover:border-line-strong hover:text-ink'
          }`}
        >
          {label} ({count})
        </Link>
      </li>
    );
  };

  return (
    <div className="wrap min-h-[80vh] pt-[96px] sm:pt-[130px]">
      <header className="mb-8 max-w-[760px]">
        <span className="eyebrow">{t.blog.eyebrow}</span>
        <h1 className="page-title mt-2 mb-4">{t.blog.title}</h1>
        <p className="text-[clamp(16.5px,1.6vw,19px)] text-muted">{t.site.tagline}.</p>
      </header>
      {posts.length > 0 && (
        <search className="mb-8 block">
          <SearchInput value={query} onChange={setQuery} label={t.blog.search} placeholder={t.blog.searchPlaceholder} />
          {categories.length > 1 && (
            <nav aria-label={t.blog.filterLabel} className="mt-5">
              <ul className="flex flex-wrap gap-2">
                {filterLink(null, t.blog.filterAll)}
                {categories.map((c) => filterLink(c, t.categories[c]))}
              </ul>
            </nav>
          )}
          <div className="mt-5 flex min-h-9 flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-4 text-sm">
            <p role="status" className="font-semibold">
              {t.blog.results(shown.length)}
            </p>
            {(query !== '' || active) && (
              <button type="button" onClick={clear} className="focus-ring rounded font-semibold text-accent underline underline-offset-2">
                {t.blog.clear}
              </button>
            )}
          </div>
        </search>
      )}
      {shown.length > 0 ? (
        <ul className="grid gap-[18px] md:grid-cols-2 lg:grid-cols-3">
          {shown.map(({ post }) => (
            <li key={post.slug}>
              <PostCard post={post} />
            </li>
          ))}
        </ul>
      ) : posts.length > 0 ? (
        <EmptyState title={t.blog.noResultsTitle} message={t.blog.noResultsText} />
      ) : (
        <EmptyState
          title={t.blog.emptyTitle}
          message={t.blog.emptyMessage}
          actionLabel={t.notFound.backHome}
          actionTo={paths.home}
        />
      )}
    </div>
  );
}
