import { CATEGORIES } from '../data/categories';
import type { BudgetSettings, Transaction } from '../types/finance';

export interface ExportPayload {
  app: 'FinPulse';
  version: 1;
  exportedAt: string;
  budget: BudgetSettings;
  transactions: Transaction[];
}

export function exportAsJSON(
  transactions: Transaction[],
  budget: BudgetSettings,
): void {
  const payload: ExportPayload = {
    app: 'FinPulse',
    version: 1,
    exportedAt: new Date().toISOString(),
    budget,
    transactions,
  };

  const blob = new Blob([JSON.stringify(payload, null, 2)], {
    type: 'application/json',
  });
  triggerDownload(blob, `finpulse-yedek-${new Date().toISOString().slice(0, 10)}.json`);
}

export function exportAsCSV(transactions: Transaction[]): void {
  const headers = ['Tarih', 'Başlık', 'Tür', 'Kategori', 'Tutar (TL)', 'Not'];
  const rows = transactions.map((t) => [
    t.date,
    escapeCsv(t.title),
    t.type === 'income' ? 'Gelir' : 'Gider',
    escapeCsv(CATEGORIES[t.category]?.label ?? t.category),
    t.type === 'income' ? String(t.amount) : String(-t.amount),
    escapeCsv(t.note ?? ''),
  ]);

  const csvContent =
    '\uFEFF' + [headers.join(','), ...rows.map((row) => row.join(','))].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  triggerDownload(blob, `finpulse-islemler-${new Date().toISOString().slice(0, 10)}.csv`);
}

function escapeCsv(value: string): string {
  if (/[",\n]/.test(value)) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}

function triggerDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

export function parseImportedJSON(raw: string): {
  transactions: Transaction[];
  budget?: BudgetSettings;
} {
  const parsed = JSON.parse(raw) as Partial<ExportPayload> | Transaction[];
  const list = Array.isArray(parsed) ? parsed : parsed.transactions;

  if (!Array.isArray(list)) {
    throw new Error('Geçersiz yedek dosyası: işlem listesi bulunamadı.');
  }

  const validTransactions: Transaction[] = list.filter(
    (item): item is Transaction =>
      typeof item === 'object' &&
      item !== null &&
      typeof item.id === 'string' &&
      typeof item.title === 'string' &&
      typeof item.amount === 'number' &&
      item.amount > 0 &&
      (item.type === 'income' || item.type === 'expense') &&
      typeof item.category === 'string' &&
      item.category in CATEGORIES &&
      typeof item.date === 'string',
  );

  if (validTransactions.length === 0 && list.length > 0) {
    throw new Error('Dosyadaki kayıtlar FinPulse formatıyla uyuşmuyor.');
  }

  const budget =
    !Array.isArray(parsed) &&
    parsed.budget &&
    typeof parsed.budget.monthlyLimit === 'number' &&
    parsed.budget.monthlyLimit > 0
      ? parsed.budget
      : undefined;

  return { transactions: validTransactions, budget };
}
