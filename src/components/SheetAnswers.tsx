import MaterialCredit, { SheetFooter } from './MaterialCredit';
import { Printer } from 'lucide-react';
import { siteConfig } from '../config/site';
import { groupTitle, type AnswerGroup, type SheetTexts } from '../games/answers/types';
import { useWorksheetLocale } from '../i18n/useWorksheetLocale';

type Review = Pick<SheetTexts['answers'], 'title' | 'text' | 'show' | 'print'>;

function AnswerList({ groups, heading: Heading }: { groups: AnswerGroup[]; heading: 'h2' | 'h3' }) {
  const { t } = useWorksheetLocale();
  return (
    <div className="answers">
      {groups.map((group, i) => {
        const title = groupTitle(t.games.worksheet, group);
        return (
          <section key={i}>
            {title && <Heading>{title}</Heading>}
            <ul className={`answers-${group.cols ?? 1}`}>
              {group.items.map((item, k) => (
                <li key={k}>{item}</li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}

// Zatvoreno dok se ne otvori: stranicu često gleda i dijete koje rješava list.
export default function SheetAnswers({ groups, onPrint, review }: { groups: AnswerGroup[]; onPrint: () => void; review?: Review }) {
  const { t } = useWorksheetLocale();
  const labels = review ?? t.games.worksheet.answers;
  return (
    <section className="card mt-8 p-5 sm:p-7 print:hidden" aria-labelledby="rjesenja">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="rjesenja" className="section-title">
          {labels.title}
        </h2>
        <button type="button" onClick={onPrint} className="btn btn-ghost focus-ring">
          <Printer aria-hidden="true" className="h-[18px] w-[18px]" />
          {labels.print}
        </button>
      </div>
      <p className="mt-2 text-[15.5px] text-muted">{labels.text}</p>
      <details className="mt-4">
        <summary className="focus-ring w-fit cursor-pointer rounded py-1 font-semibold text-accent">{labels.show}</summary>
        <div className="mt-4 text-[15.5px]">
          <AnswerList groups={groups} heading="h3" />
          <MaterialCredit />
        </div>
      </details>
    </section>
  );
}

// Posebna A4 strana, postoji samo dok se rješenja štampaju.
export function AnswersPage({ title, groups, review }: { title: string; groups: AnswerGroup[]; review?: Review }) {
  const { t } = useWorksheetLocale();
  const ws = t.games.worksheet;
  return (
    <article className="sheet sheet-answers hidden print:block">
      <p className="sheet-eyebrow">
        {siteConfig.name} · {review?.title ?? ws.answers.title}
      </p>
      <p className="mt-1 mb-4 font-head text-[22px] leading-tight font-bold">{title}</p>
      <AnswerList groups={groups} heading="h2" />
      <SheetFooter copyright={ws.copyright} />
    </article>
  );
}
