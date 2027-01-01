import { BookOpen, Brush, Calculator, Clock, GraduationCap, Languages, Leaf, Monitor, Music, Palette, PenLine, Puzzle, Spline, type LucideIcon } from 'lucide-react';
import type { WorksheetGroup } from '../games/ids';

export const GROUP_ICONS: Record<WorksheetGroup, LucideIcon> = {
  books: BookOpen,
  tests: GraduationCap,
  coloring: Palette,
  writing: PenLine,
  motor: Spline,
  math: Calculator,
  logic: Puzzle,
  time: Clock,
  language: Languages,
  art: Brush,
  music: Music,
  world: Leaf,
  digital: Monitor,
};
