# FinPulse — Kişisel Finans & Harcama Analiz Paneli

**FinPulse**, modern web geliştirme prensipleri ve yapay zeka destekli geliştirme iş akışı kullanılarak hazırlanmış; gelir, gider, kategori bazlı bütçe limiti ve finansal analizlerinizi tarayıcınızda yerel olarak (`LocalStorage`) takip edebileceğiniz duyarlı (responsive) bir kişisel finans uygulamasıdır.

> **Canlı Demo:** *(Netlify / Vercel yayını sonrası canlı linkinizi buraya ekleyin)*

---

## Ekran Görüntüsü

> Projeyi tarayıcıda açtıktan sonra (`http://localhost:5173`) aldığınız ekran görüntüsünü `docs/screenshot.png` olarak kaydedin; aşağıdaki alan otomatik olarak görünecektir.

![FinPulse Ana Ekran](docs/screenshot.png)

---

## Temel Özellikler

- **Finansal Özet Kartları (KPI):** Net Bakiye, Toplam Gelir, Toplam Gider ve Tasarruf Oranı (%) anlık hesaplanır.
- **Gelir & Gider Yönetimi (CRUD):** Native `<dialog>` tabanlı erişilebilir modal ile yeni işlem ekleme, mevcut kaydı düzenleme ve onay penceresiyle güvenli silme.
- **Renkli Kategori Rozetleri:** 9 gider ve 4 gelir kategorisi için ayırt edici renk rozetleri.
- **Gelişmiş Filtreleme & Sıralama:** Dönem (ay) seçimi, başlık/not araması, gelir/gider sekmesi, kategori filtresi ve tarih/tutar sıralaması.
- **Aylık Harcama Bütçe Limiti:** Dinamik ilerleme çubuğu (%80 uyarı, %100 aşım uyarısı) ve anlık limit düzenleme.
- **Etkileşimli Harcama Grafiği:** Recharts Donut grafik ile kategori bazlı gider dağılımı ve yüzdelik döküm.
- **Yerel Veri Kalıcılığı & Taşınabilirlik:** Tüm veriler `LocalStorage` üzerinde otomatik saklanır; **CSV (Excel)** dışa aktarma, **JSON yedekleme / içe aktarma** ve tek tıkla **Demo Verileri Yükle** özellikleri dahildir.
- **Açık / Koyu Tema (Dark Mode):** Sistem tercihini varsayılan olarak izleyen, FOUC (tema parlaması) önleyici ve sekmeler arası senkronize tema desteği.

---

## Kullanılan Teknolojiler

| Katman | Teknoloji |
| :--- | :--- |
| Çatı & Derleyici | **React 19** + **Vite 6** + **TypeScript 5.7** |
| Stil & Tasarım | **Tailwind CSS v4** (`@tailwindcss/vite`) |
| Grafikler | **Recharts** |
| İkonlar | **Lucide React** |
| Veri Kalıcılığı | Tarayıcı **LocalStorage API** (`useLocalStorage` custom hook) |
| Yayınlama | **Netlify** / **Vercel** uyumlu statik derleme (`dist/`) |

---

## Proje Klasör Yapısı

```text
src/
├── components/
│   ├── BudgetCard.tsx         # Aylık bütçe limiti & ilerleme çubuğu
│   ├── ConfirmDialog.tsx      # Silme / sıfırlama onay dialog'u
│   ├── ExpenseChart.tsx       # Kategori bazlı gider donut grafiği
│   ├── Header.tsx             # Üst çubuk, dönem seçici, dışa aktarma & tema
│   ├── SummaryCards.tsx       # Net bakiye, gelir, gider, tasarruf KPI kartları
│   ├── ToastContainer.tsx     # İşlem geri bildirim bildirimleri
│   ├── TransactionList.tsx    # Arama, filtreleme, sıralama ve işlem tablosu
│   └── TransactionModal.tsx   # Gelir/gider ekleme & düzenleme formu
├── data/
│   ├── categories.ts          # Kategori tanımları ve renk rozetleri
│   └── seedData.ts            # İlk açılış örnek demo verileri
├── hooks/
│   ├── useLocalStorage.ts     # Tip güvenli & sekme senkronlu storage hook
│   └── useTheme.ts            # Sistem uyumlu açık/koyu tema yönetimi
├── types/
│   └── finance.ts             # TypeScript veri modelleri
├── utils/
│   ├── exportData.ts          # JSON yedekleme/içe aktarma ve CSV dışa aktarma
│   └── format.ts              # TL para birimi ve Türkçe tarih formatlayıcılar
├── App.tsx
├── index.css
└── main.tsx
```

---

## Kurulum ve Çalıştırma

Projeyi yerel bilgisayarınızda çalıştırmak için:

```bash
# 1. Depoyu klonlayın
git clone https://github.com/<kullanici-adiniz>/finpulse.git
cd finpulse

# 2. Bağımlılıkları yükleyin
npm install

# 3. Geliştirme sunucusunu başlatın
npm run dev
```

Üretim derlemesi (production build) almak için:

```bash
npm run build
npm run preview
```

---

## Yapay Zeka Kullanım Süreci

Bu proje **Web Geliştirme; Yapay Zeka Proje Yönergesi** adımları izlenerek yapay zeka destekli olarak geliştirilmiştir:

1. **Planlama & Mimari Tasarım:** Uygulama fikri, kullanıcı senaryoları, TypeScript veri modelleri (`Transaction`, `BudgetSettings`, `FilterState`) ve bileşen hiyerarşisi yapay zeka ile birlikte tasarlandı.
2. **Bileşen & Stil Geliştirme:** Tailwind CSS v4 tasarım sistemi, erişilebilir native `<dialog>` modalları, `useLocalStorage` ve `useTheme` custom hook'ları ile Recharts grafik bileşeni iteratif olarak üretildi.
3. **Kod Doğrulama & Hata Ayıklama:** TypeScript derleme hataları (`tsc -b`), CSS `color-scheme` uyumluluğu ve `<dialog>` scroll davranışları yapay zeka rehberliğinde kontrol edilip doğrulandı.
4. **Dokümantasyon:** Kurulum adımları, klasör yapısı ve proje özeti bu `README.md` dosyasında yapılandırıldı.

---

## Canlıya Alma (Deploy)

### Netlify ile (Önerilen)
1. Projeyi GitHub'da **public** bir depoya yükleyin.
2. [Netlify](https://app.netlify.com/) üzerinde **Add new site → Import an existing project** adımlarını izleyin.
3. Depoyu seçin; `netlify.toml` sayesinde `npm run build` ve `dist` klasörü otomatik algılanır.
4. **Deploy site** butonuna tıklayıp canlı linki alın.

### Vercel ile
1. [Vercel](https://vercel.com/) üzerinden GitHub deponuzu içe aktarın.
2. Framework Preset olarak **Vite** otomatik seçilir; **Deploy** ile birkaç saniyede yayınlayın.
