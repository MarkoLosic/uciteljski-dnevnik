// Isti podaci određuju raspored zadataka na A4 i redoslijed u odvojenom ključu.
import type { ReactNode } from 'react';
import type { AnswerGroup } from '../answers/types';
import { Grid, INK, Page, Rule, Task, Txt } from '../sheetParts';

export type Pair = [prompt: string, answer: string];
export type Section = { heading: string; drawing: ReactNode; items: string[]; cols: number };
type Operator = '+' | '−' | '·' | ':';

export function facts(sign: Operator, ...pairs: [number, number][]): Pair[] {
  return pairs.map(([a, b]) => {
    const value = sign === '+' ? a + b : sign === '−' ? a - b : sign === '·' ? a * b : a / b;
    const expression = `${a} ${sign} ${b} =`;
    return [expression, expression + ' ' + value];
  });
}

// Svaka od tri cjeline ima 180 jedinica prostora za rad ispod naslova.
export function practice(heading: string, cols: number, pairs: Pair[], squared = false): Section {
  const w = 600 / cols;
  const h = 180 / Math.ceil(pairs.length / cols);
  return {
    heading, cols, items: pairs.map(([, answer]) => answer),
    drawing: pairs.map(([prompt], i) => (
      <g key={i} transform={`translate(${(i % cols) * w} ${Math.floor(i / cols) * h})`}>
        <Txt x={6} y={squared ? 14 : h / 2} size={cols === 1 ? 15 : 17}>{prompt}</Txt>
        {squared ? <Grid x={6} y={32} cols={Math.floor((w - 20) / 20)} rows={7} cell={20} />
          : <Rule x1={w * (cols === 1 ? 0.53 : 0.6)} x2={w - 15} y={h / 2 + 10} />}
      </g>
    )),
  };
}

export function story(heading: string, lines: string[], answer: string): Section {
  return {
    heading, cols: 1, items: [answer],
    drawing: <>
      {lines.map((line, i) => <Txt key={i} x={6} y={16 + i * 24} size={15}>{line}</Txt>)}
      <Grid x={6} y={61} cols={28} rows={4} cell={21} />
      <Rule x1={6} x2={594} y={177} />
    </>,
  };
}

export const pen = { fill: 'none', stroke: INK, strokeWidth: 2, strokeLinejoin: 'round' } as const;

export function figures(heading: string, paths: string[], items: string[]): Section {
  return {
    heading, items, cols: 3,
    drawing: paths.map((path, i) => (
      <g key={i} transform={`translate(${200 * i} 0)`}>
        <path d={path} {...pen} />
        <Rule x1={12} x2={188} y={160} />
      </g>
    )),
  };
}

export type Sections = [Section, Section, Section];

export function worksheet(id: string, sections: Sections) {
  return [<Page key={id} height={648}>
    {sections.map((section, i) => (
      <g key={i} transform={`translate(0 ${216 * i})`}>
        <Task n={i + 1} y={12}>{section.heading}</Task>
        <g transform="translate(0 30)">{section.drawing}</g>
      </g>
    ))}
  </Page>];
}

export function solutions(sections: Sections): AnswerGroup[] {
  return sections.map(({ items, cols }, i) => ({ task: i + 1, items, cols }));
}
