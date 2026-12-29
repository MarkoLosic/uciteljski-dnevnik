import { Link } from 'react-router-dom';
import { Dices } from 'lucide-react';
import { useWorksheetLocale } from '../i18n/useWorksheetLocale';
import Icon from './Icon';

// Poziv na generator listića: katalog listova i listovi iz računanja.
export default function GeneratorPromo({ search = '', className = '' }: { search?: string; className?: string }) {
  const { t, paths } = useWorksheetLocale();
  const g = t.games.worksheet.generator;
  return (
    <aside className={`card flex flex-wrap items-center gap-x-5 gap-y-4 border-accent/40 p-5 print:hidden sm:p-6 ${className}`} aria-label={g.title}>
      <span className="icon-tile shrink-0">
        <Dices aria-hidden="true" className="h-5 w-5" />
      </span>
      <div className="min-w-[220px] flex-1">
        <p className="font-head text-[18px] font-bold">{g.title}</p>
        <p className="mt-0.5 text-[15px] text-muted">{g.promo}</p>
      </div>
      <Link to={{ pathname: paths.mathGenerator, search }} className="btn btn-primary focus-ring">
        {g.cta}
        <Icon name="arrow" />
      </Link>
    </aside>
  );
}
