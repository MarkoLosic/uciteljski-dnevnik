import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { Printer } from 'lucide-react';
import Icon from '../components/Icon';
import NotFound from './NotFound';
import { siteConfig } from '../config/site';
import { useWorksheetLocale } from '../i18n/useWorksheetLocale';
import type { ReactNode } from 'react';
import GeneratorPromo from '../components/GeneratorPromo';
import SheetPaper from '../components/SheetPaper';
import SheetAnswers, { AnswersPage } from '../components/SheetAnswers';
import SheetLessons from '../components/SheetLessons';
import { TEKST } from '../roditelji/tekst';
import { temeZaList } from '../roditelji/teme';
import { hasRoditelji } from '../roditelji/types';
import { isWorksheetId, worksheetsFor, type WorksheetId } from '../games/ids';
import { worksheets } from '../games/worksheets';
import { answersFor } from '../games/answers';
import { WORKSHEET_PACKS } from '../games/packs';
import { worksheetOgImage } from '../games/thumbnails';
import { usePrintAnswers } from '../lib/usePrintAnswers';
import { usePageMeta } from '../lib/usePageMeta';
import { pageMeta } from '../lib/seo';
import { categoriesOf, categoryText } from '../games/categories';

// Listovi sa stalnim zadacima za koje generator pravi nove, sa istim računom i rasponom brojeva.
const GENERATOR_LINKS: Partial<Record<WorksheetId, string>> = {
  mathAdd10: 'razred=1&racun=add&do=10',
  mathSub10: 'razred=1&racun=sub&do=10',
  mathMissing: 'razred=1&racun=addSub&do=20&trazi=missing',
  mathAddSub20: 'razred=1&racun=addSub&do=20',
  mathAddSub100: 'razred=2&racun=addSub&do=100',
  mathMultiply: 'razred=2&racun=mul&do=100',
  mathDivide: 'razred=2&racun=div&do=100',
  mathLongMultiply: 'razred=4&racun=mulDiv&do=10000&zadataka=few',
};

export default function Worksheet() {
  const { sheetId } = useParams();
  const { locale } = useWorksheetLocale();
  if (!isWorksheetId(sheetId) || !worksheetsFor(locale).includes(sheetId)) return <NotFound />;
  return <WorksheetPage key={sheetId} id={sheetId} />;
}

function WorksheetPage({ id }: { id: WorksheetId }) {
  const { locale, t, paths } = useWorksheetLocale();
  const { state } = useLocation();
  const navigate = useNavigate();
  const from = state?.fromCatalog;
  const back = typeof from === 'string' && from.startsWith(paths.worksheets) ? from : null;
  const ws = t.games.worksheet;
  const { title, text } = ws.sheets[id];
  const about = ws.about[id];
  const guide = ws.guides[id];
  const rsTest = id === 'testGrade2' ? 'testMathRS2' : id === 'testGrade4' ? 'testMathRS4' : null;
  const allowed = worksheetsFor(locale);
  const related = guide?.related.filter((rid) => rid !== id && allowed.includes(rid)) ?? [];
  const categories = categoriesOf(id, locale);
  const teme = hasRoditelji(locale) ? temeZaList(id) : [];
  const ctx = { alphabet: ws.alphabet, colorNames: t.games.colorNames, labels: ws.labels, ws };
  const own = worksheets[id](ctx).map((content) => ({ content, title, text, eyebrow: ws.eyebrow }));
  const pack = WORKSHEET_PACKS[id];
  // Paket: prva vlastita strana, pa po jedna strana svakog lista (sa njegovim zaglavljem), pa ostale vlastite.
  const pages: SheetPage[] = pack
    ? [
        own[0],
        ...pack.map((sid, i) => ({
          content: worksheets[sid](ctx)[0],
          title: ws.sheets[sid].title,
          text: ws.sheets[sid].text,
          eyebrow: `${ws.labels.winterPack.day} ${i + 1}`,
        })),
        ...own.slice(1).map((p) => ({ ...p, title: ws.labels.winterPack.diplomaTitle, text: ws.labels.winterPack.diplomaText })),
      ]
    : own;
  const answers = answersFor(id, ws);
  const sheet = ws.sheets[id];
  const review = 'review' in sheet ? sheet.review : undefined;
  const { printingAnswers, printAnswers } = usePrintAnswers();
  usePageMeta({ ...pageMeta.worksheet(t, id), image: worksheetOgImage(id) });
  // Odštampan list putuje kući; QR vodi roditelja nazad na ovaj list i ostale.
  const qrUrl = `${siteConfig.url}${paths.worksheet(id)}`;

  return (
    <div className="wrap max-w-[860px] pt-[96px] sm:pt-[130px] print:w-auto print:max-w-none print:p-0">
      <div className="mb-4 sm:mb-6 flex flex-wrap items-center justify-between gap-3 sm:gap-4 print:hidden">
        <Link
          to={back ?? paths.worksheets}
          onClick={(e) => {
            if (back && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
              e.preventDefault();
              navigate(-1);
            }
          }}
          className="focus-ring inline-flex items-center gap-2 rounded text-sm font-semibold text-muted transition-colors hover:text-accent"
        >
          <Icon name="back" size={14} />
          {ws.backToWorksheets}
        </Link>
        <button type="button" onClick={() => window.print()} className="btn btn-primary focus-ring">
          <Printer aria-hidden="true" className="h-[18px] w-[18px]" />
          {ws.print}
        </button>
      </div>
      {/* Bez <h2>: h1 stranice je naslov na samom listu, ispod ovog okvira. */}
      {about && (
        <section className="card mb-6 p-5 sm:p-6 print:hidden" aria-labelledby="o-ovom-listu">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <p id="o-ovom-listu" className="font-head text-[18px] font-bold">
              {ws.aboutTitle}
            </p>
            <p className="font-mono text-[12.5px] text-muted">
              {ws.ageLabel}: <span className="text-ink">{about.age}</span>
            </p>
          </div>
          <p className="mt-2 text-[15.5px] leading-relaxed">{about.text}</p>
          {rsTest && allowed.includes(rsTest) && (
            <Link to={paths.worksheet(rsTest)} className="focus-ring mt-3 inline-block rounded text-accent underline underline-offset-2">
              {ws.sheets[rsTest].title}
            </Link>
          )}
        </section>
      )}
      <p className="mb-6 text-[15px] text-muted print:hidden">{ws.tip}</p>

      <div className={printingAnswers ? 'print:hidden' : undefined}>
      {pages.map((page, i) => (
        <SheetPaper
          key={i}
          eyebrow={page.eyebrow}
          title={page.title}
          text={page.text}
          corner={pages.length > 1 ? ws.page(i + 1, pages.length) : undefined}
          main={i === 0}
          qrUrl={qrUrl}
        >
          {page.content}
        </SheetPaper>
      ))}
      </div>
      {printingAnswers && <AnswersPage title={title} groups={answers} review={review} />}
      {answers.length > 0 && <SheetAnswers groups={answers} review={review} onPrint={printAnswers} />}
      {GENERATOR_LINKS[id] && <GeneratorPromo search={GENERATOR_LINKS[id]} className="mt-8" />}

      {/* Za učitelje i roditelje: ispod listova, da h1 (naslov na listu) ostane prvi naslov stranice. */}
      {(guide || categories.length > 0) && (
        <section className="card mt-8 p-5 sm:p-7 print:hidden" aria-labelledby="za-ucitelje">
          {guide && (
            <>
              <h2 id="za-ucitelje" className="section-title">
                {ws.guideLabels.title}
              </h2>
              <div className="mt-4 space-y-5 text-[15.5px] leading-relaxed">
                <div>
                  <h3 className="font-head text-[17px] font-bold">{ws.guideLabels.learn}</h3>
                  <p className="mt-1.5">{guide.learn}</p>
                </div>
                <div>
                  <h3 className="font-head text-[17px] font-bold">{ws.guideLabels.classroom}</h3>
                  <p className="mt-1.5">{guide.classroom}</p>
                </div>
                <div>
                  <h3 className="font-head text-[17px] font-bold">{ws.guideLabels.talk}</h3>
                  <ul className="mt-1.5 list-disc space-y-1 pl-5 marker:text-accent">
                    {guide.talk.map((q) => (
                      <li key={q}>{q}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-head text-[17px] font-bold">{ws.guideLabels.links}</h3>
                  <p className="mt-1.5">{guide.links}</p>
                  {related.length > 0 && (
                    <ul className="mt-2 space-y-1">
                      {related.map((rid) => (
                        <li key={rid}>
                          <Link to={paths.worksheet(rid)} className="focus-ring rounded text-accent underline underline-offset-2">
                            {ws.sheets[rid].title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </>
          )}
          {categories.length > 0 && (
            <nav aria-label={ws.categoriesTitle} className={guide ? 'mt-6 border-t border-line pt-5' : ''}>
              <p className="eyebrow">{ws.categoriesTitle}</p>
              <ul className="mt-2.5 flex flex-wrap gap-2">
                {categories.map((c) => (
                  <li key={c}>
                    <Link
                      to={paths.worksheetCategory(c)}
                      className="focus-ring inline-flex rounded-full border border-line bg-surface-2 px-3 py-1 text-sm font-semibold transition-colors hover:border-accent hover:text-accent"
                    >
                      {categoryText(ws.categories, c).title}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </section>
      )}
      <SheetLessons key={id} id={id} />
      {teme.length > 0 && (
        <section className="card mt-6 p-5 sm:p-7 print:hidden" aria-labelledby="za-roditelje">
          <h2 id="za-roditelje" className="section-title">
            {TEKST.uzList}
          </h2>
          <p className="mt-2 text-[15.5px] text-muted">{TEKST.uzListTekst}</p>
          <ul className="mt-3 grid gap-2">
            {teme.map((tema) => (
              <li key={tema.slug}>
                <Link to={paths.parentTopic(tema.slug)} className="focus-ring rounded text-accent underline underline-offset-2">
                  {tema.naslov}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

interface SheetPage {
  content: ReactNode;
  title: string;
  text: string;
  eyebrow: string;
}
