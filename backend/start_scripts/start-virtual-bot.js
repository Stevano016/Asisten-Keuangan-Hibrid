#!/usr/bin/env node

console.log('===============================================');
console.log('  Asisten Keuangan - Virtual Bot System');
console.log('===============================================');
console.log('');
console.log('Langkah-langkah penggunaan:');
console.log('1. Pastikan nomor 081575817391 tersedia untuk scan QR');
console.log('2. Jalankan perintah: node server-whatsapp.js');
console.log('3. Scan QR code yang muncul dengan nomor 081575817391');
console.log('4. Setelah terhubung, kirim pesan dalam format:');
console.log('   [nomor_tujuan]: [pesan_anda]');
console.log('   Contoh: 6282327835341: Saldo sekarang berapa?');
console.log('');
console.log('Sistem akan mensimulasikan bahwa nomor 6282327835341');
console.log('bertindak sebagai bot dan merespons pesan Anda.');
console.log('===============================================');

// This script starts the server with WhatsApp integration
console.log('Starting Asisten Keuangan with WhatsApp integration...');
console.log('Make sure to scan the QR code that will appear in the terminal to connect your WhatsApp account (081575817391).');

require('./server-whatsapp.js');