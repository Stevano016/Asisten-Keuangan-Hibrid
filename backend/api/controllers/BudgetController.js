const Budget = require('../models/Budget');
const { Op } = require('sequelize');

const createBudget = async (req, res) => {
  try {
    const { category, amount, month, notes } = req.body;

    const budget = await Budget.create({
      userId: req.userId,
      category,
      amount,
      month,
      notes
    });

    res.status(201).json({
      success: true,
      message: 'Budget created successfully',
      data: budget
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

const getBudgets = async (req, res) => {
  try {
    const { month, category } = req.query;
    const userId = req.userId;

    let whereClause = { userId };
    
    if (month) {
      whereClause.month = month;
    }
    
    if (category) {
      whereClause.category = category;
    }

    const budgets = await Budget.findAll({
      where: whereClause,
      order: [['month', 'DESC'], ['category', 'ASC']]
    });

    res.status(200).json({
      success: true,
      data: budgets
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const getBudgetById = async (req, res) => {
  try {
    const budget = await Budget.findOne({
      where: {
        id: req.params.id,
        userId: req.userId
      }
    });

    if (!budget) {
      return res.status(404).json({
        success: false,
        message: 'Budget not found'
      });
    }

    res.status(200).json({
      success: true,
      data: budget
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const updateBudget = async (req, res) => {
  try {
    const { category, amount, month, notes } = req.body;

    const [updatedRowsCount] = await Budget.update(
      { category, amount, month, notes },
      { 
        where: { 
          id: req.params.id, 
          userId: req.userId 
        } 
      }
    );

    if (updatedRowsCount === 0) {
      return res.status(404).json({
        success: false,
        message: 'Budget not found'
      });
    }

    const updatedBudget = await Budget.findOne({
      where: {
        id: req.params.id,
        userId: req.userId
      }
    });

    res.status(200).json({
      success: true,
      message: 'Budget updated successfully',
      data: updatedBudget
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

const deleteBudget = async (req, res) => {
  try {
    const deletedRowsCount = await Budget.destroy({
      where: {
        id: req.params.id,
        userId: req.userId
      }
    });

    if (deletedRowsCount === 0) {
      return res.status(404).json({
        success: false,
        message: 'Budget not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Budget deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  createBudget,
  getBudgets,
  getBudgetById,
  updateBudget,
  deleteBudget
};