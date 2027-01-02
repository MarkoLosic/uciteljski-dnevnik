// Zajedničke kontrole za React zaglavlje i njegov statični HTML na stranicama priprema.
export function bindHeader(header) {
  const controller = new AbortController();
  const { signal } = controller;
  const more = header.querySelector('.nav-more');
  const theme = header.querySelector('.theme-btn');
  const mobile = header.querySelector('.menu-btn');
  const language = header.querySelector('.language-btn');
  const panels = [mobile, language].map(button => ({
    button,
    panel: header.querySelector('#' + button.getAttribute('aria-controls')),
  }));

  function setOpen({ button, panel }, open) {
    panel.hidden = !open;
    if (open) panel.scrollTop = 0;
    button.setAttribute('aria-expanded', String(open));
    if (button === mobile) {
      button.setAttribute('aria-label', open ? button.dataset.close : button.dataset.open);
    }
  }

  function closeOutside(event) {
    const target = event?.target;
    if (more.open && !more.contains(target)) more.open = false;
    for (const item of panels) {
      if (!item.panel.hidden && !item.button.contains(target) && !item.panel.contains(target)) {
        setOpen(item, false);
      }
    }
  }

  for (const item of panels) {
    item.button.addEventListener('click', () => {
      const open = item.panel.hidden;
      closeOutside();
      setOpen(item, open);
    }, { signal });
  }
  document.addEventListener('pointerdown', closeOutside, { signal });
  document.addEventListener('focusin', closeOutside, { signal });
  header.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!link) return;
    if (link.matches('#language-menu [aria-current]')) {
      event.preventDefault();
      language.focus();
    }
    closeOutside();
  }, { signal });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    const trigger = more.open ? more.querySelector('summary') : panels.find(item => !item.panel.hidden)?.button;
    if (trigger) {
      closeOutside();
      trigger.focus();
    }
  }, { signal });

  const root = document.documentElement;
  function updateThemeLabel() {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    theme.setAttribute('aria-label', theme.dataset[next]);
  }
  updateThemeLabel();
  theme.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('theme', root.dataset.theme); } catch { /* Privatni prozor. */ }
    updateThemeLabel();
  }, { signal });

  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 10);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true, signal });
  const desktop = window.matchMedia('(min-width: 72.5rem)');
  desktop.addEventListener('change', () => closeOutside(), { signal });
  return () => {
    controller.abort();
    closeOutside();
  };
}

// Na statičnim stranicama zaglavlje je direktno u body, u aplikaciji ga povezuje Header.tsx.
const staticHeader = document.querySelector('body > .site-header');
if (staticHeader) {
  bindHeader(staticHeader);
  try {
    localStorage.removeItem('dnevnik_razred');
    for (const id of ['sr', 'bs', 'hr', 'en', 'de', 'pripreme']) {
      localStorage.removeItem('dnevnik_nedavno_' + id);
    }
  } catch { /* Memorija preglednika nije dostupna. */ }
}
