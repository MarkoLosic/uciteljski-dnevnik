import { useCallback, useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';

export const QUERY_PARAM = 'trazi';

// Pretraga i filteri u adresi, da se izbor može podijeliti i da „nazad“ vrati isti spisak.
export function useUrlFilters(pagination?: string) {
  const [params, setParams] = useSearchParams();
  const urlQuery = params.get(QUERY_PARAM) ?? '';
  const [query, setQuery] = useState(urlQuery);
  const sentQuery = useRef(urlQuery);

  const withQuery = useCallback(() => {
    const next = new URLSearchParams(window.location.search);
    if (query) next.set(QUERY_PARAM, query);
    else next.delete(QUERY_PARAM);
    return next;
  }, [query]);

  const setFilter = useCallback(
    (name: string, value: string | null) => {
      const next = withQuery();
      if (pagination && name !== pagination) next.delete(pagination);
      if (value) next.set(name, value);
      else next.delete(name);
      sentQuery.current = query;
      setParams(next, { replace: true });
    },
    [setParams, withQuery, query, pagination],
  );

  // Kucanje filtrira odmah, a u adresu ide tek kad se zastane.
  useEffect(() => {
    if (query === sentQuery.current) return;
    const timer = setTimeout(() => setFilter(QUERY_PARAM, query), 300);
    // Ako se rezultat otvori odmah, dopuni trenutni zapis bez nove navigacije.
    const flush = (event: MouseEvent) => {
      if (!(event.target instanceof Element && event.target.closest('a[href]'))) return;
      const next = withQuery();
      if (pagination) next.delete(pagination);
      const url = new URL(window.location.href);
      url.search = next.toString();
      history.replaceState(history.state, '', url);
    };
    document.addEventListener('click', flush, true);
    return () => {
      clearTimeout(timer);
      document.removeEventListener('click', flush, true);
    };
  }, [query, setFilter, pagination, withQuery]);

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
