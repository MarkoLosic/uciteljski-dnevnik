// Radnje na stranici jedne pripreme (/pripreme/<slug>): kopiranje za e-Dnevnik, Word, štampa i ostalo, bez odlaska u biblioteku.
// app.js i banka zadataka učitavaju se tek kad zatrebaju; adrese su u <template id="skriptePripreme">, da ih build označi verzijom.
(function () {
  'use strict';
  const traka = document.getElementById('radnjePripreme');
  if (!traka) return;
  const slug = traka.dataset.slug;
  window.zapamtiPripremu?.(JSON.parse(document.getElementById('osnovnoPripreme').textContent));
  const vise = document.getElementById('viseRadnji');
  const dugmeVise = traka.querySelector('.more-toggle');
  const podaciSkole = document.getElementById('podaciSkole');

  const citaj = function (kljuc) {
    try {
      return localStorage.getItem(kljuc) || '';
    } catch (e) {
      return '';
    }
  };
  const upisi = function (kljuc, vrijednost) {
    try {
      if (vrijednost) localStorage.setItem(kljuc, vrijednost);
      else localStorage.removeItem(kljuc);
    } catch (e) {}
  };

  // ---- Učitavanje po potrebi ----
  let alati = null;
  function ucitajAlate() {
    if (!alati) {
      const izvori = document.getElementById('skriptePripreme').content.querySelectorAll('script');
      alati = Promise.all(
        Array.from(izvori, function (izvor) {
          return new Promise(function (gotovo, greska) {
            const s = document.createElement('script');
            s.src = izvor.getAttribute('src');
            s.async = false; // izvršavaju se redom
            s.onload = gotovo;
            s.onerror = greska;
            document.head.appendChild(s);
          });
        }),
      ).then(function () {
        window.AlatiPripreme.postaviPismo(citaj('pripreme_pismo'));
        return window.AlatiPripreme;
      });
      alati.catch(function () {
        alati = null;
      });
    }
    return alati;
  }

  let priprema = null;
  function ucitajPripremu() {
    if (!priprema) {
      priprema = fetch('/pripreme/podaci/' + slug + '.json')
        .then(function (o) {
          if (!o.ok) throw new Error(String(o.status));
          return o.json();
        })
        .then(function (ostatak) {
          return Object.assign({}, JSON.parse(document.getElementById('osnovnoPripreme').textContent), ostatak);
        });
      priprema.catch(function () {
        priprema = null;
      });
    }
    return priprema;
  }
  const sve = function () {
    return Promise.all([ucitajAlate(), ucitajPripremu()]);
  };

  function obavijest(tekst) {
    const kontejner = document.getElementById('toastKontejner');
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = window.AlatiPripreme ? window.AlatiPripreme.preslovi(tekst) : tekst;
    kontejner.appendChild(el);
    setTimeout(function () {
      el.remove();
    }, 3500);
  }
  const NIJE_USPJELO = 'Nije uspjelo. Provjerite internet vezu i pokušajte ponovo.';

  // ---- Škola, učitelj i datum: za štampu i Word ----
  const polja = {
    skola: document.getElementById('poljeSkola'),
    ucitelj: document.getElementById('poljeUcitelj'),
    datum: document.getElementById('poljeDatum'),
    odjeljenje: document.getElementById('poljeOdjeljenje'),
  };
  polja.skola.value = citaj('pripreme_meta_skola');
  polja.ucitelj.value = citaj('pripreme_meta_ucitelj');
  polja.odjeljenje.value = citaj('pripreme_meta_odjeljenje');
  const danas = new Date();
  polja.datum.value =
    String(danas.getDate()).padStart(2, '0') + '. ' + String(danas.getMonth() + 1).padStart(2, '0') + '. ' + danas.getFullYear() + '.';
  [['skola', 'pripreme_meta_skola'], ['ucitelj', 'pripreme_meta_ucitelj'], ['odjeljenje', 'pripreme_meta_odjeljenje']].forEach(function (par) {
    polja[par[0]].addEventListener('change', function () {
      upisi(par[1], polja[par[0]].value.trim());
    });
  });

  // Zatvoren <details> se ne štampa, pa se otvori samo za vrijeme štampe.
  let bioOtvoren = false;
  window.addEventListener('beforeprint', function () {
    bioOtvoren = podaciSkole.open;
    podaciSkole.open = true;
  });
  window.addEventListener('afterprint', function () {
    podaciSkole.open = bioOtvoren;
  });

  // ---- Radnje ----
  function kopiraj(tekst) {
    // Safari dozvoljava kopiranje poslije čekanja samo ako mu se odmah preda obećani tekst.
    if (window.ClipboardItem && navigator.clipboard && navigator.clipboard.write) {
      const blob = tekst.then(function (t) {
        return new Blob([t], { type: 'text/plain' });
      });
      return navigator.clipboard.write([new ClipboardItem({ 'text/plain': blob })]).catch(function () {
        return tekst.then(function (t) {
          return navigator.clipboard.writeText(t);
        });
      });
    }
    return tekst.then(function (t) {
      return navigator.clipboard.writeText(t);
    });
  }

  const sacuvane = function () {
    try {
      const niz = JSON.parse(citaj('pripreme_sacuvane') || '[]');
      return Array.isArray(niz) ? niz : [];
    } catch (e) {
      return [];
    }
  };
  // Priprema sačuvana prije premještanja u drugi razred vodi se pod starom adresom.
  const stariSlug = JSON.parse(document.getElementById('osnovnoPripreme').textContent).stariSlug;
  if (stariSlug && sacuvane().includes(stariSlug)) {
    upisi('pripreme_sacuvane', JSON.stringify(sacuvane().map(function (s) {
      return s === stariSlug ? slug : s;
    })));
  }
  function oznaciSacuvano() {
    const jeste = sacuvane().includes(slug);
    const dugme = traka.querySelector('[data-radnja="sacuvaj"]');
    dugme.textContent = jeste ? '⭐ Sačuvano' : '☆ Sačuvaj';
    dugme.setAttribute('aria-pressed', String(jeste));
  }

  const radnje = {
    kopiraj: function () {
      return kopiraj(
        sve().then(function (r) {
          return r[0].tekstZaDnevnik(r[1]);
        }),
      ).then(function () {
        obavijest('Kopirano! Sadržaj pripreme je spreman za lijepljenje u e-Dnevnik.');
      });
    },
    word: function () {
      return sve().then(function (r) {
        return r[0].word(r[1], {
          skola: polja.skola.value.trim() || '________________________________',
          ucitelj: polja.ucitelj.value.trim() || '________________________________',
          datum: polja.datum.value.trim() || '________________',
        });
      });
    },
    stampa: function () {
      window.print();
    },
    listic: function () {
      return sve().then(function (r) {
        return r[0].listic(r[1]);
      });
    },
    sacuvaj: function () {
      const niz = sacuvane();
      const i = niz.indexOf(slug);
      if (i === -1) niz.push(slug);
      else niz.splice(i, 1);
      upisi('pripreme_sacuvane', JSON.stringify(niz));
      oznaciSacuvano();
      obavijest(i === -1 ? 'Priprema je sačuvana. Nalazi se u biblioteci pod „Sačuvane“.' : 'Priprema je uklonjena iz sačuvanih.');
    },
    pismo: function () {
      upisi('pripreme_pismo', citaj('pripreme_pismo') === 'cir' ? 'lat' : 'cir');
      window.location.reload();
    },
    link: function () {
      return kopiraj(Promise.resolve(window.location.origin + window.location.pathname)).then(function () {
        obavijest('Link je kopiran.');
      });
    },
  };

  traka.addEventListener('click', function (e) {
    const dugme = e.target.closest('[data-radnja]');
    if (!dugme || dugme.disabled) return;
    const rezultat = radnje[dugme.dataset.radnja]();
    if (!rezultat) return;
    dugme.disabled = true;
    dugme.setAttribute('aria-busy', 'true');
    rezultat
      .catch(function () {
        obavijest(NIJE_USPJELO);
      })
      .finally(function () {
        dugme.disabled = false;
        dugme.removeAttribute('aria-busy');
      });
  });
  dugmeVise.addEventListener('click', function () {
    const otvoreno = vise.classList.toggle('open');
    dugmeVise.setAttribute('aria-expanded', String(otvoreno));
  });
  // Čim korisnik priđe dugmadima, alati se učitavaju unaprijed.
  ['pointerenter', 'focusin'].forEach(function (d) {
    traka.addEventListener(
      d,
      function () {
        sve().catch(function () {});
      },
      { once: true },
    );
  });
  oznaciSacuvano();

  // ---- Ćirilica: isto pismo koje je izabrano u biblioteci ----
  if (citaj('pripreme_pismo') === 'cir') {
    ucitajAlate().then(function (a) {
      const glavni = document.querySelector('main');
      const hod = document.createTreeWalker(glavni, NodeFilter.SHOW_TEXT);
      while (hod.nextNode()) {
        const cvor = hod.currentNode;
        if (/^(SCRIPT|TEMPLATE|STYLE)$/.test(cvor.parentNode.nodeName)) continue;
        cvor.nodeValue = a.preslovi(cvor.nodeValue);
      }
      const dugme = traka.querySelector('[data-radnja="pismo"]');
      dugme.textContent = '🔤 Prebaci na latinicu';
      document.documentElement.lang = 'sr-Cyrl-BA';
    }, function () {});
  }
})();
