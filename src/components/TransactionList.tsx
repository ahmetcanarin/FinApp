import {
  ArrowDownUp,
  Pencil,
  Plus,
  ReceiptText,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { CATEGORIES, CATEGORY_LIST } from '../data/categories';
import type {
  CategoryId,
  FilterState,
  SortOption,
  Transaction,
} from '../types/finance';
import { formatCurrency, formatDateTR } from '../utils/format';

interface TransactionListProps {
  transactions: Transaction[];
  totalCount: number;
  filters: FilterState;
  onFiltersChange: (next: Partial<FilterState>) => void;
  onResetFilters: () => void;
  onEdit: (tx: Transaction) => void;
  onDelete: (tx: Transaction) => void;
  onOpenNewModal: () => void;
}

export function TransactionList({
  transactions,
  totalCount,
  filters,
  onFiltersChange,
  onResetFilters,
  onEdit,
  onDelete,
  onOpenNewModal,
}: TransactionListProps) {
  const hasActiveFilter =
    filters.search.trim() !== '' ||
    filters.type !== 'all' ||
    filters.category !== 'all';

  return (
    <section
      aria-label="İşlem geçmişi"
      className="rounded-2xl border border-slate-200/80 bg-white shadow-xs dark:border-slate-800/80 dark:bg-slate-900/90"
    >
      {/* Top Toolbar */}
      <div className="border-b border-slate-200/80 p-5 dark:border-slate-800/80">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Son İşlemler
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {transactions.length} kayıt gösteriliyor
              {totalCount !== transactions.length && ` (toplam ${totalCount})`}
            </p>
          </div>

          {/* Type segmented tabs */}
          <div className="inline-flex rounded-xl bg-slate-100 p-1 dark:bg-slate-800/80">
            {(
              [
                { value: 'all', label: 'Tümü' },
                { value: 'expense', label: 'Giderler' },
                { value: 'income', label: 'Gelirler' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.value}
                type="button"
                onClick={() => onFiltersChange({ type: tab.value })}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  filters.type === tab.value
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Search + Category + Sort */}
        <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-12">
          <div className="relative sm:col-span-5">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={filters.search}
              onChange={(e) => onFiltersChange({ search: e.target.value })}
              placeholder="Başlık veya not içinde ara..."
              aria-label="İşlemlerde ara"
              className="h-9 w-full rounded-xl border border-slate-200 bg-slate-50 pr-3 pl-9 text-xs text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-800 dark:bg-slate-950 dark:text-white"
            />
          </div>

          <div className="sm:col-span-4">
            <label className="sr-only" htmlFor="category-filter">
              Kategori filtresi
            </label>
            <select
              id="category-filter"
              value={filters.category}
              onChange={(e) =>
                onFiltersChange({ category: e.target.value as 'all' | CategoryId })
              }
              className="h-9 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs font-medium text-slate-700 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200"
            >
              <option value="all">Tüm Kategoriler</option>
              {CATEGORY_LIST.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.label} ({cat.type === 'income' ? 'Gelir' : 'Gider'})
                </option>
              ))}
            </select>
          </div>

          <div className="relative sm:col-span-3">
            <ArrowDownUp
              className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <label className="sr-only" htmlFor="sort-filter">
              Sıralama
            </label>
            <select
              id="sort-filter"
              value={filters.sortBy}
              onChange={(e) =>
                onFiltersChange({ sortBy: e.target.value as SortOption })
              }
              className="h-9 w-full rounded-xl border border-slate-200 bg-slate-50 pr-3 pl-8 text-xs font-medium text-slate-700 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200"
            >
              <option value="date-desc">En Yeni Tarih</option>
              <option value="date-asc">En Eski Tarih</option>
              <option value="amount-desc">En Yüksek Tutar</option>
              <option value="amount-asc">En Düşük Tutar</option>
            </select>
          </div>
        </div>

        {hasActiveFilter && (
          <div className="mt-3 flex items-center justify-end">
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex items-center gap-1 text-xs font-medium text-emerald-600 hover:text-emerald-700 dark:text-emerald-400"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              Filtreleri temizle
            </button>
          </div>
        )}
      </div>

      {/* Content */}
      {transactions.length === 0 ? (
        <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-400 dark:bg-slate-800 dark:text-slate-500">
            <ReceiptText className="h-6 w-6" aria-hidden="true" />
          </div>
          <h3 className="mt-4 text-sm font-bold text-slate-900 dark:text-white">
            {hasActiveFilter
              ? 'Filtrelerle eşleşen kayıt bulunamadı'
              : 'Henüz işlem eklenmemiş'}
          </h3>
          <p className="mt-1 max-w-xs text-xs text-slate-500 dark:text-slate-400">
            {hasActiveFilter
              ? 'Arama kelimesini veya kategori filtresini değiştirerek tekrar deneyebilirsin.'
              : 'İlk gelir veya gider kaydını ekleyerek finansal analizini başlat.'}
          </p>
          {hasActiveFilter ? (
            <button
              type="button"
              onClick={onResetFilters}
              className="mt-4 inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              Filtreleri Sıfırla
            </button>
          ) : (
            <button
              type="button"
              onClick={onOpenNewModal}
              className="mt-4 inline-flex h-9 items-center gap-1.5 rounded-xl bg-emerald-600 px-4 text-xs font-semibold text-white transition hover:bg-emerald-700"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              İlk İşlemi Ekle
            </button>
          )}
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-slate-200/80 bg-slate-50/70 text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:border-slate-800/80 dark:bg-slate-950/50 dark:text-slate-400">
                <th className="py-3 pr-3 pl-5">İşlem</th>
                <th className="px-3 py-3">Kategori</th>
                <th className="hidden px-3 py-3 sm:table-cell">Tarih</th>
                <th className="px-3 py-3 text-right">Tutar</th>
                <th className="py-3 pr-5 pl-3 text-right">Aksiyon</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
              {transactions.map((tx) => {
                const cat = CATEGORIES[tx.category];
                return (
                  <tr
                    key={tx.id}
                    className="group transition hover:bg-slate-50/80 dark:hover:bg-slate-800/40"
                  >
                    <td className="py-3.5 pr-3 pl-5">
                      <div className="font-semibold text-sm text-slate-900 dark:text-slate-100">
                        {tx.title}
                      </div>
                      {tx.note && (
                        <div className="mt-0.5 line-clamp-1 text-xs text-slate-500 dark:text-slate-400">
                          {tx.note}
                        </div>
                      )}
                      <div className="mt-1 text-[11px] text-slate-400 sm:hidden">
                        {formatDateTR(tx.date)}
                      </div>
                    </td>

                    <td className="px-3 py-3.5">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold whitespace-nowrap ${cat.badgeBg} ${cat.badgeText}`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${cat.dotColor}`}
                          aria-hidden="true"
                        />
                        {cat.label}
                      </span>
                    </td>

                    <td className="hidden px-3 py-3.5 text-xs whitespace-nowrap text-slate-500 dark:text-slate-400 sm:table-cell">
                      {formatDateTR(tx.date)}
                    </td>

                    <td className="px-3 py-3.5 text-right whitespace-nowrap">
                      <span
                        className={`font-mono-num text-sm font-bold ${
                          tx.type === 'income'
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : 'text-slate-900 dark:text-slate-100'
                        }`}
                      >
                        {tx.type === 'income' ? '+' : '-'}
                        {formatCurrency(tx.amount)}
                      </span>
                    </td>

                    <td className="py-3.5 pr-5 pl-3 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => onEdit(tx)}
                          aria-label={`${tx.title} işlemini düzenle`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-200/70 hover:text-slate-700 dark:hover:bg-slate-700 dark:hover:text-slate-200"
                        >
                          <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onDelete(tx)}
                          aria-label={`${tx.title} işlemini sil`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-rose-500/12 hover:text-rose-600 dark:hover:bg-rose-500/20 dark:hover:text-rose-400"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
