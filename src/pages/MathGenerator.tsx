import { programFrom, programNames, ProgramNote } from '../components/MathProgram';
import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ChevronDown, Dices, Printer } from 'lucide-react';
import Icon from '../components/Icon';
import SheetAnswers, { AnswersPage } from '../components/SheetAnswers';
import SheetPaper from '../components/SheetPaper';
import { siteConfig } from '../config/site';
import {
  answerText, CARRIES, columnsFor, DENSITIES, formatNumber, formatSign, GRADES, hasCarry, makeProblems, operationsFor, PARAMS, problemCount, PROGRAMS, rangesFor,
  SEED_LIMIT, seedFrom, settingsFrom, UNKNOWNS, VERSIONS, versionSeed, type Problem, type Settings,
} from '../games/mathGenerator';
import { FONT, GUIDE, INK, Page, W } from '../games/sheetParts';
import type { AnswerGroup } from '../games/answers/types';
import type { Locale } from '../i18n/config';
import { useWorksheetLocale } from '../i18n/useWorksheetLocale';
import { usePrintAnswers } from '../lib/usePrintAnswers';
import { usePageMeta } from '../lib/usePageMeta';
import { pageMeta } from '../lib/seo';

const newSeed = () => Math.floor(Math.random() * SEED_LIMIT);
const SHEET_HEIGHT = 648;

export default function MathGenerator() {
  const { locale, t, paths } = useWorksheetLocale();
  const ws = t.games.worksheet;
  const g = ws.generator;
  usePageMeta(pageMeta.mathGenerator(t));
  const [params, setParams] = useSearchParams();
  const [firstSeed] = useState(newSeed);
  const hasProgram = locale === 'sr' || locale === 'bs' || locale === 'hr';
  const program = hasProgram ? programFrom(params) : 'Svi';
  // Veze sa gotovih listova zadržavaju oblast i raspon i kad su u RS u drugom razredu.
  const initial = new URLSearchParams(params);
  if (program === 'RS' && !params.has('sistem') && !params.has(PARAMS.seed) && params.has(PARAMS.max)) {
    const { grade, op, max } = settingsFrom(params);
    const match = GRADES.find((g) => g >= grade && rangesFor(g, op, program).includes(max));
    if (match) initial.set(PARAMS.grade, match);
  }
  const settings = settingsFrom(initial, program);
  const seed = seedFrom(params.get(PARAMS.seed)) ?? firstSeed;
  const sheetParams = (values: Settings, number: number, system = program) => {
    const query = new URLSearchParams();
    for (const key of Object.keys(values) as (keyof Settings)[]) query.set(PARAMS[key], String(values[key]));
    if (hasProgram) query.set('sistem', system);
    query.set(PARAMS.seed, String(number));
    return query;
  };
  const { printingAnswers, printAnswers } = usePrintAnswers();

  // Izbor i broj listića su u adresi, pa se isti listić (i njegova rješenja) može ponovo otvoriti.
  const update = (change: Partial<Settings>, nextSeed = seed, nextProgram = program) => {
    const next = sheetParams({ ...settings, ...change }, nextSeed, nextProgram);
    const query = sheetParams(settingsFrom(next, nextProgram), nextSeed, nextProgram);
    setParams(query, { replace: true, preventScrollReset: true });
  };

  // I prvi listić mora zadržati isti broj nakon osvježavanja.
  useEffect(() => {
    if (seedFrom(params.get(PARAMS.seed)) !== null) return;
    const query = new URLSearchParams(params);
    query.set(PARAMS.grade, settings.grade);
    query.set(PARAMS.seed, String(seed));
    if (hasProgram) query.set('sistem', program);
    setParams(query, { replace: true, preventScrollReset: true });
  }, [params, seed, program, hasProgram, settings.grade, setParams]);

  const versions = 'ABCD'.slice(0, Number(settings.versions)).split('');
  const several = versions.length > 1;
  const sheets = versions.map((letter, i) => ({ letter, problems: makeProblems(settings, versionSeed(seed, i)) }));
  const number = `${g.number} ${seed}`;
  const title = `${g.sheetTitles[settings.op]} ${g.upTo(formatNumber(settings.max, locale))}`;
  const answers: AnswerGroup[] = sheets.map(({ letter, problems }) => ({
    title: several ? g.version(letter) : undefined,
    cols: columnsFor(settings.max),
    items: problems.map((p, i) => answerText(p, i, locale)),
  }));
  const isTable = settings.op === 'mul' || settings.op === 'div' || settings.op === 'mulDiv';
  const showCarry = hasCarry(settings);
  const rangeLabel = (max: number) => (isTable && max <= 100 ? g.table(Math.sqrt(max)) : g.upTo(formatNumber(max, locale)));

  return (
    <div className="wrap max-w-[860px] pt-24 sm:pt-28 print:w-auto print:max-w-none print:p-0">
      <div className="print:hidden">
        <Link to={paths.worksheets} className="focus-ring inline-flex items-center gap-2 rounded text-sm font-semibold text-muted transition-colors hover:text-accent">
          <Icon name="back" size={14} />
          {ws.backToWorksheets}
        </Link>
        <header className="mt-4">
          <h1 className="page-title mb-3 text-3xl sm:text-[42px]">{g.title}</h1>
          <p className="text-base leading-relaxed text-muted">{g.intro}</p>
        </header>

        <section className="card mt-6 rounded-2xl p-4 sm:p-6" aria-label={g.title}>
          <div className={hasProgram ? 'grid gap-4 sm:grid-cols-2' : ''}>
            {hasProgram && (
              <Choice label="Nastavni program" options={PROGRAMS} value={program}
                name={(p) => programNames[p]} onChange={(next) => update({}, seed, next)} />
            )}
            <fieldset className="min-w-0">
              <legend className="mb-1.5 text-sm font-semibold">{g.grade}</legend>
              <div className="grid grid-cols-5 gap-1 rounded-xl border border-line-strong bg-surface-2 p-0.5">
                {GRADES.map((grade) => (
                  <label key={grade} className="relative cursor-pointer">
                    <input type="radio" name="grade" className="peer sr-only" aria-label={g.gradeName(grade)}
                      checked={grade === settings.grade} onChange={() => update({ grade })} />
                    <span className="grid h-10 place-items-center rounded-lg font-semibold text-muted transition-colors hover:bg-surface hover:text-ink peer-checked:bg-accent peer-checked:text-accent-ink peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent">
                      {grade}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
          </div>
          {hasProgram && <ProgramNote value={program} />}
          <div className="mt-5 flex flex-wrap gap-4">
            <Choice wide={!showCarry} label={g.op} options={operationsFor(settings.grade, program)} value={settings.op} name={(op) => g.ops[op]} onChange={(op) => update({ op })} />
            <Choice wide={!showCarry} label={g.range} options={rangesFor(settings.grade, settings.op, program)} value={settings.max} name={rangeLabel} onChange={(max) => update({ max })} />
            {showCarry && <Choice label={g.carry} options={CARRIES} value={settings.carry} name={(c) => g.carries[c]} onChange={(carry) => update({ carry })} />}
            <Choice label={g.unknown} options={UNKNOWNS} value={settings.unknown} name={(u) => g.unknowns[u]} onChange={(unknown) => update({ unknown })} />
            <Choice
              label={g.count}
              options={DENSITIES}
              value={settings.density}
              name={(density) => g.counts(problemCount({ ...settings, density }), density === 'few')}
              onChange={(density) => update({ density })}
            />
            <Choice label={g.versions} options={VERSIONS} value={settings.versions} name={(v) => g.versionNames[v]} onChange={(v) => update({ versions: v })} />
          </div>
          <div className="mt-5 grid gap-4 border-t border-line pt-5 sm:grid-cols-3">
            <button type="button" onClick={() => update({}, newSeed())} className="btn btn-ghost focus-ring h-auto min-h-12 justify-center px-3 py-2 text-sm">
              <Dices aria-hidden="true" className="h-[18px] w-[18px]" />
              {g.fresh}
            </button>
            <button type="button" onClick={() => window.print()} className="btn btn-primary focus-ring h-auto min-h-12 justify-center px-3 py-2 text-sm">
              <Printer aria-hidden="true" className="h-[18px] w-[18px]" />
              {g.print}
            </button>
            <button type="button" onClick={printAnswers} className="btn btn-ghost focus-ring h-auto min-h-12 justify-center px-3 py-2 text-sm">
              <Printer aria-hidden="true" className="h-[18px] w-[18px]" />
              {ws.answers.print}
            </button>
          </div>
          <p className="mt-3 text-sm text-muted">
            <span role="status" className="font-semibold text-ink">
              {number}.
            </span>{' '}
            {g.freshNote}
          </p>
        </section>
      </div>

      <div className={`mt-8 print:mt-0 ${printingAnswers ? 'print:hidden' : ''}`}>
        {sheets.map(({ letter, problems }) => (
          <SheetPaper
            key={letter}
            eyebrow={several ? g.version(letter) : ws.eyebrow}
            title={title}
            text={g.sheetText[settings.unknown]}
            corner={number}
            main={false}
            qrUrl={`${siteConfig.url}${paths.mathGenerator}`}
          >
            <ProblemPage problems={problems} max={settings.max} locale={locale} />
          </SheetPaper>
        ))}
      </div>
      {printingAnswers &&
        answers.map((group, i) => <AnswersPage key={i} title={[title, group.title, number].filter(Boolean).join(' · ')} groups={[{ ...group, title: undefined }]} />)}
      <SheetAnswers key={seed} groups={answers} onPrint={printAnswers} />

      <section className="card mt-8 p-5 sm:p-7 print:hidden" aria-labelledby="kako-generator">
        <h2 id="kako-generator" className="section-title">
          {g.howTitle}
        </h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-[15.5px] leading-relaxed marker:text-accent">
          {g.how.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}

interface ChoiceProps<T extends string | number> {
  label: string;
  wide?: boolean;
  options: readonly T[];
  value: T;
  name: (option: T) => string;
  onChange: (option: T) => void;
}

function Choice<T extends string | number>({ label, wide, options, value, name, onChange }: ChoiceProps<T>) {
  return (
    <label className={`grid min-w-0 grow basis-64 gap-1.5 text-sm font-semibold ${wide ? 'sm:basis-2/5' : ''}`}>
      {label}
      <span className="relative min-w-0">
        <select
          value={value}
          disabled={options.length === 1}
          onChange={(event) => onChange(options[event.currentTarget.selectedIndex])}
          className="focus-ring h-[46px] w-full min-w-0 cursor-pointer appearance-none rounded-xl border border-line-strong bg-surface-2 pr-8 pl-3 text-base font-medium text-ink transition-colors hover:border-accent focus-visible:border-accent disabled:cursor-default disabled:border-line disabled:opacity-100 sm:text-[15px] max-[22rem]:px-2 max-[22rem]:pr-7"
        >
          {options.map((option) => <option key={option} value={option}>{name(option)}</option>)}
        </select>
        {options.length > 1 && <ChevronDown aria-hidden="true" size={16} className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-muted" />}
      </span>
    </label>
  );
}

function ProblemPage({ problems, max, locale }: { problems: Problem[]; max: number; locale: Locale }) {
  const columns = columnsFor(max);
  const rows = problems.length / columns;
  const rowHeight = SHEET_HEIGHT / rows;
  const width = W / columns;
  return (
    <Page height={SHEET_HEIGHT}>
      {Array.from({ length: columns - 1 }, (_, c) => (
        <line key={c} x1={(c + 1) * width} x2={(c + 1) * width} y1="4" y2={SHEET_HEIGHT - 4} stroke={GUIDE} strokeWidth="1.5" />
      ))}
      {problems.map((p, i) => (
        <ProblemCell key={i} problem={p} max={max} x={(i % columns) * width} y={Math.floor(i / columns) * rowHeight + 20} width={width} locale={locale} />
      ))}
    </Page>
  );
}

// Tri broja desno poravnata i dva znaka između; traženi broj je prazan okvir. Širina kolone brojeva prati najveći broj.
const SIGN_GAP = 28;
function ProblemCell({ problem, max, x, y, width, locale }: { problem: Problem; max: number; x: number; y: number; width: number; locale: Locale }) {
  const digits = max > 100 ? String(max - 1).length : String(max).length;
  const size = digits > 4 ? 18 : digits > 2 ? 20 : 21;
  const slot = Math.max(38, digits * size * 0.64 + (digits > 4 ? 5 : 0));
  const start = x + (width - 3 * slot - 2 * SIGN_GAP) / 2;
  const rights = [0, 1, 2].map((i) => start + slot * (i + 1) + SIGN_GAP * i);
  const values = [problem.a, problem.b, problem.result];
  const signs = [formatSign(problem.sign, locale), '='];
  const text = { y, dominantBaseline: 'central', fontSize: size, fontWeight: 600, fontFamily: FONT, fill: INK } as const;
  return (
    <g>
      {values.map((value, i) => (
        <g key={i}>
          {problem.hide === i ? (
            <rect x={rights[i] - slot - 4} y={y - 15} width={slot + 8} height="30" rx="6" fill="#fff" stroke={INK} strokeWidth="1.6" />
          ) : (
            <text x={rights[i]} textAnchor="end" {...text}>
              {formatNumber(value, locale)}
            </text>
          )}
          {i < 2 && (
            <text x={rights[i] + SIGN_GAP / 2} textAnchor="middle" {...text}>
              {signs[i]}
            </text>
          )}
        </g>
      ))}
    </g>
  );
}
