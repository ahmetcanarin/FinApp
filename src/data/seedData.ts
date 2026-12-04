import type { BudgetSettings, Transaction } from '../types/finance';

function daysAgo(days: number): string {
  const date = new Date();
  date.setDate(date.getDate() - days);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export const DEFAULT_BUDGET: BudgetSettings = {
  monthlyLimit: 32000,
};

export function createSeedTransactions(): Transaction[] {
  const now = new Date().toISOString();

  return [
    {
      id: 'seed-1',
      title: 'Aylık Maaş Ödemesi',
      amount: 54000,
      type: 'income',
      category: 'maas',
      date: daysAgo(14),
      note: 'Ana maaş transferi',
      createdAt: now,
    },
    {
      id: 'seed-2',
      title: 'Ev Kirası & Aidat',
      amount: 16500,
      type: 'expense',
      category: 'kira',
      date: daysAgo(13),
      note: 'Aylık kira ve bina aidatı',
      createdAt: now,
    },
    {
      id: 'seed-3',
      title: 'Haftalık Market Alışverişi',
      amount: 2850,
      type: 'expense',
      category: 'market',
      date: daysAgo(10),
      note: 'Sebze, meyve ve temel gıda',
      createdAt: now,
    },
    {
      id: 'seed-4',
      title: 'Landing Page Freelance Projesi',
      amount: 11500,
      type: 'income',
      category: 'freelance',
      date: daysAgo(8),
      note: 'React + Tailwind kurumsal tasarım',
      createdAt: now,
    },
    {
      id: 'seed-5',
      title: 'Elektrik, Su & Fiber İnternet',
      amount: 2140,
      type: 'expense',
      category: 'faturalar',
      date: daysAgo(7),
      note: 'Otomatik ödeme talimatları',
      createdAt: now,
    },
    {
      id: 'seed-6',
      title: 'Aylık Toplu Taşıma & Yakıt',
      amount: 1650,
      type: 'expense',
      category: 'ulasim',
      date: daysAgo(6),
      note: 'Abonman yenileme',
      createdAt: now,
    },
    {
      id: 'seed-7',
      title: 'TypeScript & Sistem Tasarımı Kursu',
      amount: 1290,
      type: 'expense',
      category: 'egitim',
      date: daysAgo(4),
      note: 'Online eğitim ve teknik kitap',
      createdAt: now,
    },
    {
      id: 'seed-8',
      title: 'Arkadaşlarla Akşam Yemeği',
      amount: 1420,
      type: 'expense',
      category: 'yemek',
      date: daysAgo(3),
      note: 'Kadıköy akşam yemeği & kahve',
      createdAt: now,
    },
    {
      id: 'seed-9',
      title: 'Spor Salonu Aylık Üyelik',
      amount: 1350,
      type: 'expense',
      category: 'saglik',
      date: daysAgo(2),
      note: 'Fitness üyelik yenileme',
      createdAt: now,
    },
    {
      id: 'seed-10',
      title: 'Sinema & Dijital Abonelikler',
      amount: 680,
      type: 'expense',
      category: 'eglence',
      date: daysAgo(1),
      note: 'Müzik, film ve hafta sonu sinema',
      createdAt: now,
    },
  ];
}
