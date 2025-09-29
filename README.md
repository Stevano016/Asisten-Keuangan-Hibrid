# Asisten Keuangan Hibrid

Aplikasi manajemen keuangan pribadi yang membantu pengguna melacak pengeluaran, pendapatan, dan mencapai tujuan keuangan mereka.

## Arsitektur Aplikasi

Aplikasi ini menggunakan arsitektur client-server dengan:

- **Frontend:** React.js untuk antarmuka pengguna
- **Backend:** Node.js + Express.js untuk API server
- **Database:** MySQL untuk penyimpanan data
- **ORM:** Sequelize untuk interaksi database
- **Autentikasi:** JWT (JSON Web Token)

## Fitur Utama

### 1. Manajemen Transaksi
- Mencatat pendapatan dan pengeluaran
- Kategorisasi transaksi
- Filter dan pencarian transaksi
- Data langsung tercermin di dashboard

### 2. Manajemen Akun
- Pengelolaan berbagai jenis akun (tunai, bank, e-wallet)
- Pelacakan saldo akun
- Aktif/nonaktifkan akun
- Saldo akun tercermin di ringkasan dashboard

### 3. Tujuan Keuangan
- Pembuatan dan pelacakan tujuan keuangan
- Target jumlah dan tenggat waktu
- Progres pelacakan
- Tujuan tercermin di monitoring dashboard

### 4. Dashboard Dinamis
- Ringkasan keuangan real-time yang diperbarui secara otomatis
- Grafik arus kas bulanan (berdasarkan data transaksi terbaru)
- Pembagian kategori pengeluaran (diperbarui saat transaksi baru dimasukkan)
- Rekomendasi keuangan personal (berdasarkan pola penggunaan)
- Monitoring tujuan keuangan (aktif, progres, mendekati tenggat)
- **Sudah terintegrasi penuh** dengan semua fitur lainnya

## Alur Data Dashboard

### Dari Input ke Dashboard
1. **Transaksi:** Setiap transaksi yang ditambahkan secara otomatis akan muncul di bagian "Transaksi Terakhir" dan mempengaruhi perhitungan pendapatan/pengeluaran bulan ini
2. **Akun:** Setiap akun yang ditambahkan akan mempengaruhi total saldo keseluruhan
3. **Tujuan Keuangan:** Setiap tujuan yang dibuat akan muncul di bagian "Tujuan Keuangan" dan mempengaruhi perhitungan progres keseluruhan

### Endpoint Dashboard
- `GET /api/dashboard/summary` - Data ringkasan keuangan
- `GET /api/dashboard/charts` - Data untuk grafik dan visualisasi
- `GET /api/dashboard/recommendations` - Rekomendasi keuangan personal

## Struktur Proyek

```
Asisten Keuangan Hibrid/
├── backend/              # Server dan logika backend
│   ├── api/
│   │   ├── controllers/  # Logika bisnis
│   │   ├── models/       # Model database
│   │   └── routes/       # Definisi rute API
│   ├── config/           # Konfigurasi database
│   └── server.js         # File utama server
└── frontend/             # Kode antarmuka pengguna
    ├── src/
    │   ├── api/          # Layanan API
    │   ├── components/   # Komponen UI
    │   │   └── dashboard/ # Komponen dashboard
    │   └── pages/        # Halaman aplikasi
    └── package.json      # Dependencies frontend
```

## Instalasi

### Backend
```bash
cd backend
npm install
# Konfigurasi .env file
npm run dev
```

### Frontend
```bash
cd frontend
npm install
# Konfigurasi .env file
npm start
```

## Dokumentasi Tambahan
- [API Endpoints](backend/API_ENDPOINTS.md) - Daftar lengkap endpoint API
- [Data Flow](DATA_FLOW.md) - Alur data dari input ke dashboard
- [Error Handling](ERROR_HANDLING.md) - Pencegahan dan penanganan error
- [Integration Guide](frontend/INTEGRATION_GUIDE.md) - Panduan integrasi frontend-backend