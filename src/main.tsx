import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { detectLocaleFromPath, loadDictionary } from './i18n/clientDictionaries';
import { preloadPosts } from './lib/posts';
import './index.css';

// Ukloni raniji izbor razreda s početne i stare spiskove nedavno otvorenih materijala.
try {
  localStorage.removeItem('dnevnik_razred');
  for (const id of ['sr', 'bs', 'hr', 'en', 'de', 'pripreme']) {
    localStorage.removeItem('dnevnik_nedavno_' + id);
  }
} catch { /* Memorija preglednika nije dostupna. */ }

// Tab otvoren prije novog deploy-a traži chunk-ove sa starim hash-om, kojih na serveru više nema
// (npr. prvi odlazak na Igre). Tada jednom osvježi stranicu — nova verzija HTML-a vuče nove fajlove.
// Ako je osvježavanje već probano u posljednjih 10 s, greška ide dalje do ErrorBoundary-ja (bez petlje).
const RELOAD_KEY = 'chunk-reload-at';
window.addEventListener('vite:preloadError', (event) => {
  let last = 0;
  try {
    last = Number(sessionStorage.getItem(RELOAD_KEY)) || 0;
    if (Date.now() - last < 10_000) return;
    sessionStorage.setItem(RELOAD_KEY, String(Date.now()));
  } catch {
    return;
  }
  event.preventDefault();
  window.location.reload();
});

// Učitaj samo rječnik i spisak članaka aktivnog jezika prije prvog iscrtavanja (bez preuzimanja ostala 4 jezika).
// Ako ne uspije, ostaje statični HTML stranice, koji se može čitati i bez React-a.
const locale = detectLocaleFromPath(window.location.pathname);
Promise.all([loadDictionary(locale), preloadPosts(locale)]).then(() => {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </StrictMode>,
  );
}, console.error);
