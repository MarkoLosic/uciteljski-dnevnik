import { Link } from 'react-router-dom';
import { siteConfig } from '../config/site';
import { useLocale } from '../i18n/LocaleContext';
import { formatDate } from '../lib/formatDate';
import { pageMeta } from '../lib/seo';
import { usePageMeta } from '../lib/usePageMeta';

export default function Privacy() {
  const { locale, t, paths } = useLocale();
  const p = t.privacy;
  usePageMeta(pageMeta.privacy(t));

  return (
    <div className="wrap pt-[130px]">
      <header className="max-w-[760px]">
        <span className="eyebrow">{p.eyebrow}</span>
        <h1 className="page-title mt-2 mb-5">{p.title}</h1>
        <p className="text-lg text-muted sm:text-xl">{p.intro}</p>
        <p className="mt-6 flex items-center gap-2.5 font-mono text-[13px] text-muted">
          <i className="status-dot flex-none" />
          {p.updated(formatDate(siteConfig.privacyUpdated, locale))}
        </p>
      </header>

      <article className="prose mt-12 max-w-[780px]">
        {p.sections.map((section) => (
          <section key={section.title}>
            <h2>{section.title}</h2>
            {section.text && <p>{section.text}</p>}
            {section.items.length > 0 && (
              <ul>
                {section.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </article>

      <Link to={paths.contact} state={{ from: paths.privacy }} className="btn btn-primary focus-ring mt-8">
        {p.cta}
      </Link>
    </div>
  );
}
