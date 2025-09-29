const express = require('express');
const router = express.Router();
const auth = require('../../middleware/auth');
const WhatsAppIntegrationService = require('../../services/WhatsAppIntegrationService');
const WhatsAppIntegration = require('../../api/models/WhatsAppIntegration');

// Mendapatkan status koneksi
router.get('/connection-status', auth, async (req, res) => {
  try {
    const userId = req.userId;
    console.log(`Getting connection status for user ${userId}`);

    const integration = await WhatsAppIntegration.findOne({
      where: { userId: userId }
    });

    if (!integration) {
      console.log(`No integration found for user ${userId}`);
      return res.status(200).json({
        success: true,
        data: {
          status: 'not_configured',
          message: 'Belum ada konfigurasi integrasi WhatsApp'
        }
      });
    }

    // Jika sedang connecting dan ada QR code, kembalikan QR code
    if (integration.connectionStatus === 'connecting' && integration.qrCode) {
      console.log(`Returning QR Code for user ${userId}`);
      return res.status(200).json({
        success: true,
        data: {
          status: 'connecting',
          dbStatus: integration.connectionStatus,
          isConnected: integration.isConnected,
          phoneNumber: integration.phoneNumber,
          qrCode: integration.qrCode,
          lastConnected: integration.lastConnected,
          lastDisconnected: integration.lastDisconnected
        }
      });
    }

    // Cek status koneksi aktual
    const actualConnectionStatus = WhatsAppIntegrationService.getConnectionStatus(userId);
    console.log(`Actual connection status for user ${userId}: ${actualConnectionStatus}`);
    
    res.status(200).json({
      success: true,
      data: {
        status: actualConnectionStatus,
        dbStatus: integration.connectionStatus,
        isConnected: integration.isConnected,
        phoneNumber: integration.phoneNumber,
        lastConnected: integration.lastConnected,
        lastDisconnected: integration.lastDisconnected,
        qrCode: integration.qrCode // Kembalikan QR code jika ada
      }
    });
  } catch (error) {
    console.error('Error in connection-status:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Membuat koneksi WhatsApp
router.post('/connect', auth, async (req, res) => {
  try {
    const userId = req.userId;
    console.log(`Creating WhatsApp connection for user ${userId}`);

    // Cek apakah user sudah memiliki konfigurasi integrasi
    const integration = await WhatsAppIntegration.findOne({
      where: { userId: userId }
    });

    if (!integration) {
      return res.status(400).json({
        success: false,
        message: 'Silakan konfigurasi integrasi WhatsApp terlebih dahulu'
      });
    }

    // Buat koneksi
    await WhatsAppIntegrationService.createConnection(userId);

    res.status(200).json({
      success: true,
      message: 'Menghubungkan ke WhatsApp... Silakan tunggu QR Code muncul'
    });
  } catch (error) {
    console.error('Error in connect:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Memutuskan koneksi WhatsApp
router.post('/disconnect', auth, async (req, res) => {
  try {
    const userId = req.userId;
    console.log(`Disconnecting WhatsApp for user ${userId}`);

    await WhatsAppIntegrationService.disconnect(userId);

    res.status(200).json({
      success: true,
      message: 'Koneksi WhatsApp berhasil diputus'
    });
  } catch (error) {
    console.error('Error in disconnect:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Mengirim pesan test
router.post('/send-test-message', auth, async (req, res) => {
  try {
    const userId = req.userId;
    const { phoneNumber, message } = req.body;

    if (!phoneNumber || !message) {
      return res.status(400).json({
        success: false,
        message: 'Nomor telepon dan pesan diperlukan'
      });
    }

    const result = await WhatsAppIntegrationService.sendMessage(userId, phoneNumber, message);

    res.status(200).json({
      success: true,
      message: 'Pesan berhasil dikirim',
      data: result
    });
  } catch (error) {
    console.error('Error in send-test-message:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;