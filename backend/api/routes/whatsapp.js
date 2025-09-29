const express = require('express');
const router = express.Router();
const auth = require('../../middleware/auth');
const { processWhatsAppMessage, testNLP, handleQuickCheckRequest } = require('../controllers/WhatsAppController');

// All routes are protected
router.post('/whatsapp-webhook', auth, processWhatsAppMessage);
router.post('/test-nlp', auth, testNLP);
router.post('/quick-check', auth, handleQuickCheckRequest);

module.exports = router;