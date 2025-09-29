const FinancialGoal = require('../../api/models/FinancialGoal');
const { Op } = require('sequelize');

const createFinancialGoal = async (req, res) => {
  try {
    const { name, description, targetAmount, deadline, category, notes } = req.body;

    const goal = await FinancialGoal.create({
      userId: req.userId,
      name,
      description,
      targetAmount,
      deadline,
      category,
      notes
    });

    res.status(201).json({
      success: true,
      message: 'Financial goal created successfully',
      data: goal
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

const getFinancialGoals = async (req, res) => {
  try {
    const { status } = req.query;
    const userId = req.userId;

    let whereClause = { userId };
    if (status) {
      whereClause.status = status;
    }

    const goals = await FinancialGoal.findAll({
      where: whereClause,
      order: [['createdAt', 'DESC']]
    });

    res.status(200).json({
      success: true,
      data: goals
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const getFinancialGoalById = async (req, res) => {
  try {
    const goal = await FinancialGoal.findOne({
      where: {
        id: req.params.id,
        userId: req.userId
      }
    });

    if (!goal) {
      return res.status(404).json({
        success: false,
        message: 'Financial goal not found'
      });
    }

    res.status(200).json({
      success: true,
      data: goal
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const updateFinancialGoal = async (req, res) => {
  try {
    const { name, description, targetAmount, currentAmount, deadline, status, category, notes } = req.body;

    const [updatedRowsCount] = await FinancialGoal.update(
      { name, description, targetAmount, currentAmount, deadline, status, category, notes },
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
        message: 'Financial goal not found'
      });
    }

    const updatedGoal = await FinancialGoal.findOne({
      where: {
        id: req.params.id,
        userId: req.userId
      }
    });

    res.status(200).json({
      success: true,
      message: 'Financial goal updated successfully',
      data: updatedGoal
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

const deleteFinancialGoal = async (req, res) => {
  try {
    const deletedRowsCount = await FinancialGoal.destroy({
      where: {
        id: req.params.id,
        userId: req.userId
      }
    });

    if (deletedRowsCount === 0) {
      return res.status(404).json({
        success: false,
        message: 'Financial goal not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Financial goal deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const getFinancialGoalsSummary = async (req, res) => {
  try {
    const userId = req.userId;
    
    const goals = await FinancialGoal.findAll({
      where: { userId }
    });

    const activeGoals = goals.filter(goal => goal.status === 'active');
    const completedGoals = goals.filter(goal => goal.status === 'completed');
    const cancelledGoals = goals.filter(goal => goal.status === 'cancelled');

    const totalSaved = goals.reduce((sum, goal) => sum + parseFloat(goal.currentAmount), 0);
    const totalTarget = goals.reduce((sum, goal) => sum + parseFloat(goal.targetAmount), 0);
    const progressPercentage = totalTarget > 0 ? (totalSaved / totalTarget) * 100 : 0;

    res.status(200).json({
      success: true,
      data: {
        totalGoals: goals.length,
        activeGoals: activeGoals.length,
        completedGoals: completedGoals.length,
        cancelledGoals: cancelledGoals.length,
        totalSaved,
        totalTarget,
        progressPercentage: Math.round(progressPercentage * 100) / 100
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  createFinancialGoal,
  getFinancialGoals,
  getFinancialGoalById,
  updateFinancialGoal,
  deleteFinancialGoal,
  getFinancialGoalsSummary
};