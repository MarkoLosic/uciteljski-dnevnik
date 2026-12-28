import { Link } from 'react-router-dom';
import Icon from '../components/Icon';
import WorksheetCard from '../components/WorksheetCard';
import { useWorksheetLocale } from '../i18n/useWorksheetLocale';
import { worksheetsFor } from '../games/ids';
import { WORKSHEET_CATEGORIES, categoriesFor, categoryText, type WorksheetCategory } from '../games/categories';
import { usePageMeta } from '../lib/usePageMeta';
import { pageMeta } from '../lib/seo';

interface WorksheetCategoryPageProps {
  category: WorksheetCategory;
}

// Tematska stranica: uvod + kartice listova iz kategorije + linkovi na ostale teme.
export default function WorksheetCategoryPage({ category }: WorksheetCategoryPageProps) {
  const { locale, t, paths } = useWorksheetLocale();
  const ws = t.games.worksheet;
  const text = categoryText(ws.categories, category);
  const allowed = new Set(worksheetsFor(locale));
  const ids = WORKSHEET_CATEGORIES[category].filter((id) => allowed.has(id));
  const others = categoriesFor(locale).filter((c) => c !== category);

  usePageMeta(pageMeta.worksheetCategory(t, category));

  return (
    <div className="wrap pt-[96px] sm:pt-[130px] pb-16">
      <p>
        <Link
          to={paths.worksheets}
          className="focus-ring inline-flex items-center gap-2 rounded text-sm font-semibold text-muted transition-colors hover:text-accent"
        >
          <Icon name="back" size={14} />
          {ws.backToWorksheets}
        </Link>
      </p>
      <header className="mt-6 max-w-[800px]">
        <span className="eyebrow">
          {ws.sectionEyebrow} · {ws.sheetCount(ids.length)}
        </span>
        <h1 className="page-title mt-2 mb-4 sm:mb-5">{text.title}</h1>
        <div className="space-y-4 text-base sm:text-[17px] text-muted leading-relaxed">
          {text.intro.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>
      </header>

      <ul className="mt-10 grid gap-3.5 sm:gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {ids.map((id) => (
          <li key={id}>
            <WorksheetCard id={id} />
          </li>
        ))}
      </ul>

      <nav aria-labelledby="ostale-teme" className="mt-14 border-t border-line pt-8">
        <h2 id="ostale-teme" className="section-title mb-4">
          {ws.categoriesTitle}
        </h2>
        <ul className="flex flex-wrap gap-2">
          {others.map((c) => (
            <li key={c}>
              <Link
                to={paths.worksheetCategory(c)}
                className="focus-ring inline-flex items-center rounded-full border border-line bg-surface px-3.5 py-1.5 text-sm font-semibold transition-colors hover:border-accent hover:text-accent"
              >
                {categoryText(ws.categories, c).title}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
