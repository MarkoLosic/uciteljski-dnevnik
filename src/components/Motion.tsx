import { createElement, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { clamp01, easeOutCubic, motionEnabled, splitWords, useInView, useScrollFrame } from '../lib/motion';

// Animacije početne strane (uzor: techx.rs), bez biblioteka. Stilovi su u index.css („Pokret“).

export interface TextPart {
  text: string;
  className?: string;
}

interface MaskWordsProps {
  parts: TextPart[];
  /** 'mount' = odmah pri učitavanju (hero), 'view' = kad naslov uđe u ekran */
  trigger?: 'mount' | 'view';
  /** početno kašnjenje u sekundama */
  delay?: number;
  /** razmak između riječi u sekundama */
  stagger?: number;
}

/** Svaka riječ izlazi odozdo iz svoje „maske“ (overflow: hidden). Koristi se unutar h1/h2. */
export function MaskWords({ parts, trigger = 'view', delay = 0, stagger = 0.06 }: MaskWordsProps) {
  const [ref, inView] = useInView<HTMLSpanElement>(0.88);
  const [mounted, setMounted] = useState(() => !motionEnabled());

  useEffect(() => {
    if (trigger !== 'mount' || mounted) return;
    // dva frejma: početno stanje (spušteno) mora biti iscrtano prije prelaza
    let id = requestAnimationFrame(() => {
      id = requestAnimationFrame(() => setMounted(true));
    });
    return () => cancelAnimationFrame(id);
  }, [trigger, mounted]);

  const active = trigger === 'mount' ? mounted : inView;
  let index = 0;

  return (
    <span
      ref={ref}
      className={`mask-words${active ? ' is-in' : ''}`}
      style={{ '--d': `${delay}s`, '--s': `${stagger}s` } as CSSProperties}
    >
      {parts.map((part, p) =>
        splitWords(part.text).map((word, w) =>
          /^\s+$/.test(word) ? (
            word
          ) : (
            <span key={`${p}-${w}`} className="mask-word">
              <span className={part.className} style={{ '--i': index++ } as CSSProperties}>
                {word}
              </span>
            </span>
          ),
        ),
      )}
    </span>
  );
}

type RevealTag = 'div' | 'li' | 'p' | 'span';

interface RevealProps {
  as?: RevealTag;
  className?: string;
  /** kašnjenje u sekundama (npr. za kartice u mreži) */
  delay?: number;
  children: ReactNode;
}

/** Blok koji pri ulasku u ekran izroni odozdo (40px) i pojavi se. */
export function Reveal({ as = 'div', className = '', delay = 0, children }: RevealProps) {
  const [ref, inView] = useInView<HTMLElement>(0.9);
  return createElement(
    as,
    {
      ref,
      className: `reveal${inView ? ' is-in' : ''} ${className}`.trim(),
      style: delay ? ({ '--d': `${delay}s` } as CSSProperties) : undefined,
    },
    children,
  );
}

interface WordLightProps {
  parts: TextPart[];
  className?: string;
}

/** Velika izjava čije se riječi „pale“ redom dok se skroluje (od 14% do punog kontrasta). */
export function WordLight({ parts, className = '' }: WordLightProps) {
  const rootRef = useRef<HTMLParagraphElement>(null);
  const words = useRef<HTMLSpanElement[]>([]);
  words.current = [];

  useScrollFrame((vh) => {
    const el = rootRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    // početak: vrh na 80% visine ekrana; kraj: dno na 40%
    const start = vh * 0.8;
    const progress = clamp01((start - rect.top) / (start - vh * 0.4 + rect.height));
    const n = words.current.length;
    words.current.forEach((span, i) => {
      const lit = clamp01(progress * (n + 2) - i);
      span.style.opacity = (0.14 + 0.86 * lit).toFixed(3);
    });
  });

  return (
    <p ref={rootRef} className={`statement ${className}`.trim()}>
      {parts.map((part, p) =>
        splitWords(part.text).map((word, w) =>
          /^\s+$/.test(word) ? (
            word
          ) : (
            <span
              key={`${p}-${w}`}
              ref={(node) => {
                if (node) words.current.push(node);
              }}
              className={`statement-word ${part.className ?? ''}`.trim()}
            >
              {word}
            </span>
          ),
        ),
      )}
    </p>
  );
}

const COUNT_RE = /^(\d{1,3}(?:[.,]\d{3})+|\d+)(.*)$/s;

/**
 * Broj na početku teksta odbrojava od nule („1.436“, „3 nivoa“, „190 + 12“).
 * Separator hiljada ostaje kakav je u rječniku (tačka ili zarez).
 */
export function CountUp({ value }: { value: string }) {
  const [ref, inView] = useInView<HTMLSpanElement>(0.9);
  const [text, setText] = useState(() => {
    const match = COUNT_RE.exec(value);
    return match && motionEnabled() ? `0${match[2]}` : value;
  });

  useEffect(() => {
    const match = COUNT_RE.exec(value);
    if (!match || !motionEnabled()) {
      setText(value);
      return;
    }
    if (!inView) return;
    const [, numberPart, rest] = match;
    const separator = /[.,]/.exec(numberPart)?.[0] ?? '';
    const target = Number(numberPart.replace(/[.,]/g, ''));
    const format = (n: number) => (separator ? String(n).replace(/\B(?=(\d{3})+(?!\d))/g, separator) : String(n));
    const begin = performance.now();
    let id = 0;
    const tick = (now: number) => {
      const t = clamp01((now - begin) / 1800);
      setText(t < 1 ? format(Math.round(target * easeOutCubic(t))) + rest : value);
      if (t < 1) id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [inView, value]);

  // čitači ekrana čitaju konačnu vrijednost, ne brojanje
  return (
    <span ref={ref}>
      <span aria-hidden="true">{text}</span>
      <span className="sr-only">{value}</span>
    </span>
  );
}

export type StatueName = 'sova' | 'stubovi' | 'pripreme' | 'tri-nivoa' | 'papiri' | 'listici' | 'kocke' | 'globus';

interface StatueProps {
  /** slika u public/slike/statue/<name>-{800,1400}.webp (2048×1360 original, providna pozadina) */
  name: StatueName;
  sizes: string;
  className?: string;
  /** pomak pri skrolu u % visine slike; 0 = bez paralakse */
  depth?: number;
  /** hero: učitaj odmah, ne lazy */
  priority?: boolean;
}

/**
 * Kamena skulptura (dekorativna, alt=""): kad uđe u ekran „izroni iz tame“,
 * a pri skrolu se pomjera sporije od stranice.
 */
export function Statue({ name, sizes, className = '', depth = 8, priority = false }: StatueProps) {
  const [ref, inView] = useInView<HTMLDivElement>(0.92);
  const imgRef = useRef<HTMLImageElement>(null);

  useScrollFrame((vh) => {
    const el = ref.current;
    const img = imgRef.current;
    if (!el || !img) return;
    const r = el.getBoundingClientRect();
    if (r.bottom < 0 || r.top > vh) return;
    // -1 dok je ispod ekrana, 0 u sredini, 1 kad izlazi gore
    const p = (vh / 2 - (r.top + r.height / 2)) / (vh / 2 + r.height / 2);
    img.style.transform = `translate3d(0, ${(p * depth).toFixed(2)}%, 0)`;
  }, depth !== 0);

  const base = `/slike/statue/${name}`;
  return (
    <div ref={ref} className={`statue${inView ? ' is-in' : ''} ${className}`.trim()} aria-hidden="true">
      <img
        ref={imgRef}
        src={`${base}-1400.webp`}
        srcSet={`${base}-800.webp 800w, ${base}-1400.webp 1400w`}
        sizes={sizes}
        width={1400}
        height={930}
        alt=""
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
      />
    </div>
  );
}

/**
 * Kartice koje se lijepe jedna preko druge dok se skroluje: nova kartica se ispravlja iz nagiba,
 * a prethodna se smanjuje, naginje unazad i tamni.
 */
export function StackCards({ items, label }: { items: ReactNode[]; label?: string }) {
  const itemRefs = useRef<HTMLLIElement[]>([]);
  const cardRefs = useRef<HTMLDivElement[]>([]);
  const shadeRefs = useRef<HTMLDivElement[]>([]);

  useScrollFrame((vh) => {
    const items = itemRefs.current;
    const enter = items.map((li) => {
      const top = li.getBoundingClientRect().top;
      const stickyTop = parseFloat(getComputedStyle(li).top) || 96;
      return clamp01((vh - top) / (vh - stickyTop));
    });
    items.forEach((_, i) => {
      const card = cardRefs.current[i];
      const shade = shadeRefs.current[i];
      if (!card || !shade) return;
      const leave = enter[i + 1] ?? 0;
      if (leave > 0) {
        const t = leave;
        card.style.transformOrigin = '50% 100%';
        card.style.transform = `perspective(1000px) translateY(${-6 * t}%) rotateX(${18 * t}deg) scale(${1 - 0.2 * t})`;
        shade.style.opacity = (0.75 * t * t).toFixed(3);
      } else {
        const t = i === 0 ? 1 : easeOutCubic(enter[i]);
        card.style.transformOrigin = '50% 0%';
        card.style.transform = `perspective(1000px) translateY(${12 * (1 - t)}%) rotateX(${-34 * (1 - t)}deg) scale(${0.84 + 0.16 * t})`;
        shade.style.opacity = '0';
      }
    });
  });

  return (
    <ol className="stack" aria-label={label}>
      {items.map((item, i) => (
        <li
          key={i}
          className="stack-item"
          ref={(node) => {
            if (node) itemRefs.current[i] = node;
          }}
        >
          <div
            className="stack-card"
            ref={(node) => {
              if (node) cardRefs.current[i] = node;
            }}
          >
            {item}
            <div
              className="stack-shade"
              aria-hidden="true"
              ref={(node) => {
                if (node) shadeRefs.current[i] = node;
              }}
            />
          </div>
        </li>
      ))}
    </ol>
  );
}

/** Veliki potpis sajta na dnu podnožja: slova izlaze redom, pa preko njih prođe svjetlo. */
export function FooterMark({ text }: { text: string }) {
  const [ref, inView] = useInView<HTMLDivElement>(0.98);
  const dot = text.indexOf('.');
  const parts: { text: string; accent: boolean }[] =
    dot > 0
      ? [
          { text: text.slice(0, dot), accent: false },
          { text: text.slice(dot), accent: true },
        ]
      : [{ text, accent: false }];
  let index = 0;

  return (
    <div ref={ref} className={`footer-mark mask-words mt-10${inView ? ' is-in' : ''}`} aria-hidden="true">
      {parts.map((part) =>
        Array.from(part.text).map((char) => {
          const i = index++;
          return (
            <span key={i} className="mask-word">
              <span className={part.accent ? 'footer-mark-accent' : undefined} style={{ '--i': i } as CSSProperties}>
                {char}
              </span>
            </span>
          );
        }),
      )}
    </div>
  );
}
