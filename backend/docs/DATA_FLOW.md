# Alur Data dari Input ke Dashboard

Dokumentasi ini menjelaskan bagaimana data yang dimasukkan di berbagai fitur aplikasi akan muncul dan ditampilkan di dashboard.

## 1. Input Transaksi

### Lokasi Input:
- **Halaman:** `/transactions`
- **Komponen:** `TransactionManagement.js`
- **API Endpoint:** `POST /api/transactions`

### Data yang Dimasukkan:
- Deskripsi transaksi
- Jumlah (amount)
- Jenis (income/expense)
- Kategori
- Tanggal
- Akun
- Catatan (notes)

### Alur Data ke Dashboard:
1. Pengguna menyimpan transaksi melalui form di halaman transaksi
2. Data dikirim ke endpoint `POST /api/transactions`
3. Backend menyimpan data ke tabel `Transactions` di database
4. Dashboard memanggil endpoint `GET /api/dashboard/summary`
5. Backend mengambil semua transaksi milik pengguna dari database
6. Backend menghitung ringkasan bulanan (pendapatan/pengeluaran)
7. Data ditampilkan di dashboard dalam bentuk:
   - Ringkasan pendapatan/pengeluaran bulan ini
   - Grafik arus kas bulanan
   - Kategori pengeluaran teratas
   - Transaksi terbaru
   - Tingkat tabungan

### Tampilan di Dashboard:
- **Ringkasan:** Pendapatan Bulan Ini, Pengeluaran Bulan Ini, Perbedaan Bulan Ini
- **Grafik:** Arus Kas Bulanan (6 bulan terakhir)
- **Kategori:** Pembagian pengeluaran berdasarkan kategori
- **Transaksi Terbaru:** 5 transaksi terbaru
- **Rekomendasi:** Berdasarkan pola transaksi

## 2. Input Akun Keuangan

### Lokasi Input:
- **Halaman:** `/transactions` atau komponen manajemen akun
- **API Endpoint:** `POST /api/accounts`

### Data yang Dimasukkan:
- Nama akun
- Jenis akun (cash, bank, digital_wallet)
- Saldo awal
- Status aktif/tidak

### Alur Data ke Dashboard:
1. Pengguna menyimpan akun melalui form manajemen akun
2. Data dikirim ke endpoint `POST /api/accounts`
3. Backend menyimpan data ke tabel `Accounts` di database
4. Dashboard memanggil endpoint `GET /api/dashboard/summary`
5. Backend mengambil semua akun milik pengguna dari database
6. Backend menghitung total saldo dari semua akun aktif
7. Data ditampilkan di dashboard sebagai total saldo

### Tampilan di Dashboard:
- **Ringkasan:** Total Saldo (jumlah dari semua akun aktif)
- **Rekomendasi:** Berdasarkan distribusi dana di berbagai akun

## 3. Input Tujuan Keuangan

### Lokasi Input:
- **Halaman:** `/goals`
- **Komponen:** `FinancialGoals.js`
- **API Endpoint:** `POST /api/financial-goals`

### Data yang Dimasukkan:
- Nama tujuan
- Deskripsi
- Jumlah target
- Jumlah saat ini
- Tenggat waktu
- Kategori
- Catatan

### Alur Data ke Dashboard:
1. Pengguna menyimpan tujuan keuangan melalui form di halaman tujuan
2. Data dikirim ke endpoint `POST /api/financial-goals`
3. Backend menyimpan data ke tabel `FinancialGoals` di database
4. Dashboard memanggil endpoint `GET /api/dashboard/summary`
5. Backend mengambil semua tujuan keuangan milik pengguna dari database
6. Backend menghitung jumlah tujuan aktif dan progres keseluruhan
7. Data ditampilkan di dashboard sebagai ringkasan tujuan

### Tampilan di Dashboard:
- **Ringkasan:** Jumlah Tujuan Aktif, Progres Tujuan Keseluruhan
- **Tujuan Keuangan:** 3 tujuan aktif terbaru
- **Rekomendasi:** Berdasarkan jumlah dan progres tujuan keuangan
- **Tujuan Mendekati Tenggat:** Tujuan yang deadline-nya kurang dari 7 hari

## 4. Update Progres dan Interaksi

### Proses Update Otomatis:
1. Setiap kali pengguna mengakses halaman dashboard, frontend memanggil:
   - `GET /api/dashboard/summary` untuk data ringkasan
   - `GET /api/dashboard/charts` untuk data grafik
   - `GET /api/dashboard/recommendations` untuk rekomendasi

2. Backend mengambil data terbaru dari database:
   - Transaksi terbaru
   - Saldo akun terkini
   - Progres tujuan terbaru
   - Analisis berdasarkan data terbaru

3. Dashboard menampilkan data real-time yang mencerminkan kondisi keuangan terkini

## 5. Sinkronisasi Data

### Data yang Terus Diperbarui:
- **Total Saldo:** Otomatis terupdate ketika akun ditambahkan/diedit
- **Pendapatan/Pengeluaran Bulanan:** Otomatis terupdate ketika transaksi baru ditambahkan
- **Progres Tujuan:** Otomatis terupdate ketika tujuan keuangan diedit
- **Rekomendasi:** Dihitung ulang berdasarkan data terbaru

### Proses Sinkronisasi:
1. **Frontend** - Komponen dashboard memanggil API saat halaman dimuat
2. **Backend** - Mengambil data terbaru dari database
3. **Database** - Menyediakan data terbaru berdasarkan semua input pengguna
4. **Frontend** - Menampilkan data terbaru di UI dashboard

## Diagram Alur Data

```
Input Form (Transaksi/Akun/Tujuan) 
        ↓
    API Endpoint (POST)
        ↓
    Database (MySQL)
        ↓
    API Endpoint (GET Dashboard)
        ↓
    Proses Backend
        ↓
    Data Terkini
        ↓
    Dashboard UI
```

Dengan alur ini, setiap perubahan yang dilakukan pengguna di fitur manapun akan langsung tercermin di dashboard, membuat sistem menjadi dinamis dan real-time.