// Zaglavlje priprema: hamburger meni na telefonu i senka posle skrola (kao Header.tsx na sajtu).
(function () {
  'use strict';
  // Ukloni raniji izbor razreda s početne i stare spiskove nedavno otvorenih materijala.
  try {
    localStorage.removeItem('dnevnik_razred');
    for (const id of ['sr', 'bs', 'hr', 'en', 'de', 'pripreme']) {
      localStorage.removeItem('dnevnik_nedavno_' + id);
    }
  } catch { /* Memorija preglednika nije dostupna. */ }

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
