import { Printer } from 'lucide-react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../config/site';
import { useLocale } from '../i18n/LocaleContext';
import { pageMeta } from '../lib/seo';
import { useUrlFilters } from '../lib/useUrlFilters';
import { usePageMeta } from '../lib/usePageMeta';
import PismoDugme from '../roditelji/PismoDugme';
import { RjesenjaZaStampu } from '../roditelji/TemaTekst';
import { TEKST } from '../roditelji/tekst';
import { TEME, temaPoSlugu } from '../roditelji/teme';
import { TEMA_PARAM } from '../roditelji/types';
import { usePismo } from '../roditelji/usePismo';

// Deset minuta sa djetetom: cijeli sadržaj mora stati na jedan ekran telefona i na jedan list.
export default function ParentsTonight() {
  const { paths } = useLocale();
  const pismo = usePismo();
  const { tr, cirilica } = pismo;
  const { params, setFilter } = useUrlFilters();
  usePageMeta(pageMeta.parentsTonight());
  const tema = temaPoSlugu(params.get(TEMA_PARAM)) ?? TEME[0];
  const v = tema.veceras;

  return (
    <div className="wrap stampa-roditelji pt-[84px] sm:pt-[120px]">
      <div className="veceras mx-auto max-w-[780px]" lang={cirilica ? 'sr-Cyrl' : undefined}>
        <h1>{tr(TEKST.veceras)}</h1>
        <label className="print:hidden">
          <span className="sr-only">{tr(TEKST.vecerasTema)}</span>
          <select value={tema.slug} onChange={(e) => setFilter(TEMA_PARAM, e.target.value)} className="focus-ring">
            {TEME.map((x) => (
              <option key={x.slug} value={x.slug}>
                {tr(`${x.kratko} (${TEKST.razred(x.razred)})`)}
              </option>
            ))}
          </select>
        </label>
        <p className="hidden font-semibold print:block">
          {tr(tema.kratko)} · {tr(TEKST.razred(tema.razred))}
        </p>

        <section>
          <h2>
            1. {tr(TEKST.pitajte)} <span>{tr(TEKST.minuta(2))}</span>
          </h2>
          <p>{tr(v.pitaj)}</p>
        </section>
        <section>
          <h2>
            2. {tr(TEKST.pokazite)} <span>{tr(TEKST.minuta(4))}</span>
          </h2>
          <p>{tr(v.pokazi)}</p>
          <p className="reci">
            <span>{tr(TEKST.reci)}:</span> „{tr(v.reci)}“
          </p>
        </section>
        <section>
          <h2>
            3. {tr(TEKST.triZadatka)} <span>{tr(TEKST.minuta(4))}</span>
          </h2>
          <ol>
            {v.zadaci.map((z) => (
              <li key={z.tekst}>{tr(z.tekst)}</li>
            ))}
          </ol>
          <details key={tema.slug} className="print:hidden">
            <summary className="focus-ring">{tr(TEKST.rjesenja)}</summary>
            <p>{v.zadaci.map((z, i) => `${i + 1}) ${tr(z.rjesenje)}`).join('; ')}</p>
          </details>
        </section>
        <RjesenjaZaStampu zadaci={v.zadaci} tr={tr} />

        <div className="flex flex-wrap items-center gap-2 print:hidden">
          <Link to={paths.parentTopic(tema.slug)} className="share-btn focus-ring">
            {tr(TEKST.cijelo)}
          </Link>
          <button type="button" onClick={() => window.print()} className="share-btn focus-ring" aria-label={tr(TEKST.stampaj)}>
            <Printer aria-hidden="true" className="h-4 w-4" />
          </button>
          <PismoDugme {...pismo} />
        </div>
        <p className="potpis-stampa">
          © {new Date().getFullYear()} {siteConfig.author.name} · {siteConfig.displayDomain}
        </p>
      </div>
    </div>
  );
}
