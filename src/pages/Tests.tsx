import { useRecent } from '../lib/recent';
import MaterialCredit from '../components/MaterialCredit';
import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import MathProgram, { programFrom } from '../components/MathProgram';
import { Link2, Printer, Shuffle } from 'lucide-react';
import {
  GRADES,
  operationsFor,
  rangesFor,
  makeProblems,
  versionSeed,
  SEED_LIMIT,
  seedFrom,
  type Grade,
  type Operation,
} from '../games/mathGenerator';
import { usePrintAnswers } from '../lib/usePrintAnswers';
import { usePageMeta } from '../lib/usePageMeta';
import { pageMeta } from '../lib/seo';
import './tools.css';

const operations = {
  add: 'Sabiranje',
  sub: 'Oduzimanje',
  addSub: 'Sabiranje i oduzimanje',
  mul: 'Množenje',
  div: 'Dijeljenje',
  mulDiv: 'Množenje i dijeljenje',
};
const seedValue = () => Math.floor(Math.random() * SEED_LIMIT);
const counts = [5, 10, 15, 20];
const durations = [5, 10, 15, 20, 30, 40, 45];
const groupCounts = [1, 2, 3, 4];
const scores = [1, 2, 3, 4, 5];

function readTest(params: URLSearchParams, initialSeed: number) {
  const program = programFrom(params);
  const grade = GRADES.find((g) => g === params.get('razred')) ?? '3';
  const op = operationsFor(grade, program).find((o) => o === params.get('oblast')) ?? 'addSub';
  const read = (key: string, choices: number[], fallback: number) =>
    choices.find((value) => String(value) === params.get(key)) ?? fallback;
  const scale = params.get('skala')?.split(',').map(Number);
  return {
    program, grade, op,
    level: read('tezina', [0, 1, 2], 1),
    count: read('zadataka', counts, 10),
    groups: read('grupa', groupCounts, 2),
    minutes: read('minuta', durations, 20),
    points: read('bodova', scores, 2),
    customLimits: scale?.length === 4 && scale.every(Number.isFinite) ? scale : null,
    seed: seedFrom(params.get('provjera')) ?? initialSeed,
  };
}

function testParams(test: ReturnType<typeof readTest>) {
  const { program, grade, op, level, count, groups, minutes, points, customLimits, seed } = test;
  const query = new URLSearchParams({
    v: '1', provjera: String(seed), sistem: program, razred: grade, oblast: op,
    tezina: String(level), zadataka: String(count), grupa: String(groups), minuta: String(minutes), bodova: String(points),
  });
  if (customLimits) query.set('skala', customLimits.join(','));
  return query;
}

function Choice({
  title,
  values,
  value,
  change,
}: {
  title: string;
  values: number[];
  value: number;
  change: (n: number) => void;
}) {
  return (
    <label>
      {title}
      <select value={value} onChange={(e) => change(Number(e.target.value))}>
        {values.map((x) => (
          <option key={x}>{x}</option>
        ))}
      </select>
    </label>
  );
}
export default function Tests() {
  usePageMeta(pageMeta.tests());
  const [params, setParams] = useSearchParams();
  // Unos u obrazac je sinhron i dok ruter još prikazuje prethodnu adresu.
  const [test, setTest] = useState(() => readTest(params, seedValue()));
  const [copyStatus, setCopyStatus] = useState('');
  const { program, grade, op, level, count, groups, minutes, points, customLimits, seed } = test;
  const canonical = testParams(test).toString();
  const unsupported = params.has('v') && params.get('v') !== '1';
  useRecent('Provjera · ' + grade + '. razred · ' + operations[op], unsupported ? '' : window.location.pathname + '?' + canonical);
  useEffect(() => {
    if (!unsupported && params.toString() !== canonical) {
      setParams(canonical, { replace: true, preventScrollReset: true });
    }
  }, [params, canonical, unsupported, setParams]);

  const update = (changes: Partial<typeof test>) => {
    const next = { ...test, ...changes };
    if (!operationsFor(next.grade, next.program).includes(next.op)) next.op = 'addSub';
    setCopyStatus('');
    setTest(next);
  };
  const copyLink = async () => {
    try {
      const link = new URL(window.location.href);
      link.search = canonical;
      await navigator.clipboard.writeText(link.href);
      setCopyStatus('Veza je kopirana. Otvara iste zadatke i rješenja.');
    } catch {
      setCopyStatus('Kopirajte adresu iz preglednika da biste sačuvali ovu provjeru.');
    }
  };
  const { printingAnswers, printAnswers } = usePrintAnswers();
  const ranges = rangesFor(grade, op, program);
  const max = level === 0 ? ranges[0] : ranges[ranges.length - 1];
  const total = points * count;
  const limits = customLimits ?? (total === 5 ? [40, 60, 80, 100] : [50, 65, 80, 90]);
  const thresholds = limits.map((n) => Math.ceil((total * n) / 100));
  const valid =
    limits.every((n) => n >= 1 && n <= 100) &&
    thresholds.every((n, i) => n > (thresholds[i - 1] ?? 0) && n <= total);
  const tests = useMemo(
    () =>
      Array.from({ length: groups }, (_, g) => {
        const pool = makeProblems(
          {
            grade,
            op,
            max,
            density: 'many',
            carry: 'any',
            unknown: level === 2 ? 'missing' : 'result',
            versions: '1',
          },
          versionSeed(seed, g),
        );
        // Zadrži isti omjer računskih operacija u svim grupama.
        const signs = [...new Set(pool.map((p) => p.sign))].sort();
        const buckets = signs.map((sign) =>
          Array.from(new Map(pool.filter((p) => p.sign === sign).map((p) => [p.a + sign + p.b, p])).values()),
        );
        return Array.from({ length: count }, (_, i) => {
          return buckets[i % signs.length][Math.floor(i / signs.length)];
        });
      }),
    [grade, op, max, groups, seed, level, count],
  );
  if (unsupported) {
    return (
      <div className="wrap pt-[110px]" role="alert">
        Ova verzija provjere nije podržana. <a href={window.location.pathname} className="underline">Napravi novu provjeru</a>
      </div>
    );
  }
  return (
    <div className="wrap pt-[110px] print:pt-0">
      <div className="print:hidden">
        <span className="eyebrow">Matematika · 1–5. razred</span>
        <h1 className="page-title mt-2 mb-6">Generator provjera znanja</h1>
        <div className="toolbox card">
          <div className="mb-4 max-w-md">
            <MathProgram value={program} change={(value) => update({ program: value })} />
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <label>
              Razred
              <select
                value={grade}
                onChange={(e) => update({ grade: e.target.value as Grade })}
              >
                {GRADES.map((g) => (
                  <option value={g} key={g}>
                    {g}. razred
                  </option>
                ))}
              </select>
            </label>
            <label>
              Oblast
              <select value={op} onChange={(e) => update({ op: e.target.value as Operation })}>
                {operationsFor(grade, program).map((o) => (
                  <option value={o} key={o}>
                    {operations[o]}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Težina
              <select value={level} onChange={(e) => update({ level: +e.target.value })}>
                <option value="0">Lakša · do {ranges[0]}</option>
                <option value="1">Srednja · do {ranges.at(-1)}</option>
                <option value="2">Teža · nepoznati broj</option>
              </select>
            </label>
            <Choice title="Broj zadataka" values={counts} value={count} change={(count) => update({ count })} />
            <Choice
              title="Trajanje (min)"
              values={durations}
              value={minutes}
              change={(minutes) => update({ minutes })}
            />
            <Choice title="Broj grupa" values={groupCounts} value={groups} change={(groups) => update({ groups })} />
            <Choice title="Bodova po zadatku" values={scores} value={points} change={(points) => update({ points })} />
            <div className="self-end text-lg">
              Ukupno <strong className="text-accent">{total} bodova</strong>
            </div>
          </div>
          <details className="mt-5">
            <summary className="cursor-pointer">Skala ocjenjivanja · minimalni postotak</summary>
            <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {limits.map((n, i) => (
                <label key={i}>
                  Ocjena {i + 2} (%)
                  <input
                    type="number"
                    min="1"
                    max="100"
                    value={n || ''}
                    onChange={(e) => update({ customLimits: limits.map((x, j) => (j === i ? Number(e.target.value) : x)) })}
                  />
                </label>
              ))}
            </div>
            <button className="btn btn-ghost mt-3" onClick={() => update({ customLimits: null })}>
              Vrati početnu skalu
            </button>
          </details>
          <p className="mt-3 text-sm" role="status">
            {valid
              ? thresholds.map((n, i) => 'Za ' + (i + 2) + ' od ' + n + ' b.').join(' · ')
              : 'Podesite pragove tako da svaka ocjena ima različit, rastući broj bodova od 1 do ' + total + '.'}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button className="btn btn-primary" onClick={() => window.print()}>
              <Printer size={18} /> Štampaj zadatke
            </button>
            <button className="btn btn-ghost" disabled={!valid} onClick={printAnswers}>
              Štampaj rješenja
            </button>
            <button className="btn btn-ghost" onClick={() => update({ seed: (seed + 1 + Math.floor(Math.random() * (SEED_LIMIT - 1))) % SEED_LIMIT })}>
              <Shuffle size={18} /> Novi zadaci
            </button>
            <button className="btn btn-ghost" onClick={copyLink}>
              <Link2 size={18} /> Kopiraj vezu
            </button>
          </div>
          <p role="status" className="mt-3 text-sm text-muted">{copyStatus || 'Sačuvajte vezu za kasniju štampu istih zadataka i rješenja.'}</p>
        </div>
      </div>
      {tests.map((test, g) => (
        <section key={g} className="test-paper">
          <p>
            {grade}. razred · Matematika · {minutes} min · Br. {seed}
          </p>
          <h2>
            {printingAnswers ? 'Rješenja' : 'Provjera znanja'} · Grupa {'ABCD'[g]}
          </h2>
          <p>
            {operations[op]} do {max} · {level === 2 ? 'Upiši broj koji nedostaje.' : 'Izračunaj.'}
          </p>
          {!printingAnswers && (
            <p className="my-6">Ime i prezime _______________________ &nbsp; Datum __________</p>
          )}
          <ol>
            {test.map(({ a, b, result, sign, hide }, i) => {
              const fields = [a, b, result].map((n, k) =>
                k === hide ? <strong key={k}>{printingAnswers ? n : '____'}</strong> : n,
              );
              return (
                <li key={i}>
                  <span>{i + 1}.</span> {fields[0]} {sign} {fields[1]} = {fields[2]} <small>/{points} b.</small>
                </li>
              );
            })}
          </ol>
          <p className="mt-6">Bodovi ____ / {total} &nbsp; Ocjena _____</p>
          {printingAnswers ? (
            <p>
              {[0, ...thresholds]
                .map((n, i) => i + 1 + ' → ' + n + '–' + ((thresholds[i] ?? total + 1) - 1) + ' b.')
                .join(' · ')}
            </p>
          ) : (
            <details className="mt-5 print:hidden">
              <summary className="cursor-pointer">Prikaži rješenja</summary>
              {test.map((p, i) => (
                <span className="mr-4 inline-block" key={i}>
                  {i + 1}) {[p.a, p.b, p.result][p.hide]}
                </span>
              ))}
            </details>
          )}
          <MaterialCredit />
        </section>
      ))}
    </div>
  );
}
