import { useRecent } from '../lib/recent';
import MaterialCredit from '../components/MaterialCredit';
import { Printer } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLocale } from '../i18n/LocaleContext';
import { pageMeta } from '../lib/seo';
import { useUrlFilters } from '../lib/useUrlFilters';
import { usePageMeta } from '../lib/usePageMeta';
import PismoDugme from '../roditelji/PismoDugme';
import { RjesenjaZaStampu } from '../roditelji/TemaTekst';
import { TEKST } from '../roditelji/tekst';
import { izborTema } from '../roditelji/vjezbe';
import { useState } from 'react';
import { TEMA_PARAM } from '../roditelji/types';
import { usePismo } from '../roditelji/usePismo';

// Deset minuta sa djetetom: cijeli sadržaj mora stati na jedan ekran telefona i na jedan list.
export default function ParentsTonight() {
  const { paths } = useLocale();
  const pismo = usePismo();
  const { tr, cirilica } = pismo;
  const { params, setFilter } = useUrlFilters();
  usePageMeta(pageMeta.parentsTonight());
  const tema = izborTema.find((t) => t.slug === params.get(TEMA_PARAM)) ?? izborTema[0];
  const naziv = (t: typeof tema) => tr(t.razred ? t.kratko + ' (' + TEKST.razred(t.razred) + ')' : t.kratko);
  useRecent(tema.kratko, paths.parentsTonight + '?tema=' + tema.slug);
  const [odgovor, setOdgovor] = useState<number | null>(null);
  const [pitanje, opcije, tacno, trag] = tema.kviz ?? ['', [], -1, ''];
  const v = tema.veceras;

  return (
    <div className="wrap stampa-roditelji pt-[84px] sm:pt-[120px]">
      <div className="veceras mx-auto max-w-[780px]" lang={cirilica ? 'sr-Cyrl' : undefined}>
        <h1>{tr(TEKST.veceras)}</h1>
        <label className="print:hidden">
          <span className="sr-only">{tr(TEKST.vecerasTema)}</span>
          <select
            value={tema.slug}
            onChange={(e) => {
              setOdgovor(null);
              setFilter(TEMA_PARAM, e.target.value);
            }}
            className="focus-ring"
          >
            {izborTema.map((x) => (
              <option key={x.slug} value={x.slug}>
                {naziv(x)}
              </option>
            ))}
          </select>
        </label>
        <p className="hidden font-semibold print:block">{naziv(tema)}</p>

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
          {tema.razred && (
            <Link to={paths.parentTopic(tema.slug)} className="share-btn focus-ring">
              {tr(TEKST.cijelo)}
            </Link>
          )}
          <Link
            className="share-btn focus-ring"
            to={paths.worksheet(cirilica && tema.list === 'langWrittenLatin' ? 'langWrittenCyrillic' : tema.list)}
          >
            {tr(TEKST.daljeListovi)}
          </Link>
          <button
            type="button"
            onClick={() => window.print()}
            className="share-btn focus-ring"
            aria-label={tr(TEKST.stampaj)}
          >
            <Printer aria-hidden="true" className="h-4 w-4" />
          </button>
          <PismoDugme {...pismo} />
        </div>
        <div className="mt-5 border-t border-line pt-4">
          <p>
            <strong>{tr('Ako dijete zapne')}</strong> · {tr(tema.greska)}
          </p>
          <div className="mt-5 print:hidden">
            {pitanje && (
              <>
                <h2>{tr('Probaj samostalno')}</h2>
                <p>{tr(pitanje)}</p>
                <div className="my-3 flex flex-wrap gap-2">
                  {opcije.map((x, i) => (
                    <button
                      className="share-btn h-auto! min-h-11 py-2 focus-ring aria-pressed:border-accent"
                      aria-pressed={odgovor === i}
                      key={i}
                      onClick={() => setOdgovor(i)}
                    >
                      {tr(x)}
                    </button>
                  ))}
                </div>
                <p role="status">
                  {odgovor !== null &&
                    tr(odgovor === tacno ? 'Bravo! Objasni kako znaš.' : 'Pokušaj ponovo. ' + trag)}
                </p>
              </>
            )}
            <Link className="mt-4 inline-block text-accent" to={paths.parents}>
              ← {tr(TEKST.naslov)}
            </Link>
          </div>
        </div>
        <MaterialCredit className="print:hidden" />
      </div>
    </div>
  );
}
