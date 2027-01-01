// Obrazac „Moja priprema“ (/pripreme/moja-priprema): učitelj piše svoju pripremu ili prilagođava gotovu, pa je preuzme
// u Wordu, odštampa ili kopira. Sve ostaje u ovom browseru (localStorage) dok korisnik ne klikne „Obriši“.
(function () {
  'use strict';
  const obrazac = document.getElementById('mojaPriprema');
  if (!obrazac) return;
  const KLJUC = 'pripreme_moja';
  const alati = window.AlatiPripreme;
  const POLJA = ['naziv', 'razred', 'predmet', 'program', 'cjelina', 'tipCasa', 'metodeOblici', 'korelacija', 'cilj', 'ishodi', 'uvodniDio', 'glavniDio', 'zavrsniDio', 'skola', 'ucitelj', 'odjeljenje', 'datum'];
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
  const programi = Array.from(polje('program').options);
  const potpis = function () {
    return polaznaPriprema ? 'Prilagođeno prema pripremi © Marko Lošić · www.učiteljskidnevnik.online · Zabranjeno objavljivanje i prodaja bez dozvole autora.' : '';
  };

  // ---- Nacrt na uređaju ----
  const stanje = document.getElementById('stanjeNacrta');
  const izbor = document.getElementById('nacrti');
  const prefiksKopije = KLJUC + '_kopija_';
  let kljuc = KLJUC;
  let ucitanaVerzija = '';
  let izmijenjeno = false;
  let vrijeme = 0;

  function osvjeziVerzije() {
    const kopije = [];
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const ime = localStorage.key(i);
        if (ime && ime.startsWith(prefiksKopije)) kopije.push(ime);
      }
    } catch (e) {}
    izbor.replaceChildren();
    for (const ime of [KLJUC, ...kopije.sort().reverse()]) {
      let naziv = '';
      try {
        naziv = JSON.parse(citaj(ime))?.naziv || '';
      } catch (e) {}
      const opis = ime === KLJUC ? 'Glavni nacrt' : 'Kopija ' + (izbor.options.length);
      izbor.add(new Option(opis + (naziv ? ' · ' + naziv : ''), ime));
    }
    izbor.value = kljuc;
    document.getElementById('izborNacrta').hidden = !kopije.length;
  }

  function otvoriNacrt(ime) {
    kljuc = ime;
    ucitanaVerzija = citaj(ime);
    polaznaPriprema = '';
    pocetneVrijednosti();
    stanje.textContent = '';
    try {
      const nacrt = JSON.parse(ucitanaVerzija || '{}');
      // Stariji nacrti su čuvali samo naziv kantona uz oznaku FBiH.
      if (nacrt.program === 'FBiH' && nacrt.kanton) {
        nacrt.program = programi.find(o => o.text === nacrt.kanton)?.value || 'FBiH';
      }
      if (nacrt.program && !programi.some(o => o.value === nacrt.program)) nacrt.program = 'FBiH';
      if (typeof nacrt.od === 'string') polaznaPriprema = nacrt.od;
      for (const naziv of POLJA) {
        if (typeof nacrt[naziv] === 'string') polje(naziv).value = nacrt[naziv];
      }
    } catch (e) {
      stanje.textContent = 'Nacrt nije moguće pročitati.';
    }
    if (citaj('pripreme_pismo') === 'cir') polje('pismo').value = 'cir';
    osvjeziVerzije();
    uskladiIzborCasa();
  }

  function sacuvajNacrt() {
    clearTimeout(vrijeme);
    if (!izmijenjeno) return true;
    const nacrt = { od: polaznaPriprema };
    for (const ime of POLJA) nacrt[ime] = polje(ime).value;
    const upis = JSON.stringify(nacrt);
    try {
      // Druga kartica je izmijenila ili obrisala nacrt. Sačuvaj oba rada odvojeno.
      const sada = localStorage.getItem(kljuc) || '';
      const sukob = sada !== ucitanaVerzija && sada !== upis;
      const odrediste = sukob ? prefiksKopije + Date.now() + '_' + Math.random().toString(36).slice(2) : kljuc;
      localStorage.setItem(odrediste, upis);
      kljuc = odrediste;
      ucitanaVerzija = upis;
      izmijenjeno = false;
      stanje.textContent = sukob
        ? 'Druga kartica je promijenila nacrt. Vaš rad je sačuvan kao zasebna kopija.'
        : kljuc === KLJUC ? 'Sačuvano na ovom uređaju.' : 'Kopija je sačuvana na ovom uređaju.';
      osvjeziVerzije();
      return true;
    } catch (e) {
      alati.obavijest('Čuvanje nije uspjelo. Preuzmite dokument ili kopirajte tekst.');
      stanje.textContent = 'Nacrt nije sačuvan. Prije izlaska preuzmite Word dokument ili kopirajte tekst.';
      return false;
    }
  }

  izbor.addEventListener('change', function () {
    const odabrani = izbor.value;
    if (sacuvajNacrt()) otvoriNacrt(odabrani);
    else izbor.value = kljuc;
  });
  obrazac.addEventListener('input', function (e) {
    if (!POLJA.includes(e.target.name)) return;
    izmijenjeno = true;
    stanje.textContent = 'Čuvanje…';
    clearTimeout(vrijeme);
    vrijeme = setTimeout(function () {
      // Dvije aktivne kartice mogu završiti kucanje u istom trenutku.
      if (navigator.locks) navigator.locks.request(KLJUC, sacuvajNacrt).catch(sacuvajNacrt);
      else sacuvajNacrt();
    }, 400);
  });
  window.addEventListener('pagehide', sacuvajNacrt);
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) sacuvajNacrt();
  });
  window.addEventListener('storage', function (e) {
    if (e.key && e.key !== KLJUC && !e.key.startsWith(prefiksKopije)) return;
    if (citaj(kljuc) !== ucitanaVerzija) {
      stanje.textContent = 'Nacrt je promijenjen u drugoj kartici. Ako nastavite pisati, sačuvaćemo zasebnu kopiju.';
    }
    osvjeziVerzije();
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
    const program = citaj('pripreme_program');
    if (programi.some(o => o.value === program)) polje('program').value = program;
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

  async function ucitajGotovu(slug, kanton) {
    try {
      const niz = await ucitajSpisak();
      const osnovno = niz.find(function (j) {
        return j.slug === slug || j.stariSlug === slug;
      });
      if (!osnovno) throw new Error('nema');
      const odgovor = await fetch('/pripreme/podaci/' + encodeURIComponent(osnovno.slug) + '.json');
      if (!odgovor.ok) throw new Error(String(odgovor.status));
      const izvorna = Object.assign({}, osnovno, await odgovor.json());
      const j = alati.premaProgramu(izvorna, kanton);
      if (!j) {
        alati.obavijest('Ovaj čas nije povezan s izabranim programom. Izaberite drugi čas.');
        return;
      }
      if (imaTeksta() && !window.confirm('Tekst koji ste već upisali biće zamijenjen. Nastaviti?')) return;
      ['naziv', 'razred', 'predmet', 'cjelina', 'tipCasa', 'metodeOblici', 'korelacija', 'cilj', 'ishodi', 'uvodniDio', 'glavniDio', 'zavrsniDio'].forEach(function (ime) {
        polje(ime).value = j[ime] || '';
      });
      polje('program').value = j.kanton || j.sistem[0];
      polaznaPriprema = osnovno.slug;
      uskladiIzborCasa();
      izmijenjeno = true;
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
  function uskladiIzborCasa() {
    izborRazred.value = polje('razred').value;
    izborPredmet.value = polje('predmet').value;
    if (gotova.open) osvjeziCasove();
  }
  async function osvjeziCasove() {
    izborCas.disabled = true;
    dugmeUcitaj.disabled = true;
    try {
      const niz = await ucitajSpisak();
      const program = polje('program').value;
      const raspored = window.ProgramiFBiH?.[program]?.raspored;
      izborCas.replaceChildren();
      niz.forEach(function (j) {
        if (j.predmet !== izborPredmet.value) return;
        if (!raspored && j.sistem[0] !== program) return;
        const razred = raspored ? raspored[j.id] : j.razred;
        if (razred !== izborRazred.value) return;
        izborCas.add(new Option(j.naziv, j.slug, false, j.slug === polaznaPriprema));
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
  polje('razred').addEventListener('change', uskladiIzborCasa);
  polje('predmet').addEventListener('change', uskladiIzborCasa);
  [izborRazred, izborPredmet].forEach(function (el) {
    el.addEventListener('change', osvjeziCasove);
  });
  polje('program').addEventListener('change', function () {
    if (gotova.open) osvjeziCasove();
  });
  dugmeUcitaj.addEventListener('click', function () {
    ucitajGotovu(izborCas.value, polje('program').value);
  });

  // ---- Word, štampa, kopiranje ----
  function podaci() {
    const p = {};
    POLJA.forEach(function (ime) {
      p[ime] = polje(ime).value.trim();
    });
    p.sistem = [polje('program').selectedOptions[0].text];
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
      let v = ime === 'program' ? p.sistem[0] : p[ime];
      if (ime === 'razred') v = p.razred + '. razred' + (p.odjeljenje ? ' (' + p.odjeljenje + ')' : '');
      el.textContent = pismo(v, p);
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
    if (!window.confirm('Obrisati ovaj nacrt sa uređaja?')) return;
    if (citaj(kljuc) !== ucitanaVerzija) {
      if (!sacuvajNacrt()) return;
      stanje.textContent = 'Verzije se razlikuju. Osvježite stranicu i izaberite nacrt za brisanje.';
      return;
    }
    try {
      localStorage.removeItem(kljuc);
    } catch (e) {
      stanje.textContent = 'Brisanje nije uspjelo. Pokušajte ponovo.';
      return;
    }
    clearTimeout(vrijeme);
    izmijenjeno = false;
    otvoriNacrt(KLJUC);
  });

  // ---- Početak ----
  otvoriNacrt(KLJUC);
  const params = new URLSearchParams(window.location.search);
  const od = params.get('od');
  if (od) {
    // Adresa se očisti, da osvježavanje stranice ne zamijeni ono što je učitelj u međuvremenu promijenio.
    history.replaceState(null, '', window.location.pathname);
    ucitajGotovu(od, params.get('kanton'));
  }
})();
