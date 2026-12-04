import { useState } from 'react';
import { Check, Pencil, ShieldAlert, Target, X } from 'lucide-react';
import { formatCurrency } from '../utils/format';

interface BudgetCardProps {
  totalExpense: number;
  monthlyLimit: number;
  onUpdateLimit: (nextLimit: number) => void;
}

export function BudgetCard({
  totalExpense,
  monthlyLimit,
  onUpdateLimit,
}: BudgetCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(String(monthlyLimit));

  const ratio = monthlyLimit > 0 ? (totalExpense / monthlyLimit) * 100 : 0;
  const clampedPercent = Math.min(100, Math.round(ratio));
  const remaining = monthlyLimit - totalExpense;

  const status =
    ratio >= 100 ? 'exceeded' : ratio >= 80 ? 'warning' : 'healthy';

  const barColor =
    status === 'exceeded'
      ? 'bg-rose-500'
      : status === 'warning'
        ? 'bg-amber-500'
        : 'bg-emerald-500';

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const val = Number(draft.replace(',', '.'));
    if (Number.isFinite(val) && val > 0) {
      onUpdateLimit(Math.round(val));
      setIsEditing(false);
    }
  };

  return (
    <section
      aria-label="Aylık bütçe limiti"
      className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800/80 dark:bg-slate-900/90"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500/12 text-amber-600 dark:bg-amber-500/20 dark:text-amber-400">
            <Target className="h-4.5 w-4.5" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">
              Harcama Bütçe Limiti
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Seçili dönem gider takibi
            </p>
          </div>
        </div>

        {!isEditing && (
          <button
            type="button"
            onClick={() => {
              setDraft(String(monthlyLimit));
              setIsEditing(true);
            }}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
          >
            <Pencil className="h-3 w-3" aria-hidden="true" />
            <span>Limiti Düzenle</span>
          </button>
        )}
      </div>

      {isEditing ? (
        <form onSubmit={handleSave} className="mt-4 flex items-center gap-2">
          <label className="sr-only" htmlFor="budget-limit-input">
            Aylık bütçe limiti (TL)
          </label>
          <input
            id="budget-limit-input"
            type="number"
            min="100"
            step="100"
            autoFocus
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            className="font-mono-num h-9 flex-1 rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
          />
          <button
            type="submit"
            aria-label="Limiti kaydet"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-600 text-white transition hover:bg-emerald-700"
          >
            <Check className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="İptal"
            onClick={() => setIsEditing(false)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </form>
      ) : (
        <div className="mt-4">
          <div className="flex items-baseline justify-between gap-2">
            <span className="font-mono-num text-lg font-bold text-slate-900 dark:text-white">
              {formatCurrency(totalExpense)}
            </span>
            <span className="font-mono-num text-xs font-medium text-slate-500 dark:text-slate-400">
              / {formatCurrency(monthlyLimit)}
            </span>
          </div>

          {/* Progress Bar */}
          <div
            role="progressbar"
            aria-valuenow={Math.round(ratio)}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Bütçe kullanım yüzdesi"
            className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"
          >
            <div
              className={`h-full rounded-full transition-all duration-500 ${barColor}`}
              style={{ width: `${clampedPercent}%` }}
            />
          </div>

          <div className="mt-2.5 flex items-center justify-between text-xs">
            <span
              className={`font-semibold ${
                status === 'exceeded'
                  ? 'text-rose-600 dark:text-rose-400'
                  : status === 'warning'
                    ? 'text-amber-600 dark:text-amber-400'
                    : 'text-emerald-600 dark:text-emerald-400'
              }`}
            >
              %{Math.round(ratio)} kullanıldı
            </span>
            <span className="font-mono-num text-slate-500 dark:text-slate-400">
              {remaining >= 0
                ? `Kalan: ${formatCurrency(remaining)}`
                : `Aşım: ${formatCurrency(Math.abs(remaining))}`}
            </span>
          </div>

          {status === 'exceeded' && (
            <div className="mt-3 flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-300">
              <ShieldAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Belirlediğin bütçe limitini aştın.</span>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
