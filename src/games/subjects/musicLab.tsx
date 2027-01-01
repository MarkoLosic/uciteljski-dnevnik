import { ArrowLeft, ArrowRight, Drum, Footprints, Guitar, Hand, Piano, UserRound, UsersRound } from 'lucide-react';
import { MUSIC_LAB_GRADES, MUSIC_LAB_IDS, type MusicLabId } from '../ids';
import type { SheetTexts } from '../answers/types';
import { Cell, INK, MUTED, Page, Pic, Rule, Rules, Task, Txt } from '../sheetParts';
import { Clef, Note, NoteAt, Staff } from './music';

type LabSheet = SheetTexts['sheets'][MusicLabId];

function Warmup({ method }: Pick<LabSheet, 'method'>) {
  if (method === 'steps') {
    return <g fill="white" stroke={INK} strokeWidth={2.5}>
      <path d="M45 127L170 59L290 127L410 59L548 127m-26 0h26l-12-23" fill="none"/>
      <circle cx={170} cy={59} r={15}/>
      <circle cx={410} cy={59} r={15}/>
    </g>;
  }
  if (method === 'parts') {
    return <>
      {[1, 2, 3, 4, 5, 6].map(n => <g key={n}>
        <Txt x={n*85} y={48} anchor="middle" weight={700}>{n}</Txt>
        <path d={`M${n*85-42} 62v61`} stroke={MUTED} strokeDasharray="3 3"/>
      </g>)}
      <Txt x={23} y={78} weight={700}>I</Txt>
      <Txt x={23} y={108} weight={700}>II</Txt>
      <Cell x={43} y={69} w={340} h={18} fill={INK}/>
      <Cell x={213} y={99} w={340} h={18} fill={INK}/>
      <Rule x1={154} x2={446} y={156}/>
    </>;
  }
  if (method === 'accent' || method === 'speedChange') {
    const xs = [52, 160, 256, 340, 412, 472, 520, 556];
    return method === 'accent'
      ? <>{xs.map((_, i) => <circle key={i} cx={55+i*70} cy={98} r={i%4 ? 7 : 16} fill={INK}/>)}</>
      : <>{xs.map(x => <g key={x}>
          <circle cx={x} cy={64} r={7} fill={INK}/>
          <circle cx={600-x} cy={125} r={7} fill={INK}/>
        </g>)}</>;
  }
  if (method === 'identify' || method === 'staff' || method === 'eight' || method === 'five') {
    const count = method === 'eight' ? 8 : method === 'identify' ? 3 : 5;
    return <>
      <Staff x={46} w={540} y={59}/>
      <Clef x={76} y={59} stroke={method === 'staff' ? '#abb1bc' : INK}/>
      {method === 'staff'
        ? [0, 1, 2, 3, 4].map(i => <Rule key={i} x1={12} x2={32} y={62 + 12*i}/>)
        : Array.from({ length: count }, (_, i) => {
          const x = 107 + (i + 0.5) * 470 / count;
          return <g key={i}>
            <Note x={x} y={59} tone={method === 'identify' ? [2, 6, 4][i] : i}/>
            <Rule x1={x-20} x2={x+20} y={154}/>
          </g>;
        })}
    </>;
  }
  if (method === 'speed') {
    return <>{[4, 8].map((n, i) => <g key={n}>
      <Cell x={3} y={34+i*67} w={594} h={60} r={10}/>
      {Array.from({ length: n }, (_, j) =>
        <Pic key={j} x={10+(j+0.5)*580/n} y={64+i*67} Icon={Footprints} size={29}/>)}
    </g>)}</>;
  }
  const count = method === 'rondo' ? 5 : method === 'beat' || method === 'move' ? 4 : 3;
  const width = 600 / count;
  return <>{Array.from({ length: count }, (_, i) => {
    const x = width * (i + 0.5);
    const sign = () => {
      switch (method) {
        case 'beat': return <Pic x={x} y={84} size={47} Icon={Hand}/>;
        case 'move': return <Pic x={x} y={84} size={50} Icon={i < 2 ? ArrowRight : ArrowLeft}/>;
        case 'voices': return <Pic x={x} y={98} size={55} Icon={[UserRound, UsersRound, Drum][i]}/>;
        case 'instruments': return <Pic x={x} y={98} size={57} Icon={[Guitar, Piano, Drum][i]}/>;
        case 'pitch': return <path d={`M${x-63} ${96+(1-i)*32}l126 ${(i-1)*64}`} stroke={INK} strokeWidth={3} strokeLinecap="round"/>;
        case 'families': return <Txt x={x} y={77} anchor="middle" size={18} weight={700}>{['Violina', 'Truba', 'Bubanj'][i]}</Txt>;
        case 'form':
        case 'rondo':
          if (i === 3) return <rect x={x-24} y={54} width={48} height={48} stroke={INK} fill="none" strokeWidth={2.5}/>;
          return i === 1
          ? <path d={`M${x} 50l31 54h-62Z`} stroke={INK} fill="none" strokeWidth={2.5}/>
          : <circle cx={x} cy={78} r={26} stroke={INK} fill="none" strokeWidth={2.5}/>;
        case 'volume': return <text x={x} y={103} textAnchor="middle" fontFamily="serif" fontSize={46} fontWeight={700} fontStyle="italic">{['p', 'mf', 'f'][i]}</text>;
        case 'meter': return <>
          <Txt x={x} y={61} anchor="middle" size={25} weight={700}>{i+2}</Txt>
          <Txt x={x} y={87} anchor="middle" size={25} weight={700}>4</Txt>
        </>;
        case 'values':
        case 'dot': return <>
          <NoteAt x={x-3} y={101} gap={16} value={method === 'dot'
            ? (i === 2 ? 'half' : 'quarter') : (['half', 'quarter', 'eighth'] as const)[i]}/>
          {method === 'dot' && i > 0 && <circle cx={x+17} cy={101} r={3} fill={INK}/>}
        </>;
      }
    };
    return <g key={i}>
      <Cell x={i*width+4} y={34} w={width-8} h={127} r={10}/>
      {sign()}
      {count === 4 && <Txt x={x} y={134} anchor="middle" weight={700} fill={MUTED}>{i+1}</Txt>}
      {['values', 'dot', 'form', 'meter', 'families', 'rondo'].includes(method) && <Rule x1={x-width/3} x2={x+width/3} y={142}/>}
    </g>;
  })}</>;
}

function Workspace({ fields, early }: Pick<LabSheet, 'fields'> & { early: boolean }) {
  if (!Array.isArray(fields)) {
    const compose = fields === 'score';
    const rows = compose || fields === 'staff' ? [245, 395] : [292];
    return <>{rows.map((y, i) => <g key={y}>
      <Staff x={5} y={y} w={590} gap={compose ? 13 : 16}/>
      {fields !== 'staff' && <Clef x={31} y={y} gap={compose ? 13 : 16}/>}
      {compose && [0, 1, 2, 3].map(j => <g key={j}>
        <path d={`M${190+j*135} ${y}v52`} stroke={INK} strokeWidth={1.6}/>
        <Txt x={68+j*135} y={y-23} fill={MUTED} size={12}>{4*i+j+1}</Txt>
      </g>)}
      {fields === 'write' && <Rule x1={57} x2={595} y={440}/>}
    </g>)}</>;
  }
  const drawing = fields[0] === 'draw';
  return <>{fields.slice(drawing ? 1 : 0).map((label, i) => {
    const x = 4 + i * 200;
    return <g key={i}>
      <Cell x={x} y={217} w={192} h={284} r={10}/>
      <Txt x={x+96} y={241} anchor="middle" weight={700}>{label}</Txt>
      <path d={`M${x} 264h192`} stroke={MUTED}/>
      {!early && !drawing && <Rules x1={x+13} x2={x+179} y={303} gap={35} n={6}/>}
    </g>;
  })}</>;
}

function labPage(id: MusicLabId, sheet: LabSheet) {
  const early = MUSIC_LAB_GRADES[id][0] <= 2;
  return <Page key={id} height={652}>
    <Task y={12} n={1}>{sheet.warmup}</Task>
    <Warmup method={sheet.method}/>
    <Task y={192} n={2}>{sheet.activity}</Task>
    <Workspace fields={sheet.fields} early={early}/>
    <Task y={535} n={3}>{sheet.question}</Task>
    {early ? <Cell x={4} y={558} w={592} h={90} dash/> : <Rules x1={4} x2={596} y={580} gap={33} n={3}/>}
  </Page>;
}

export const labSheets = Object.fromEntries(
  MUSIC_LAB_IDS.map(id => [id, ({ ws }: { ws: SheetTexts }) => [labPage(id, ws.sheets[id])]]),
) as Record<MusicLabId, (ctx: { ws: SheetTexts }) => ReturnType<typeof labPage>[]>;
