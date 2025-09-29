const express = require('express');
const router = express.Router();
const auth = require('../../middleware/auth'); // Sesuaikan path jika berbeda
const proactiveMessenger = require('../../utils/proactiveMessenger');

// Endpoint untuk mengirim pesan proaktif (hanya untuk admin/otomatisasi)
// Untuk testing sementara tanpa auth
router.post('/send-proactive-message', async (req, res) => {
  try {
    const { phoneNumber, message } = req.body;

    if (!phoneNumber || !message) {
      return res.status(400).json({
        success: false,
        message: 'Phone number and message are required'
      });
    }

    await proactiveMessenger.sendMessage(phoneNumber, message);

    res.status(200).json({
      success: true,
      message: 'Proactive message sent successfully'
    });
  } catch (error) {
    console.error('Error sending proactive message:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Endpoint untuk mengirim ringkasan harian
router.post('/send-daily-summary', async (req, res) => {
  try {
    const { phoneNumber } = req.body;

    if (!phoneNumber) {
      return res.status(400).json({
        success: false,
        message: 'Phone number is required'
      });
    }

    // Dalam implementasi sebenarnya, data ringkasan akan diambil dari database
    const summaryData = {
      totalBalance: 1575000,
      dailyExpenses: 75000,
      remainingFoodBudget: 450000
    };

    await proactiveMessenger.sendDailySummary(phoneNumber, summaryData);

    res.status(200).json({
      success: true,
      message: 'Daily summary sent successfully'
    });
  } catch (error) {
    console.error('Error sending daily summary:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;