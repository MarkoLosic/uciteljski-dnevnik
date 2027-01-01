import { useLayoutEffect } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

interface Position { y: number; link?: string }
const positions = new Map<string, Position>();

// Iza Suspense granice, da se povratak ne izvrši dok je katalog još prazan.
export default function ScrollToTop() {
  const { key, pathname, hash } = useLocation();
  const action = useNavigationType();

  useLayoutEffect(() => {
    const id = pathname + ':' + key;
    const saved: Position | undefined = action === 'POP' ? positions.get(id) ?? history.state?.catalogPosition : undefined;
    const anchor = hash && document.getElementById(hash.slice(1));
    let watcher: ResizeObserver | undefined;
    let timer: number | undefined;
    const stop = () => watcher?.disconnect();
    if (saved) {
      const restore = () => {
        const link = saved.link && Array.from(document.querySelectorAll<HTMLAnchorElement>('main a[href]'))
          .find((a) => a.href === saved.link);
        if (link) link.focus({ preventScroll: true });
        window.scrollTo({ top: saved.y, behavior: 'instant' });
        if (Math.abs(window.scrollY - saved.y) < 2 && (!saved.link || link)) stop();
      };
      watcher = new ResizeObserver(restore);
      watcher.observe(document.body);
      timer = window.setTimeout(stop, 3000);
      restore();
    } else if (anchor) {
      anchor.scrollIntoView({ behavior: 'instant' });
      if (hash === '#pretraga') anchor.querySelector('input')?.focus({ preventScroll: true });
    } else if (action === 'PUSH') {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }

    // Kad se efekat uklanja, kraća stranica već može smanjiti scrollY.
    let y = window.scrollY;
    let link: string | undefined;
    const rememberY = () => { y = window.scrollY; };
    const onPageHide = () => {
      // Povratak iz zasebnog dokumenta (npr. pripreme) poslije ponovnog učitavanja React aplikacije.
      try { history.replaceState({ ...history.state, catalogPosition: { y } }, ''); } catch { /* Nativni povratak. */ }
    };
    const rememberLink = (event: MouseEvent) => {
      rememberY();
      link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('main a[href]')?.href : undefined;
    };
    window.addEventListener('pagehide', onPageHide);
    window.addEventListener('scroll', rememberY, { passive: true });
    document.addEventListener('click', rememberLink, true);
    const cancel = ['wheel', 'touchstart', 'keydown', 'pointerdown'];
    cancel.forEach((type) => window.addEventListener(type, stop, { passive: true }));
    return () => {
      stop();
      window.clearTimeout(timer);
      cancel.forEach((type) => window.removeEventListener(type, stop));
      document.removeEventListener('click', rememberLink, true);
      window.removeEventListener('pagehide', onPageHide);
      window.removeEventListener('scroll', rememberY);
      positions.set(id, { y, link });
      if (positions.size > 60) positions.delete(positions.keys().next().value!);
    };
  }, [key, pathname, hash, action]);
  return null;
}
