// Osnovni dijelovi radnih listova: SVG strana, sličica, natpis, linija za pisanje i generator brojeva.
// Koriste ih worksheets.tsx i src/games/subjects/. Izvršava se i u Node-u (lastmod), pa ne smije uvoziti LocaleContext.
import { Children, createContext, useContext, type ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import { translateText, type SheetTranslation } from '../i18n/subjectText/types';

// Papir je uvijek bijel, pa su boje fiksne (ne prate temu sajta) i dovoljno svijetle da se štampaju i crno-bijelo.
export const INK = '#111827';
export const GUIDE = '#e5e7eb';
export const TRACE_GRAY = '#d1d5db';
export const MUTED = '#6b7280';
export const FONT = 'Inter, system-ui, sans-serif';

// Cijela strana je jedan SVG širine 600; visina ≤ 660 staje na A4 ispod zaglavlja.
export const W = 600;

export function Page({ height, children }: { height: number; children: ReactNode }) {
  return (
    <svg viewBox={`0 0 ${W} ${height}`} className="block w-full" aria-hidden="true">
      {children}
    </svg>
  );
}

interface PicProps {
  Icon: LucideIcon;
  x: number;
  y: number;
  size: number;
  filled?: boolean;
}

// Sličica centrirana na (x, y); `filled` je pun crni obris (sjenka).
export function Pic({ Icon, x, y, size, filled = false }: PicProps) {
  return <Icon x={x - size / 2} y={y - size / 2} width={size} height={size} color={INK} fill={filled ? INK : 'none'} strokeWidth={2} />;
}

export function Label({ x, y, size, children, anchor = 'middle' }: { x: number; y: number; size: number; children: ReactNode; anchor?: 'start' | 'middle' }) {
  return (
    <text x={x} y={y} textAnchor={anchor} dominantBaseline="central" fontSize={size} fontWeight="700" fontFamily={FONT} fill={INK}>
      {children}
    </text>
  );
}

export const Divider = ({ y }: { y: number }) => <line x1="0" x2={W} y1={y} y2={y} stroke={GUIDE} strokeWidth="1.5" />;

// Tačka na krugu; ugao u stepenima, 0 = gore, raste u smjeru kazaljke.
export function polar(cx: number, cy: number, radius: number, deg: number): [number, number] {
  const a = (deg * Math.PI) / 180;
  return [cx + radius * Math.sin(a), cy - radius * Math.cos(a)];
}

// Isti zadaci pri svakom otvaranju i štampi: brojevi dolaze iz generatora sa fiksnim semenom.
export type Rnd = () => number;

export function seeded(seed: number): Rnd {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const randInt = (rnd: Rnd, min: number, max: number) => min + Math.floor(rnd() * (max - min + 1));

// Prevod teksta upisanog u crtež (listovi iz subjects/, pisani na ijekavici): izvorni tekst → tekst na jeziku lista.
// Čega nema u tabeli, isto je na oba jezika. Tabela je u src/i18n/subjectText/.
export const SheetTranslationContext = createContext<SheetTranslation | null>(null);

// Običan red teksta; `y` je sredina reda.
interface TextProps {
  x: number;
  y: number;
  size?: number;
  weight?: number;
  anchor?: 'start' | 'middle' | 'end';
  fill?: string;
  children: ReactNode;
}

export function Txt({ x, y, size = 14, weight = 500, anchor = 'start', fill = INK, children }: TextProps) {
  const translation = useContext(SheetTranslationContext);
  const text = translation ? Children.toArray(children).map((c) => (typeof c === 'string' ? translateText(c, translation) : c)) : children;
  return (
    <text x={x} y={y} textAnchor={anchor} dominantBaseline="central" fontSize={size} fontWeight={weight} fontFamily={FONT} fill={fill}>
      {text}
    </text>
  );
}

// Naslov zadatka na listu: „1. Oboji…“
export function Task({ y, n, children }: { y: number; n: number; children: ReactNode }) {
  return (
    <Txt x={0} y={y} size={15} weight={700}>
      {n}. {children}
    </Txt>
  );
}

export const Rule = ({ x1 = 0, x2 = W, y }: { x1?: number; x2?: number; y: number }) => (
  <line x1={x1} x2={x2} y1={y} y2={y} stroke={INK} strokeWidth="1.2" />
);

// Linije za pisanje, jedna ispod druge.
export function Rules({ x1 = 0, x2 = W, y, n, gap = 28 }: { x1?: number; x2?: number; y: number; n: number; gap?: number }) {
  return (
    <>
      {Array.from({ length: n }, (_, i) => (
        <Rule key={i} x1={x1} x2={x2} y={y + i * gap} />
      ))}
    </>
  );
}

export function Cell({ x, y, w, h, r = 6, dash = false, fill = '#fff' }: { x: number; y: number; w: number; h: number; r?: number; dash?: boolean; fill?: string }) {
  return <rect x={x} y={y} width={w} height={h} rx={r} fill={fill} stroke={dash ? MUTED : INK} strokeWidth={1.6} strokeDasharray={dash ? '5 5' : undefined} />;
}

// Kvadratna mreža cols × rows.
export function Grid({ x, y, cols, rows, cell, stroke = TRACE_GRAY }: { x: number; y: number; cols: number; rows: number; cell: number; stroke?: string }) {
  let d = '';
  for (let c = 0; c <= cols; c++) d += `M${x + c * cell} ${y}v${rows * cell}`;
  for (let r = 0; r <= rows; r++) d += `M${x} ${y + r * cell}h${cols * cell}`;
  return <path d={d} fill="none" stroke={stroke} strokeWidth="1.2" />;
}
