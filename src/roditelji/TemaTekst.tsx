// Tekst jedne teme. Bez hookova: isti dio iscrtava stranica (ParentTopic) i vite.config.ts za statični HTML.
import { TEKST } from './tekst';
import type { Tema } from './types';

type Preslovi = (tekst: string) => string;

/** Predmeti u jednakim grupama (tanjiri, zdjelice) i ono što ostane sa strane. */
function Grupe({ crtez, tr }: { crtez: Tema['crtez']; tr: Preslovi }) {
  const tacke = (n: number) => Array.from({ length: n }, (_, i) => <i key={i} className="grupa-tacka" />);
  return (
    <figure className="grupe">
      <div className="grupe-red" aria-hidden="true">
        {crtez.grupe.map((n, i) => (
          <span key={i} className="grupa">
            {tacke(n)}
          </span>
        ))}
        {crtez.ostatak && <span className="grupa grupa-ostatak">{tacke(crtez.ostatak)}</span>}
      </div>
      <figcaption>{tr(crtez.opis)}</figcaption>
    </figure>
  );
}

export default function TemaTekst({ tema, tr }: { tema: Tema; tr: Preslovi }) {
  return (
    <>
      <section>
        <h2>{tr(TEKST.uci)}</h2>
        <p>{tr(tema.uci)}</p>
      </section>

      <section>
        <h2>{tr(TEKST.provjeri)}</h2>
        <p>{tr(tema.provjeri.pitanje)}</p>
        <p>{tr(tema.provjeri.ako)}</p>
      </section>

      <section>
        <h2>{tr(TEKST.objasni)}</h2>
        <p>
          <strong>{tr(TEKST.treba)}:</strong> {tr(tema.objasni.treba)}.
        </p>
        <Grupe crtez={tema.crtez} tr={tr} />
        <ol className="koraci">
          {tema.objasni.koraci.map((k) => (
            <li key={k.uradi}>
              <p>{tr(k.uradi)}</p>
              <p className="reci">
                <span>{tr(TEKST.reci)}:</span> „{tr(k.reci)}“
              </p>
            </li>
          ))}
        </ol>
      </section>

      <section>
        <h2>{tr(TEKST.skola)}</h2>
        <ol>
          {tema.skola.koraci.map((k) => (
            <li key={k}>{tr(k)}</li>
          ))}
        </ol>
        {tema.skola.napomena && <p>{tr(tema.skola.napomena)}</p>}
      </section>

      <section>
        <h2>{tr(TEKST.greska)}</h2>
        {tema.greske.map((g) => (
          <div key={g.kako}>
            <h3>{tr(g.kako)}</h3>
            <p>{tr(g.ispravi)}</p>
          </div>
        ))}
      </section>

      <section className="zadaci-strana">
        <h2>{tr(TEKST.zadaci)}</h2>
        <ol className="zadaci-roditelji">
          {tema.zadaci.map((z) => (
            <li key={z.tekst}>
              <p>{tr(z.tekst)}</p>
              {/* Pri štampi ostaju zatvorena; rješenja su na dnu lista, da ih dijete ne vidi uz zadatak. */}
              <details>
                <summary>{tr(TEKST.rjesenje)}</summary>
                <p>{tr(z.rjesenje)}</p>
              </details>
            </li>
          ))}
        </ol>
      </section>

      <section>
        <h2>{tr(TEKST.stani)}</h2>
        <ul>
          {tema.stani.map((s) => (
            <li key={s}>{tr(s)}</li>
          ))}
        </ul>
      </section>
    </>
  );
}

export function RjesenjaZaStampu({ zadaci, tr }: { zadaci: Tema['zadaci']; tr: Preslovi }) {
  return (
    <p className="rjesenja-stampa">
      <strong>{tr(TEKST.rjesenja)}:</strong> {zadaci.map((z, i) => `${i + 1}) ${tr(z.rjesenje)}`).join('  ')}
    </p>
  );
}
