import type { Ref } from 'react';
import { useLocation, Link } from 'react-router';
import {
  Menu, Search, ClipboardCheck, Presentation, Users, Calculator, ChevronDown,
  X,
  Home,
  BookOpen,
  Palette,
  Gamepad2,
  FileText,
  User,
  Globe2,
  Library,
  type LucideIcon,
} from 'lucide-react';
import { siteConfig } from '../config/site';
import Icon from './Icon';
import ThemeToggle from './ThemeToggle';
import LanguageSwitcher from './LanguageSwitcher';
import { hasRoditelji } from '../roditelji/types';
import { hasLektire } from '../lektire/types';
import { pathsFor } from '../i18n/sitePaths';
import type { Locale } from '../i18n/config';
import type { CoreDictionary } from '../i18n/locales/sr';

interface Props {
  headerRef?: Ref<HTMLElement>;
  locale: Locale;
  t: CoreDictionary;
  showCountries: boolean;
  languagePath: (code: Locale) => string;
}

// Isti HTML se pri izgradnji upisuje u sve stranice priprema.
export default function SiteHeader({ headerRef, locale, t, showCountries, languagePath }: Props) {
  const { pathname } = useLocation();
  const paths = pathsFor(locale);
  const navItems: {
    to: string;
    label: string;
    badge?: string;
    icon: LucideIcon;
  }[] = [
    { to: paths.home, label: t.nav.home, icon: Home },
    { to: '/pripreme', label: t.nav.pripreme + (locale === 'en' || locale === 'de' ? ' · SR' : ''), badge: t.nav.pripremeBadge, icon: BookOpen },
    { to: paths.worksheets, label: t.nav.worksheets, badge: t.nav.worksheetsBadge, icon: Palette },
    { to: paths.games, label: t.nav.games, badge: t.nav.gamesBadge, icon: Gamepad2 },
    ...(hasRoditelji(locale) ? [{ to: paths.parents, label: t.catalog.parents, icon: Users }] : []),
    { to: paths.blog, label: t.nav.blog, icon: FileText },
    { to: paths.mathGenerator, label: t.catalog.generator, icon: Calculator },
    ...(hasRoditelji(locale) ? [
      { to: paths.tests, label: 'Generator provjera', icon: ClipboardCheck },
      { to: paths.classroom, label: 'Interaktivna učionica', icon: Presentation },
    ] : []),
    ...(hasLektire(locale) ? [{ to: paths.lektire, label: t.nav.lektire, badge: t.nav.lektireBadge, icon: Library }] : []),
    ...(showCountries ? [{ to: paths.world, label: t.nav.world, icon: Globe2 }] : []),
    { to: paths.about, label: t.nav.about, icon: User },
  ];

  const split = navItems.findIndex((item) => item.to === paths.mathGenerator);
  const searchLink = paths.home + '#pretraga';
  // Generator je pod /radni-listovi, ali ima svoju stavku u meniju.
  const current = pathname.replace(/\/+$/, '') || '/';
  const active = navItems.find(({ to }) => current === to)
    ?? navItems.find(({ to }) => to !== paths.home && current.startsWith(to + '/'));

  const moreActive = active && navItems.indexOf(active) >= split;
  return (
    <header ref={headerRef} className="site-header">
      <div className="header-bar">
        <Link to={paths.home} className="brand-logo">
          <span className="brand-mark"><Icon name="logo" /></span>
          <span>{siteConfig.name}</span>
        </Link>
        <nav className="header-nav" aria-label={t.nav.label}>
          {navItems.slice(0, split).map(({ to, label }) => (
            <Link key={to} to={to} reloadDocument={to === '/pripreme'} className="nav-link"
              aria-current={to === active?.to ? 'page' : undefined}>
              <span className="nav-roll">
                <span>{label}</span>
                <span aria-hidden="true">{label}</span>
              </span>
            </Link>
          ))}
          <details className="nav-more">
            <summary className="nav-link" data-active={moreActive || undefined}>
              {t.catalog.more}<ChevronDown size={15} />
            </summary>
            <div className="nav-panel">
              {navItems.slice(split).map(({ to, label, icon: ItemIcon }) => (
                <Link key={to} to={to} aria-current={to === active?.to ? 'page' : undefined}>
                  <ItemIcon size={18} />{label}
                </Link>
              ))}
            </div>
          </details>
        </nav>
        <div className="header-actions">
          <Link to={searchLink} className="header-btn header-search" aria-label={t.catalog.label}>
            <Search size={18} />
          </Link>
          <LanguageSwitcher locale={locale} t={t} languagePath={languagePath} />
          <ThemeToggle t={t} />
          <button type="button" className="header-btn menu-btn" aria-expanded="false" aria-controls="mobile-nav"
            aria-label={t.nav.openMenu} data-open={t.nav.openMenu} data-close={t.nav.closeMenu}>
            <Menu size={18} /><X size={18} />
          </button>
        </div>
      </div>
      <div className="menu-overlay" aria-hidden="true" />
      <nav id="mobile-nav" className="mobile-nav" aria-label={t.nav.label} hidden>
        <Link to={searchLink} className="mobile-search"><Search size={18} />{t.catalog.label}</Link>
        {navItems.map(({ to, label, icon: ItemIcon, badge }) => (
          <Link key={to} to={to} reloadDocument={to === '/pripreme'} className="mobile-link"
            aria-current={to === active?.to ? 'page' : undefined}>
            <span className="mobile-icon"><ItemIcon size={16} /></span>
            {label}
            {badge && <span className="mobile-badge">{badge}</span>}
          </Link>
        ))}
      </nav>
    </header>
  );
}
