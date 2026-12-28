import { useCallback, useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';

export const QUERY_PARAM = 'trazi';

// Pretraga i filteri u adresi, da se izbor može podijeliti i da „nazad“ vrati isti spisak.
export function useUrlFilters() {
  const [params, setParams] = useSearchParams();
  const urlQuery = params.get(QUERY_PARAM) ?? '';
  const [query, setQuery] = useState(urlQuery);
  const sentQuery = useRef(urlQuery);

  const setFilter = useCallback(
    (name: string, value: string | null) => {
      const next = new URLSearchParams(window.location.search);
      if (value) next.set(name, value);
      else next.delete(name);
      setParams(next, { replace: true });
    },
    [setParams],
  );

  // Kucanje filtrira odmah, a u adresu ide tek kad se zastane.
  useEffect(() => {
    if (query === sentQuery.current) return;
    const timer = setTimeout(() => {
      sentQuery.current = query;
      setFilter(QUERY_PARAM, query);
    }, 300);
    return () => clearTimeout(timer);
  }, [query, setFilter]);

  // Adresu je promijenio neko drugi (npr. klik na ovu stranicu u meniju).
  useEffect(() => {
    if (urlQuery === sentQuery.current) return;
    sentQuery.current = urlQuery;
    setQuery(urlQuery);
  }, [urlQuery]);

  const clear = () => {
    sentQuery.current = '';
    setQuery('');
    setParams({}, { replace: true });
  };

  return { params, query, setQuery, setFilter, clear };
}
