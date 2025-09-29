const Transaction = require('../../api/models/Transaction');
const { Op } = require('sequelize');

const createTransaction = async (req, res) => {
  try {
    const { description, amount, type, category, date, account, notes, isRecurring } = req.body;

    // Validasi amount - harus positif
    const amountValue = Math.abs(parseFloat(amount));
    if (isNaN(amountValue) || amountValue <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Amount must be a positive number greater than 0'
      });
    }

    const transaction = await Transaction.create({
      userId: req.userId,
      description,
      amount: amountValue,
      type,
      category,
      date: date || new Date(),
      account,
      notes,
      receipt: req.body.receipt || null, // Handle receipt field
      isRecurring
    });

    res.status(201).json({
      success: true,
      message: 'Transaction created successfully',
      data: transaction
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

const getTransactions = async (req, res) => {
  try {
    const { type, category, startDate, endDate, limit, page } = req.query;
    const userId = req.userId;

    let whereClause = { userId };
    
    if (type) {
      whereClause.type = type;
    }
    
    if (category) {
      whereClause.category = category;
    }
    
    if (startDate || endDate) {
      whereClause.date = {};
      if (startDate) {
        whereClause.date[Op.gte] = new Date(startDate);
      }
      if (endDate) {
        whereClause.date[Op.lte] = new Date(endDate);
      }
    }

    const limitNum = parseInt(limit) || 10;
    const pageNum = parseInt(page) || 1;
    const offset = (pageNum - 1) * limitNum;

    const { count, rows: transactions } = await Transaction.findAndCountAll({
      where: whereClause,
      order: [['date', 'DESC']],
      limit: limitNum,
      offset: offset
    });

    res.status(200).json({
      success: true,
      data: {
        transactions,
        pagination: {
          currentPage: pageNum,
          totalPages: Math.ceil(count / limitNum),
          total: count,
          limit: limitNum,
          hasMore: offset + transactions.length < count
        }
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const getTransactionById = async (req, res) => {
  try {
    const transaction = await Transaction.findOne({
      where: {
        id: req.params.id,
        userId: req.userId
      }
    });

    if (!transaction) {
      return res.status(404).json({
        success: false,
        message: 'Transaction not found'
      });
    }

    res.status(200).json({
      success: true,
      data: transaction
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const updateTransaction = async (req, res) => {
  try {
    const { description, amount, type, category, date, account, notes, status } = req.body;

    // Validasi amount - harus positif
    const amountValue = Math.abs(parseFloat(amount));
    if (isNaN(amountValue) || amountValue <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Amount must be a positive number greater than 0'
      });
    }

    const [updatedRowsCount] = await Transaction.update(
      { description, amount: amountValue, type, category, date, account, notes, receipt: req.body.receipt || null, status },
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
        message: 'Transaction not found'
      });
    }

    const updatedTransaction = await Transaction.findOne({
      where: {
        id: req.params.id,
        userId: req.userId
      }
    });

    res.status(200).json({
      success: true,
      message: 'Transaction updated successfully',
      data: updatedTransaction
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

const deleteTransaction = async (req, res) => {
  try {
    const deletedRowsCount = await Transaction.destroy({
      where: {
        id: req.params.id,
        userId: req.userId
      }
    });

    if (deletedRowsCount === 0) {
      return res.status(404).json({
        success: false,
        message: 'Transaction not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Transaction deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const getTransactionSummary = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    const userId = req.userId;

    let whereClause = { userId };
    if (startDate || endDate) {
      whereClause.date = {};
      if (startDate) {
        whereClause.date[Op.gte] = new Date(startDate);
      }
      if (endDate) {
        whereClause.date[Op.lte] = new Date(endDate);
      }
    }

    const transactions = await Transaction.findAll({
      where: whereClause
    });

    const totalIncome = transactions
      .filter(t => t.type === 'income')
      .reduce((sum, transaction) => sum + parseFloat(transaction.amount), 0);

    const totalExpense = transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, transaction) => sum + Math.abs(parseFloat(transaction.amount)), 0);

    const balance = totalIncome - totalExpense;

    // Group by category
    const categoryBreakdown = {};
    transactions.forEach(transaction => {
      const category = transaction.category;
      if (!categoryBreakdown[category]) {
        categoryBreakdown[category] = {
          category: category,
          income: 0,
          expense: 0,
          net: 0
        };
      }

      if (transaction.type === 'income') {
        categoryBreakdown[category].income += parseFloat(transaction.amount);
      } else {
        categoryBreakdown[category].expense += Math.abs(parseFloat(transaction.amount));
      }
      categoryBreakdown[category].net = categoryBreakdown[category].income - categoryBreakdown[category].expense;
    });

    res.status(200).json({
      success: true,
      data: {
        totalIncome,
        totalExpense,
        balance,
        categoryBreakdown: Object.values(categoryBreakdown)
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
  createTransaction,
  getTransactions,
  getTransactionById,
  updateTransaction,
  deleteTransaction,
  getTransactionSummary
};