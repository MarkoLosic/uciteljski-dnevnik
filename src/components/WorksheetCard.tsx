import { Link, useLocation } from 'react-router-dom';
import { Printer } from 'lucide-react';
import Icon from './Icon';
import { useWorksheetLocale } from '../i18n/useWorksheetLocale';
import { worksheetGroupOf, type WorksheetId } from '../games/ids';
import { worksheetPreview } from '../games/thumbnails';

interface WorksheetCardProps {
  id: WorksheetId;
}

// Kartica radnog lista: katalog (WorksheetsPage) i tematske stranice (WorksheetCategoryPage).
export default function WorksheetCard({ id }: WorksheetCardProps) {
  const location = useLocation();
  const { t, paths } = useWorksheetLocale();
  const ws = t.games.worksheet;
  const group = worksheetGroupOf(id);
  const sheet = ws.sheets[id];
  const age = ws.about[id]?.age;
  const cleanTitle = sheet.title.replace(/^(Bojanka|Ausmalbild|Coloring page|Coloring):\s*/i, '');
  const badge =
    group === 'tests' ? ws.card.tests : group === 'coloring' ? ws.card.coloring : group === 'books' ? ws.card.books : `${ws.eyebrow} · A4`;

  return (
    <Link
      to={paths.worksheet(id)}
      state={{ fromCatalog: location.pathname + location.search }}
      className="card focus-ring group flex h-full flex-col justify-between p-3.5 sm:p-4 transition-transform hover:-translate-y-1"
    >
      <div className="flex items-start gap-3">
        <span className="h-[88px] w-[70px] shrink-0 overflow-hidden rounded-lg border border-line bg-white p-1 sm:h-[104px] sm:w-[83px]">
          <img
            src={worksheetPreview(id)}
            alt=""
            loading="lazy"
            decoding="async"
            className="h-full w-full object-contain transition-transform group-hover:scale-105"
          />
        </span>
        <div className="min-w-0 flex-1">
          <span className="inline-block rounded-full bg-surface-2 px-2 py-0.5 text-[11px] font-semibold text-muted">{badge}</span>
          {age && <span className="ml-1.5 inline-block text-[11.5px] font-semibold text-muted">{age}</span>}
          <h3 className="mt-1 text-[15px] sm:text-[16px] font-semibold tracking-tight leading-snug line-clamp-2 group-hover:text-accent transition-colors">
            {cleanTitle}
          </h3>
        </div>
      </div>
      <p className="mt-2.5 sm:mt-3 text-xs text-muted line-clamp-2">{sheet.text}</p>
      <div className="mt-3 sm:mt-3.5 flex items-center justify-between border-t border-line/50 pt-2.5 text-xs font-semibold text-accent">
        <span className="inline-flex items-center gap-1.5">
          <Printer aria-hidden="true" className="h-3.5 w-3.5" />
          {ws.card.open}
        </span>
        <Icon name="arrow" size={12} />
      </div>
    </Link>
  );
}
