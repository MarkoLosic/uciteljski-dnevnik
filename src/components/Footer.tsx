import { Link, useLocation } from 'react-router-dom';
import { siteConfig } from '../config/site';
import { useLocale } from '../i18n/LocaleContext';
import { localeBase } from '../i18n/paths';
import { hasPosts } from '../lib/posts';
import { hasCountries } from '../lib/countries';
import { hasLektire } from '../lektire/types';
import { TEKST } from '../roditelji/tekst';
import { hasRoditelji } from '../roditelji/types';
import { FooterMark } from './Motion';

const linkClass = 'focus-ring rounded py-2 transition-colors hover:text-accent';

export default function Footer() {
  const { locale, t, paths } = useLocale();
  const { pathname } = useLocation();
  const { social } = siteConfig;
  const external = [
    { label: 'LinkedIn', href: social.linkedin },
    { label: 'GitHub', href: social.github },
  ].filter((link) => link.href);

  return (
    <footer className="wrap mt-24 print:hidden border-t border-line pt-7 pb-6 text-sm text-muted">
      <div className="flex flex-wrap items-center justify-between gap-3 max-sm:flex-col max-sm:text-center">
        <p>
          © {new Date().getFullYear()} {siteConfig.name}. {t.footer.rights}
        </p>
        <p>
          {t.footer.author}: {siteConfig.author.name}
        </p>
        <nav aria-label={t.footer.label} className="flex flex-wrap justify-center gap-x-4">
          <Link to={paths.home} className={linkClass}>
            {t.nav.home}
          </Link>
          <a href="/pripreme" className={linkClass}>
            {t.nav.pripreme}
          </a>
          {hasLektire(locale) && (
            <Link to={paths.lektire} className={linkClass}>
              {t.nav.lektire}
            </Link>
          )}
          {hasRoditelji(locale) && (
            <Link to={paths.parents} className={linkClass}>
              {TEKST.meni}
            </Link>
          )}
          <Link to={paths.games} className={linkClass}>
            {t.nav.games}
          </Link>
          <Link to={paths.blog} className={linkClass}>
            {t.nav.blog}
          </Link>
          {hasCountries(locale) && (
            <Link to={paths.world} className={linkClass}>
              {t.nav.world}
            </Link>
          )}
          <Link to={paths.about} className={linkClass}>
            {t.nav.about}
          </Link>
          <Link to={paths.contact} state={{ from: pathname }} className={linkClass}>
            {t.footer.contact}
          </Link>
          <Link to={paths.copyright} className={linkClass}>
            {t.copyright.footerLink}
          </Link>
          <Link to={paths.privacy} className={linkClass}>
            {t.privacy.footerLink}
          </Link>
          {external.map(({ label, href }) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
              {label}
            </a>
          ))}
          {/* RSS pravi build (vite.config.ts), samo za jezike koji imaju članke */}
          {hasPosts(locale) && (
            <a href={`${localeBase(locale)}/rss.xml`} type="application/rss+xml" className={linkClass}>
              {t.footer.rss}
            </a>
          )}
        </nav>
      </div>
      <FooterMark text={siteConfig.name} />
    </footer>
  );
}
