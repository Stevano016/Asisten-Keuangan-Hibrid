const Account = require('../models/Account');
const { Op } = require('sequelize');

const createAccount = async (req, res) => {
  try {
    const { name, type, balance, isActive } = req.body;

    const account = await Account.create({
      userId: req.userId,
      name,
      type,
      balance: balance || 0,
      isActive: isActive !== undefined ? isActive : true
    });

    res.status(201).json({
      success: true,
      message: 'Account created successfully',
      data: account
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

const getAccounts = async (req, res) => {
  try {
    const { isActive } = req.query;
    const userId = req.userId;

    let whereClause = { userId };
    if (isActive !== undefined) {
      whereClause.isActive = isActive === 'true';
    }

    const accounts = await Account.findAll({
      where: whereClause,
      order: [['createdAt', 'DESC']]
    });

    res.status(200).json({
      success: true,
      data: accounts
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const getAccountById = async (req, res) => {
  try {
    const account = await Account.findOne({
      where: {
        id: req.params.id,
        userId: req.userId
      }
    });

    if (!account) {
      return res.status(404).json({
        success: false,
        message: 'Account not found'
      });
    }

    res.status(200).json({
      success: true,
      data: account
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const updateAccount = async (req, res) => {
  try {
    const { name, type, balance, isActive } = req.body;

    const [updatedRowsCount] = await Account.update(
      { name, type, balance, isActive },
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
        message: 'Account not found'
      });
    }

    const updatedAccount = await Account.findOne({
      where: {
        id: req.params.id,
        userId: req.userId
      }
    });

    res.status(200).json({
      success: true,
      message: 'Account updated successfully',
      data: updatedAccount
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

const deleteAccount = async (req, res) => {
  try {
    const deletedRowsCount = await Account.destroy({
      where: {
        id: req.params.id,
        userId: req.userId
      }
    });

    if (deletedRowsCount === 0) {
      return res.status(404).json({
        success: false,
        message: 'Account not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Account deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const toggleAccountStatus = async (req, res) => {
  try {
    const account = await Account.findOne({
      where: {
        id: req.params.id,
        userId: req.userId
      }
    });

    if (!account) {
      return res.status(404).json({
        success: false,
        message: 'Account not found'
      });
    }

    const updatedAccount = await Account.update(
      { isActive: !account.isActive },
      {
        where: { id: req.params.id, userId: req.userId },
        returning: true
      }
    );

    res.status(200).json({
      success: true,
      message: `Account ${account.isActive ? 'deactivated' : 'activated'} successfully`,
      data: updatedAccount[1][0]
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  createAccount,
  getAccounts,
  getAccountById,
  updateAccount,
  deleteAccount,
  toggleAccountStatus
};