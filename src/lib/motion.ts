import { useEffect, useRef, useState, type RefObject } from 'react';

// Animacije rade samo kad index.html postavi klasu `has-motion` (nije uključeno „smanji pokrete“).
// Bez nje je sve vidljivo odmah, a hookovi ne rade ništa.
export function motionEnabled(): boolean {
  return typeof document !== 'undefined' && document.documentElement.classList.contains('has-motion');
}

export const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
export const easeOutCubic = (t: number) => 1 - (1 - t) ** 3;

/** true kad element prvi put uđe u ekran (start: koliko od dna ekrana, kao „top 85%“). */
export function useInView<T extends Element>(start = 0.85): [RefObject<T>, boolean] {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(() => !motionEnabled());

  useEffect(() => {
    const el = ref.current;
    if (!el || inView) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: `0px 0px -${Math.round((1 - start) * 100)}% 0px` },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [inView, start]);

  return [ref, inView];
}

type FrameCallback = (viewportHeight: number) => void;
const frameCallbacks = new Set<FrameCallback>();
let frameQueued = false;

function runFrame() {
  frameQueued = false;
  const vh = window.innerHeight;
  frameCallbacks.forEach((cb) => cb(vh));
}

function queueFrame() {
  if (frameQueued) return;
  frameQueued = true;
  requestAnimationFrame(runFrame);
}

/**
 * Poziva `onFrame` pri svakom skrolu i promjeni veličine (najviše jednom po frejmu).
 * Svi elementi dijele jedan listener; callback piše stilove direktno, bez React state-a.
 */
export function useScrollFrame(onFrame: FrameCallback, enabled = true) {
  const cbRef = useRef(onFrame);
  cbRef.current = onFrame;

  useEffect(() => {
    if (!enabled || !motionEnabled()) return;
    const cb: FrameCallback = (vh) => cbRef.current(vh);
    frameCallbacks.add(cb);
    if (frameCallbacks.size === 1) {
      window.addEventListener('scroll', queueFrame, { passive: true });
      window.addEventListener('resize', queueFrame);
    }
    queueFrame();
    return () => {
      frameCallbacks.delete(cb);
      if (frameCallbacks.size === 0) {
        window.removeEventListener('scroll', queueFrame);
        window.removeEventListener('resize', queueFrame);
      }
    };
  }, [enabled]);
}

/** Dijeli tekst na riječi i razmake (razmaci ostaju obični tekst, da se red lomi prirodno). */
export function splitWords(text: string): string[] {
  return text.split(/(\s+)/).filter(Boolean);
}

/** Najbliži roditelj koji sam skroluje vertikalno u smjeru točkića (meni, modal, tabela). */
function scrollableParent(start: EventTarget | null, deltaY: number): boolean {
  let el = start instanceof Element ? start : null;
  while (el && el !== document.body && el !== document.documentElement) {
    const { overflowY } = getComputedStyle(el);
    if ((overflowY === 'auto' || overflowY === 'scroll') && el.scrollHeight > el.clientHeight) {
      const atTop = el.scrollTop <= 0;
      const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 1;
      if ((deltaY < 0 && !atTop) || (deltaY > 0 && !atBottom)) return true;
    }
    el = el.parentElement;
  }
  return false;
}

/**
 * Glatki skrol točkićem miša (kao Lenis na techx.rs, bez biblioteke): točkić pomjera cilj,
 * a stranica ga svaki frejm sustiže (lerp). Dodir, tastatura, traka za skrol i skrol iz koda
 * rade kao i inače; Ctrl + točkić (zum) i unutrašnji skrol elementi se ne diraju.
 */
export function useSmoothScroll() {
  useEffect(() => {
    if (!motionEnabled()) return;

    const root = document.documentElement;
    let target = window.scrollY;
    let current = target;
    let written = target; // scrollY odmah poslije našeg posljednjeg pomaka
    let frame = 0;
    let last = 0;
    const maxScroll = () => root.scrollHeight - window.innerHeight;

    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      current = target = window.scrollY;
    };

    const step = (now: number) => {
      // neko drugi je pomjerio stranicu (scrollTo iz koda, traka, tastatura): prepusti mu
      if (Math.abs(window.scrollY - written) > 1.5) return stop();
      // ~10% puta po frejmu na 60 Hz, nezavisno od brzine ekrana
      const dt = Math.min(0.05, (now - last) / 1000 || 1 / 60);
      last = now;
      current += (target - current) * (1 - Math.exp(-6.3 * dt));
      if (Math.abs(target - current) < 0.5) current = target;
      // 'instant' preskače CSS `scroll-behavior: smooth` (sidra u članku ostaju glatka)
      window.scrollTo({ top: current, behavior: 'instant' });
      written = window.scrollY;
      frame = current === target ? 0 : requestAnimationFrame(step);
    };

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.defaultPrevented || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      if (scrollableParent(e.target, e.deltaY)) return;
      e.preventDefault();
      const delta = e.deltaMode === 1 ? e.deltaY * 40 : e.deltaMode === 2 ? e.deltaY * window.innerHeight : e.deltaY;
      if (!frame) {
        current = target = written = window.scrollY;
        last = performance.now();
        frame = requestAnimationFrame(step);
      }
      target = Math.max(0, Math.min(maxScroll(), target + delta));
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('wheel', onWheel);
    };
  }, []);
}
