const express = require('express');
const router = express.Router();
const auth = require('../../middleware/auth');
const { 
  createFinancialGoal, 
  getFinancialGoals, 
  getFinancialGoalById, 
  updateFinancialGoal, 
  deleteFinancialGoal,
  getFinancialGoalsSummary
} = require('../../api/controllers/FinancialGoalController');

// All routes are protected
router.route('/')
  .post(auth, createFinancialGoal)
  .get(auth, getFinancialGoals);

router.route('/summary')
  .get(auth, getFinancialGoalsSummary);

router.route('/:id')
  .get(auth, getFinancialGoalById)
  .put(auth, updateFinancialGoal)
  .delete(auth, deleteFinancialGoal);

module.exports = router;