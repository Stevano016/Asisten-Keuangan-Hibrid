const express = require('express');
const router = express.Router();
const auth = require('../../middleware/auth');
const { 
  getTransactionSummary 
} = require('../../api/controllers/TransactionController');
const {
  getFinancialGoalsSummary
} = require('../../api/controllers/FinancialGoalController');

// Protected routes for reports
router.get('/transactions', auth, getTransactionSummary);
router.get('/financial-goals', auth, getFinancialGoalsSummary);

// Additional report endpoints can be added here
// For example: 
// router.get('/cash-flow', auth, getCashFlowReport);
// router.get('/expense-categories', auth, getExpenseCategoriesReport);
// router.get('/income-expense-comparison', auth, getIncomeExpenseComparison);

module.exports = router;