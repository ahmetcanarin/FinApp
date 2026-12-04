import { useCallback, useMemo, useState } from 'react';
import { BudgetCard } from './components/BudgetCard';
import { ConfirmDialog } from './components/ConfirmDialog';
import { ExpenseChart } from './components/ExpenseChart';
import { Header } from './components/Header';
import { SummaryCards } from './components/SummaryCards';
import { ToastContainer } from './components/ToastContainer';
import { TransactionList } from './components/TransactionList';
import { TransactionModal } from './components/TransactionModal';
import { createSeedTransactions, DEFAULT_BUDGET } from './data/seedData';
import { useLocalStorage } from './hooks/useLocalStorage';
import { useTheme } from './hooks/useTheme';
import type {
  BudgetSettings,
  FilterState,
  ToastMessage,
  Transaction,
} from './types/finance';
import {
  exportAsCSV,
  exportAsJSON,
  parseImportedJSON,
} from './utils/exportData';

const DEFAULT_FILTERS: FilterState = {
  search: '',
  type: 'all',
  category: 'all',
  month: 'all',
  sortBy: 'date-desc',
};

export function App() {
  const { theme, toggleTheme } = useTheme();

  const [transactions, setTransactions] = useLocalStorage<Transaction[]>(
    'finpulse-transactions-v1',
    createSeedTransactions,
  );
  const [budget, setBudget] = useLocalStorage<BudgetSettings>(
    'finpulse-budget-v1',
    DEFAULT_BUDGET,
  );

  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTx, setEditingTx] = useState<Transaction | null>(null);
  const [pendingDeleteTx, setPendingDeleteTx] = useState<Transaction | null>(null);
  const [isResetConfirmOpen, setIsResetConfirmOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const pushToast = useCallback(
    (text: string, variant: ToastMessage['variant'] = 'success') => {
      const id = crypto.randomUUID();
      setToasts((prev) => [...prev, { id, text, variant }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((item) => item.id !== id));
      }, 3200);
    },
    [],
  );

  const availableMonths = useMemo(() => {
    const months = new Set<string>();
    for (const tx of transactions) {
      if (tx.date.length >= 7) {
        months.add(tx.date.slice(0, 7));
      }
    }
    return Array.from(months).sort((a, b) => b.localeCompare(a));
  }, [transactions]);

  const monthScopedTransactions = useMemo(() => {
    if (filters.month === 'all') return transactions;
    return transactions.filter((tx) => tx.date.startsWith(filters.month));
  }, [transactions, filters.month]);

  const { totalIncome, totalExpense } = useMemo(() => {
    let income = 0;
    let expense = 0;
    for (const tx of monthScopedTransactions) {
      if (tx.type === 'income') income += tx.amount;
      else expense += tx.amount;
    }
    return { totalIncome: income, totalExpense: expense };
  }, [monthScopedTransactions]);

  const filteredTransactions = useMemo(() => {
    const q = filters.search.trim().toLocaleLowerCase('tr-TR');

    const result = monthScopedTransactions.filter((tx) => {
      if (filters.type !== 'all' && tx.type !== filters.type) return false;
      if (filters.category !== 'all' && tx.category !== filters.category) {
        return false;
      }
      if (q) {
        const titleMatch = tx.title.toLocaleLowerCase('tr-TR').includes(q);
        const noteMatch = (tx.note ?? '').toLocaleLowerCase('tr-TR').includes(q);
        if (!titleMatch && !noteMatch) return false;
      }
      return true;
    });

    return [...result].sort((a, b) => {
      switch (filters.sortBy) {
        case 'date-asc':
          return a.date.localeCompare(b.date);
        case 'amount-desc':
          return b.amount - a.amount;
        case 'amount-asc':
          return a.amount - b.amount;
        case 'date-desc':
        default:
          return b.date.localeCompare(a.date);
      }
    });
  }, [monthScopedTransactions, filters]);

  const handleSaveTransaction = (
    data: Omit<Transaction, 'id' | 'createdAt'>,
    editingId?: string,
  ) => {
    if (editingId) {
      setTransactions((prev) =>
        prev.map((tx) => (tx.id === editingId ? { ...tx, ...data } : tx)),
      );
      pushToast('İşlem güncellendi.', 'info');
    } else {
      const created: Transaction = {
        ...data,
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
      };
      setTransactions((prev) => [created, ...prev]);
      pushToast('Yeni işlem eklendi.', 'success');
    }
  };

  const handleConfirmDelete = () => {
    if (!pendingDeleteTx) return;
    setTransactions((prev) =>
      prev.filter((tx) => tx.id !== pendingDeleteTx.id),
    );
    pushToast(`"${pendingDeleteTx.title}" silindi.`, 'danger');
    setPendingDeleteTx(null);
  };

  const handleResetDemo = () => {
    setTransactions(createSeedTransactions());
    setBudget(DEFAULT_BUDGET);
    setFilters(DEFAULT_FILTERS);
    pushToast('Örnek demo verileri yüklendi.', 'info');
  };

  const handleImportJSON = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const result = parseImportedJSON(String(reader.result ?? ''));
        setTransactions(result.transactions);
        if (result.budget) setBudget(result.budget);
        setFilters(DEFAULT_FILTERS);
        pushToast(`${result.transactions.length} işlem içe aktarıldı.`, 'success');
      } catch (err) {
        pushToast(
          err instanceof Error ? err.message : 'Dosya içe aktarılamadı.',
          'danger',
        );
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors dark:bg-[#090d16] dark:text-slate-100">
      <Header
        theme={theme}
        onToggleTheme={toggleTheme}
        selectedMonth={filters.month}
        availableMonths={availableMonths}
        onMonthChange={(month) => setFilters((prev) => ({ ...prev, month }))}
        onOpenNewModal={() => {
          setEditingTx(null);
          setIsModalOpen(true);
        }}
        onExportJSON={() => {
          exportAsJSON(transactions, budget);
          pushToast('JSON yedeği indirildi.', 'info');
        }}
        onExportCSV={() => {
          exportAsCSV(filteredTransactions);
          pushToast('CSV dosyası indirildi.', 'info');
        }}
        onImportJSON={handleImportJSON}
        onRequestResetDemo={() => setIsResetConfirmOpen(true)}
      />

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
        <SummaryCards
          totalIncome={totalIncome}
          totalExpense={totalExpense}
          transactionCount={monthScopedTransactions.length}
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <TransactionList
              transactions={filteredTransactions}
              totalCount={monthScopedTransactions.length}
              filters={filters}
              onFiltersChange={(next) =>
                setFilters((prev) => ({ ...prev, ...next }))
              }
              onResetFilters={() =>
                setFilters((prev) => ({
                  ...DEFAULT_FILTERS,
                  month: prev.month,
                }))
              }
              onEdit={(tx) => {
                setEditingTx(tx);
                setIsModalOpen(true);
              }}
              onDelete={(tx) => setPendingDeleteTx(tx)}
              onOpenNewModal={() => {
                setEditingTx(null);
                setIsModalOpen(true);
              }}
            />
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <BudgetCard
              totalExpense={totalExpense}
              monthlyLimit={budget.monthlyLimit}
              onUpdateLimit={(monthlyLimit) => {
                setBudget({ monthlyLimit });
                pushToast('Bütçe limiti güncellendi.', 'success');
              }}
            />
            <ExpenseChart transactions={monthScopedTransactions} />
          </aside>
        </div>
      </main>

      <footer className="mx-auto mt-8 max-w-7xl border-t border-slate-200/70 px-4 py-5 text-center text-xs text-slate-500 dark:border-slate-800/70 dark:text-slate-400 sm:px-6 lg:px-8">
        FinPulse — Tüm verileriniz tarayıcınızda (LocalStorage) güvenle saklanır.
      </footer>

      <TransactionModal
        isOpen={isModalOpen}
        editingTransaction={editingTx}
        onClose={() => {
          setIsModalOpen(false);
          setEditingTx(null);
        }}
        onSave={handleSaveTransaction}
      />

      <ConfirmDialog
        isOpen={pendingDeleteTx !== null}
        title="İşlemi silmek istediğine emin misin?"
        description={
          pendingDeleteTx
            ? `"${pendingDeleteTx.title}" kaydı kalıcı olarak silinecektir.`
            : ''
        }
        confirmLabel="Evet, Sil"
        variant="danger"
        onConfirm={handleConfirmDelete}
        onCancel={() => setPendingDeleteTx(null)}
      />

      <ConfirmDialog
        isOpen={isResetConfirmOpen}
        title="Demo verileri yüklensin mi?"
        description="Mevcut kayıtlarınız sıfırlanacak ve FinPulse örnek finansal verileri yüklenecektir."
        confirmLabel="Demo Verileri Yükle"
        variant="neutral"
        onConfirm={handleResetDemo}
        onCancel={() => setIsResetConfirmOpen(false)}
      />

      <ToastContainer toasts={toasts} />
    </div>
  );
}

export default App;
