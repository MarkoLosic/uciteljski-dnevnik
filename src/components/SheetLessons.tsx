import { useEffect, useState } from 'react';
import type { WorksheetId } from '../games/ids';
import { useLocale } from '../i18n/LocaleContext';
import { hasSheetLessons, isSheetLessons, sheetLessonsUrl, type SheetLessons as Lessons } from '../lib/sheetLessons';

// Dnevne pripreme kojima je ovaj list baš za temu. Bez podataka (ili bez mreže) sekcije nema.
export default function SheetLessons({ id }: { id: WorksheetId }) {
  const { locale, t } = useLocale();
  const labels = t.games.worksheet.lessons;
  const [data, setData] = useState<Lessons | null>(null);
  const visible = hasSheetLessons(locale);

  useEffect(() => {
    if (!visible) return;
    const controller = new AbortController();
    fetch(sheetLessonsUrl(id), { signal: controller.signal })
      .then((res) => (res.ok ? (res.json() as Promise<unknown>) : null))
      .then((json) => {
        if (isSheetLessons(json)) setData(json);
      })
      .catch(() => undefined);
    return () => controller.abort();
  }, [id, visible]);

  if (!visible || !data || data.lessons.length === 0) return null;

  return (
    <section className="card mt-6 p-5 sm:p-7 print:hidden" aria-labelledby="pripreme-uz-list">
      <h2 id="pripreme-uz-list" className="section-title">
        {labels.title}
      </h2>
      <p className="mt-2 text-[15.5px] text-muted">{labels.text}</p>
      <ul className="mt-4 divide-y divide-line border-y border-line">
        {data.lessons.map((lesson) => (
          <li key={lesson.links[0].url} className="flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-5">
            <div className="min-w-0">
              <p className="font-mono text-[12.5px] text-muted">{labels.grade(lesson.grade)}</p>
              <p className="text-[15.5px] leading-snug">{lesson.title}</p>
            </div>
            <div className="flex shrink-0 gap-2">
              {/* Pripreme su statične stranice van React rutera, pa <a>, ne <Link>. */}
              {lesson.links.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  aria-label={`${lesson.title} — ${link.system}`}
                  className="focus-ring inline-flex rounded-full border border-line bg-surface-2 px-3.5 py-1.5 text-sm font-semibold transition-colors hover:border-accent hover:text-accent"
                >
                  {link.system}
                </a>
              ))}
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-5 text-sm font-semibold">{labels.all}</p>
      <ul className="mt-2 space-y-1 text-[15px]">
        {data.all.map((item) => (
          <li key={item.url}>
            <a href={item.url} className="focus-ring rounded text-accent underline underline-offset-2">
              {item.title}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
