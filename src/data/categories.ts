import type { CategoryId, CategoryMeta, TransactionType } from '../types/finance';

export const CATEGORIES: Record<CategoryId, CategoryMeta> = {
  // Gider Kategorileri
  market: {
    id: 'market',
    label: 'Market & Gıda',
    type: 'expense',
    color: '#10b981',
    badgeBg: 'bg-emerald-500/12 dark:bg-emerald-500/20',
    badgeText: 'text-emerald-700 dark:text-emerald-300',
    dotColor: 'bg-emerald-500',
  },
  yemek: {
    id: 'yemek',
    label: 'Yeme & İçme',
    type: 'expense',
    color: '#f59e0b',
    badgeBg: 'bg-amber-500/12 dark:bg-amber-500/20',
    badgeText: 'text-amber-700 dark:text-amber-300',
    dotColor: 'bg-amber-500',
  },
  ulasim: {
    id: 'ulasim',
    label: 'Ulaşım',
    type: 'expense',
    color: '#3b82f6',
    badgeBg: 'bg-blue-500/12 dark:bg-blue-500/20',
    badgeText: 'text-blue-700 dark:text-blue-300',
    dotColor: 'bg-blue-500',
  },
  faturalar: {
    id: 'faturalar',
    label: 'Faturalar',
    type: 'expense',
    color: '#ef4444',
    badgeBg: 'bg-rose-500/12 dark:bg-rose-500/20',
    badgeText: 'text-rose-700 dark:text-rose-300',
    dotColor: 'bg-rose-500',
  },
  kira: {
    id: 'kira',
    label: 'Kira & Ev',
    type: 'expense',
    color: '#8b5cf6',
    badgeBg: 'bg-violet-500/12 dark:bg-violet-500/20',
    badgeText: 'text-violet-700 dark:text-violet-300',
    dotColor: 'bg-violet-500',
  },
  egitim: {
    id: 'egitim',
    label: 'Eğitim & Kitap',
    type: 'expense',
    color: '#06b6d4',
    badgeBg: 'bg-cyan-500/12 dark:bg-cyan-500/20',
    badgeText: 'text-cyan-700 dark:text-cyan-300',
    dotColor: 'bg-cyan-500',
  },
  saglik: {
    id: 'saglik',
    label: 'Sağlık & Spor',
    type: 'expense',
    color: '#ec4899',
    badgeBg: 'bg-pink-500/12 dark:bg-pink-500/20',
    badgeText: 'text-pink-700 dark:text-pink-300',
    dotColor: 'bg-pink-500',
  },
  eglence: {
    id: 'eglence',
    label: 'Eğlence & Hobi',
    type: 'expense',
    color: '#f97316',
    badgeBg: 'bg-orange-500/12 dark:bg-orange-500/20',
    badgeText: 'text-orange-700 dark:text-orange-300',
    dotColor: 'bg-orange-500',
  },
  diger_gider: {
    id: 'diger_gider',
    label: 'Diğer Gider',
    type: 'expense',
    color: '#64748b',
    badgeBg: 'bg-slate-500/12 dark:bg-slate-500/20',
    badgeText: 'text-slate-700 dark:text-slate-300',
    dotColor: 'bg-slate-500',
  },

  // Gelir Kategorileri
  maas: {
    id: 'maas',
    label: 'Maaş',
    type: 'income',
    color: '#059669',
    badgeBg: 'bg-emerald-500/12 dark:bg-emerald-500/20',
    badgeText: 'text-emerald-700 dark:text-emerald-300',
    dotColor: 'bg-emerald-600',
  },
  freelance: {
    id: 'freelance',
    label: 'Freelance',
    type: 'income',
    color: '#0d9488',
    badgeBg: 'bg-teal-500/12 dark:bg-teal-500/20',
    badgeText: 'text-teal-700 dark:text-teal-300',
    dotColor: 'bg-teal-500',
  },
  yatirim: {
    id: 'yatirim',
    label: 'Yatırım Getirisi',
    type: 'income',
    color: '#6366f1',
    badgeBg: 'bg-indigo-500/12 dark:bg-indigo-500/20',
    badgeText: 'text-indigo-700 dark:text-indigo-300',
    dotColor: 'bg-indigo-500',
  },
  diger_gelir: {
    id: 'diger_gelir',
    label: 'Diğer Gelir',
    type: 'income',
    color: '#14b8a6',
    badgeBg: 'bg-cyan-500/12 dark:bg-cyan-500/20',
    badgeText: 'text-cyan-700 dark:text-cyan-300',
    dotColor: 'bg-cyan-600',
  },
};

export const CATEGORY_LIST = Object.values(CATEGORIES);

export function getCategoriesByType(type: TransactionType): CategoryMeta[] {
  return CATEGORY_LIST.filter((cat) => cat.type === type);
}
