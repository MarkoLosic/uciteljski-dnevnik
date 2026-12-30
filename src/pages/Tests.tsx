import MaterialCredit from '../components/MaterialCredit';
import { useMemo, useState } from 'react';
import { Printer, Shuffle } from 'lucide-react';
import {
  GRADES,
  operationsFor,
  rangesFor,
  makeProblems,
  versionSeed,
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
const seedValue = () => Math.floor(Math.random() * 100000);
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
  const [grade, setGrade] = useState<Grade>('3');
  const [op, setOp] = useState<Operation>('addSub');
  const [level, setLevel] = useState(1);
  const [count, setCount] = useState(10);
  const [groups, setGroups] = useState(2);
  const [minutes, setMinutes] = useState(20);
  const [points, setPoints] = useState(2);
  const [customLimits, setLimits] = useState<number[] | null>(null);
  const [seed, setSeed] = useState(seedValue);
  const { printingAnswers, printAnswers } = usePrintAnswers();
  const ranges = rangesFor(grade, op);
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
  return (
    <div className="wrap pt-[110px] print:pt-0">
      <div className="print:hidden">
        <span className="eyebrow">Matematika · 1–5. razred</span>
        <h1 className="page-title mt-2 mb-6">Generator provjera znanja</h1>
        <div className="toolbox card">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <label>
              Razred
              <select
                value={grade}
                onChange={(e) => {
                  const next = e.target.value as Grade;
                  setGrade(next);
                  if (!operationsFor(next).includes(op)) setOp('addSub');
                }}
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
              <select value={op} onChange={(e) => setOp(e.target.value as Operation)}>
                {operationsFor(grade).map((o) => (
                  <option value={o} key={o}>
                    {operations[o]}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Težina
              <select value={level} onChange={(e) => setLevel(+e.target.value)}>
                <option value="0">Lakša · do {ranges[0]}</option>
                <option value="1">Srednja · do {ranges.at(-1)}</option>
                <option value="2">Teža · nepoznati broj</option>
              </select>
            </label>
            <Choice title="Broj zadataka" values={[5, 10, 15, 20]} value={count} change={setCount} />
            <Choice
              title="Trajanje (min)"
              values={[5, 10, 15, 20, 30, 40, 45]}
              value={minutes}
              change={setMinutes}
            />
            <Choice title="Broj grupa" values={[1, 2, 3, 4]} value={groups} change={setGroups} />
            <Choice title="Bodova po zadatku" values={[1, 2, 3, 4, 5]} value={points} change={setPoints} />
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
                    onChange={(e) => setLimits(limits.map((x, j) => (j === i ? Number(e.target.value) : x)))}
                  />
                </label>
              ))}
            </div>
            <button className="btn btn-ghost mt-3" onClick={() => setLimits(null)}>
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
            <button className="btn btn-ghost" onClick={() => setSeed(seedValue())}>
              <Shuffle size={18} /> Novi zadaci
            </button>
          </div>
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
