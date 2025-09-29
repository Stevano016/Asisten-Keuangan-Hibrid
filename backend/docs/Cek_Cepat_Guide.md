# Panduan Penggunaan Fitur Cek Cepat Asisten Keuangan

Fitur Cek Cepat memungkinkan Anda untuk mendapatkan informasi keuangan penting secara instan melalui percakapan WhatsApp dalam format bahasa alami. Sistem mendukung percakapan dua arah yang alami.

## Perintah yang Didukung

### 1. Cek Saldo Saat Ini
- "Saldo sekarang berapa?"
- "Berapa saldo saya sekarang?"
- "Total uang saya berapa?"
- "Cek saldo"
- "Berapa total saldo saya?"

Respons: "Total saldo kamu saat ini Rp X.XXX.XXX."

### 2. Cek Pengeluaran Hari Ini
- "Pengeluaran hari ini"
- "Berapa pengeluaran saya hari ini?"
- "Uang keluar hari ini berapa?"
- "Cek pengeluaran hari ini"

Respons: "Total pengeluaran hari ini: Rp XX.XXX. Rincian: [Kategori] (Rp X.XXX), [Kategori] (Rp X.XXX)."

### 3. Cek Sisa Budget untuk Kategori Tertentu
- "Sisa budget makan"
- "Sisa anggaran makanan"
- "Budget makanan masih berapa?"
- "Berapa sisa anggaran makanan bulan ini?"
- "Budget transportasi tersisa berapa?"

Respons: "Budget '[Kategori]' bulan ini tersisa Rp XXX.XXX dari total Rp X.XXX.XXX."

### 4. Input Transaksi Baru
- "Catat makan siang 25rb"
- "Bensin 50rb"
- "Gaji bulan ini 5jt"
- "Makan siang 25rb pakai gopay"

Respons: "✅ Dicatat: [Tipe] '[Kategori]' Rp [Jumlah] dari akun [Akun]. Catatan: [Deskripsi]."

## Contoh Percakapan Dua Arah

Berikut adalah contoh percakapan alami yang dapat terjadi:

Pengguna: "Saldo sekarang berapa?"
Bot: "Total saldo kamu saat ini Rp 1.575.000."

Pengguna: "Pengeluaran hari ini"
Bot: "Total pengeluaran hari ini: Rp 75.000. Rincian: Makanan & Minum (Rp 25.000), Transportasi (Rp 50.000)."

Pengguna: "Sisa budget makan"
Bot: "Budget 'Makanan & Minum' bulan ini tersisa Rp 450.000 dari total Rp 1.000.000."

Pengguna: "Catat makan siang 25rb"
Bot: "✅ Dicatat: Pengeluaran 'Makanan' Rp 25.000 dari akun Dompet Tunai. Catatan: Makan siang."

Pengguna: "Sekarang saldo berapa?"
Bot: "Total saldo kamu saat ini Rp 1.550.000." (telah dikurangi dengan transaksi terakhir)

## Cara Menggunakan

1. Nomor WhatsApp +6282327835341 telah dikonfigurasi untuk mengakses sistem Asisten Keuangan
2. Kirim salah satu perintah di atas dalam bahasa alami dari nomor tersebut
3. Tunggu respons otomatis dari bot

## Contoh Percakapan Lengkap

Pengguna: "Saldo sekarang berapa?"
Bot: "Total saldo kamu saat ini Rp 1.575.000."

Pengguna: "Pengeluaran hari ini"
Bot: "Total pengeluaran hari ini: Rp 75.000. Rincian: Makanan & Minum (Rp 25.000), Transportasi (Rp 50.000)."

Pengguna: "Sisa budget makan"
Bot: "Budget 'Makanan & Minum' bulan ini tersisa Rp 450.000 dari total Rp 1.000.000."

## Teknologi yang Digunakan

- WhatsApp Business API melalui library Baileys
- Natural Language Processing (NLP) untuk memahami perintah dalam bahasa alami
- Integrasi dengan sistem database keuangan yang sudah ada
- Endpoint API khusus untuk permintaan informasi cepat

## Setup dan Fungsi

Nomor **6282327835341** adalah nomor yang berfungsi sebagai **bot asisten keuangan**.
- Nomor inilah yang harus menghubungkan ke sesi WhatsApp (scan QR code)
- Ketika seseorang mengirim pesan ke nomor **6282327835341**, maka bot akan merespons
- Respon dikirim seolah-olah dari nomor **6282327835341** itu sendiri

Dalam implementasi ini, bot menerima pesan dari semua nomor WhatsApp.

Catatan: Pastikan data keuangan Anda sudah terisi dalam sistem agar informasi yang ditampilkan akurat.