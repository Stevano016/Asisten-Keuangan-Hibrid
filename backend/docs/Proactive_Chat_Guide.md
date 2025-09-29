# Panduan Penggunaan Fitur Percakapan Dua Arah Asisten Keuangan

## Fitur-fitur Utama

### 1. Percakapan Responsif
- Pengguna mengirim pesan: "Saldo sekarang berapa?"
- Bot merespons: "Total saldo kamu saat ini Rp 1.575.000."
- Pengguna melanjutkan: "Sisa budget makan?"
- Bot merespons: "Budget 'Makanan & Minum' bulan ini tersisa Rp 450.000 dari total Rp 1.000.000."

### 2. Percakapan Inisiatif (Proaktif) dari Bot
Bot juga dapat mengirim pesan proaktif ke pengguna, seperti:
- Pengingat harian: "🔔 Ringkasan Harian Anda: Saldo: Rp 1.575.000, Pengeluaran hari ini: Rp 75.000"
- Peringatan saldo rendah: "⚠️ Peringatan Saldo Rendah! Saldo Anda Rp 250.000"
- Peringatan anggaran: "⚠️ Peringatan Anggaran Makanan! Anda telah menggunakan 80% dari anggaran bulan ini"

## Penggunaan

### Percakapan Dua Arah
Pengguna dapat memulai percakapan kapan saja dengan mengirimkan perintah seperti:
- "Saldo sekarang berapa?"
- "Pengeluaran hari ini"
- "Sisa budget makan"
- "Catat makan siang 25rb"
- "Cek laporan mingguan"

### Endpoint API untuk Pengiriman Proaktif
Sistem juga menyediakan endpoint untuk mengirim pesan proaktif:
- `POST /api/proactive/send-proactive-message` - Kirim pesan kustom
- `POST /api/proactive/send-daily-summary` - Kirim ringkasan harian

Contoh penggunaan via API:
```
POST /api/proactive/send-proactive-message
{
  "phoneNumber": "6282327835341",
  "message": "Halo! Jangan lupa cek anggaran makanan Anda hari ini."
}
```

## Contoh Percakapan Lengkap Dua Arah

**Pengguna:** "Saldo sekarang berapa?"
**Bot:** "Total saldo kamu saat ini Rp 1.575.000."

**Pengguna:** "Pengeluaran hari ini"
**Bot:** "Total pengeluaran hari ini: Rp 75.000. Rincian: Makanan & Minum (Rp 25.000), Transportasi (Rp 50.000)."

**Bot (proaktif, sebagai pengingat harian):** "🔔 Ringkasan Harian Anda: Saldo: Rp 1.575.000, Pengeluaran hari ini: Rp 75.000, Sisa anggaran makan: Rp 450.000"

**Pengguna:** "Catat makan siang 25rb"
**Bot:** "✅ Dicatat: Pengeluaran 'Makanan' Rp 25.000 dari akun Dompet Tunai. Catatan: Makan siang."

## Teknologi yang Digunakan

- **Baileys** - Library WhatsApp Business API untuk Node.js
- **qrcode** - Untuk membuat QR code dalam bentuk gambar
- **Manajemen Percakapan** - Sistem untuk menyimpan konteks dan riwayat percakapan
- **Pengirim Proaktif** - Sistem untuk memungkinkan bot mengirim pesan inisiatif
- **Scheduler** - Pengaturan pengiriman pesan otomatis

## Setup dan Keamanan

### Setup Bot
1. Nomor **6282327835341** harus yang **menghubungkan ke sesi WhatsApp** dengan cara scan QR code
2. Setelah terhubung, nomor ini berfungsi sebagai **bot asisten keuangan**
3. Pihak lain mengirim pesan ke nomor **6282327835341** untuk berinteraksi dengan bot

### Keamanan
- Sistem hanya akan merespons pesan dari **nomor yang terdaftar** (dalam pengembangan ini, semua nomor bisa mengakses karena nomor 6282327835341 berfungsi sebagai bot)
- Dalam implementasi produksi, Anda bisa menambahkan filter untuk hanya merespons dari nomor tertentu

### Catatan:
- Pastikan data keuangan Anda sudah terisi dalam sistem agar informasi yang ditampilkan akurat
- Gunakan nomor yang diotorisasi untuk berinteraksi dengan bot
- QR code yang dihasilkan (whatsapp-qr.png) harus di-scan dari nomor yang diotorisasi