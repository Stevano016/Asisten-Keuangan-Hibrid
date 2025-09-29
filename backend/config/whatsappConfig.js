// Konfigurasi WhatsApp Service
// File ini berisi konfigurasi untuk service WhatsApp

module.exports = {
  // Konfigurasi WhatsApp
  whatsapp: {
    // Versi Baileys yang digunakan
    version: '6.7.19',
    
    // Browser identifier
    browser: ['Asisten Keuangan', 'Chrome', '1.0.0'],
    
    // Opsi koneksi
    connectionOptions: {
      printQRInTerminal: false,
      syncFullHistory: false,
      markOnlineOnConnect: false,
      generateHighQualityLinkPreview: true
    },
    
    // Path untuk menyimpan session auth
    sessionPath: './whatsapp_auth',
    
    // Timeout untuk koneksi (milidetik)
    connectionTimeout: 30000,
    
    // Interval reconnect (milidetik)
    reconnectInterval: 5000,
    
    // Maksimal percobaan reconnect
    maxReconnectAttempts: 10
  },
  
  // Konfigurasi QR Code
  qrCode: {
    // Ukuran QR Code
    size: 300,
    
    // Margin QR Code
    margin: 2,
    
    // Warna QR Code
    color: {
      dark: '#000000',
      light: '#ffffff'
    }
  },
  
  // Konfigurasi polling
  polling: {
    // Interval polling QR Code (milidetik)
    qrCodeInterval: 2000,
    
    // Maksimal percobaan polling
    maxAttempts: 60,
    
    // Timeout polling (milidetik)
    timeout: 120000
  },
  
  // Konfigurasi pesan
  messages: {
    // Pesan default untuk koneksi
    connectionMessages: {
      connecting: 'Menghubungkan ke WhatsApp...',
      connected: 'WhatsApp berhasil terhubung!',
      disconnected: 'Koneksi WhatsApp terputus',
      error: 'Terjadi kesalahan koneksi WhatsApp'
    },
    
    // Pesan default untuk QR Code
    qrCodeMessages: {
      loading: 'Memuat QR Code...',
      available: 'QR Code tersedia! Silakan scan menggunakan WhatsApp Anda.',
      notAvailable: 'QR Code belum tersedia',
      expired: 'QR Code sudah kadaluarsa. Silakan coba lagi.'
    }
  }
};