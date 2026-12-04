import { useMemo } from 'react';
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { PieChart as PieChartIcon } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import type { Transaction } from '../types/finance';
import { formatCurrency } from '../utils/format';

interface ExpenseChartProps {
  transactions: Transaction[];
}

interface ChartDatum {
  id: string;
  name: string;
  value: number;
  color: string;
  percent: number;
}

export function ExpenseChart({ transactions }: ExpenseChartProps) {
  const { data, totalExpense } = useMemo(() => {
    const totals = new Map<string, number>();
    let sum = 0;

    for (const tx of transactions) {
      if (tx.type !== 'expense') continue;
      totals.set(tx.category, (totals.get(tx.category) ?? 0) + tx.amount);
      sum += tx.amount;
    }

    const items: ChartDatum[] = Array.from(totals.entries())
      .map(([catId, value]) => {
        const meta = CATEGORIES[catId as keyof typeof CATEGORIES];
        return {
          id: catId,
          name: meta?.label ?? catId,
          value,
          color: meta?.color ?? '#64748b',
          percent: sum > 0 ? Math.round((value / sum) * 100) : 0,
        };
      })
      .sort((a, b) => b.value - a.value);

    return { data: items, totalExpense: sum };
  }, [transactions]);

  return (
    <section
      aria-label="Kategori bazlı gider dağılımı"
      className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800/80 dark:bg-slate-900/90"
    >
      <div className="flex items-center gap-2.5">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-500/12 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-400">
          <PieChartIcon className="h-4.5 w-4.5" aria-hidden="true" />
        </div>
        <div>
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">
            Harcama Dağılımı
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Kategorilere göre gider oranları
          </p>
        </div>
      </div>

      {data.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-10 text-center">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Grafik oluşturmak için en az bir gider kaydı gerekli.
          </p>
        </div>
      ) : (
        <div className="mt-4">
          <div className="relative h-52 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={58}
                  outerRadius={84}
                  paddingAngle={3}
                  stroke="none"
                >
                  {data.map((entry) => (
                    <Cell key={entry.id} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value: number) => formatCurrency(value)}
                  contentStyle={{
                    borderRadius: '12px',
                    border: '1px solid rgba(148, 163, 184, 0.25)',
                    backgroundColor: 'rgba(15, 23, 42, 0.92)',
                    color: '#f8fafc',
                    fontSize: '12px',
                    padding: '8px 12px',
                  }}
                  itemStyle={{ color: '#f8fafc' }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Toplam Gider
              </span>
              <span className="font-mono-num text-sm font-bold text-slate-900 dark:text-white">
                {formatCurrency(totalExpense)}
              </span>
            </div>
          </div>

          <ul className="mt-3 space-y-2">
            {data.slice(0, 6).map((item) => (
              <li
                key={item.id}
                className="flex items-center justify-between gap-2 text-xs"
              >
                <div className="flex min-w-0 items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: item.color }}
                    aria-hidden="true"
                  />
                  <span className="truncate font-medium text-slate-700 dark:text-slate-200">
                    {item.name}
                  </span>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <span className="font-mono-num font-semibold text-slate-900 dark:text-white">
                    {formatCurrency(item.value)}
                  </span>
                  <span className="w-9 text-right text-[11px] text-slate-500 dark:text-slate-400">
                    %{item.percent}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
