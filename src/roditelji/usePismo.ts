import { useCallback, useState } from 'react';
import { toCyrillic } from '../lib/cyrillic';

// Isti izbor kao u pripremama (pripreme/app.js), da učitelj i roditelj ne biraju pismo dvaput.
const KLJUC = 'pripreme_pismo';

function sacuvano(): boolean {
  try {
    return localStorage.getItem(KLJUC) === 'cir';
  } catch {
    return false;
  }
}

export function usePismo() {
  const [cirilica, setCirilica] = useState(sacuvano);
  const tr = useCallback((tekst: string) => (cirilica ? toCyrillic(tekst) : tekst), [cirilica]);
  const promijeni = () => {
    const novo = !cirilica;
    setCirilica(novo);
    try {
      localStorage.setItem(KLJUC, novo ? 'cir' : 'lat');
    } catch {
      // privatni prozor: izbor važi samo za ovu stranicu
    }
  };
  return { cirilica, tr, promijeni };
}
