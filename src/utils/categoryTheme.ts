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
    iconBg: 'bg-orange-50 dark:bg-orange-500/15',
    iconText: 'text-[#EA580C] dark:text-[#FF9549]',
    iconHoverBg: 'group-hover:bg-[#FF7A1A] group-hover:text-white',
    hoverBorder: 'hover:border-[#FF7A1A]/55 dark:hover:border-[#FF7A1A]/60',
    softText: 'text-[#D95B00] dark:text-[#FF9549]',
    dot: 'bg-[#FF7A1A]',
    tabActive: 'bg-[#FF7A1A] text-white shadow-[0_6px_18px_rgba(255,122,26,0.28)]',
    glowShadow: 'hover:shadow-[0_14px_30px_rgba(255,122,26,0.14)]',
  },
  laptop: {
    id: 'laptop',
    iconBg: 'bg-blue-50 dark:bg-blue-500/15',
    iconText: 'text-blue-600 dark:text-blue-400',
    iconHoverBg: 'group-hover:bg-blue-600 group-hover:text-white',
    hoverBorder: 'hover:border-blue-500/50 dark:hover:border-blue-400/55',
    softText: 'text-blue-600 dark:text-blue-400',
    dot: 'bg-blue-500',
    tabActive: 'bg-blue-600 text-white shadow-[0_6px_18px_rgba(37,99,235,0.28)]',
    glowShadow: 'hover:shadow-[0_14px_30px_rgba(37,99,235,0.14)]',
  },
  tablet: {
    id: 'tablet',
    iconBg: 'bg-teal-50 dark:bg-teal-500/15',
    iconText: 'text-teal-600 dark:text-teal-400',
    iconHoverBg: 'group-hover:bg-teal-600 group-hover:text-white',
    hoverBorder: 'hover:border-teal-500/50 dark:hover:border-teal-400/55',
    softText: 'text-teal-600 dark:text-teal-400',
    dot: 'bg-teal-500',
    tabActive: 'bg-teal-600 text-white shadow-[0_6px_18px_rgba(13,148,136,0.28)]',
    glowShadow: 'hover:shadow-[0_14px_30px_rgba(13,148,136,0.14)]',
  },
  smartwatch: {
    id: 'smartwatch',
    iconBg: 'bg-indigo-50 dark:bg-indigo-500/15',
    iconText: 'text-indigo-600 dark:text-indigo-400',
    iconHoverBg: 'group-hover:bg-indigo-600 group-hover:text-white',
    hoverBorder: 'hover:border-indigo-500/50 dark:hover:border-indigo-400/55',
    softText: 'text-indigo-600 dark:text-indigo-400',
    dot: 'bg-indigo-500',
    tabActive: 'bg-indigo-600 text-white shadow-[0_6px_18px_rgba(79,70,229,0.28)]',
    glowShadow: 'hover:shadow-[0_14px_30px_rgba(79,70,229,0.14)]',
  },
  audio: {
    id: 'audio',
    iconBg: 'bg-rose-50 dark:bg-rose-500/15',
    iconText: 'text-rose-600 dark:text-rose-400',
    iconHoverBg: 'group-hover:bg-rose-600 group-hover:text-white',
    hoverBorder: 'hover:border-rose-500/50 dark:hover:border-rose-400/55',
    softText: 'text-rose-600 dark:text-rose-400',
    dot: 'bg-rose-500',
    tabActive: 'bg-rose-600 text-white shadow-[0_6px_18px_rgba(225,29,72,0.28)]',
    glowShadow: 'hover:shadow-[0_14px_30px_rgba(225,29,72,0.14)]',
  },
  gaming: {
    id: 'gaming',
    iconBg: 'bg-emerald-50 dark:bg-emerald-500/15',
    iconText: 'text-emerald-600 dark:text-emerald-400',
    iconHoverBg: 'group-hover:bg-emerald-600 group-hover:text-white',
    hoverBorder: 'hover:border-emerald-500/50 dark:hover:border-emerald-400/55',
    softText: 'text-emerald-600 dark:text-emerald-400',
    dot: 'bg-emerald-500',
    tabActive: 'bg-emerald-600 text-white shadow-[0_6px_18px_rgba(5,150,105,0.28)]',
    glowShadow: 'hover:shadow-[0_14px_30px_rgba(5,150,105,0.14)]',
  },
};
