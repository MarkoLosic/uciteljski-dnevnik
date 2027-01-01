// Svaki list ostavlja veliki prostor za samostalan rad. Isprekidane linije su pomoćne.
import type { ReactNode } from 'react';
import { ART_STUDIO_GRADES, ART_STUDIO_IDS, type ArtStudioId } from '../ids';
import type { SheetTexts } from '../answers/types';
import { Cell, Grid, INK, Page, Rules, Task } from '../sheetParts';

const guide = { stroke: '#9299a5', strokeDasharray: '6 5', strokeWidth: 1.4 };
const paper = { fill: 'white' };

function repeat(n: number, draw: (i: number) => ReactNode) {
  return Array.from({ length: n }, (_, i) => <g key={i}>{draw(i)}</g>);
}

function radial(n: number, x: number, y: number, part: ReactNode) {
  return repeat(n, i => <g transform={`translate(${x} ${y}) rotate(${360 * i / n})`}>{part}</g>);
}

function panels(cols: number, rows = 1, draw?: (i: number) => ReactNode) {
  const w = 580 / cols, h = 380 / rows;
  return repeat(cols * rows, i => (
    <g transform={`translate(${w * (i % cols)} ${h * Math.floor(i / cols)})`}>
      <rect x={5} y={5} width={w - 10} height={h - 10} rx={6} />
      {draw?.(i)}
    </g>
  ));
}

const leaf = <path d="M0 50Q-63 23 0-60Q58 19 0 50l-3 20M0 50V-42M0 26l-22-25M0 6l20-24M0-15l-12-14M0 35l18-16" />;
const house = <path d="M-60-84V0H60V-84M-70-76.5l70-52.5 70 52.5M-15 0v-45h30V0" />;
const tree = <path d="M-8 0Q0-54-9-117M8 0Q3-65 16-98M-5-62l-35-39M3-45l38-50M-28-88l-3-39M-35-98l-27-4M-7-96l-17-57M12-84l23-59M24-124l29-11M-11-123l14-29" />;
const hills = <path d="M0 136L112 44L202 122L319 20L435 130L510 80L580 146M0 230Q119 90 289 209Q460 113 580 194M0 299Q125 221 310 299Q461 343 580 262" />;
const skyline = <path d="M0 0v-69h50v-57h57v92h44v-76h35v-47l30-24 29 24v38h53v119M216-181v-29" />;
const apple = <path d="M0-40C-76-83-71 27-29 58Q-14 63 0 57C63 85 81-85 0-40ZM0-40q0-21-12-28M0-54Q11-84 39-71Q26-46 0-54Z" />;
const tower = <path d="M-55 0V-166h-7v-27h23v15h25v-15h26v15h26v-15h23v27h-7V0ZM-55-160H54M-20 0v-42a20 20 0 0 1 40 0V0" />;
const blossom = <>{radial(6, 0, 0, <ellipse cy={-35} rx={15} ry={22} />)}<circle r={15} {...paper} /></>;
const cloud = <path d="M-70 18C-120 26-119-36-71-28C-55-70-8-63 9-37C36-60 69-47 71-23C115-24 116 27 70 18Z" />;
const pair = <path d="M290 1V379" {...guide} />;
const drawings: Record<ArtStudioId, () => ReactNode> = {
  artFamily: () => <>
    <g transform="translate(135 270) scale(1.55)">{house}</g>
    <path d="M28 283Q145 267 240 293M177 102V62h25v58" />
    <g transform="translate(443 75) scale(.7)">{cloud}</g>
  </>,
  artRain: () => <>
    <g transform="translate(171 75) scale(1.32)">{cloud}</g>
    <g transform="translate(437 69)">{cloud}</g>
    <path d="M96 268C142 69 437 69 484 268Q436 236 387 268Q338 236 290 268Q240 236 192 268Q144 236 96 268ZM192 268Q204 177 290 119Q379 177 387 268M290 106V119M290 268v57a25 25 0 1 1-50 0"/>
  </>,
  artFairy: () => <>
    <path d="M38 329V52Q139 10 285 45Q435 10 542 52V329Q440 304 290 345Q141 304 38 329ZM290 345v15M38 74H22V349Q142 329 290 360Q429 329 558 349V74H542" />
    {radial(4, 493, 81, <path d="M-10-10Q0-9 0-28Q0-9 10-10" />)}
  </>,
  artAutumnTree: () => <>
    <path d="M239 348Q283 280 249 200L170 139L255 183L224 87L285 181L317 57L306 193L420 130L316 229Q302 315 355 348Q305 335 239 348Z" />
    <path {...guide} d="M119 191C27 70 179 21 259 46C364-30 577 99 482 190C509 292 111 298 119 191Z" />
  </>,
  artSnail: () => <>
    <path d="M78 294Q153 306 347 277Q386 269 399 188Q410 125 459 135Q523 145 496 231Q492 293 440 313Q271 350 78 294ZM426 139l-25-48M466 136l22-53"/>
    <circle cx={398} cy={83} r={9}/><circle cx={492} cy={75} r={9}/>
    <circle cx={239} cy={168} r={117} {...guide}/>
  </>,
  artBasket: () => <><path d="M76 198H504L442 334Q290 362 138 334ZM120 196C123-31 453-31 460 196M85 219H495" />
    {repeat(6, i => <path d={`M${135 + i*62} 220l${45-18*i} 110`} {...guide}/>)} </>,
  artBalloons: () => repeat(4, i => <g transform={`translate(${84 + i * 137} ${i%2?156:97}) rotate(${i*9-13})`}>
    <ellipse rx={61} ry={79}/><path d="M0 79l-8 12h16ZM-42-32q6-20 22-24"/>
  </g>),
  artLeafPrint: () => <>
    <g transform="translate(82 81) rotate(-46)">{leaf}</g>
    <path {...guide} d="M138 139Q519-10 468 147T96 304T552 335" />
  </>,
  artFirstCard: () => <>
    {pair}<rect x={24} y={23} width={242} height={334} rx={9} {...guide} />
    <g transform="translate(435 84) scale(.68)">{blossom}</g>
    <path d="M330 221h210M330 268h210" {...guide}/>
  </>,
  artMeadow: () => <>
    <path d="M0 302Q137 235 292 287T580 260M274 72q12 46 1 111q-18-41-1-111ZM274 75l-21-28M276 75l23-28M268 105C90-75 65 149 180 135C82 230 239 259 270 143"/>
    <g transform="translate(465 285) scale(.75)">{blossom}</g>
  </>,
  artSnow: () => <>
    <path d="M0 310Q83 265 177 309M346 313Q485 270 580 308" />
    <ellipse cx={261} cy={265} rx={99} ry={86}/><circle cx={261} cy={130} r={64} {...paper}/><path d="M175 81h172M209 81l9-56h85l10 56" />
    {radial(6,460,80,<path d="M0 0V-40M-10-26L0-16L10-26"/>)}
  </>,
  artFireworks: () => [[152,154,1],[390,99,.6],[406,260,.83]].map(([x,y,z])=><g key={x} transform={`translate(${x} ${y}) scale(${z})`}>
    <circle r={6}/>{radial(12,0,0,<path d="M0-20V-112" {...guide}/>)}</g>),
  artRug: () => <>
    <rect x={40} y={32} width={500} height={316} />
    {repeat(22, i => <path d={`M18 ${43+14*i}h22m500 0h22`}/>)}
    <path d="M40 111H540M40 190H540M40 269H540M40 72q18-38 36 0t36 0t36 0M40 170l26-39 26 39 26-39 26 39" />
  </>,
  artNight: () => <>
    <g transform="translate(0 360)">{skyline}</g>
    <path d="M298 360V247h42v35h66v-94h80v104h51v-51h43M87 29l13 35 38 1-30 22 10 37-31-22-32 22 11-37-31-22 38-1Z" />
  </>,
  artBareTree: () => <>
    <g transform="translate(290 330) scale(1.69)">{tree}</g>
    <path d="M40 354Q295 305 540 354" {...guide} />
  </>,
  artWindowCat: () => <>
    <path d="M22 339H558V361H22ZM44 339V27H536V339M290 27V130M44 161H285M371 160L367 87L415 119Q437 107 467 120L504 95L501 174Q492 227 428 230"/>
    <path d="M371 160Q220 153 170 339M428 230Q453 284 424 339" {...guide}/>
  </>,
  artWeb: () => <>
    {radial(10,290,188,<path d="M0 0V-177M0-46Q16-33 27-37"/>)}
    <path d="M0 8L122 133M458 133L580 13M0 375L122 243M458 243L580 375" />
  </>,
  artGallery2: () => <>
    {repeat(2,i=><g transform={`translate(${i*336+12} 53)`}><rect width={220} height={259}/><rect x={12} y={12} width={196} height={235} {...guide}/></g>)}
    <circle cx={290} cy={180} r={47} {...guide}/>
  </>,
  artWinterPrint: () => <>
    {radial(6,77,65,<path d="M0 0v-46M-10-35l10 11 10-11"/>)}
    <path d="M83 358Q595 270 301 174Q177 126 440 33M273 368Q667 249 390 158Q269 108 495 44" {...guide}/>
  </>,
  artPictureCover: () => <>
    <rect x={142} y={10} width={296} height={360} rx={4}/><path d="M159 10v360M182 87h234" {...guide}/>
    <path d="M198 310v-52l-26 4 22-47h-15l22-54 20 54h-13l23 47-26-4v52M160 335Q222 294 285 319T438 308"/>
  </>,
  artVillage: () => <>
    <path d="M0 242Q149 147 286 210T580 179M0 307Q149 212 286 275T580 244"/>
    <path d="M0 274Q149 179 286 242T580 211" {...guide} />
    <path d="M69 87H165V154H69Z" {...guide}/>
  </>,
  artBouquet: () => <>
    <path d="M215 336L141 100M192 334L272 68M210 339l5-254M227 330L105 177M177 330L304 152M204 275C90 183 129 338 204 275C298 170 321 336 204 275Z"/>
    <g transform="translate(121 88)">{blossom}</g>
    <rect x={342} y={169} width={208} height={152} rx={13} {...guide}/>
  </>,
  artPencilCup: () => <>
    <rect x={14} y={103} width={305} height={176} />
    <ellipse cx={449} cy={84} rx={99} ry={25}/>
    <path d="M350 84l24 215q75 44 150 0l24-215" />
    <path d="M357 139q90 48 184 0M371 272q77 46 156 0" {...guide}/>
  </>,
  artClayAnimal: () => <>
    <ellipse cx={278} cy={199} rx={144} ry={85} {...guide}/>
    <circle cx={428} cy={135} r={65} {...guide}/><path d="M54 328H530" />
  </>,
  artMittens: () => repeat(2,i=><g transform={i?'translate(580 0) scale(-1 1)':undefined}>
    <path d="M79 294Q32 217 43 105C51 7 187 6 193 116L194 175C256 83 293 173 228 231L190 294V342H79ZM79 294H190M44 133H193M44 197H193"/>
  </g>),
  artStreet: () => <>
    <path d="M0 311L580 250M0 364L580 303"/>
    <path d="M38 307V159L105 99L173 159V292M452 263V87H539V253" {...guide}/>
  </>,
  artForest: () => <>
    <path d="M0 306Q110 272 315 319T580 310"/>
    {repeat(3,i=><g transform={`translate(${125+i*163} ${i===1?174:210})`}>
      <path d="M-8 103V25H8V103M-8 10L-49-29M10 3L39-24"/>
      <path {...paper} d="M0 50C-109 60-111-26-74-42C-79-146 59-153 62-68C126-46 107 65 0 50Z"/>
    </g>)}
  </>,
  artRainbow: () => <>
    {repeat(7,i=><path d={`M${28+i*19} 264A${262-i*19} ${240-i*19} 0 0 1 ${552-i*19} 264`}/>)}
    <g transform="translate(229 296)">{apple}</g>
    <circle cx={365} cy={300} r={55}/>
  </>,
  artAquarium: () => <>
    <path d="M0 35Q60 7 120 35T240 35T360 35T480 35T580 35M0 348Q85 289 235 337T580 309" />
    {repeat(2,i=><g transform={i?'translate(531 252) scale(-.81 .81)':'translate(40 126)'}>
      <path d="M0 0Q96-106 194 0Q96 104 0 0ZM194 0l59-49q-17 51 0 98Z"/>
    </g>)}
  </>,
  artHedgehog: () => <>
    <path d="M102 295Q20 83 276 65Q444 53 463 200L546 255Q464 317 404 307H102ZM463 200Q309 144 350 307" />
    <circle cx={437} cy={232} r={7} fill={INK}/><circle cx={545} cy={255} r={8} fill={INK}/>
    <g transform="translate(112 322) rotate(78) scale(.9)">{leaf}</g>
  </>,
  artShield: () => <>
    <path d="M107 47Q225 69 290 18Q355 69 473 47V160Q473 285 290 363Q107 285 107 160Z"/>
    <path d="M290 18V363M110 181H470" {...guide}/>
  </>,
  artBark: () => <>
    <path d="M22 350Q94 191 53 22M262 355Q212 160 259 22M85 242l20-72-2-42 12-31M118 188l21-32-5-60"/>
    <g transform="translate(416 169) rotate(17) scale(2.35)" {...guide}>{leaf}</g>
  </>,
  artClock: () => <>
    <circle cx={290} cy={190} r={172}/><circle cx={290} cy={190} r={135}/>
    {radial(12,290,190,<path d="M0-123v18"/>)}
    <circle cx={290} cy={190} r={5}/>
  </>,
  artGallery3: () => panels(3,1,()=> <path d="M5 291H188M27 344H166" {...guide}/>),
  artHouses: () => <>{pair}<g transform="translate(145 304) scale(1.6)">{house}
    <path d="M-39-100v-42h19v28"/></g>
    <path d="M309 304H558" {...guide}/></>,
  artRiverPoster: () => <>
    <path d="M37 329Q575 218 233 173Q48 110 456 99M279 344Q620 204 268 163Q105 117 456 99"/>
    <path d="M39 65H541" {...guide}/>
  </>,
  artOldBridge: () => <>
    <path d="M0 174Q86 117 168 207L140 380M580 178Q511 141 432 207L486 380"/>
    <path d="M113 179H471M166 210H433" {...guide}/>
  </>,
  artInvite: () => <>
    <path d="M26 23H554V357H26ZM26 219Q161 191 183 24M26 235Q145 251 114 357M554 219Q419 191 397 24M554 235Q435 251 466 357"/>
    <path d="M167 142H413M167 201H413M167 260H413" {...guide}/>
  </>,
  artPuppet: () => <>
    <ellipse cx={290} cy={119} rx={110} ry={97}/>
    <path d="M235 204L119 242L80 334L156 347L192 280M345 204L461 242L500 334L424 347L388 280M190 284L179 371H401L390 284"/>
  </>,
  artFort: () => <>
    <g transform="translate(114 294)">{tower}</g>
    <path d="M169 294H420V146M169 167H420M0 337Q160 290 580 341" {...guide}/>
  </>,
  artApron: () => <>
    <path d="M228 26Q290 87 352 26L393 158L481 331Q298 397 99 331L187 158ZM187 158H393M121 286Q290 348 459 286"/>
    <path d="M187 158L68 140M393 158L512 140"/>
  </>,
  artMosaicBird: () => <>
    <path d="M39 306L132 161Q185 64 378 125C419 7 533 54 508 125L558 147L492 160Q438 343 184 257Z"/>
    <path d="M152 215Q290 83 392 193Q331 285 152 215Z" {...guide}/>
    <circle cx={463} cy={106} r={7} />
  </>,
  artGreyAutumn: () => panels(2,1,()=> <g transform="translate(145 320) scale(1.3)">{tree}</g>),
  artFlowerPair: () => panels(3,1,()=> <g transform="translate(96 155) scale(1.37)">{blossom}<path d="M0 57V148"/></g>),
  artFog: () => hills,
  artComic4: () => panels(2,2),
  artEcoTown: () => <>
    <Grid x={10} y={10} cols={28} rows={18} cell={20} />
    <path d="M10 290H330V90H570M10 330H370V130H570"/>
    <path d="M50 50H210V210H50Z" {...guide}/>
  </>,
  artInitial: () => <>
    <rect x={53} y={12} width={474} height={356} rx={15}/>
    <rect x={93} y={52} width={394} height={276} {...guide}/>
    {repeat(4,i=><g transform={`translate(${i%2?501:79} ${i<2?38:342}) scale(.33)`}>{blossom}</g>)}
  </>,
  artAvenue: () => <>
    <path d="M0 85H580M19 380L290 85L561 380"/>
    <path d="M44 14L290 85L536 14M63 328V27M517 328V27" {...guide}/>
  </>,
  artStone: () => <>
    <path d="M0 117Q290 44 580 117V317H476A186 186 0 0 0 104 317H0ZM59 317A231 217 0 0 1 521 317"/>
    <path d="M289 100V131M193 120l18 29M388 121l-20 28M0 342H580" {...guide}/>
  </>,
  artHill: () => <>
    <path d="M0 142Q320-55 580 104M0 228Q252 247 580 118M0 345Q275 252 580 301"/>
    <g transform="translate(116 309) scale(.72)">{house}</g>
  </>,
  artGallery4: () => panels(2,1,()=> <><rect x={25} y={24} width={240} height={252}/><path d="M25 337H265" {...guide}/></>),
  artTower: () => <>
    {pair}<g transform="translate(145 324) scale(1.41)">{tower}<path d="M-32-130h24v40h-24Z"/></g>
    <path d="M320 323H550" {...guide}/>
  </>,
  artSign: () => <>
    <circle cx={192} cy={190} r={164} {...guide}/><rect x={387} y={125} width={170} height={130} rx={6}/>
  </>,
  artPostcard: () => <>
    <path {...guide} d="M0 190L115 52L190 136L272 88L380 188L525 76L580 159M0 214Q135 165 248 198Q386 252 580 191M250 196Q537 238 51 347M254 196Q597 284 324 365" />
    <path d="M15 170l17-19 18 17-15 18ZM35 146l18-22 20 16-19 22Z" />
  </>,
  artReflection: () => <>
    <path d="M0 190H580"/>
    <g transform="translate(0 190) scale(1 .82)">{skyline}</g>
    <path d="M0 192v54h50v47h57v-76M328 190Q436 65 544 190" {...guide}/>
  </>,
  artJump: () => panels(3,2,()=> <path d="M17 154H175" {...guide}/>),
  artRosette: () => <>
    <circle cx={290} cy={190} r={173}/><circle cx={290} cy={190} r={35}/>
    {radial(8,290,190,<path {...guide} d="M0-35V-172"/>)}
    <path d="M290 155Q210 104 290 17Q370 104 290 155Z"/>
  </>,
  artBook: () => <>
    <rect x={19} y={21} width={542} height={338} rx={4}/>
    <path d="M273 21V359M307 21V359M333 100H535M333 315H535M43 233H245M43 269H245" {...guide}/>
  </>,
  artRoom: () => <>
    <path d="M230 42H515V242H230ZM372 42V242M230 122H515M218 242H527V255H218ZM16 293H258L312 358H60ZM62 42V292" />
  </>,
  artGrapes: () => <>
    {repeat(5,r=>repeat(5-r,c=><circle cx={157+34*r+68*c} cy={108+r*55} r={34} {...paper}/>))}
    <path d="M292 74Q268 41 219 21M280 51Q365-12 430 44Q374 90 280 51"/>
  </>,
  artDream: () => <>
    <g transform="translate(413 269) scale(1.24)">{cloud}</g>
    <g transform="translate(114 150) scale(.76)">{cloud}</g>
    <path d="M75 334h54v-40h49v-40h49v-40h49" {...guide}/>
  </>,
  artAirMountains: () => <>
    <g {...guide}>{hills}</g><path d="M0 366Q141 259 257 333T580 318"/>
    <path d="M86 329V216L61 261H75L43 306H65L31 341H86"/>
  </>,
  artAdventure: () => panels(3,2,i=> i===1||i===4 ? <path {...guide} d="M47 27Q98 6 146 27Q176 61 98 64L75 85L76 63Q11 62 47 27Z"/> : null),
  artDancer: () => <>
    <circle cx={335} cy={57} r={32} {...guide}/>
    <path d="M323 86L279 213L231 294L257 354H293M311 119L194 88L126 24M311 119L405 137L501 115M279 213L407 246L490 193M142 355H381" {...guide}/>
  </>,
  artSeal: () => <>
    <circle cx={189} cy={190} r={170}/><circle cx={189} cy={190} r={127} {...guide}/>
    <circle cx={468} cy={190} r={87}/><path d="M378 190H557" {...guide}/>
  </>,
  artLetters: () => <>
    <path d="M20 135Q95 24 200 107T402 114Q471 42 560 84M20 182Q95 71 200 154T402 161Q471 89 560 131M26 314H554" {...guide}/>
  </>,
  artCentre: () => <>
    <Grid x={10} y={10} cols={28} rows={18} cell={20}/>
    <path d="M30 30H550V350H352M228 350H30ZM290 371V310m-14 16 14-16 14 16"/>
  </>,
  artMachine: () => <>
    {repeat(3,i=><g transform={`translate(${127+i*163} ${i===1?245:130})`}>
      <circle r={65} {...guide} /><circle r={14}/>
      {radial(8,0,0,<path d="M0-18V-46" {...guide}/>)}
    </g>)}
  </>,
  artFace: () => <>
    <path d="M153 148C150-27 430-27 427 148Q418 315 290 359Q162 315 153 148ZM290 18V359M120 183H460M175 265H405" {...guide}/>
  </>,
  artStreetDepth: () => <>
    <path d="M0 133H580M79 380L352 133L538 380"/>
    <path d="M9 18L352 133L578 61M46 31V365M531 78V325" {...guide}/>
    <circle cx={352} cy={133} r={4}/>
  </>,
  artGallery5: () => <>
    <path d="M24 33H556V344H363M222 344H24ZM290 368V316m-10 10 10-10 10 10"/>
    <path d="M63 77H517M66 101V299M514 101V299" {...guide}/>
  </>,
  artTwoPrints: () => panels(3,1,i=><>
    <path d="M19 46V23H42M151 356H174V333" />
    {i<2 && <g transform="translate(96 282) scale(1.1)" {...guide}>{tower}</g>}
  </>),
  artBrand: () => <>
    <rect x={23} y={15} width={253} height={350}/>
    <rect x={312} y={143} width={246} height={167} rx={8}/>
    <path d="M44 282H254M44 323H254M335 264H536" {...guide}/>
  </>,
  artCosmos: () => <>
    <circle cx={370} cy={145} r={104} {...guide}/>
    <circle cx={227} cy={212} r={145} {...guide}/>
    <ellipse cx={227} cy={212} rx={225} ry={45} transform="rotate(-22 227 212)" {...guide}/>
  </>,
  artRhythm: () => <>
    <path d="M20 189C160-62 170 421 292 190S459 327 559 166" {...guide}/>
    <path d="M20 189L32 215Q81 132 139 184M20 189Q79 103 151 205"/>
  </>,
  artWeave: () => <>
    <Grid x={20} y={10} cols={27} rows={18} cell={20}/>
    <path d="M20 270H560M100 50l60 60-60 60-60-60ZM100 90l20 20-20 20-20-20Z"/>
  </>,
  artStageMask: () => panels(2,1,()=> <path d="M27 78Q145 17 263 78Q282 291 145 341Q9 291 27 78ZM52 151Q85 125 121 154Q80 187 52 151ZM169 154Q205 125 238 151Q210 187 169 154Z"/>),
  artStage: () => <>
    <path d="M27 344V25H553V344ZM27 344L142 256H438L553 344M142 256V25M438 256V25"/>
    <path d="M68 313H511M107 283H473" {...guide}/>
  </>,
  artWater: () => <>
    <path {...guide} d="M0 145Q128 89 280 144T580 142M259 144Q409 163 216 203Q26 241 441 380M277 144Q454 171 324 204Q210 237 580 284"/>
    <path d="M63 174h74M94 186h53" {...guide}/>
  </>,
  artMill: () => <>
    <path d="M34 279V120L171 43L302 120V277ZM14 133L171 43L323 133M493 318Q238 271 14 342" />
    <circle cx={346} cy={219} r={100} {...paper}/><circle cx={346} cy={219} r={14}/>
    {radial(10,346,219,<path d="M0-14V-100"/>)}
  </>,
  artFruitPair: () => panels(2,1,()=> <g transform="translate(145 190) scale(1.65)">{apple}</g>),
  artIceFire: () => <>
    <path {...guide} d="M0 254L84 138L121 159L189 45L257 188L309 124L347 180Q413 119 400 47Q564 178 491 266M0 294Q135 244 275 299T580 253"/>
  </>,
  artWheel12: () => <>
    {radial(12,290,190,<path d="M0-55C-40-88-29-157 0-181C29-157 40-88 0-55Z"/>)}
    <circle cx={290} cy={190} r={55}/>
  </>,
  artSunset: () => panels(2,1,()=> <>
    <circle cx={145} cy={158} r={74}/>
    <g transform="translate(6 348) scale(.93 .75)">{skyline}</g>
  </>),
  artStillLife: () => <>
    <path d="M190 60H322L300 128C324 162 374 250 298 315H174C94 239 170 145 191 130ZM310 140C414 89 412 242 333 221M0 271H138M351 271H580"/>
    <g transform="translate(389 290)" {...paper}>{apple}</g>
    <path d="M64 53l55 55m-17 0h17V91" {...guide}/>
  </>,
  artNovel: () => <>
    {repeat(2,r=><g transform={r?'translate(580 380) scale(-1 -1)':undefined}>
      <rect x={5} y={6} width={248} height={178} rx={5}/>
      <rect x={264} y={6} width={147} height={178} rx={5}/>
      <rect x={422} y={6} width={153} height={178} rx={5}/>
    </g>)}
  </>,
  artBirdMobile: () => <>
    <path d="M290 25V140M61 62H519M76 63V184M504 63V184" {...guide}/>
    <path d="M289 157Q297 118 323 157L349 174L319 182Q314 237 286 279L308 343L243 327L268 271Q242 228 259 173Z"/>
    <path d="M262 186Q130 112 33 236Q183 185 261 248M316 194Q446 111 548 236Q419 196 304 251" {...guide}/>
  </>,
};

export function studioPage(id: ArtStudioId, sheet: SheetTexts['sheets'][ArtStudioId]) {
  const early = ART_STUDIO_GRADES[id][0] <= 2;
  return (
    <Page key={id} height={652}>
      <Task y={12} n={1}>{sheet.warmup}</Task>
      {repeat(3, i => <Cell x={3+i*201} y={34} w={192} h={70} r={10}/>)}
      <Task y={132} n={2}>{sheet.activity}</Task>
      <Cell x={3} y={155} w={594} h={398} r={10} />
      <g transform="translate(10 164)" fill="none" stroke={INK} strokeWidth={2.1} strokeLinecap="round" strokeLinejoin="round">
        {drawings[id]()}
      </g>
      <Task y={581} n={3}>{sheet.question}</Task>
      {early ? <Cell x={3} y={605} w={594} h={43} dash/> : <Rules x1={4} x2={596} y={618} gap={29} n={2}/>}
    </Page>
  );
}

export const studioSheets = Object.fromEntries(
  ART_STUDIO_IDS.map(id => [id, ({ ws }: { ws: SheetTexts }) => [studioPage(id, ws.sheets[id])]]),
) as Record<ArtStudioId, (ctx: { ws: SheetTexts }) => ReturnType<typeof studioPage>[]>;
