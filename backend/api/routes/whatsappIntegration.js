const express = require('express');
const router = express.Router();
const auth = require('../../middleware/auth');
const {
  getWhatsAppIntegration,
  createOrUpdateWhatsAppIntegration,
  deleteWhatsAppIntegration,
  updateConnectionStatus,
  getQRCode
} = require('../controllers/WhatsAppIntegrationController');

// Routes yang dilindungi dengan autentikasi
router.get('/', auth, getWhatsAppIntegration);
router.post('/', auth, createOrUpdateWhatsAppIntegration);
router.delete('/', auth, deleteWhatsAppIntegration);
router.put('/status', auth, updateConnectionStatus);
router.get('/qr-code', auth, getQRCode);

module.exports = router;