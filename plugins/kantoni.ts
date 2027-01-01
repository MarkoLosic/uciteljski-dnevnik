// Razred se odnosi na temu časa u navedenom izdanju, ne na adresu u opštoj zbirci.
// Brojevi su stabilni ID-evi priprema. Redovi su razredi od prvog do petog.
import type { Priprema } from './pripremeStranice';

type Raspored = [number[], number[], number[], number[], number[]];
interface Predmet {
  dokument: string;
  stranice?: number[];
  poRazredu?: string[];
  razredi: Raspored;
}
interface Program {
  naziv: string;
  predmeti: Record<string, Predmet>;
}

const mat = 'Matematika';
const jezik = 'Maternji jezik i književnost';
const okolina = 'Moja okolina / Priroda i društvo';
const likovno = 'Likovna kultura';
const muzicko = 'Muzička kultura';
const tjelesno = 'Tjelesni i zdravstveni odgoj';
const ks = 'https://mo.ks.gov.ba/sites/mo.ks.gov.ba/files/';
const tk = 'https://cms.pztz.ba/userfiles/pztz/files/OsnovniOdgojObrazovanje/Dokumenti_OO/Kurikulum/KurikulumOsnovneSkole-TK-2024.pdf';
const zdk = 'https://pedzavodzenica.ba/wp-content/uploads/2025/08/Nastavni_plan_i_okvirni_program_za_osnovnu_skolu-10072025.pdf';
const sbk = 'https://kurikulum.mozks-ksb.ba/sites/default/files/';

const brojevi10 = [120, 122, 124, 126, 128, 130, 136, 140, 142, 144, 146, 148, 150];
const prvi = [94, 96, 98, 100, 102, 108, 114, 116, 118, ...brojevi10, 132, 134, 138, 152, 154, 156, 158];
const desetice = [162, 388, 390, 392, 396];
const bezPrelaza = [398, 400, 402, 404, 406];
const saPrelazom = [408, 410, 412, 414, 416, 418, 420, 422];
const tablica = [430, 432, 434, 436, 438, 440, 442, 444, 446, 448, 450, 452, 454];
const hiljada = [676, 678, 680, 682, 684, 688, 690, 692, 694, 696, 698, 700, 702, 704, 706];
const mnozenje = [712, 714, 716, 718, 720, 722, 724, 726, 728, 730, 732];
const veliki = [962, 964, 966, 968, 970, 972, 974, 976, 978, 980, 982, 984, 988, 992, 994, 1004, 1006];

const matematikaKS: Raspored = [
  prvi, [...desetice, ...bezPrelaza, 160, 426],
  [394, ...saPrelazom, ...tablica, 456, 424, 428],
  [...hiljada, 686, 710, ...mnozenje, 734, 738, 742, 744],
  [...veliki, 996, 1010, 1020, 1022, 1024, 1026],
];
const matematikaZDK: Raspored = [
  prvi, [...desetice, 398, 400, 426],
  [394, 402, 404, 406, ...saPrelazom, ...tablica, 456, 676, 424, 428],
  [...hiljada.slice(1), 686, 710, ...mnozenje, 734, 738, 742, 744],
  [...veliki, 1010, 1020, 1022, 1024, 1026],
];
const hrvatski: Raspored = [
  [94, 96, 98, 100, 102, 108, ...brojevi10],
  [132, 134, 138, 152, 154, 156, 158, 162],
  [388, 390, 392, 396, ...bezPrelaza, ...saPrelazom, ...tablica],
  [...hiljada, 686, 710, ...mnozenje, 738, 742],
  [...veliki, 1020, 1022, 1024],
];
const drugoPismo = [582, 584, 586, 588, 590, 592, 594, 596, 598, 602, 604];
const stampanaSlova = Array.from({ length: 30 }, (_, i) => 14 + 2 * i);
const pisanaSlova = Array.from({ length: 30 }, (_, i) => 286 + 2 * i);
const jezikKS: Raspored = [
  [2, 4, 6, 8, 10, 12, ...stampanaSlova, 74, 76, 88],
  [...pisanaSlova, 346, 348, 352, 374, 376, 378, 380],
  [358, 360, 606, 608, 610, 616, 630, 662, 664, 666],
  [...drugoPismo, 870, 874, 880, 900, 922, 938, 940, 942, 952],
  [1182, 1184, 1186, 1190, 1224, 1234],
];
const okolinaKS: Raspored = [
  [166, 168, 170, 172, 176, 182, 188, 190, 192, 196, 204],
  [462, 464, 466, 468, 476, 478, 480, 484, 486, 488, 496, 498, 500],
  [750, 752, 760, 762, 764, 772, 780, 782, 790],
  [756, 758, 1034, 1048, 1070, 1076], [],
];
const likovna: Raspored = [
  [214, 218, 220, 222, 224, 226, 234, 236], [510, 512, 522, 524, 528],
  [798, 802, 808, 812, 818], [1082, 1090, 1096, 1100, 1102], [1368, 1374, 1376, 1384, 1386],
];
const muzika: Raspored = [
  [238, 240, 242, 244, 248, 252, 254, 256], [534, 536, 540, 544, 546, 548, 550, 552],
  [828, 830, 834, 836, 838, 840, 842], [1112, 1114, 1118, 1124], [1394, 1396, 1400, 1410],
];
const pokret: Raspored = [
  [264, 266, 280], [558, 560, 572, 574, 578], [852, 856, 860, 862, 868],
  [1130, 1132, 1134, 1136, 1146, 1148], [1420, 1428, 1430],
];

const jezikHR: Raspored = [
  [2, 4, 6, 8, 10, 12, ...stampanaSlova, 88], [...pisanaSlova, 346, 348, 378],
  [606, 608, 610, 616, 662], [870, 874, 884, 940, 952], [1190, 1224, 1234],
];
const okolinaHR: Raspored = [
  [166, 170, 172, 176, 188, 190, 192, 196, 204], [462, 464, 466, 480, 484, 488, 498, 500],
  [750, 760, 762, 772, 782, 790], [756, 758, 1070], [1034, 1048, 1346],
];
const muzikaHR: Raspored = [
  [238, 242, 248, 252, 254], [536, 540, 544, 546, 548, 550],
  [828, 830, 834, 836, 840], [1114, 1124], [1394, 1398],
];
const zzo = 'https://kurikulum-zzoo.ba/sites/default/files/2023-08/';
const bpk = 'https://pzbpkgorazde.ba/npp/osnovno-obrazovanje/';
const izdanjaBPK = ['npp-I-RAZRED', 'NPP-II-razred', 'NPP-III-razred', 'NPP-IV-razred', 'NPP-V-razred']
  .map(ime => 'https://pzbpkgorazde.ba/wp-content/uploads/2022/09/' + ime + '.pdf');
const predmetBPK = (stranice: number[], razredi: Raspored): Predmet =>
  ({ dokument: bpk, poRazredu: izdanjaBPK, stranice, razredi });

const programi: Record<string, Program> = {
  KS: {
    naziv: 'Kanton Sarajevo',
    predmeti: {
      [mat]: { dokument: ks + '2025-09/Matematika.pdf', stranice: [8, 12, 15, 18, 23], razredi: matematikaKS },
      [jezik]: { dokument: ks + '2024-08/Bosanski%20jezik%20i%20knjizevnost%2C%20Hrvatski%20jezik%20i%20knjizevnost%20i%20Srpski%20jezik%20i%20knjizevnost.pdf', stranice: [8, 14, 21, 29, 37], razredi: jezikKS },
      [okolina]: { dokument: ks + '2024-08/Moja%20okolina.pdf', stranice: [5, 10, 16, 22], razredi: okolinaKS },
      [likovno]: { dokument: ks + '2024-08/LIKOVNA%20KULTURA.pdf', stranice: [8, 12, 16, 20, 24], razredi: likovna },
      [muzicko]: { dokument: ks + '2024-08/Muzicka-Glazebena%20kultura.pdf', stranice: [6, 10, 15, 20, 24], razredi: muzika },
      [tjelesno]: { dokument: ks + '2025-11/TiZO%20Sport%20predmetni%20kurikulum_0.pdf', stranice: [7, 14, 20, 26, 32], razredi: pokret },
    },
  },
  TK: {
    naziv: 'Tuzlanski kanton · 2024.',
    predmeti: {
      [mat]: { dokument: tk, stranice: [454, 460, 466, 472, 478], razredi: [
        prvi, [...desetice, 104, 106, 110, 112, 426, 458],
        [...bezPrelaza, ...saPrelazom, 394, 424, 738, ...tablica, 456, 676],
        [...hiljada.slice(1), ...mnozenje, 740, 742, 744],
        [...veliki, 996, 1020, 1022, 1024],
      ] },
      [jezik]: { dokument: tk, stranice: [79, 84, 90, 105, 113], razredi: [
        jezikKS[0], jezikKS[1], [358, 360, 606, 608, 610, 616, 630, 662], [...drugoPismo, 870, 874, 884, 940, 942], [902, 1190, 1224],
      ] },
      [okolina]: { dokument: tk, stranice: [531, 535, 540, 556, 569], razredi: [
        [182, 188, 190, 192, 204], [476, 478, 480, 484, 486, 496, 498, 500],
        [764, 772, 774, 776], [1066, 1070, 1076], [1340, 1342, 1344, 1346],
      ] },
      [likovno]: { dokument: tk, stranice: [765, 767, 769, 773, 776], razredi: [
        likovna[0], [510, 512, 522, 528], [798, 802, 808], [1082, 1090, 1096], [1368, 1374, 1386],
      ] },
      [muzicko]: { dokument: tk, stranice: [796, 798, 801, 807, 810], razredi: muzikaHR },
      [tjelesno]: { dokument: tk, stranice: [910, 913, 917, 924, 928], razredi: pokret },
    },
  },
  ZDK: {
    naziv: 'Zeničko-dobojski kanton · 2025.',
    predmeti: {
      [mat]: { dokument: zdk, stranice: [798, 807, 814, 822, 831], razredi: matematikaZDK },
      [jezik]: { dokument: zdk, stranice: [15, 30, 46, 64, 82], razredi: jezikKS },
      [okolina]: { dokument: zdk, stranice: [636, 646, 656, 669, 883], razredi: [
        okolinaKS[0], okolinaKS[1], okolinaKS[2], [756, 758, 1070, 1076], [1340, 1342, 1344, 1346],
      ] },
      [likovno]: { dokument: zdk, stranice: [1121, 1126, 1131, 1136, 1142], razredi: likovna },
      [muzicko]: { dokument: zdk, stranice: [1186, 1194, 1203, 1212, 1222], razredi: muzika },
      [tjelesno]: { dokument: zdk, stranice: [1300, 1307, 1315, 1321, 1327], razredi: pokret },
    },
  },
  BPK: {
    naziv: 'Bosansko-podrinjski kanton Goražde · NPP po razredima',
    predmeti: {
      [mat]: predmetBPK([13, 19, 23, 41, 35], [
        prvi, [...desetice, 426], [...bezPrelaza, ...saPrelazom, 394, 424, ...tablica, 456],
        [...hiljada, ...mnozenje, 740, 742], [...veliki, 1020, 1022, 1024],
      ]),
      [jezik]: predmetBPK([7, 4, 4, 4, 5], [
        jezikKS[0], jezikKS[1], [358, 360, 606, 608, 610, 616, 662], [...drugoPismo, 870, 874, 884, 940], [902, 1190, 1224],
      ]),
      [okolina]: predmetBPK([19, 27, 32, 33, 45], [
        okolinaKS[0], okolinaKS[1], [750, 752, 760, 762, 764, 780, 790], [756, 758, 1070], [1340, 1342, 1344, 1346],
      ]),
      [likovno]: predmetBPK([38, 44, 51, 58, 74], likovna),
      [muzicko]: predmetBPK([27, 35, 42, 50, 85], muzikaHR),
      [tjelesno]: predmetBPK([42, 50, 61, 66, 93], pokret),
    },
  },
  SBK: {
    naziv: 'Srednjobosanski kanton · bosanski',
    predmeti: {
      [jezik]: { dokument: sbk + '2025-07/Kurikulum%20Bosanski%20jezik%20i%20knji%C5%BEevnost_0.pdf', stranice: [12, 31, 52, 76, 100], razredi: jezikKS },
      [okolina]: { dokument: sbk + '2025-07/KURIKULUM%20MOJA%20OKOLINA.pdf', stranice: [11, 21, 31, 44], razredi: okolinaKS },
      [likovno]: { dokument: sbk + '2025-07/Kurikulum%20-%20likovna%20kultura_1.pdf', stranice: [11, 16, 21, 26, 32], razredi: likovna },
      [muzicko]: { dokument: sbk + '2025-07/Kurikulum%20Muzi%C4%8Dka%20kultura.pdf', stranice: [11, 20, 29, 38, 48], razredi: muzika },
      [tjelesno]: { dokument: sbk + '2026-08/TJELESNI%20I%20ZDR%20ODGOJ.pdf', stranice: [13, 20, 29, 36, 42], razredi: pokret },
      [mat]: { dokument: sbk + '2026-08/MATEMATIKA.pdf', stranice: [12, 20, 27, 35, 44], razredi: matematikaZDK },
    },
  },
  KSB: {
    naziv: 'Kanton Središnja Bosna · hrvatski',
    predmeti: {
      [jezik]: { dokument: sbk + '2025-08/PREDMETNI%20KURIKULUM%20-%20hrvatski%20jezik.pdf', stranice: [10, 18, 26, 34, 41], razredi: jezikHR },
      [okolina]: { dokument: sbk + '2025-07/PREDMETNI%20KURIKULUM%20Priroda%20i%20dru%C5%A1tvo.pdf', stranice: [11, 16, 21, 28, 35], razredi: okolinaHR },
      [likovno]: { dokument: sbk + '2025-07/PREDMETNI%20KURIKULUM%20Likovna%20kultura-umjetnost.pdf', stranice: [9, 14, 19, 24, 29], razredi: likovna },
      [muzicko]: { dokument: sbk + '2025-08/PREDMETNI%20KURIKULUM%20Glazbena%20kultura-umjetnost%20.pdf', stranice: [9, 12, 15, 18, 21], razredi: muzikaHR },
      [tjelesno]: { dokument: sbk + '2025-07/PREDMETNI%20KURIKULUM%20Tjelesna%20i%20zdravstvena%20kultura.pdf', stranice: [13, 18, 23, 26, 29], razredi: pokret },
      [mat]: { dokument: sbk + '2025-07/PREDMETNI%20KURIKULUM%20Matematika%20_0.pdf', stranice: [9, 12, 16, 21, 26], razredi: hrvatski },
    },
  },
  ZZOO: {
    naziv: 'Kurikul na hrvatskom · ZZOO',
    predmeti: {
      [jezik]: { dokument: zzo + 'Hrvatski%20jezik.pdf', razredi: jezikHR },
      [okolina]: { dokument: zzo + 'Priroda%20i%20dru%C5%A1tvo.pdf', razredi: okolinaHR },
      [likovno]: { dokument: zzo + 'LIKOVNA%20KULTURA%20UMJETNOST.pdf', razredi: likovna },
      [muzicko]: { dokument: zzo + 'GLAZBENA%20KULTURA%20UMJETNOST.pdf', razredi: muzikaHR },
      [tjelesno]: { dokument: zzo + 'TJELESNA%20I%20ZDRAVSTVENA%20KULTURA.pdf', razredi: pokret },
      [mat]: { dokument: 'https://kurikulum-zzoo.ba/hr/matematika/pk4/matematika-ishodi-ucenja', razredi: hrvatski },
    },
  },
};

export const izborProgramaFBiH = Object.entries(programi).map(([kod, p]): [string, string] => [kod, p.naziv]);

export function kantonalniProgrami(jedinice: Priprema[]) {
  const baza = new Map(jedinice.map(j => [j.id, j]));
  return Object.fromEntries(Object.entries(programi).map(([kod, { naziv, predmeti }]) => {
    const raspored: Record<number, string> = {};
    const izvori = [];
    for (const [predmet, { dokument, stranice, razredi, poRazredu }] of Object.entries(predmeti)) {
      izvori.push({ predmet, dokument, stranice, poRazredu, razredi: razredi.map(ids => ids.length) });
      razredi.forEach((ids, i) => {
        for (const id of ids) {
          const j = baza.get(id);
          if (!j?.sistem.includes('FBiH') || j.predmet !== predmet || raspored[id] || (stranice && !stranice[i])) {
            throw new Error(`Neispravna ili ponovljena veza programa ${kod}, ${predmet}, #${id}`);
          }
          raspored[id] = String(i + 1);
        }
      });
    }
    return [kod, { naziv, izvori, raspored }];
  }));
}
