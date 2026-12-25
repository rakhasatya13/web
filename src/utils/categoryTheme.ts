import type { CategoryId } from '../types/store';

export interface CategoryAccent {
  id: CategoryId;
  iconBg: string;
  iconText: string;
  iconHoverBg: string;
  hoverBorder: string;
  softText: string;
  dot: string;
  tabActive: string;
  glowShadow: string;
}

export const CATEGORY_ACCENTS: Record<CategoryId, CategoryAccent> = {
  hp: {
    id: 'hp',
    iconBg: 'bg-amber-100 dark:bg-[#FFC82C]/15',
    iconText: 'text-amber-700 dark:text-[#FFC82C]',
    iconHoverBg: 'group-hover:bg-[#FFC82C] group-hover:text-[#1E0533]',
    hoverBorder: 'hover:border-[#FFC82C]/65 dark:hover:border-[#FFC82C]/65',
    softText: 'text-amber-700 dark:text-[#FFC82C]',
    dot: 'bg-[#FFC82C]',
    tabActive: 'bg-[#FFC82C] text-[#1E0533] font-semibold shadow-[0_6px_18px_rgba(255,200,44,0.3)]',
    glowShadow: 'hover:shadow-[0_14px_30px_rgba(255,200,44,0.16)]',
  },
  laptop: {
    id: 'laptop',
    iconBg: 'bg-purple-100 dark:bg-purple-500/20',
    iconText: 'text-purple-700 dark:text-purple-300',
    iconHoverBg: 'group-hover:bg-purple-500 group-hover:text-white',
    hoverBorder: 'hover:border-purple-400/65 dark:hover:border-purple-400/60',
    softText: 'text-purple-700 dark:text-purple-300',
    dot: 'bg-purple-400',
    tabActive: 'bg-purple-600 text-white shadow-[0_6px_18px_rgba(147,51,234,0.32)]',
    glowShadow: 'hover:shadow-[0_14px_30px_rgba(168,85,247,0.18)]',
  },
  tablet: {
    id: 'tablet',
    iconBg: 'bg-cyan-100 dark:bg-cyan-500/18',
    iconText: 'text-cyan-700 dark:text-cyan-300',
    iconHoverBg: 'group-hover:bg-cyan-500 group-hover:text-[#160325]',
    hoverBorder: 'hover:border-cyan-400/65 dark:hover:border-cyan-400/60',
    softText: 'text-cyan-700 dark:text-cyan-300',
    dot: 'bg-cyan-400',
    tabActive: 'bg-cyan-500 text-[#160325] font-semibold shadow-[0_6px_18px_rgba(6,182,212,0.28)]',
    glowShadow: 'hover:shadow-[0_14px_30px_rgba(34,211,238,0.16)]',
  },
  smartwatch: {
    id: 'smartwatch',
    iconBg: 'bg-fuchsia-100 dark:bg-fuchsia-500/18',
    iconText: 'text-fuchsia-700 dark:text-fuchsia-300',
    iconHoverBg: 'group-hover:bg-fuchsia-500 group-hover:text-white',
    hoverBorder: 'hover:border-fuchsia-400/65 dark:hover:border-fuchsia-400/60',
    softText: 'text-fuchsia-700 dark:text-fuchsia-300',
    dot: 'bg-fuchsia-400',
    tabActive: 'bg-fuchsia-600 text-white shadow-[0_6px_18px_rgba(192,38,211,0.3)]',
    glowShadow: 'hover:shadow-[0_14px_30px_rgba(217,70,239,0.18)]',
  },
  audio: {
    id: 'audio',
    iconBg: 'bg-rose-100 dark:bg-rose-500/18',
    iconText: 'text-rose-700 dark:text-rose-300',
    iconHoverBg: 'group-hover:bg-rose-500 group-hover:text-white',
    hoverBorder: 'hover:border-rose-400/65 dark:hover:border-rose-400/60',
    softText: 'text-rose-700 dark:text-rose-300',
    dot: 'bg-rose-400',
    tabActive: 'bg-rose-600 text-white shadow-[0_6px_18px_rgba(225,29,72,0.3)]',
    glowShadow: 'hover:shadow-[0_14px_30px_rgba(244,63,94,0.18)]',
  },
  gaming: {
    id: 'gaming',
    iconBg: 'bg-emerald-100 dark:bg-emerald-500/18',
    iconText: 'text-emerald-700 dark:text-emerald-300',
    iconHoverBg: 'group-hover:bg-emerald-500 group-hover:text-[#160325]',
    hoverBorder: 'hover:border-emerald-400/65 dark:hover:border-emerald-400/60',
    softText: 'text-emerald-700 dark:text-emerald-300',
    dot: 'bg-emerald-400',
    tabActive: 'bg-emerald-500 text-[#160325] font-semibold shadow-[0_6px_18px_rgba(16,185,129,0.28)]',
    glowShadow: 'hover:shadow-[0_14px_30px_rgba(16,185,129,0.18)]',
  },
};
