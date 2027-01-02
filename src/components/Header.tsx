import { useEffect, useRef } from 'react';
import { bindHeader } from '../../pripreme/zaglavlje.js';
import { useLocation } from 'react-router-dom';
import { useLocale } from '../i18n/LocaleContext';
import { switchLocalePath } from '../i18n/paths';
import { hasCountries } from '../lib/countries';
import SiteHeader from './SiteHeader';
import '../../pripreme/zaglavlje.css';

export default function Header() {
  const { locale, t } = useLocale();
  const { pathname } = useLocation();
  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    if (header.current) return bindHeader(header.current);
  }, [pathname, locale]);

  return (
    <SiteHeader
      headerRef={header}
      locale={locale}
      t={t}
      showCountries={hasCountries(locale)}
      languagePath={(code) => switchLocalePath(pathname, locale, code)}
    />
  );
}
