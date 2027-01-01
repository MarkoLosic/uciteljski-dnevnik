import { Link } from 'react-router-dom';
import { siteConfig } from '../config/site';
import { useLocale } from '../i18n/LocaleContext';

const signature = `© ${new Date().getFullYear()} ${siteConfig.author.name} · ${siteConfig.displayDomain}`;

// Zajednički potpis na svakoj štampanoj strani, uključujući zasebna rješenja.
export function SheetFooter({ copyright }: { copyright: string }) {
  return (
    <footer className="sheet-footer">
      <span>{signature}</span>
      <span>{copyright}</span>
    </footer>
  );
}

// Preglednici bez podrške za podnožja stranica dobijaju potpis na kraju dokumenta.
export function PrintCredit() {
  const { t } = useLocale();
  if (!('CSSMarginRule' in window)) return <MaterialCredit className="print-credit" />;
  const text = JSON.stringify(`${signature} · ${t.games.worksheet.copyright}`);
  return (
    <style media="print" data-print-credit="">
      {`@page materijal { @bottom-center { content: ${text}; font: 8pt Arial, sans-serif; color: #333; } }`}
    </style>
  );
}

export default function MaterialCredit({ className = '' }: { className?: string }) {
  const { t, paths } = useLocale();
  return (
    <p className={`material-credit ${className}`}>
      <span>{signature}</span>{' '}
      <Link className="focus-ring hover:underline" rel="license" to={paths.copyright}>
        {t.games.worksheet.copyright}
      </Link>
    </p>
  );
}
