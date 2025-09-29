# Panduan Penggunaan Asisten Keuangan dengan Bot WhatsApp

## Skenario Penggunaan yang Dapat Diimplementasikan

### Skenario Realistis (Disarankan):
- **Nomor Bot (6282327835341)**: Nomor ini **harus** yang scan QR dan terhubung ke sesi WhatsApp
- **Pihak Eksternal**: Bisa mengirim pesan ke nomor **6282327835341**
- **Bot**: Akan merespons pesan dari **6282327835341** (nomor yang sama)

### Alur Percakapan:
1. Nomor **6282327835341** scan QR dan terhubung ke sistem
2. Seseorang (misalnya 08111222333) mengirim pesan ke **6282327835341**
3. Bot merespons dari **6282327835341** ke 08111222333
4. 081111222333 bisa merespons kembali ke **6282327835341**
5. Bot merespons lagi dari **6282327835341**
6. Dan seterusnya...

## Penjelasan Teknis

Dalam arsitektur WhatsApp Business API dan library Baileys:
- **Hanya nomor yang terhubung ke sesi** yang bisa menerima dan mengirim pesan
- Tidak mungkin untuk mengirim pesan dari nomor yang berbeda tanpa mengganti sesi
- Untuk mencapai efek "nomor X merespons", maka nomor X harus yang terhubung ke sesi

## Alternatif untuk Skenario Anda

Jika Anda ingin **081575817391** yang scan QR tetapi **6282327835341** yang merespons, maka diperlukan:
- Dua perangkat/ponsel terpisah
- Dua sesi Baileys terpisah
- Sistem forwarding pesan antar sesi

Ini adalah implementasi yang kompleks dan memerlukan pengelolaan dua sesi secara bersamaan.

## Konfigurasi untuk Skenario Disarankan

### 1. File Konfigurasi Bot (whatsappSettings.js)
```javascript
module.exports = {
  // Nomor bot yang akan digunakan
  botNumber: '6282327835341',
  
  // Apakah semua nomor diperbolehkan mengirim pesan
  allowAllSenders: true,
  
  // Jika allowAllSenders false, daftar nomor yang diizinkan
  authorizedNumbers: [
    // Tambahkan nomor jika ingin membatasi
  ],
  
  // Setting lainnya
  messageTimeout: 30000,
  qrTimeout: 120000,
  reconnectDelay: 5000,
  maxReconnectionAttempts: 10
};
```

### 2. Cara Menggunakan
- Scan QR code dengan **6282327835341**
- Sistem siap menerima pesan dari siapapun
- Balasan akan dikirim dari nomor **6282327835341**

## Format Pesan yang Didukung
- "Saldo sekarang berapa?"
- "Pengeluaran hari ini"
- "Sisa budget makan"
- "Catat makan siang 25rb"
- Dan lainnya...

Catatan: Dalam implementasi sekarang, nomor yang scan QR adalah nomor yang digunakan untuk mengirim pesan balasan.