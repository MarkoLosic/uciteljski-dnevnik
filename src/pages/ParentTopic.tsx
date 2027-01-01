import { useRecent } from '../lib/recent';
import MaterialCredit from '../components/MaterialCredit';
import { Clock, Printer } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import NotFound from './NotFound';
import ShareButtons from '../components/ShareButtons';
import { siteConfig } from '../config/site';
import { useWorksheetLocale } from '../i18n/useWorksheetLocale';
import { pageMeta } from '../lib/seo';
import { usePageMeta } from '../lib/usePageMeta';
import PismoDugme from '../roditelji/PismoDugme';
import TemaTekst, { RjesenjaZaStampu } from '../roditelji/TemaTekst';
import { TEKST } from '../roditelji/tekst';
import { TEME, temaPoSlugu } from '../roditelji/teme';
import { TEMA_PARAM, type Tema } from '../roditelji/types';
import { usePismo } from '../roditelji/usePismo';

export default function ParentTopic() {
  const { temaSlug } = useParams();
  const tema = temaPoSlugu(temaSlug);
  return tema ? <TemaStranica key={tema.slug} tema={tema} /> : <NotFound />;
}

const linkClass = 'focus-ring rounded text-accent underline underline-offset-2 hover:no-underline';

function TemaStranica({ tema }: { tema: Tema }) {
  const { t, paths } = useWorksheetLocale();
  const pismo = usePismo();
  const { tr, cirilica } = pismo;
  usePageMeta({ ...pageMeta.parentTopic(tema), type: 'article' });
  useRecent(tema.naslov, paths.parentTopic(tema.slug));
  const url = `${siteConfig.url}${paths.parentTopic(tema.slug)}`;

  return (
    <div className="wrap stampa-roditelji pt-[110px] sm:pt-[130px]">
      <div className="mx-auto max-w-[780px]" lang={cirilica ? 'sr-Cyrl' : undefined}>
        <Link to={paths.parents} className="focus-ring rounded font-mono text-[14px] text-muted hover:text-ink print:hidden">
          ← {tr(TEKST.naslov)}
        </Link>
        <header className="mt-4 mb-8 border-b border-line pb-7">
          <span className="eyebrow">
            {tr(TEKST.razred(tema.razred))} · {tr(tema.predmet)}
          </span>
          <h1 className="page-title mt-2">{tr(tema.naslov)}</h1>
          <div className="mt-6 flex flex-wrap gap-2.5 print:hidden">
            <button type="button" onClick={() => window.print()} className="share-btn focus-ring">
              <Printer aria-hidden="true" className="h-4 w-4" /> {tr(TEKST.stampaj)}
            </button>
            <Link to={`${paths.parentsTonight}?${TEMA_PARAM}=${tema.slug}`} className="share-btn focus-ring">
              <Clock aria-hidden="true" className="h-4 w-4" /> {tr(TEKST.veceras)}
            </Link>
            <PismoDugme {...pismo} />
          </div>
        </header>

        <article className="prose tema-roditelji">
          <TemaTekst tema={tema} tr={tr} />
          <RjesenjaZaStampu zadaci={tema.zadaci} tr={tr} />

          <section className="print:hidden">
            <h2>{tr(TEKST.dalje)}</h2>
            <h3>{tr(TEKST.daljeListovi)}</h3>
            <ul>
              {tema.listovi.map((id) => (
                <li key={id}>
                  <Link to={paths.worksheet(id)}>{tr(t.games.worksheet.sheets[id].title)}</Link>
                </li>
              ))}
            </ul>
            <h3>{tr(TEKST.daljePripreme)}</h3>
            <ul>
              {tema.pripreme.map((p) => (
                <li key={p.rs}>
                  {tr(p.naziv)}: <a href={`/pripreme/${p.rs}`}>{tr('Republika Srpska')}</a>, <a href={`/pripreme/${p.fbih}`}>{tr('Federacija BiH')}</a>
                </li>
              ))}
            </ul>
            <h3>{tr(TEKST.program)}</h3>
            <ul>
              {tema.program.map((p) => (
                <li key={p.naziv}>
                  {p.url ? (
                    <a href={p.url} target="_blank" rel="noopener noreferrer">
                      {tr(p.naziv)}
                    </a>
                  ) : (
                    tr(p.naziv)
                  )}
                </li>
              ))}
            </ul>
          </section>
        </article>

        <div className="print:hidden">
          <ShareButtons title={tema.naslov} url={url} heading={tr(TEKST.posalji)} />
          <h2 className="mt-12 font-head text-xl font-semibold">{tr(TEKST.ostalo)}</h2>
          <ul className="mt-3 grid gap-2">
            {TEME.filter((x) => x !== tema).map((x) => (
              <li key={x.slug}>
                <Link to={paths.parentTopic(x.slug)} className={linkClass}>
                  {tr(x.naslov)}
                </Link>{' '}
                <span className="text-[14px] text-muted">({tr(TEKST.razred(x.razred))})</span>
              </li>
            ))}
          </ul>
          <p className="mt-10 text-[14px]">
            <Link to={`${paths.contact}?tema=bug&stranica=${paths.parentTopic(tema.slug)}`} className={linkClass}>
              {tr(TEKST.prijavi)}
            </Link>
          </p>
        </div>
        <MaterialCredit className="print:hidden" />
      </div>
    </div>
  );
}
