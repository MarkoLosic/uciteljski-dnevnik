import type { LucideIcon } from 'lucide-react';
import { Cell, INK, Pic, Rule, Rules, Txt } from '../sheetParts';
import type { Section } from './practiceParts';

type Picture = [LucideIcon, string];
type Pair = [string, string];

// Učenik može zaokružiti sliku ili odgovor zapisati na liniji ispod slika.
export function pictures(heading: string, images: [Picture, Picture, Picture], answer: string): Section {
  return {
    heading, items: [answer], cols: 1,
    drawing: <>
      {images.map(([Icon, name], i) => <g key={name} transform={`translate(${i * 200} 0)`}>
        <Cell x={8} y={5} w={184} h={115} r={14} />
        <Pic Icon={Icon} x={100} y={50} size={62} />
        <Txt x={100} y={98} anchor="middle" size={15} weight={600}>{name}</Txt>
      </g>)}
      <Rule x1={8} x2={592} y={166} />
    </>,
  };
}

export function match(heading: string, pairs: [Pair, Pair, Pair]): Section {
  const order = pairs[0][0].length % 2 ? [2, 0, 1] : [1, 2, 0];
  return {
    heading, items: pairs.map(([a, b]) => a + ' – ' + b), cols: 1,
    drawing: pairs.map(([a], i) => <g key={a} transform={`translate(0 ${33 + 54 * i})`}>
      <Txt x={192} y={0} anchor="end" size={15} weight={600}>{a}</Txt>
      <circle cx={211} r={4} fill={INK} /><circle cx={344} r={4} fill={INK} />
      <Txt x={364} y={0} size={15}>{pairs[order[i]][1]}</Txt>
    </g>),
  };
}

export function decide(heading: string, statements: [[string, boolean], [string, boolean], [string, boolean]]): Section {
  return {
    heading, items: statements.map(([s, yes]) => (yes ? 'DA' : 'NE') + ' – ' + s), cols: 1,
    drawing: statements.map(([s], i) => <g key={s} transform={`translate(0 ${31 + i * 54})`}>
      <Txt x={6} y={0} size={15}>{s}</Txt>
      {['DA', 'NE'].map((a, k) => <g key={a}>
        <Cell x={470 + k * 65} y={-17} w={53} h={34} r={10} />
        <Txt x={496 + k * 65} y={0} size={15} weight={700} anchor="middle">{a}</Txt>
      </g>)}
    </g>),
  };
}

export function note(heading: string, lines: string[], answer: string, draw = false): Section {
  const h = lines.length * 25 + 16;
  return {
    heading, items: [answer], cols: 1,
    drawing: <>
      <rect x={4} y={3} width={592} height={h} rx={9} fill="#eff3f6" />
      {lines.map((s, i) => <Txt key={i} x={16} y={23 + i * 25} size={15}>{s}</Txt>)}
      {draw ? <Cell x={4} y={h + 12} w={592} h={160 - h} dash />
        : <Rules x1={5} x2={595} n={lines.length === 1 ? 4 : 3} y={h + 30} gap={27} />}
    </>,
  };
}
