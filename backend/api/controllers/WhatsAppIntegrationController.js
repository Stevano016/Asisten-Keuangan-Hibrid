const WhatsAppIntegration = require('../models/WhatsAppIntegration');
const { Op } = require('sequelize');
const QRCode = require('qrcode');

// Mendapatkan konfigurasi integrasi WhatsApp untuk user
const getWhatsAppIntegration = async (req, res) => {
  try {
    const userId = req.userId;

    const integration = await WhatsAppIntegration.findOne({
      where: { userId: userId }
    });

    if (!integration) {
      return res.status(200).json({
        success: true,
        data: null,
        message: 'Belum ada konfigurasi integrasi WhatsApp'
      });
    }

    res.status(200).json({
      success: true,
      data: {
        id: integration.id,
        phoneNumber: integration.phoneNumber,
        isConnected: integration.isConnected,
        connectionStatus: integration.connectionStatus,
        lastConnected: integration.lastConnected,
        lastDisconnected: integration.lastDisconnected,
        qrCode: integration.qrCode,
        errorMessage: integration.errorMessage,
        createdAt: integration.createdAt,
        updatedAt: integration.updatedAt
      }
    });
  } catch (error) {
    console.error('Error in getWhatsAppIntegration:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Membuat atau memperbarui konfigurasi integrasi WhatsApp
const createOrUpdateWhatsAppIntegration = async (req, res) => {
  try {
    const userId = req.userId;
    const { phoneNumber } = req.body;

    // Validasi nomor telepon
    if (!phoneNumber) {
      return res.status(400).json({
        success: false,
        message: 'Nomor telepon diperlukan'
      });
    }

    // Membersihkan nomor telepon (menghapus karakter non-digit kecuali + di awal)
    let cleanPhoneNumber = phoneNumber.replace(/[^0-9+]/g, '');
    if (cleanPhoneNumber.startsWith('0')) {
      cleanPhoneNumber = '+62' + cleanPhoneNumber.substring(1);
    } else if (cleanPhoneNumber.startsWith('62')) {
      cleanPhoneNumber = '+62' + cleanPhoneNumber.substring(2);
    }

    // Cek apakah sudah ada konfigurasi untuk user ini
    let integration = await WhatsAppIntegration.findOne({
      where: { userId: userId }
    });

    if (integration) {
      // Update konfigurasi yang ada
      await integration.update({
        phoneNumber: cleanPhoneNumber,
        isConnected: false,
        connectionStatus: 'disconnected',
        sessionId: null,
        qrCode: null,
        errorMessage: null
      });
    } else {
      // Buat konfigurasi baru
      integration = await WhatsAppIntegration.create({
        userId: userId,
        phoneNumber: cleanPhoneNumber,
        isConnected: false,
        connectionStatus: 'disconnected'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Konfigurasi integrasi WhatsApp berhasil disimpan',
      data: {
        id: integration.id,
        phoneNumber: integration.phoneNumber,
        isConnected: integration.isConnected,
        connectionStatus: integration.connectionStatus
      }
    });
  } catch (error) {
    console.error('Error in createOrUpdateWhatsAppIntegration:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Menghapus konfigurasi integrasi WhatsApp
const deleteWhatsAppIntegration = async (req, res) => {
  try {
    const userId = req.userId;

    const integration = await WhatsAppIntegration.findOne({
      where: { userId: userId }
    });

    if (!integration) {
      return res.status(404).json({
        success: false,
        message: 'Konfigurasi integrasi WhatsApp tidak ditemukan'
      });
    }

    await integration.destroy();

    res.status(200).json({
      success: true,
      message: 'Konfigurasi integrasi WhatsApp berhasil dihapus'
    });
  } catch (error) {
    console.error('Error in deleteWhatsAppIntegration:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Memperbarui status koneksi
const updateConnectionStatus = async (req, res) => {
  try {
    const userId = req.userId;
    const { status, sessionId, qrCode, errorMessage } = req.body;

    const integration = await WhatsAppIntegration.findOne({
      where: { userId: userId }
    });

    if (!integration) {
      return res.status(404).json({
        success: false,
        message: 'Konfigurasi integrasi WhatsApp tidak ditemukan'
      });
    }

    const updateData = {
      connectionStatus: status
    };

    if (sessionId) updateData.sessionId = sessionId;
    if (qrCode) updateData.qrCode = qrCode;
    if (errorMessage) updateData.errorMessage = errorMessage;

    if (status === 'connected') {
      updateData.isConnected = true;
      updateData.lastConnected = new Date();
    } else if (status === 'disconnected') {
      updateData.isConnected = false;
      updateData.lastDisconnected = new Date();
    }

    await integration.update(updateData);

    res.status(200).json({
      success: true,
      message: 'Status koneksi berhasil diperbarui',
      data: {
        id: integration.id,
        connectionStatus: integration.connectionStatus,
        isConnected: integration.isConnected,
        qrCode: integration.qrCode
      }
    });
  } catch (error) {
    console.error('Error in updateConnectionStatus:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Mendapatkan QR Code untuk koneksi
const getQRCode = async (req, res) => {
  try {
    const userId = req.userId;
    console.log(`Getting QR Code for user ${userId}`);

    const integration = await WhatsAppIntegration.findOne({
      where: { userId: userId }
    });

    if (!integration) {
      console.log(`Integration not found for user ${userId}`);
      return res.status(404).json({
        success: false,
        message: 'Konfigurasi integrasi WhatsApp tidak ditemukan'
      });
    }

    // Jika ada QR code, kembalikan
    if (integration.qrCode) {
      console.log(`QR Code found for user ${userId}`);
      return res.status(200).json({
        success: true,
        data: {
          qrCode: integration.qrCode,
          phoneNumber: integration.phoneNumber,
          connectionStatus: integration.connectionStatus
        }
      });
    }

    console.log(`No QR Code available for user ${userId}`);
    res.status(200).json({
      success: true,
      data: null,
      message: 'QR Code belum tersedia'
    });
  } catch (error) {
    console.error('Error in getQRCode:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  getWhatsAppIntegration,
  createOrUpdateWhatsAppIntegration,
  deleteWhatsAppIntegration,
  updateConnectionStatus,
  getQRCode
};