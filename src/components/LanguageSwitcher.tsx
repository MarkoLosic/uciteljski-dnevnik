import { Link } from 'react-router';
import { LOCALES, localeInfo, type Locale } from '../i18n/config';
import type { CoreDictionary } from '../i18n/locales/sr';

interface Props {
  locale: Locale;
  t: CoreDictionary;
  languagePath: (code: Locale) => string;
}

export default function LanguageSwitcher({ locale, t, languagePath }: Props) {
  return (
    <div className="header-language">
      <button type="button" className="header-btn language-btn" aria-expanded="false" aria-controls="language-menu"
        aria-label={`${t.language.change} (${localeInfo[locale].name})`}>
        {locale}
      </button>
      <ul id="language-menu" className="nav-panel" aria-label={t.language.label} hidden>
        {LOCALES.map((code) => (
          <li key={code}>
            <Link to={languagePath(code)} lang={localeInfo[code].tag} hrefLang={localeInfo[code].tag}
              aria-current={code === locale ? 'true' : undefined}>
              {localeInfo[code].name}<span>{code}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
