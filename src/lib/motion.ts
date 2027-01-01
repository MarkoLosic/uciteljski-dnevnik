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
