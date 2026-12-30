import { ClipboardCheck, Presentation } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLocale } from '../i18n/LocaleContext';
import { hasRoditelji } from '../roditelji/types';

export default function ToolLinks() {
  const { paths, locale } = useLocale();
  if (!hasRoditelji(locale)) return null;
  return (
    <nav aria-label="Alati za čas" className="mx-auto my-6 flex flex-wrap justify-center gap-3">
      <Link className="btn btn-ghost focus-ring" to={paths.tests}>
        <ClipboardCheck size={20} /> Generator provjera
      </Link>
      <Link className="btn btn-ghost focus-ring" to={paths.classroom}>
        <Presentation size={20} /> Interaktivna učionica
      </Link>
    </nav>
  );
}
