import Icon from './Icon';
import type { CoreDictionary } from '../i18n/locales/sr';

export default function ThemeToggle({ t }: { t: CoreDictionary }) {
  return (
    <button type="button" className="header-btn theme-btn" aria-label={t.theme.toLight}
      data-light={t.theme.toLight} data-dark={t.theme.toDark}>
      <Icon name="moon" /><Icon name="sun" />
    </button>
  );
}
