import type { ReactNode } from 'react';
import { Clock, Ear, Eye, Flag, Hand, Ruler, Scale, Star, TreeDeciduous, Volleyball } from 'lucide-react';
import { SPORT_GRADES, SPORT_IDS, type SportId } from '../ids';
import type { SheetTexts } from '../answers/types';
import { Cell, INK, MUTED, Page, Pic, Rule, Rules, Task, Txt } from '../sheetParts';

type SportSheet = SheetTexts['sheets'][SportId];
const pen = { stroke: INK, strokeWidth: 2.3, strokeLinecap: 'round', strokeLinejoin: 'round', fill: 'none' } as const;
const repeat = (count: number, draw: (i: number) => ReactNode) =>
  Array.from({ length: count }, (_, i) => <g key={i}>{draw(i)}</g>);

function Label({ x, y, children }: { x: number; y: number; children: ReactNode }) {
  return <Txt x={x} y={y} anchor="middle" size={15} weight={700}>{children}</Txt>;
}

function Person({ x, y, arms, scale = 1 }: { x: number; y: number; arms: number; scale?: number }) {
  return <g transform={`translate(${x} ${y}) scale(${scale})`} {...pen} strokeWidth={4}>
    <circle cy={-33} r={9}/>
    <path d="M0 -22V9L-15 36h-6M0 9L15 36h6"/>
    <path d={['M-24 -41L0 -15L24 -41', 'M-33 -15H33', 'M-12 13L0 -15L12 13', 'M0 -15L23 -4L40 -16M0 -15L19 4L40 -8'][arms]}/>
  </g>;
}

function Board({ size }: { size: number }) {
  const step = size / 4;
  return <g transform={`translate(${300-size/2} 0)`}>
    {repeat(4, i => <>
      <Label x={-13} y={(i+0.5)*step}>{4-i}</Label>
      <Label x={(i+0.5)*step} y={size+12}>{'abcd'[i]}</Label>
      {repeat(4, j => <rect x={i*step} y={j*step} width={step} height={step} stroke={INK} fill={(i+j)%2 ? '#a9b0bc' : 'white'}/>)}
    </>)}
  </g>;
}

function Target({ x, y, r }: { x: number; y: number; r: number }) {
  return <>{repeat(3, i => <circle cx={x} cy={y} r={r*(i+1)/3} {...pen}/>)}</>;
}

function Intro({ method, decisions }: Pick<SportSheet, 'method' | 'decisions'>) {
  switch (method) {
    case 'observe': return <>
      <Cell x={162} y={5} w={276} h={111} dash/>
      <rect x={232} y={25} width={136} height={70} rx={9} {...pen}/>
      <path d="M246 35H354V85H246Z" {...pen} strokeWidth={1}/>
    </>;
    case 'mirror': return <>{repeat(4, i => <g transform={`translate(${150+100*i} 0)`}>
      <Cell x={-45} y={2} w={90} h={54}/>
      <Cell x={-45} y={63} w={90} h={54}/>
      <path d="M-24 29H24L12 17M24 29L12 41" transform={i===1 || i===2 ? 'scale(-1 1)' : undefined} {...pen}/>
    </g>)}</>;
    case 'apparatus': return <g {...pen}>
      <path d="M35 105H69M52 105V16H150V105M133 105H167"/>
      <path d="M229 109V43H340V109M257 82V16H368V82"/>
      <path d="M446 12H558M473 12V63M531 12V63"/>
      <circle cx={473} cy={82} r={19}/><circle cx={531} cy={82} r={19}/>
    </g>;
    case 'pass': return <>
      {[[68,62],[480,17],[488,102],[274,39.5]].map(([x,y],i) =>
        <g key={i}><circle cx={x} cy={y} r={16} {...pen}/><Label x={x} y={y}>{'ABCX'[i]}</Label></g>)}
    </>;
    case 'scale': return <>
      <path d="M196 111V8M418 111V8M196 46H418" {...pen}/>
      {repeat(6, i => <path d={`M183 ${103-i*19}h13`} {...pen}/>)}
      <Label x={141} y={103}>90 cm</Label><Label x={141} y={8}>115 cm</Label>
    </>;
    case 'map': return <>
      <rect x={20} y={3} width={560} height={116} {...pen}/>
      <path d="M214 119V44M383 3V78" {...pen} strokeWidth={6}/>
      <Label x={58} y={94}>A</Label><Label x={541} y={31}>B</Label>
    </>;
    case 'health': return <>{decisions.map((decision,i) =>
      <g key={i}><Cell x={10+196*i} y={25} w={188} h={67} r={10}/>
        <Label x={104+196*i} y={59}>{decision}</Label></g>)}</>;
    case 'signal':
    case 'measure': {
      const icons = method === 'signal' ? [Eye, Hand, Ear] : [Clock, Scale, Ruler];
      return <>{repeat(3, i => <>
        <Pic Icon={icons[i]} x={100+i*200} y={method === 'measure' ? 28 : 61} size={49}/>
        {method === 'measure' && <Label x={100+i*200} y={110}>{['cm', 's', 'kg'][i]}</Label>}
      </>)}</>;
    }
    case 'pose': return <>{repeat(3, i => <>
      <Person x={100+200*i} y={49} arms={i}/><Label x={100+i*200} y={111}>{'ABC'[i]}</Label>
    </>)}</>;
    case 'arc': return <>{repeat(3, i => <g transform={`translate(${20+i*200} 0)`}>
      <Rule y={84} x1={0} x2={160}/>
      <path d={['M8 66Q80 -43 152 66', 'M8 15L80 84L152 15', 'M8 78H152'][i]} {...pen} strokeDasharray="5 5"/>
      <circle cx={8} cy={[66,15,78][i]} r={6} fill={INK}/>
      <Label x={80} y={108}>{'ABC'[i]}</Label>
    </g>)}</>;
    case 'feet': return <>{repeat(4, i => <g transform={`translate(${80+146*i} 61)`}>
      <circle r={48} {...pen}/>
      {repeat(i%2 ? 1 : 2, j => <g transform={`translate(${i%2 ? 0 : j ? 14 : -14} 0) scale(${j ? -1 : 1} 1)`} fill={INK}>
        <path d="M-7 7C-5 -1 -16 -14 -6 -21C9 -30 14 -12 8 -1L6 7ZM-7 11H6V17C6 28 -7 28 -7 17Z"/>
      </g>)}
    </g>)}</>;
    case 'rows': return <>
      {repeat(4, i => <>
        <circle cx={87+i*45} cy={47} r={12} {...pen}/>
        <circle cx={450} cy={13+i*24} r={9} {...pen}/>
      </>)}
      <Label x={154} y={111}>A</Label><Label x={450} y={111}>B</Label>
    </>;
    case 'gear': return <>
      <circle cx={100} cy={57} r={39} {...pen} strokeWidth={5}/>
      <Pic Icon={Volleyball} x={300} y={57} size={67}/>
      <path d="M445 35C452 137 548 137 555 35" {...pen}/>
      <path d="M445 35l-2 -20M555 35l2 -20" {...pen} strokeWidth={9}/>
    </>;
    case 'route': return <>
      <Pic Icon={Flag} x={53} y={90} size={31}/>
      <path d="M80 90H270V25H514M259 79L270 67L281 79M175 80L185 90L175 100M415 15L425 25L415 35" {...pen}/>
      <path d="M270 90H514" {...pen} strokeDasharray="4 6"/>
      <Label x={540} y={25}>A</Label><Label x={540} y={90}>B</Label>
    </>;
    case 'beat': return <>{repeat(6, i => <g transform={`translate(${65+94*i} 60)`}>
      <Cell x={-40} y={-40} w={80} h={80}/>
      {i < 4 && (i%2 ? <circle r={17} {...pen}/> : <path d="M-22 0H22M8 -14L22 0L8 14" {...pen}/>)}
    </g>)}</>;
    case 'target': return <>
      <Target x={300} y={61} r={58}/>
      {[[295,63],[328,55],[270,31],[378,85]].map(([x,y]) => <circle key={x} cx={x} cy={y} r={4.5} fill={INK}/>)}
    </>;
    case 'pace': return <>{repeat(2, i => <>
      <Label x={34} y={34+54*i}>{'AB'[i]}</Label>
      <path d={`M65 ${21+54*i}v26m0 -13h${300+i*175}`} {...pen}/>
      <Pic Icon={Flag} x={376+175*i} y={22+54*i} size={28}/>
    </>)}</>;
    case 'relay': return <>{repeat(4, i => <>
      <rect x={28+i*136} y={29} width={136} height={62} {...pen}/>
      <Label x={96+136*i} y={60}>{i+1}</Label>
    </>)}</>;
    case 'distance': return <>
      <Rule x1={40} x2={560} y={63}/>
      {repeat(11, i => <g transform={`translate(${40+i*52} 0)`}>
        <path d="M0 56v14" {...pen}/>
        {i%2 === 0 && <Label x={0} y={92}>{i} m</Label>}
        {[3,5,8].includes(i) && <><Label x={0} y={17}>{'ABC'[[3,5,8].indexOf(i)]}</Label><path d="M0 32v20m-6 -6l6 6l6 -6" {...pen}/></>}
      </g>)}
    </>;
    case 'jump': return <path d="M140 105V12m-10 10l10 -10l10 10M140 105H466m-12 -12l12 12l-12 12" {...pen}/>;
    case 'chess': return <Board size={100}/>;
    case 'net': return <>
      <path d="M80 111H520M300 111V52M86 97Q300 -65 514 97" {...pen}/>
      <path d="M86 97Q180 45 300 86" {...pen} strokeDasharray="5 5"/>
      <Label x={179} y={21}>A</Label><Label x={214} y={88}>B</Label>
    </>;
  }
}

function Cone({ x, y }: { x: number; y: number }) {
  return <path d={`M${x-20} ${y+19}h40l-15 -40h-10ZM${x-14} ${y+5}h28M${x-10} ${y-6}h20`} {...pen}/>;
}

function Workspace({ fields, draw }: Pick<SportSheet, 'fields' | 'draw'>) {
  if (Array.isArray(fields)) return <>{fields.map((name, i) =>
    <g key={i} transform={`translate(${i*200+4} 0)`}>
      <Cell x={0} y={0} w={192} h={284} r={10}/>
      <Label x={96} y={25}>{name}</Label>
      <path d="M0 49H192" stroke={MUTED}/>
      {!draw && <Rules x1={14} x2={178} y={92} gap={41} n={5}/>}
    </g>)}</>;
  switch (fields) {
    case 'pair': return <>
      <Person x={81} y={147} arms={3} scale={2}/>
      <g transform="translate(520 147) scale(-2 2)"><Person x={0} y={0} arms={3}/></g>
      <Pic x={183} y={124} Icon={Volleyball} size={38}/>
      <path d="M200 111Q244 75 278 77" {...pen} strokeDasharray="5 7"/>
      <Rule x1={12} x2={588} y={225}/>
    </>;
    case 'trail': return <>
      <Pic Icon={Flag} x={42} y={174} size={38}/>
      <Pic Icon={Star} x={563} y={125} size={37}/>
      {[-19,19].map(offset => <path key={offset} transform={`translate(0 ${offset})`}
        d="M38 203C165 203 105 58 217 58S314 232 400 232S455 125 535 125" {...pen}/>)}
    </>;
    case 'park': return <>
      <Cell x={5} y={4} w={590} h={276} r={16}/>
      <Pic Icon={TreeDeciduous} x={95} y={55} size={62}/>
      <Pic Icon={Flag} x={275} y={233} size={41}/>
      <path d="M469 75H552V46H469ZM464 87H557V96H464ZM476 96v17M545 96v17M476 75v12M545 75v12M469 60H552" {...pen}/>
    </>;
    case 'pins': return <>
      {repeat(3, i => <Cone x={132+168*i} y={58}/>)}
      <Pic Icon={Volleyball} x={300} y={243} size={57}/>
    </>;
    case 'gates': return <>
      <Pic Icon={Flag} x={30} y={124} size={36}/>
      <Pic Icon={Star} x={563} y={145} size={39}/>
      {repeat(2, i => <g transform={`translate(${172+237*i} ${25+74*i})`}>
        <rect width={26} height={42} {...pen}/><rect y={107} width={26} height={42} {...pen}/>
      </g>)}
      <Cone x={292} y={62}/><Cone x={320} y={215}/>
    </>;
    case 'hoops': return <>
      {repeat(5, i => <circle cx={64+118*i} cy={142} r={54} {...pen}/>)}
      <path d="M21 42h80l-13 -13m13 13l-13 13" {...pen}/>
    </>;
    case 'stop': return <>
      <Pic Icon={Flag} x={44} y={224} size={41}/>
      <path d="M77 224H276V58H467M164 214l10 10l-10 10M266 151l10 -10l10 10M383 48l10 10l-10 10" {...pen}/>
      <Pic Icon={Hand} x={507} y={58} size={46}/>
    </>;
    case 'target': return <Target x={300} y={142} r={122}/>;
    case 'cones':
    case 'goal': return <>
      <Pic Icon={Volleyball} x={39} y={142} size={41}/>
      {repeat(4, i => <Cone x={125+102*i} y={142}/>)}
      {fields === 'goal' ? <g {...pen}>
        <path d="M530 74H583V210H530Z"/>
        {repeat(6, i => <path d={`M530 ${85+22*i}h53`} strokeWidth={1}/>)}
        <path d="M546 74V210M565 74V210" strokeWidth={1}/>
      </g> : <Pic Icon={Flag} x={556} y={142} size={40}/>}
    </>;
    case 'team':
    case 'bounce':
    case 'basket': {
      const bounce = fields === 'bounce';
      const basket = fields === 'basket';
      return <>
        {[[65,98],[bounce ? 275 : 231,bounce ? 98 : 223],[basket ? 367 : 530,98]].map(([x,y],i) =>
          <g key={i}><circle cx={x} cy={y} r={22} {...pen}/><Label x={x} y={y}>{'ABC'[i]}</Label></g>)}
        {bounce && <><Rule x1={14} x2={586} y={234}/><Label x={398} y={222}>X</Label></>}
        {basket && <path d="M562 39V166M562 98h-20M542 98a21 21 0 1 1 -42 0a21 21 0 1 1 42 0" {...pen}/>}
      </>;
    }
    case 'hall': return <>
      <Cell x={4} y={4} w={592} h={276} r={10}/>
      <path d="M31 43H297V61H31ZM64 61L52 79H78L72 61M258 61L249 79H276L268 61M371 48H534L555 121H350Z" {...pen}/>
      {repeat(3, i => <Rule x1={367-5*i} x2={539+5*i} y={66+18*i}/>)}
      <Cell x={52} y={135} w={204} h={116} r={12}/>
      <Cell x={60} y={143} w={188} h={100} r={6} dash/>
    </>;
    case 'board': return <Board size={260}/>;
    case 'net': return <>
      <path d="M65 26H535V257H65ZM300 26V257M221 26V257M379 26V257" {...pen}/>
      <path d="M300 9V275" stroke={INK} strokeWidth={6} strokeDasharray="4 3"/>
      <Label x={143} y={54}>A</Label><Label x={459} y={54}>B</Label>
    </>;
    case 'zones': return <>{repeat(3, i => <>
      <rect x={6+196*i} y={22} width={196} height={240} {...pen}/>
      <Label x={104+i*196} y={49}>{'ABC'[i]}</Label>
    </>)}</>;
    case 'lap': return <>
      <rect x={57} y={25} width={486} height={232} rx={116} {...pen}/>
      <rect x={107} y={75} width={386} height={132} rx={66} {...pen}/>
      <Pic Icon={Flag} x={300} y={98} size={32}/>
      <path d="M300 25V75M338 49h64l-10 -10m10 10l-10 10" {...pen}/>
    </>;
    case 'double':
    case 'relay':
    case 'eight':
    case 'four':
    case 'five': {
      const n = fields === 'double' ? 2 : fields === 'eight' ? 8 : fields === 'five' ? 5 : 4;
      const cols = fields === 'eight' ? 4 : n;
      const w = 592/cols;
      const h = fields === 'eight' ? 142 : 280;
      return <>{repeat(n, i => <g transform={`translate(${4+i%cols*w} ${2+Math.floor(i/cols)*h})`}>
        <Cell x={0} y={0} w={w-3} h={h-4} r={fields === 'relay' ? 0 : 9}/>
        <Txt x={12} y={21} size={14} weight={700} fill={MUTED}>{i+1}</Txt>
      </g>)}</>;
    }
  }
}

function sportPage(id: SportId, sheet: SportSheet) {
  const early = SPORT_GRADES[id][0] <= 2;
  return <Page key={id} height={652}>
    <Task n={1} y={12}>{sheet.warmup}</Task>
    <g transform="translate(0 37)"><Intro method={sheet.method} decisions={sheet.decisions}/></g>
    <Task n={2} y={192}>{sheet.activity}</Task>
    <g transform="translate(0 217)"><Workspace fields={sheet.fields} draw={sheet.draw}/></g>
    <Task n={3} y={535}>{sheet.question}</Task>
    {early ? <Cell x={4} y={558} w={592} h={90} dash/> : <Rules x1={4} x2={596} y={580} gap={33} n={3}/>}
  </Page>;
}

export const sportSheets = Object.fromEntries(
  SPORT_IDS.map(id => [id, ({ ws }: { ws: SheetTexts }) => [sportPage(id, ws.sheets[id])]]),
) as Record<SportId, (ctx: { ws: SheetTexts }) => ReturnType<typeof sportPage>[]>;
