import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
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
import { useLocale } from '../i18n/LocaleContext';
import { hasCountries } from '../lib/countries';
import { hasRoditelji } from '../roditelji/types';
import { hasLektire } from '../lektire/types';

export default function Header() {
  const { locale, t, paths } = useLocale();
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const location = useLocation();

  // Zatvaranje mobilnog menija prilikom promene rute
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  // Zatvaranje menija na taster Escape
  useEffect(() => {
    if (!isMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMenuOpen(false);
        menuButton.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isMenuOpen]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems: {
    to: string;
    label: string;
    short?: string;
    badge?: string;
    icon: LucideIcon;
    external?: boolean;
  }[] = [
    { to: paths.home, label: t.nav.home, icon: Home },
    { to: '/pripreme', label: t.nav.pripreme + (locale === 'en' || locale === 'de' ? ' · SR' : ''), badge: t.nav.pripremeBadge, icon: BookOpen, external: true },
    { to: paths.worksheets, label: t.nav.worksheets, short: t.nav.worksheetsShort, badge: t.nav.worksheetsBadge, icon: Palette },
    { to: paths.games, label: t.nav.games, short: t.nav.gamesShort, badge: t.nav.gamesBadge, icon: Gamepad2 },
    ...(hasRoditelji(locale) ? [{ to: paths.parents, label: t.catalog.parents, icon: Users }] : []),
    { to: paths.blog, label: t.nav.blog, icon: FileText },
    { to: paths.mathGenerator, label: t.catalog.generator, icon: Calculator },
    ...(hasRoditelji(locale) ? [
      { to: paths.tests, label: 'Generator provjera', icon: ClipboardCheck },
      { to: paths.classroom, label: 'Interaktivna učionica', icon: Presentation },
    ] : []),
    ...(hasLektire(locale) ? [{ to: paths.lektire, label: t.nav.lektire, badge: t.nav.lektireBadge, icon: Library }] : []),

    ...(hasCountries(locale) ? [{ to: paths.world, label: t.nav.world, icon: Globe2 }] : []),
    { to: paths.about, label: t.nav.about, icon: User },
  ];

  const split = navItems.findIndex((item) => item.to === paths.mathGenerator);
  const searchLink = paths.home + '#pretraga';
  const more = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const close = (event: Event) => {
      if (!more.current?.open || more.current.contains(event.target as Node)) return;
      more.current.open = false;
    };
    document.addEventListener('pointerdown', close);
    document.addEventListener('focusin', close);
    return () => {
      document.removeEventListener('pointerdown', close);
      document.removeEventListener('focusin', close);
    };
  }, []);
  return (
    <>
      <header
        className={`fixed top-3 left-1/2 z-50 flex print:hidden w-[min(1160px,calc(100%-24px))] -translate-x-1/2 items-center justify-between gap-2 rounded-full border bg-surface/85 py-2 sm:py-2.5 pr-2.5 sm:pr-3 pl-3 sm:pl-4 backdrop-blur-lg backdrop-saturate-150 transition-shadow ${
          scrolled ? 'border-line-strong shadow-[var(--shadow)]' : 'border-line'
        }`}
      >
        <Link
          to={paths.home}
          onClick={() => setIsMenuOpen(false)}
          className="focus-ring flex items-center gap-2 sm:gap-2.5 rounded-lg font-head text-[13px] min-[380px]:text-[15px] sm:text-base font-semibold tracking-tight shrink-0"
        >
          <span className="grid h-7 w-7 place-items-center rounded-[9px] bg-accent text-accent-ink shrink-0">
            <Icon name="logo" />
          </span>
          {/* Na najužim telefonima ostaje samo znak; ime i dalje čitaju čitači ekrana. */}
          <span className="sr-only font-semibold text-ink min-[340px]:not-sr-only">{siteConfig.name}</span>
        </Link>

        {/* Desktop Nav: Prikazuje se tek kad stanu sve stavke na svim jezicima (--breakpoint-nav u index.css) */}
        <nav className="hidden nav:block" aria-label={t.nav.label}>
          <ul className="flex items-center gap-0.5">
            {navItems.slice(0, split).map(({ to, label, external }) => (
              <li key={to}>
                {external ? (
                  <a
                    href={to}
                    className="nav-roll focus-ring rounded-full px-3 py-1.5 whitespace-nowrap text-[13.5px] font-medium text-muted transition-colors hover:bg-surface-2 hover:text-ink"
                  >
                    <NavRollText label={label} />
                  </a>
                ) : (
                  <NavLink
                    to={to}
                    end={to === paths.home}
                    className={({ isActive }) =>
                      `nav-roll focus-ring rounded-full px-3 py-1.5 whitespace-nowrap text-[13.5px] font-medium transition-colors ${
                        isActive
                          ? 'bg-surface-2 text-ink shadow-[inset_0_0_0_1px_var(--border)]'
                          : 'text-muted hover:bg-surface-2 hover:text-ink'
                      }`
                    }
                  >
                    <NavRollText label={label} />
                  </NavLink>
                )}
              </li>
            ))}
            <li>
              <details ref={more} className="relative" onKeyDown={(e) => {
                if (e.key === 'Escape' && more.current) {
                  more.current.open = false;
                  more.current.querySelector('summary')?.focus();
                }
              }}>
                <summary className="focus-ring flex cursor-pointer list-none items-center gap-1 rounded-full px-3 py-2 text-sm font-medium text-muted hover:bg-surface-2">
                  {t.catalog.more}<ChevronDown size={15} />
                </summary>
                <div className="absolute right-0 top-full mt-3 grid w-72 rounded-2xl border border-line-strong bg-surface p-2 shadow-xl">
                  {navItems.slice(split).map(({ to, label, icon: ItemIcon }) => (
                    <Link key={to} to={to} onClick={() => { if (more.current) more.current.open = false; }}
                      className="focus-ring flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium hover:bg-surface-2">
                      <ItemIcon size={18} className="shrink-0 text-accent" />{label}
                    </Link>
                  ))}
                </div>
              </details>
            </li>
          </ul>
        </nav>

        {/* Desne kontrole: Jezik, Tema, i Hamburger meni za telefone i tablete */}
        <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
          <Link to={searchLink} className="focus-ring hidden h-[38px] w-[38px] place-items-center rounded-full border border-line text-muted hover:bg-surface-2 nav:grid" aria-label={t.catalog.label}>
            <Search size={18} />
          </Link>
          <LanguageSwitcher />
          <ThemeToggle />
          <button
            type="button"
            ref={menuButton}
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className={`focus-ring grid h-[38px] w-[38px] place-items-center rounded-full border transition-all nav:hidden ${
              isMenuOpen
                ? 'border-accent bg-accent text-accent-ink'
                : 'border-line text-muted hover:border-line-strong hover:bg-surface-2 hover:text-ink'
            }`}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-nav"
            aria-label={isMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
          >
            {isMenuOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
          </button>
        </div>
      </header>

      {/* Pozadinski zatamnjeni sloj za mobilni meni */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-xs nav:hidden"
          onClick={() => setIsMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Mobilni meni padajući panel */}
      {isMenuOpen && (
        <div
          id="mobile-nav"
          className="fixed top-[64px] max-h-[calc(100dvh-76px)] overflow-y-auto overscroll-contain left-1/2 z-50 w-[min(1160px,calc(100%-24px))] -translate-x-1/2 rounded-3xl border border-line-strong bg-surface/95 p-3.5 shadow-2xl backdrop-blur-xl nav:hidden"
        >
          <nav aria-label={t.nav.label}>
            <ul className="flex flex-col gap-1">
              <li>
                <Link to={searchLink} onClick={() => setIsMenuOpen(false)} className="focus-ring flex items-center gap-3 rounded-xl bg-surface-2 px-5 py-3 font-semibold text-accent">
                  <Search size={18} />{t.catalog.label}
                </Link>
              </li>
              {navItems.map(({ to, label, icon: Icon, badge, external }) => (
                <li key={to}>
                  {external ? (
                    <a
                      href={to}
                      onClick={() => setIsMenuOpen(false)}
                      className="focus-ring flex items-center justify-between rounded-2xl px-3.5 py-2.5 text-[15px] font-semibold text-muted transition-colors hover:bg-surface-2 hover:text-ink"
                    >
                      <span className="flex items-center gap-3">
                        <span className="grid h-8 w-8 place-items-center rounded-xl bg-surface-2 text-ink">
                          <Icon className="h-4 w-4" />
                        </span>
                        {label}
                      </span>
                      {badge && (
                        <span className="rounded-full bg-accent/15 px-2.5 py-0.5 text-xs font-semibold text-accent">
                          {badge}
                        </span>
                      )}
                    </a>
                  ) : (
                    <NavLink
                      to={to}
                      end={to === paths.home}
                      onClick={() => setIsMenuOpen(false)}
                      className={({ isActive }) =>
                        `focus-ring flex items-center justify-between rounded-2xl px-3.5 py-2.5 text-[15px] font-semibold transition-colors ${
                          isActive
                            ? 'bg-accent text-accent-ink shadow-xs'
                            : 'text-muted hover:bg-surface-2 hover:text-ink'
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <span className="flex items-center gap-3">
                            <span
                              className={`grid h-8 w-8 place-items-center rounded-xl ${
                                isActive ? 'bg-accent-ink/20 text-accent-ink' : 'bg-surface-2 text-ink'
                              }`}
                            >
                              <Icon className="h-4 w-4" />
                            </span>
                            {label}
                          </span>
                          {badge && (
                            <span
                              className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                                isActive
                                  ? 'bg-accent-ink/20 text-accent-ink'
                                  : 'bg-accent/15 text-accent'
                              }`}
                            >
                              {badge}
                            </span>
                          )}
                        </>
                      )}
                    </NavLink>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        </div>
      )}
    </>
  );
}

/** Pri prelasku mišem tekst se „zarola“ nagore i pojavi se kopija u akcentnoj boji (stil u index.css). */
function NavRollText({ label }: { label: string }) {
  return (
    <>
      <span className="invisible" aria-hidden="true">
        {label}
      </span>
      <span className="nav-roll-clip">
        <span className="nav-roll-track">
          <span>{label}</span>
          <span className="text-accent" aria-hidden="true">
            {label}
          </span>
        </span>
      </span>
    </>
  );
}
