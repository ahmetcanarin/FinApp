export type TransactionType = 'income' | 'expense';

export type ExpenseCategoryId =
  | 'market'
  | 'yemek'
  | 'ulasim'
  | 'faturalar'
  | 'kira'
  | 'egitim'
  | 'saglik'
  | 'eglence'
  | 'diger_gider';

export type IncomeCategoryId =
  | 'maas'
  | 'freelance'
  | 'yatirim'
  | 'diger_gelir';

export type CategoryId = ExpenseCategoryId | IncomeCategoryId;

export interface CategoryMeta {
  id: CategoryId;
  label: string;
  type: TransactionType;
  color: string; // Hex color for charts
  badgeBg: string; // Tailwind classes for light/dark badge
  badgeText: string;
  dotColor: string;
}

export interface Transaction {
  id: string;
  title: string;
  amount: number;
  type: TransactionType;
  category: CategoryId;
  date: string; // YYYY-MM-DD
  note?: string;
  createdAt: string;
}

export interface BudgetSettings {
  monthlyLimit: number;
}

export type SortOption = 'date-desc' | 'date-asc' | 'amount-desc' | 'amount-asc';

export interface FilterState {
  search: string;
  type: 'all' | TransactionType;
  category: 'all' | CategoryId;
  month: string; // 'all' or 'YYYY-MM'
  sortBy: SortOption;
}

export interface ToastMessage {
  id: string;
  text: string;
  variant: 'success' | 'info' | 'danger';
}
