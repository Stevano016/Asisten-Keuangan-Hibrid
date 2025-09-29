const express = require('express');
const router = express.Router();
const auth = require('../../middleware/auth');
const { 
  createAccount, 
  getAccounts, 
  getAccountById, 
  updateAccount, 
  deleteAccount,
  toggleAccountStatus
} = require('../controllers/AccountController');

// All routes are protected
router.route('/')
  .post(auth, createAccount)
  .get(auth, getAccounts);

router.route('/:id')
  .get(auth, getAccountById)
  .put(auth, updateAccount)
  .delete(auth, deleteAccount);

router.route('/:id/toggle-status').put(auth, toggleAccountStatus);

module.exports = router;