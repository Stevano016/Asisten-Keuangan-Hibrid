# Integrasi Dashboard Frontend-Backend

Dokumentasi ini menjelaskan bagaimana dashboard frontend terintegrasi secara dinamis dengan backend Asisten Keuangan Hibrid.

## Struktur Integrasi

### Backend - Endpoint API Dashboard
Endpoint yang disediakan:
1. `GET /api/dashboard/summary` - Mengembalikan data ringkasan keuangan komprehensif
2. `GET /api/dashboard/charts` - Mengembalikan data untuk grafik dan visualisasi
3. `GET /api/dashboard/recommendations` - Mengembalikan rekomendasi keuangan personal

### Frontend - Komponen dan API Integration

#### File-file Utama:
1. `frontend/src/api/dashboardAPI.js` - Layanan API untuk endpoint dashboard
2. `frontend/src/components/dashboard/Dashboard.js` - Komponen utama dashboard
3. `frontend/src/components/dashboard/FinancialRecommendations.js` - Komponen untuk menampilkan rekomendasi

## Alur Data dari Input ke Dashboard

### 1. Input Transaksi → Dashboard
- **Input:** Pengguna menambahkan transaksi melalui `/transactions`
- **Proses:** Data disimpan di tabel `Transactions` melalui `POST /api/transactions`
- **Sinkronisasi:** Dashboard mengambil data transaksi terbaru melalui `GET /api/dashboard/summary`
- **Tampilan:** Transaksi terbaru, pendapatan/pengeluaran bulan ini, grafik arus kas

### 2. Input Akun → Dashboard
- **Input:** Pengguna menambahkan akun melalui form manajemen akun
- **Proses:** Data disimpan di tabel `Accounts` melalui `POST /api/accounts`
- **Sinkronisasi:** Dashboard menghitung total saldo dari semua akun aktif
- **Tampilan:** Total saldo di ringkasan utama

### 3. Input Tujuan Keuangan → Dashboard
- **Input:** Pengguna menambahkan tujuan melalui `/goals`
- **Proses:** Data disimpan di tabel `FinancialGoals` melalui `POST /api/financial-goals`
- **Sinkronisasi:** Dashboard menghitung progres keseluruhan dan tujuan aktif
- **Tampilan:** Jumlah tujuan aktif, progres keseluruhan, tujuan mendekati tenggat

## Data Flow

### 1. Pengambilan Data
Dashboard mengambil data dari endpoint backend melalui:
- `dashboardAPI.getDashboardSummary()` - Untuk data ringkasan keuangan
- `dashboardAPI.getDashboardCharts()` - Untuk data grafik
- `dashboardAPI.getFinancialRecommendations()` - Untuk rekomendasi keuangan

### 2. Struktur Data yang Diterima

#### Dashboard Summary (`/api/dashboard/summary`)
```javascript
{
  summary: {
    totalBalance: 0,
    projectedBalance: 0,
    monthlyIncome: 0,
    monthlyExpense: 0,
    monthlyBalance: 0,
    savingsRate: 0,
    topExpenseCategory: { category: 'N/A', amount: 0 },
    totalGoals: 0,
    activeGoals: 0,
    completedGoals: 0,
    progressPercentage: 0,
    pendingTransactions: 0,
    dueGoals: 0
  },
  recentTransactions: [...],
  accounts: [...],
  financialGoals: [...],
  dueFinancialGoals: [...]
}
```

#### Dashboard Charts (`/api/dashboard/charts`)
```javascript
{
  monthlyData: [...],  // Data untuk grafik arus kas bulanan
  categoryBreakdown: [...]  // Data untuk grafik kategori pengeluaran
}
```

#### Financial Recommendations (`/api/dashboard/recommendations`)
```javascript
{
  recommendations: [
    {
      type: "warning/info",
      title: "Judul rekomendasi",
      description: "Deskripsi rekomendasi",
      priority: "high/medium/low"
    }
  ]
}
```

## Fitur-Fitur yang Diintegrasikan

### 1. Ringkasan Keuangan Real-time
- Total saldo akun
- Pendapatan/pengeluaran bulan ini
- Proyeksi saldo berdasarkan tren
- Tingkat tabungan

### 2. Visualisasi Dinamis
- Grafik arus kas bulanan (6 bulan terakhir)
- Diagram kategori pengeluaran dengan persentase

### 3. Monitoring Tujuan Keuangan
- Progres tujuan keuangan
- Tujuan mendekati tenggat

### 4. Rekomendasi Pintar
- Analisis pola pengeluaran
- Saran untuk perbaikan keuangan
- Identifikasi potensi masalah keuangan

## Keamanan
- Semua endpoint dilindungi oleh middleware autentikasi JWT
- Hanya data milik pengguna yang sedang login yang diakses
- Token disertakan otomatis dalam header permintaan

## Error Handling
- Jika endpoint dashboard tidak tersedia, sistem akan kembali ke pendekatan asli
- Jika terjadi kesalahan API, komponen akan tetap menampilkan antarmuka pengguna tanpa crash
- Pesan kesalahan dicatat untuk debugging

## Manfaat Integrasi
1. **Data Terpusat**: Semua informasi keuangan dalam satu tampilan
2. **Real-time Updates**: Data selalu diperbarui dari backend
3. **Pengambilan Keputusan**: Rekomendasi berdasarkan data aktual
4. **Efisiensi**: Mengurangi jumlah permintaan API karena data dikumpulkan sekaligus

## Pengembangan Lanjutan
Karena arsitektur modular yang digunakan, fitur-fitur tambahan di masa depan dapat dengan mudah diintegrasikan ke dalam tampilan dashboard tanpa perlu perubahan besar pada struktur aplikasi.