const express = require('express');
const router = express.Router();
const auth = require('../../middleware/auth');
const { 
  createTransaction, 
  getTransactions, 
  getTransactionById, 
  updateTransaction, 
  deleteTransaction,
  getTransactionSummary
} = require('../../api/controllers/TransactionController');

// All routes are protected
router.route('/')
  .post(auth, createTransaction)
  .get(auth, getTransactions);

router.route('/summary')
  .get(auth, getTransactionSummary);

router.route('/:id')
  .get(auth, getTransactionById)
  .put(auth, updateTransaction)
  .delete(auth, deleteTransaction);

module.exports = router;