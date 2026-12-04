import { ArrowDownRight, ArrowUpRight, PiggyBank, Wallet } from 'lucide-react';
import { formatCurrency } from '../utils/format';

interface SummaryCardsProps {
  totalIncome: number;
  totalExpense: number;
  transactionCount: number;
}

export function SummaryCards({
  totalIncome,
  totalExpense,
  transactionCount,
}: SummaryCardsProps) {
  const netBalance = totalIncome - totalExpense;
  const savingsRate =
    totalIncome > 0 ? Math.round(((totalIncome - totalExpense) / totalIncome) * 100) : 0;

  return (
    <section aria-label="Finansal özet" className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {/* Net Bakiye */}
      <article className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs transition hover:border-slate-300 dark:border-slate-800/80 dark:bg-slate-900/90 dark:hover:border-slate-700">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Net Bakiye
            </p>
            <p
              className={`font-mono-num mt-2 text-2xl font-bold tracking-tight ${
                netBalance >= 0
                  ? 'text-slate-900 dark:text-white'
                  : 'text-rose-600 dark:text-rose-400'
              }`}
            >
              {formatCurrency(netBalance)}
            </p>
          </div>
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-white dark:bg-emerald-500/20 dark:text-emerald-300">
            <Wallet className="h-5 w-5" aria-hidden="true" />
          </div>
        </div>
        <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
          Toplam <span className="font-semibold text-slate-700 dark:text-slate-200">{transactionCount}</span> kayıt üzerinden hesaplandı
        </p>
      </article>

      {/* Toplam Gelir */}
      <article className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs transition hover:border-emerald-200 dark:border-slate-800/80 dark:bg-slate-900/90 dark:hover:border-emerald-900">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Toplam Gelir
            </p>
            <p className="font-mono-num mt-2 text-2xl font-bold tracking-tight text-emerald-600 dark:text-emerald-400">
              +{formatCurrency(totalIncome)}
            </p>
          </div>
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/12 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400">
            <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
          </div>
        </div>
        <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
          Maaş, freelance ve yatırım girişleri
        </p>
      </article>

      {/* Toplam Gider */}
      <article className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs transition hover:border-rose-200 dark:border-slate-800/80 dark:bg-slate-900/90 dark:hover:border-rose-900">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Toplam Gider
            </p>
            <p className="font-mono-num mt-2 text-2xl font-bold tracking-tight text-rose-600 dark:text-rose-400">
              -{formatCurrency(totalExpense)}
            </p>
          </div>
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-500/12 text-rose-600 dark:bg-rose-500/20 dark:text-rose-400">
            <ArrowDownRight className="h-5 w-5" aria-hidden="true" />
          </div>
        </div>
        <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
          Seçili dönemdeki tüm harcamalar
        </p>
      </article>

      {/* Tasarruf Oranı */}
      <article className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs transition hover:border-indigo-200 dark:border-slate-800/80 dark:bg-slate-900/90 dark:hover:border-indigo-900">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Tasarruf Oranı
            </p>
            <p
              className={`font-mono-num mt-2 text-2xl font-bold tracking-tight ${
                savingsRate >= 20
                  ? 'text-indigo-600 dark:text-indigo-400'
                  : savingsRate >= 0
                    ? 'text-amber-600 dark:text-amber-400'
                    : 'text-rose-600 dark:text-rose-400'
              }`}
            >
              %{savingsRate}
            </p>
          </div>
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-500/12 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-400">
            <PiggyBank className="h-5 w-5" aria-hidden="true" />
          </div>
        </div>
        <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
          {savingsRate >= 25
            ? 'Harika! Sağlıklı tasarruf seviyesindesin.'
            : savingsRate >= 10
              ? 'Dengeli gidiyor, %25+ hedeflenebilir.'
              : 'Harcamaları gözden geçirme zamanı.'}
        </p>
      </article>
    </section>
  );
}
