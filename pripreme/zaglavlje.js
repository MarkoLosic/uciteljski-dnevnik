// Zaglavlje priprema: hamburger meni na telefonu i senka posle skrola (kao Header.tsx na sajtu).
(function () {
  'use strict';
  var zaglavlje = document.querySelector('.site-header');
  if (!zaglavlje) return;
  var dugme = zaglavlje.querySelector('.menu-btn');

  const vise = zaglavlje.querySelector('.nav-more');
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && vise?.open) {
      vise.open = false;
      vise.querySelector('summary').focus();
    }
  });
  function zatvoriVise(e) {
    if (vise?.open && !vise.contains(e.target)) vise.open = false;
  }
  document.addEventListener('pointerdown', zatvoriVise);
  document.addEventListener('focusin', zatvoriVise);

  // Isti zapis kao src/lib/recent.ts za početnu, bez podataka učitelja ili škole.
  window.zapamtiPripremu = function (j) {
    try {
      const key = 'dnevnik_nedavno_pripreme';
      const path = '/pripreme/' + j.slug;
      const title = j.razred + '. razred · ' + j.sistem[0] + ' · ' + j.naziv;
      const rest = JSON.parse(localStorage.getItem(key) || '[]').filter((item) => item.path !== path);
      localStorage.setItem(key, JSON.stringify([{ path, title, at: Date.now() }, ...rest].slice(0, 5)));
    } catch (e) {}
  };

  function postavi(otvoren) {
    zaglavlje.classList.toggle('menu-open', otvoren);
    if (dugme) {
      dugme.setAttribute('aria-expanded', String(otvoren));
      dugme.setAttribute('aria-label', otvoren ? 'Zatvori meni' : 'Otvori meni');
    }
  }

  if (dugme) {
    dugme.addEventListener('click', function () {
      postavi(!zaglavlje.classList.contains('menu-open'));
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && zaglavlje.classList.contains('menu-open')) {
      postavi(false);
      if (dugme) dugme.focus();
    }
  });
  document.addEventListener('click', function (e) {
    if (!zaglavlje.contains(e.target)) postavi(false);
  });

  function naSkrol() {
    zaglavlje.classList.toggle('is-scrolled', window.scrollY > 10);
  }
  naSkrol();
  window.addEventListener('scroll', naSkrol, { passive: true });
})();
