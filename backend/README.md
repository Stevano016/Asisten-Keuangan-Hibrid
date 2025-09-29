# Asisten Keuangan Hibrid - Backend

Backend untuk aplikasi Asisten Keuangan Hibrid.

## Struktur Folder

- **`api/`** - API endpoints dan controllers
- **`checks/`** - Script untuk memeriksa dan menguji sistem
- **`config/`** - Konfigurasi aplikasi
- **`docs/`** - Dokumentasi dalam format Markdown
- **`middleware/`** - Middleware Express
- **`migrations/`** - Migration database
- **`servers/`** - File server utama
- **`sql/`** - File SQL untuk database
- **`start_scripts/`** - Script untuk memulai aplikasi
- **`test/`** - File test (unit, integrasi, e2e)
- **`utils/`** - Utilitas dan helper functions
- **`whatsapp_auth/`** - File autentikasi WhatsApp

## Instalasi

```bash
npm install
```

## Menjalankan Aplikasi

### Server Utama
```bash
npm start
```

### Server WhatsApp
```bash
npm run start:whatsapp
```

### Mode Development
```bash
npm run dev
```

### Virtual Bot
```bash
npm run start:virtual
```

## Migrasi Database
```bash
npm run migrate
```

## Test

### Menjalankan Semua Test
```bash
npm test
```

### Test Unit
```bash
npm run test:unit
```

### Test Integrasi
```bash
npm run test:integration
```

### Test dengan Watch Mode
```bash
npm run test:watch
```

### Test dengan Coverage
```bash
npm run test:coverage
```

## Struktur Database

Aplikasi ini menggunakan MySQL sebagai database. Struktur tabel didefinisikan dalam model Sequelize di folder `api/models`.

## Konfigurasi Lingkungan

Salin file `.env.example` ke `.env` dan sesuaikan nilai-nilai konfigurasi sesuai kebutuhan.