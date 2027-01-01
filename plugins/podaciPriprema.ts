// Podaci za biblioteku priprema (/pripreme), iz istog pripreme/podaci.js:
// - spisak.js: sve što treba karticama, filterima i pretrazi, za sve pripreme;
// - podaci/<slug>.json: ostatak jedne pripreme (tok časa…), koji app.js preuzima tek kad se ona otvori.
// Cijeli podaci.js (5 MB) učitava samo admin.html.
import { kantonalniProgrami } from './kantoni';
import type { Priprema } from './pripremeStranice';

const POLJA_SPISKA: readonly string[] = ['id', 'slug', 'stariSlug', 'sistem', 'razred', 'predmet', 'cjelina', 'naziv', 'tipCasa', 'cilj', 'ishodi'];

const izdvoji = (j: Priprema, uSpisku: boolean) =>
  Object.fromEntries(Object.entries(j).filter(([polje]) => POLJA_SPISKA.includes(polje) === uSpisku));

export const spisakSkripta = (jedinice: Priprema[]): string =>
  `// Pravi ga plugins/podaciPriprema.ts\nconst nastavneJedinice=${JSON.stringify(jedinice.map((j) => izdvoji(j, true)))};\nwindow.ProgramiFBiH=${JSON.stringify(kantonalniProgrami(jedinice))};\n`;

export const detaljiPutanja = (slug: string) => `/pripreme/podaci/${slug}.json`;
export const detaljiPripreme = (j: Priprema): string => JSON.stringify(izdvoji(j, false));
