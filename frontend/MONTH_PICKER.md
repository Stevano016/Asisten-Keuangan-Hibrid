# Penambahan Komponen MonthPicker

## Perubahan yang Dilakukan

### 1. Dibuat Komponen MonthPicker
- Komponen `MonthPicker.js` dibuat untuk memilih bulan secara visual
- Memiliki tampilan grid untuk bulan-bulan dalam satu tahun
- Dilengkapi dengan navigasi tahun (prev/next)
- Tetap menyertakan dropdown month sebagai fallback
- Menampilkan hanya bulan-bulan yang tersedia (dalam 12 bulan terakhir)

### 2. Diintegrasikan ke BudgetManagement
- Menggantikan dropdown bulan sederhana dengan komponen MonthPicker
- Fungsionalitas tetap sama, tapi UI lebih interaktif
- Pemilihan bulan kini lebih visual dan mudah digunakan

## Fitur MonthPicker
- **Navigasi Tahun**: Tombol untuk berpindah antar tahun
- **Tampilan Grid**: Bulan-bulan disajikan dalam grid 3x4
- **Highlight Pilihan**: Bulan yang dipilih ditandai berbeda
- **Batasan Waktu**: Hanya menampilkan bulan-bulan dalam 12 bulan terakhir
- **Fallback Dropdown**: Tetap menyertakan dropdown tradisional

## Manfaat
- UI menjadi lebih interaktif dan menarik
- Pengguna lebih mudah memilih bulan tertentu
- Meningkatkan pengalaman pengguna secara keseluruhan
- Konsisten dengan prinsip desain aplikasi

## Teknis
- Komponen dibuat reusable untuk digunakan di tempat lain
- Menggunakan logika tanggal standar JavaScript
- Mendukung mode gelap (dark mode)
- Diresponsif untuk berbagai ukuran layar

Dengan penambahan komponen MonthPicker, pengalaman pengguna dalam memilih bulan untuk manajemen anggaran menjadi lebih baik dan visual.