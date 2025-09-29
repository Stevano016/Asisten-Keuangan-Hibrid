# Panduan Penggunaan Sistem Percakapan Dua Arah Asisten Keuangan

## Skenario Penggunaan

Dalam sistem ini:

- **Nomor Admin (081575817391)**: Nomor yang harus scan QR dan terhubung ke sesi WhatsApp
- **Nomor Bot (6282327835341)**: Nomor "virtual bot" yang merespons pesan

## Cara Kerja

1. Nomor **081575817391** scan QR dan terhubung ke sistem
2. Untuk menguji percakapan dengan bot, kirim pesan dalam format: `nomor_bot: pesan_anda`
3. Sistem akan memproses seolah-olah pesan dikirim dari nomor bot ke sistem
4. Respon akan dikembalikan seolah-olah dari nomor bot

## Contoh Penggunaan

Setelah menghubungkan nomor **081575817391** ke sistem:

Kirim pesan: `6282327835341: Saldo sekarang berapa?`

Maka Anda akan menerima balasan seperti:
```
🤖 BALASAN DARI 6282327835341:

Total saldo kamu saat ini Rp 1.575.000.
```

Lanjutkan dengan:
Kirim pesan: `6282327835341: Sisa budget makan`

Maka Anda akan menerima:
```
🤖 BALASAN DARI 6282327835341:

Budget 'Makanan & Minum' bulan ini tersisa Rp 450.000 dari total Rp 1.000.000.
```

## Format Pesan

Format pesan untuk komunikasi dengan "virtual bot":
```
[nomor_bot]: [pesan_anda]
```

Contoh:
- `6282327835341: Saldo sekarang berapa?`
- `6282327835341: Pengeluaran hari ini`
- `6282327835341: Catat makan siang 25rb`

## Fitur-fitur yang Didukung

### 1. Cek Informasi Keuangan
- "Saldo sekarang berapa?"
- "Pengeluaran hari ini"
- "Sisa budget makan"

### 2. Input Transaksi Baru
- "Catat makan siang 25rb"
- "Bensin 50rb"
- "Gaji bulan ini 5jt"

### 3. Lainnya
- Cek laporan mingguan
- Informasi anggaran
- Catatan keuangan

## Teknologi yang Digunakan

- **Baileys** - Library WhatsApp Business API untuk Node.js
- **Message Proxy** - Sistem untuk menyimulasikan percakapan dari nomor bot
- **Natural Language Processing** - Untuk memahami perintah dalam bahasa alami
- **Manajemen Percakapan** - Untuk menyimpan konteks dan riwayat percakapan

## Catatan Penting

- Hanya nomor **081575817391** yang bisa digunakan untuk mengirim perintah ke sistem
- Sistem mensimulasikan bahwa balasan datang dari nomor **6282327835341**
- Dalam implementasi dunia nyata, diperlukan dua sesi WhatsApp terpisah untuk mencapai efek ini