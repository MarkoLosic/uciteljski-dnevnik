import { Link } from 'react-router-dom';
import { Brush, Clock, GraduationCap, Languages, Leaf, Music, Palette, Printer } from 'lucide-react';
import Icon from './Icon';
import { useLocale } from '../i18n/LocaleContext';
import { worksheetGroupOf, type WorksheetId } from '../games/ids';
import { WORKSHEET_THUMBNAILS } from '../games/thumbnails';

interface WorksheetCardProps {
  id: WorksheetId;
}

// Kartica radnog lista: katalog (WorksheetsPage) i tematske stranice (WorksheetCategoryPage).
export default function WorksheetCard({ id }: WorksheetCardProps) {
  const { t, paths } = useLocale();
  const ws = t.games.worksheet;
  const group = worksheetGroupOf(id);
  const thumb = WORKSHEET_THUMBNAILS[id];
  const sheet = ws.sheets[id];
  const cleanTitle = sheet.title.replace(/^(Bojanka|Ausmalbild|Coloring page|Coloring):\s*/i, '');
  const badge =
    group === 'tests' ? ws.card.tests : group === 'coloring' ? ws.card.coloring : group === 'books' ? ws.card.books : `${ws.eyebrow} · A4`;

  return (
    <Link
      to={paths.worksheet(id)}
      className="card focus-ring group flex h-full flex-col justify-between p-3.5 sm:p-4 transition-transform hover:-translate-y-1"
    >
      <div className="flex items-start gap-3">
        {thumb ? (
          <div className="relative h-16 w-16 sm:h-20 sm:w-20 shrink-0 overflow-hidden rounded-xl border border-line bg-white shadow-xs group-hover:scale-105 transition-transform flex items-center justify-center p-1">
            <img src={thumb} alt="" className="h-full w-full object-contain" />
          </div>
        ) : (
          <span className="icon-tile shrink-0">
            {group === 'tests' ? (
              <GraduationCap aria-hidden="true" className="h-5 w-5 sm:h-6 sm:w-6 text-accent" />
            ) : group === 'coloring' ? (
              <Palette aria-hidden="true" className="h-5 w-5 sm:h-6 sm:w-6 text-accent" />
            ) : group === 'time' ? (
              <Clock aria-hidden="true" className="h-5 w-5 sm:h-6 sm:w-6 text-accent" />
            ) : group === 'language' ? (
              <Languages aria-hidden="true" className="h-5 w-5 sm:h-6 sm:w-6 text-accent" />
            ) : group === 'world' ? (
              <Leaf aria-hidden="true" className="h-5 w-5 sm:h-6 sm:w-6 text-accent" />
            ) : group === 'art' ? (
              <Brush aria-hidden="true" className="h-5 w-5 sm:h-6 sm:w-6 text-accent" />
            ) : group === 'music' ? (
              <Music aria-hidden="true" className="h-5 w-5 sm:h-6 sm:w-6 text-accent" />
            ) : (
              <Printer aria-hidden="true" className="h-5 w-5 sm:h-6 sm:w-6" />
            )}
          </span>
        )}
        <div className="min-w-0 flex-1">
          <span className="inline-block rounded-full bg-surface-2 px-2 py-0.5 text-[11px] font-semibold text-muted">{badge}</span>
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
