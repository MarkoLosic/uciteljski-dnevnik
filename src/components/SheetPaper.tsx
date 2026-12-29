import type { ReactNode } from 'react';
import { siteConfig } from '../config/site';
import { useWorksheetLocale } from '../i18n/useWorksheetLocale';
import QrCode from './QrCode';

interface SheetPaperProps {
  eyebrow: string;
  title: string;
  text: string;
  corner?: string; // desno u prvom redu: „Strana 1/2“ ili broj listića
  main: boolean; // prva strana nosi <h1> stranice
  qrUrl: string;
  children: ReactNode;
}

// Jedna A4 strana radnog lista: zaglavlje sa imenom i datumom, QR kod, sadržaj i autorski potpis.
export default function SheetPaper({ eyebrow, title, text, corner, main, qrUrl, children }: SheetPaperProps) {
  const { t } = useWorksheetLocale();
  const ws = t.games.worksheet;
  return (
    <article className="sheet">
      <header>
        <div className="flex items-start gap-[5mm]">
          <div className="min-w-0 flex-1">
            <p className="sheet-eyebrow flex justify-between gap-4">
              <span>
                {siteConfig.name} · {eyebrow}
              </span>
              {corner && <span>{corner}</span>}
            </p>
            {main ? (
              <h1 className="mt-1 font-head text-[26px] leading-tight font-bold">{title}</h1>
            ) : (
              <h2 className="mt-1 font-head text-[22px] leading-tight font-bold">{title}</h2>
            )}
            <div className="mt-4 grid grid-cols-[2fr_1fr] gap-6 text-[14px]">
              <span className="sheet-line">{ws.name}:</span>
              <span className="sheet-line">{ws.date}:</span>
            </div>
          </div>
          <div className="sheet-qr">
            <QrCode value={qrUrl} className="block h-[19mm] w-[19mm]" />
            <span>{ws.qr}</span>
          </div>
        </div>
        <p className="mt-4 text-[15px] leading-snug">{text}</p>
      </header>
      <div className="mt-4 grid gap-[4mm]">{children}</div>
      <footer className="sheet-footer">
        <span>
          © {new Date().getFullYear()} {siteConfig.author.name} · www.{siteConfig.name}
        </span>
        <span>{ws.copyright}</span>
      </footer>
    </article>
  );
}
