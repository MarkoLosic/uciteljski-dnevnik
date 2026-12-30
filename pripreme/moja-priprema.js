// Obrazac „Moja priprema“ (/pripreme/moja-priprema): učitelj piše svoju pripremu ili prilagođava gotovu, pa je preuzme
// u Wordu, odštampa ili kopira. Sve ostaje u ovom browseru (localStorage) dok korisnik ne klikne „Obriši“.
(function () {
  'use strict';
  const obrazac = document.getElementById('mojaPriprema');
  if (!obrazac) return;
  const KLJUC = 'pripreme_moja';
  const alati = window.AlatiPripreme;
  const POLJA = ['naziv', 'razred', 'predmet', 'program', 'cjelina', 'tipCasa', 'metodeOblici', 'korelacija', 'cilj', 'ishodi', 'uvodniDio', 'glavniDio', 'zavrsniDio', 'skola', 'ucitelj', 'odjeljenje', 'datum'];
  const NAZIVI_PROGRAMA = { RS: 'Republika Srpska (RPZ)', FBiH: 'Federacija BiH (ZJNPP)' };
  const polje = function (ime) {
    return obrazac.elements.namedItem(ime);
  };
  const citaj = function (kljuc) {
    try {
      return localStorage.getItem(kljuc) || '';
    } catch (e) {
      return '';
    }
  };

  // Gotova priprema od koje je učitelj krenuo; pisana od nule nema potpis sajta.
  let polaznaPriprema = '';
  const potpis = function () {
    return polaznaPriprema ? 'Prilagođeno prema pripremi © Marko Lošić · www.učiteljskidnevnik.online · Zabranjeno objavljivanje i prodaja bez dozvole autora.' : '';
  };

  // ---- Nacrt na uređaju ----
  let vrijeme = 0;
  function sacuvajNacrt() {
    const nacrt = { od: polaznaPriprema };
    POLJA.forEach(function (ime) {
      nacrt[ime] = polje(ime).value;
    });
    try {
      localStorage.setItem(KLJUC, JSON.stringify(nacrt));
      document.getElementById('stanjeNacrta').textContent = 'Sačuvano na ovom uređaju.';
    } catch (e) {}
  }
  obrazac.addEventListener('input', function () {
    clearTimeout(vrijeme);
    vrijeme = setTimeout(sacuvajNacrt, 400);
  });
  window.addEventListener('pagehide', function () {
    if (imaTeksta()) sacuvajNacrt();
  });

  const TEKST = ['naziv', 'cjelina', 'cilj', 'ishodi', 'uvodniDio', 'glavniDio', 'zavrsniDio'];
  function imaTeksta() {
    return TEKST.some(function (ime) {
      return polje(ime).value.trim() !== '';
    });
  }

  function pocetneVrijednosti() {
    obrazac.reset();
    polje('skola').value = citaj('pripreme_meta_skola');
    polje('ucitelj').value = citaj('pripreme_meta_ucitelj');
    polje('odjeljenje').value = citaj('pripreme_meta_odjeljenje');
    if (NAZIVI_PROGRAMA[citaj('pripreme_program')]) polje('program').value = citaj('pripreme_program');
    const d = new Date();
    polje('datum').value = String(d.getDate()).padStart(2, '0') + '. ' + String(d.getMonth() + 1).padStart(2, '0') + '. ' + d.getFullYear() + '.';
  }

  // ---- Gotova priprema kao početak ----
  let spisak = null;
  function ucitajSpisak() {
    if (!spisak) {
      spisak = new Promise(function (gotovo, greska) {
        const s = document.createElement('script');
        s.src = document.getElementById('skriptaSpiska').content.querySelector('script').getAttribute('src');
        s.onload = function () {
          gotovo(nastavneJedinice);
        };
        s.onerror = greska;
        document.head.appendChild(s);
      });
      spisak.catch(function () {
        spisak = null;
      });
    }
    return spisak;
  }

  async function ucitajGotovu(slug) {
    if (imaTeksta() && !window.confirm('Tekst koji ste već upisali biće zamijenjen. Nastaviti?')) return;
    try {
      const niz = await ucitajSpisak();
      const osnovno = niz.find(function (j) {
        return j.slug === slug || j.stariSlug === slug;
      });
      if (!osnovno) throw new Error('nema');
      const odgovor = await fetch('/pripreme/podaci/' + encodeURIComponent(osnovno.slug) + '.json');
      if (!odgovor.ok) throw new Error(String(odgovor.status));
      const j = Object.assign({}, osnovno, await odgovor.json());
      ['naziv', 'razred', 'predmet', 'cjelina', 'tipCasa', 'metodeOblici', 'korelacija', 'cilj', 'ishodi', 'uvodniDio', 'glavniDio', 'zavrsniDio'].forEach(function (ime) {
        polje(ime).value = j[ime] || '';
      });
      polje('program').value = j.sistem[0];
      polaznaPriprema = osnovno.slug;
      sacuvajNacrt();
      alati.obavijest('Priprema je učitana. Promijenite šta želite.');
    } catch (e) {
      alati.obavijest('Priprema se nije učitala. Provjerite internet vezu i pokušajte ponovo.');
    }
  }

  const izborRazred = document.getElementById('gotovaRazred');
  const izborPredmet = document.getElementById('gotovaPredmet');
  const izborCas = document.getElementById('gotovaCas');
  const dugmeUcitaj = document.getElementById('gotovaUcitaj');
  async function osvjeziCasove() {
    izborCas.disabled = true;
    dugmeUcitaj.disabled = true;
    try {
      const niz = await ucitajSpisak();
      izborCas.replaceChildren();
      niz.forEach(function (j) {
        if (j.razred !== izborRazred.value || j.predmet !== izborPredmet.value || j.sistem[0] !== polje('program').value) return;
        izborCas.add(new Option(j.naziv, j.slug));
      });
      izborCas.disabled = izborCas.options.length === 0;
      dugmeUcitaj.disabled = izborCas.disabled;
    } catch (e) {
      alati.obavijest('Spisak priprema se nije učitao. Provjerite internet vezu.');
    }
  }
  const gotova = document.getElementById('gotovaPriprema');
  gotova.addEventListener('toggle', function () {
    if (gotova.open) osvjeziCasove();
  });
  [izborRazred, izborPredmet].forEach(function (el) {
    el.addEventListener('change', osvjeziCasove);
  });
  polje('program').addEventListener('change', function () {
    if (gotova.open) osvjeziCasove();
  });
  dugmeUcitaj.addEventListener('click', function () {
    ucitajGotovu(izborCas.value);
  });

  // ---- Word, štampa, kopiranje ----
  function podaci() {
    const p = {};
    POLJA.forEach(function (ime) {
      p[ime] = polje(ime).value.trim();
    });
    p.sistem = [NAZIVI_PROGRAMA[p.program]];
    p.slug =
      'priprema-' +
      p.naziv
        .toLowerCase()
        .replace(/đ/g, 'dj')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '')
        .slice(0, 60);
    return p;
  }

  // Bez naziva časa dokument nema smisla; ostala polja smiju ostati prazna.
  function provjeri() {
    alati.postaviPismo(polje('pismo').value);
    if (polje('naziv').value.trim()) return true;
    polje('naziv').focus();
    alati.obavijest('Upišite naziv časa.');
    return false;
  }

  document.getElementById('mojaWord').addEventListener('click', function () {
    if (!provjeri()) return;
    const p = podaci();
    alati.word(p, {
      skola: p.skola || '________________________________',
      ucitelj: p.ucitelj || '________________________________',
      datum: p.datum || '________________',
      bezNivoa: true,
      potpis: potpis(),
    });
  });

  document.getElementById('mojaKopiraj').addEventListener('click', function () {
    if (!provjeri()) return;
    navigator.clipboard.writeText(alati.tekstZaDnevnik(podaci(), false, potpis())).then(
      function () {
        alati.obavijest('Kopirano! Tekst je spreman za lijepljenje u e-Dnevnik.');
      },
      function () {
        alati.obavijest('Kopiranje nije uspjelo. Preuzmite Word i kopirajte iz njega.');
      },
    );
  });

  function pripremiStampu() {
    const p = podaci();
    const pismo = alati.preslovi;
    document.querySelectorAll('#stampaPripreme [data-polje]').forEach(function (el) {
      const ime = el.dataset.polje;
      let v = ime === 'program' ? NAZIVI_PROGRAMA[p.program] : p[ime];
      if (ime === 'razred') v = p.razred + '. razred' + (p.odjeljenje ? ' (' + p.odjeljenje + ')' : '');
      el.textContent = pismo(v);
    });
    document.getElementById('mojPotpis').textContent = pismo(potpis());
    document.querySelectorAll('#stampaPripreme [data-natpis]').forEach(function (el) {
      el.textContent = pismo(el.dataset.natpis);
    });
  }
  window.addEventListener('beforeprint', function () {
    alati.postaviPismo(polje('pismo').value);
    pripremiStampu();
  });
  document.getElementById('mojaStampa').addEventListener('click', function () {
    if (provjeri()) window.print();
  });

  document.getElementById('mojaObrisi').addEventListener('click', function () {
    if (imaTeksta() && !window.confirm('Obrisati cijelu pripremu sa ovog uređaja?')) return;
    clearTimeout(vrijeme);
    polaznaPriprema = '';
    pocetneVrijednosti();
    try {
      localStorage.removeItem(KLJUC);
    } catch (e) {}
    document.getElementById('stanjeNacrta').textContent = '';
  });

  // ---- Početak ----
  pocetneVrijednosti();
  try {
    const nacrt = JSON.parse(citaj(KLJUC) || 'null');
    if (nacrt) {
      if (typeof nacrt.od === 'string') polaznaPriprema = nacrt.od;
      POLJA.forEach(function (ime) {
        if (typeof nacrt[ime] === 'string') polje(ime).value = nacrt[ime];
      });
    }
  } catch (e) {}
  if (citaj('pripreme_pismo') === 'cir') polje('pismo').value = 'cir';
  const od = new URLSearchParams(window.location.search).get('od');
  if (od) {
    // Adresa se očisti, da osvježavanje stranice ne zamijeni ono što je učitelj u međuvremenu promijenio.
    history.replaceState(null, '', window.location.pathname);
    ucitajGotovu(od);
  }
})();
