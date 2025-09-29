# Folder Test

Folder ini berisi berbagai jenis test untuk Asisten Keuangan.

## Struktur Folder

### integration/
Test integrasi yang menguji interaksi antar komponen atau modul, termasuk:
- API endpoints
- Integrasi database
- Proses bisnis kompleks
- Fungsi-fungsi dashboard
- Fungsi-fungsi whatsapp
- Integrasi antar model

### unit/
Test unit yang menguji fungsi, metode, atau kelas secara individual.

### e2e/
Test end-to-end yang menguji alur bisnis secara menyeluruh dari sisi pengguna.

## File Test Saat Ini

### Integration Test
- dashboard.test.js
- test_dashboard.js
- test-*.js (berbagai test untuk fungsionalitas spesifik)
- verify-*.js (verifikasi sistem)
- debug-*.js (debug test)
- final-integration-test.js

## Penamaan Test

File test mengikuti format:
- `test-nama-fungsi.js` - untuk test fungsionalitas spesifik
- `nama-fungsi.test.js` - untuk test modern (rekomendasi)
- `verify-*.js` - untuk verifikasi sistem
- `debug-*.js` - untuk test debugging

## Panduan Menjalankan Test

### Semua test
```bash
npm test
```

### Test spesifik
```bash
npm test test/integration/test_dashboard.js
```

### Test dalam mode watch
```bash
npm test -- --watch
```

## Jenis-jenis Test

1. **Test Fungsionalitas** - Menguji fungsi spesifik
2. **Test Integrasi API** - Menguji endpoint API
3. **Test Integrasi Database** - Menguji operasi database
4. **Test Verifikasi Sistem** - Memverifikasi bahwa sistem berjalan sebagaimana mestinya