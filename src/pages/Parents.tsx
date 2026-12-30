import { matematika, jezik } from '../roditelji/vjezbe';
import { Clock, FileDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import Icon from '../components/Icon';
import { useLocale } from '../i18n/LocaleContext';
import { pageMeta } from '../lib/seo';
import { useUrlFilters } from '../lib/useUrlFilters';
import { usePageMeta } from '../lib/usePageMeta';
import { TEKST } from '../roditelji/tekst';
import { TEME } from '../roditelji/teme';
import { usePismo } from '../roditelji/usePismo';
import PismoDugme from '../roditelji/PismoDugme';

const RAZREDI = [...new Set(TEME.map((t) => t.razred))].sort();
const PREDMETI = [...new Set(TEME.map((t) => t.predmet))];

const pill = (active: boolean) =>
  `focus-ring min-h-11 rounded-full border px-4 text-[15px] font-medium transition-colors ${
    active
      ? 'border-accent bg-surface-2 text-ink'
      : 'border-line text-muted hover:border-line-strong hover:text-ink'
  }`;

export default function Parents() {
  const { paths } = useLocale();
  const pismo = usePismo();
  const { tr } = pismo;
  const { params, setFilter } = useUrlFilters();
  usePageMeta(pageMeta.parents());

  const razred = RAZREDI.find((r) => String(r) === params.get('razred')) ?? null;
  const predmet = PREDMETI.find((p) => p === params.get('predmet')) ?? null;
  const teme = TEME.filter((t) => (!razred || t.razred === razred) && (!predmet || t.predmet === predmet));

  const izbor = (
    label: string,
    sve: string,
    param: string,
    aktivno: string | null,
    stavke: { value: string; label: string }[],
  ) => (
    <div role="group" aria-label={tr(label)} className="flex flex-wrap gap-2">
      <button
        type="button"
        className={pill(aktivno === null)}
        aria-pressed={aktivno === null}
        onClick={() => setFilter(param, null)}
      >
        {tr(sve)}
      </button>
      {stavke.map((s) => (
        <button
          key={s.value}
          type="button"
          className={pill(aktivno === s.value)}
          aria-pressed={aktivno === s.value}
          onClick={() => setFilter(param, s.value)}
        >
          {tr(s.label)}
        </button>
      ))}
    </div>
  );

  return (
    <div className="wrap pt-[110px] sm:pt-[130px]">
      <header className="max-w-[760px]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="eyebrow">{tr(TEKST.podnaslov)}</span>
          <PismoDugme {...pismo} />
        </div>
        <h1 className="page-title mt-2 mb-4">{tr(TEKST.naslov)}</h1>
        <p className="text-lg text-muted">{tr(TEKST.uvod)}</p>
      </header>

      <div className="mt-6 grid gap-3">
        <Link
          to={paths.parentsTonight}
          className="card focus-ring flex gap-4 transition-colors hover:border-accent"
        >
          <Clock aria-hidden="true" className="mt-1 h-6 w-6 flex-none text-accent" />
          <span>
            <span className="block font-head text-lg font-semibold">{tr(TEKST.veceras)}</span>
            <span className="mt-1 block text-[15px] text-muted">{tr(TEKST.vecerasTekst)}</span>
          </span>
        </Link>
        {[matematika, jezik].map((items, i) => (
          <details className="card" key={i}>
            <summary className="cursor-pointer font-semibold">
              {tr(i === 0 ? 'Matematika kod kuće' : 'Čitanje i pisanje')} · {items.length}
            </summary>
            <ul className="mt-2 divide-y divide-line">
              {items.map((x) => (
                <li key={x.slug}>
                  <Link
                    className="focus-ring block py-3 text-accent"
                    to={paths.parentsTonight + '?tema=' + x.slug}
                  >
                    {tr(x.kratko)} →
                  </Link>
                </li>
              ))}
            </ul>
          </details>
        ))}
      </div>
      <h2 className="mt-9 font-head text-2xl font-semibold">{tr('Objašnjenja po razredima')}</h2>
      <div className="mt-4 grid gap-3">
        {izbor(
          TEKST.izborRazreda,
          TEKST.sviRazredi,
          'razred',
          razred === null ? null : String(razred),
          RAZREDI.map((r) => ({ value: String(r), label: TEKST.razred(r) })),
        )}
        {izbor(
          TEKST.izborPredmeta,
          TEKST.sviPredmeti,
          'predmet',
          predmet,
          PREDMETI.map((p) => ({ value: p, label: p })),
        )}
      </div>

      {teme.length === 0 && <p className="mt-8 text-muted">{tr(TEKST.nemaTema)}</p>}
      <ul className="mt-7 grid gap-[18px] md:grid-cols-2 lg:grid-cols-3">
        {teme.map((tema) => (
          <li key={tema.slug}>
            <Link
              to={paths.parentTopic(tema.slug)}
              className="card focus-ring flex h-full flex-col transition-colors hover:border-accent"
            >
              <span className="font-mono text-[13px] text-muted">
                {tr(TEKST.razred(tema.razred))} · {tr(tema.predmet)}
              </span>
              <h2 className="mt-3 font-head text-xl leading-snug font-semibold tracking-tight">
                {tr(tema.naslov)}
              </h2>
              <p className="mt-2 text-[15px] text-muted">{tr(tema.uci)}</p>
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-[18px]">
        <Link to={paths.worksheets} className="card focus-ring flex gap-4 transition-colors hover:border-accent">
          <FileDown aria-hidden="true" className="mt-1 h-6 w-6 flex-none text-accent" />
          <span>
            <span className="block font-head text-lg font-semibold">{tr(TEKST.listoviNaslov)}</span>
            <span className="mt-1 block text-[15px] text-muted">{tr(TEKST.listoviTekst)}</span>
            <span className="mt-2 inline-flex items-center gap-2 text-[15px] font-semibold text-accent">
              {tr(TEKST.listoviLink)} <Icon name="arrow" size={14} />
            </span>
          </span>
        </Link>
      </div>
      <p className="mt-6 text-[14px] text-muted">{tr(TEKST.uskoro)}</p>
    </div>
  );
}
