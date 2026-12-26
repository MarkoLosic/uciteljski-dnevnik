// Staze, figure i lavirinti koje dijele igra i njen radni list.
// Odvojeno od igara jer vite.config.ts iscrtava listove u Node-u (lastmod), a igre povlače kod samo za browser.
import { toyHex } from './shared';

export const PATHS = [
  'M40 130 C 100 30, 160 30, 200 130 S 300 230, 360 130',
  'M40 200 L 105 70 L 170 200 L 235 70 L 300 200 L 360 80',
  'M40 210 C 40 60, 210 50, 200 150 C 195 215, 115 205, 130 145 C 145 85, 300 50, 360 120',
];

// Svaki oblik je zatvoren poligon; tačke se spajaju redom 1 → N, pa nazad na 1.
export const FIGURES: { points: [number, number][]; color: string }[] = [
  { points: [[200, 30], [320, 150], [200, 270], [80, 150]], color: toyHex.orange },
  { points: [[200, 35], [325, 135], [325, 265], [75, 265], [75, 135]], color: toyHex.red },
  { points: [[55, 150], [150, 70], [265, 120], [345, 55], [345, 245], [265, 180], [150, 230]], color: toyHex.blue },
];

// S = zec, E = šargarepa, # = živa ograda, . = staza
export const MAZES = [
  ['S...#', '###.#', '#...#', '#.###', '#...E'],
  ['S.#...', '.##.#.', '....#.', '#.###.', '#.....', '###.#E'],
  ['S.....#', '#####.#', '...#..#', '.#.#.##', '.#.....', '.#####E'],
];
