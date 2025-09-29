const express = require('express');
const router = express.Router();
const auth = require('../../middleware/auth');
const { 
  getDashboardSummary,
  getDashboardChartsData,
  getFinancialRecommendations,
  getCurrentBalance,
  getTodayExpenses,
  getRemainingBudget,
  getDailySummary,
  getWeeklySummary,
  getMonthlySummary,
  getYearlySummary
} = require('../../api/controllers/DashboardController');

// Dashboard routes - all protected
router.get('/summary', auth, getDashboardSummary);
router.get('/charts', auth, getDashboardChartsData);
router.get('/recommendations', auth, getFinancialRecommendations);

// Cek Cepat routes - all protected
router.get('/balance', auth, getCurrentBalance);
router.get('/today-expenses', auth, getTodayExpenses);
router.get('/remaining-budget', auth, getRemainingBudget);

// Rekap routes - all protected
router.get('/daily-summary', auth, getDailySummary);
router.get('/weekly-summary', auth, getWeeklySummary);
router.get('/monthly-summary', auth, getMonthlySummary);
router.get('/yearly-summary', auth, getYearlySummary);

module.exports = router;