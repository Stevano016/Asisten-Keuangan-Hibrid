const { 
  default: makeWASocket, 
  useMultiFileAuthState, 
  fetchLatestBaileysVersion, 
  Browsers,
  DisconnectReason
} = require('@whiskeysockets/baileys');
const pino = require('pino');
const QRCode = require('qrcode');
const WhatsAppIntegration = require('../api/models/WhatsAppIntegration');
const { Op } = require('sequelize');

class WhatsAppIntegrationService {
  constructor() {
    this.sockets = new Map(); // Menyimpan koneksi aktif
    this.intervals = new Map(); // Menyimpan interval untuk reconnect
  }

  // Membuat koneksi WhatsApp untuk user
  async createConnection(userId) {
    try {
      console.log(`Creating WhatsApp connection for user ${userId}`);
      
      // Cek apakah user sudah memiliki konfigurasi integrasi
      const integration = await WhatsAppIntegration.findOne({
        where: { userId: userId }
      });

      if (!integration) {
        throw new Error('Konfigurasi integrasi WhatsApp tidak ditemukan');
      }

      // Cek apakah sudah ada koneksi aktif
      if (this.sockets.has(userId)) {
        const existingSocket = this.sockets.get(userId);
        if (existingSocket.ws.readyState === existingSocket.ws.OPEN) {
          console.log(`Connection already active for user ${userId}`);
          // Update status di database
          await integration.update({
            connectionStatus: 'connected',
            isConnected: true
          });
          return;
        }
        // Hapus koneksi yang tidak aktif
        this.sockets.delete(userId);
      }

      // Path untuk menyimpan session auth
      const sessionPath = `./whatsapp_auth/user_${userId}`;
      
      // Setup auth state
      const { state, saveCreds } = await useMultiFileAuthState(sessionPath);
      
      // Fetch latest version
      const { version } = await fetchLatestBaileysVersion();
      
      // Buat koneksi
      const sock = makeWASocket({
        version,
        logger: pino({ level: 'silent' }),
        printQRInTerminal: false,
        browser: Browsers.baileys('Desktop'),
        auth: state,
        msgRetryCounterMap: {},
        markOnlineOnConnect: false,
        generateHighQualityLinkPreview: true,
        syncFullHistory: false
      });

      // Simpan koneksi
      this.sockets.set(userId, sock);

      // Event handlers
      sock.ev.on('connection.update', async (update) => {
        const { connection, lastDisconnect, qr } = update;
        console.log(`Connection update for user ${userId}:`, { connection, hasQR: !!qr });
        
        if (qr) {
          console.log(`QR Code received for user ${userId}`);
          // Generate QR code
          try {
            const qrCodeDataUrl = await QRCode.toDataURL(qr);
            console.log(`QR Code generated for user ${userId}`);
            
            // Update integration record with QR code
            await integration.update({
              qrCode: qrCodeDataUrl,
              connectionStatus: 'connecting'
            });
            
            console.log(`QR Code saved to database for user ${userId}`);
          } catch (error) {
            console.error(`Error generating QR code for user ${userId}:`, error);
          }
        }
        
        if (connection === 'close') {
          const shouldReconnect = (lastDisconnect?.error)?.output?.statusCode !== DisconnectReason.loggedOut;
          console.log(`WhatsApp connection closed for user ${userId}`, { shouldReconnect });
          
          await integration.update({
            isConnected: false,
            connectionStatus: shouldReconnect ? 'disconnected' : 'error',
            lastDisconnected: new Date(),
            errorMessage: shouldReconnect ? null : (lastDisconnect?.error?.message || 'Disconnected')
          });

          if (shouldReconnect) {
            console.log(`Reconnecting WhatsApp for user ${userId}...`);
            setTimeout(() => {
              this.createConnection(userId);
            }, 5000);
          } else {
            console.log(`WhatsApp disconnected for user ${userId}`);
            this.sockets.delete(userId);
          }
        }
        
        if (connection === 'open') {
          console.log(`WhatsApp connected for user ${userId}`);
          await integration.update({
            isConnected: true,
            connectionStatus: 'connected',
            lastConnected: new Date(),
            qrCode: null,
            errorMessage: null
          });
        }
      });

      sock.ev.on('creds.update', saveCreds);

      // Handler untuk pesan masuk
      sock.ev.on('messages.upsert', async (m) => {
        if (m.type !== 'notify') return;
        
        for (const msg of m.messages) {
          // Proses pesan (implementasi sesuai kebutuhan)
          await this.handleIncomingMessage(userId, msg);
        }
      });

      return sock;
    } catch (error) {
      console.error(`Error creating WhatsApp connection for user ${userId}:`, error);
      throw error;
    }
  }

  // Menangani pesan masuk
  async handleIncomingMessage(userId, message) {
    try {
      // Implementasi penanganan pesan masuk
      // Ini bisa dihubungkan dengan sistem NLP yang sudah ada
      
      const messageContent = message.message?.conversation || 
                            message.message?.extendedTextMessage?.text || 
                            '';
                            
      if (!messageContent) return;

      // Kirim ke sistem pemrosesan pesan yang sudah ada
      // Misalnya: await processWhatsAppMessage(userId, messageContent);
      
      console.log(`Received message from user ${userId}: ${messageContent}`);
      
    } catch (error) {
      console.error(`Error handling incoming message for user ${userId}:`, error);
    }
  }

  // Mengirim pesan
  async sendMessage(userId, phoneNumber, message) {
    try {
      const sock = this.sockets.get(userId);
      if (!sock) {
        throw new Error('Koneksi WhatsApp tidak ditemukan');
      }

      // Format nomor telepon (pastikan format internasional)
      let formattedNumber = phoneNumber.replace(/[^0-9]/g, '');
      if (formattedNumber.startsWith('0')) {
        formattedNumber = '62' + formattedNumber.substring(1);
      } else if (!formattedNumber.startsWith('62')) {
        throw new Error('Format nomor telepon tidak valid');
      }
      formattedNumber = formattedNumber + '@s.whatsapp.net';

      const result = await sock.sendMessage(formattedNumber, { text: message });
      return result;
    } catch (error) {
      console.error(`Error sending WhatsApp message for user ${userId}:`, error);
      throw error;
    }
  }

  // Memutuskan koneksi
  async disconnect(userId) {
    try {
      const sock = this.sockets.get(userId);
      if (sock) {
        await sock.logout();
        this.sockets.delete(userId);
      }

      // Update status di database
      const integration = await WhatsAppIntegration.findOne({
        where: { userId: userId }
      });

      if (integration) {
        await integration.update({
          isConnected: false,
          connectionStatus: 'disconnected',
          lastDisconnected: new Date(),
          qrCode: null
        });
      }
      
      console.log(`WhatsApp disconnected for user ${userId}`);
    } catch (error) {
      console.error(`Error disconnecting WhatsApp for user ${userId}:`, error);
    }
  }

  // Mendapatkan status koneksi
  getConnectionStatus(userId) {
    const sock = this.sockets.get(userId);
    if (!sock) {
      return 'disconnected';
    }
    
    return sock.ws.readyState === sock.ws.OPEN ? 'connected' : 'disconnected';
  }

  // Memeriksa dan memulihkan koneksi yang hilang
  async checkAndRestoreConnections() {
    try {
      // Cari semua integrasi yang seharusnya terhubung
      const integrations = await WhatsAppIntegration.findAll({
        where: {
          isConnected: true,
          connectionStatus: 'connected'
        }
      });

      for (const integration of integrations) {
        const userId = integration.userId;
        
        // Jika tidak ada koneksi aktif, coba koneksi ulang
        if (!this.sockets.has(userId)) {
          console.log(`Restoring connection for user ${userId}`);
          setTimeout(() => {
            this.createConnection(userId);
          }, 1000);
        }
      }
    } catch (error) {
      console.error('Error checking connections:', error);
    }
  }
}

// Singleton instance
const whatsappIntegrationService = new WhatsAppIntegrationService();

// Jalankan pengecekan koneksi secara berkala
setInterval(() => {
  whatsappIntegrationService.checkAndRestoreConnections();
}, 30000); // Cek setiap 30 detik

module.exports = whatsappIntegrationService;