const Transaction = require('../models/Transaction');
const FinancialGoal = require('../models/FinancialGoal');
const Account = require('../models/Account');
const { Op } = require('sequelize');

const getDashboardSummary = async (req, res) => {
  try {
    const userId = req.userId;

    // Get recent transactions
    const recentTransactions = await Transaction.findAll({
      where: {
        userId: userId
      },
      order: [['date', 'DESC']],
      limit: 5
    });

    // Get transaction summary for current month
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);

    const monthlyTransactions = await Transaction.findAll({
      where: {
        userId: userId,
        date: {
          [Op.gte]: startOfMonth,
          [Op.lte]: endOfMonth
        }
      }
    });

    const monthlyIncome = monthlyTransactions
      .filter(t => t.type === 'income')
      .reduce((sum, transaction) => sum + (parseFloat(transaction.amount) || 0), 0);

    const monthlyExpense = monthlyTransactions
      .filter(t => t.type === 'expense')
      .reduce((sum, transaction) => sum + Math.abs(parseFloat(transaction.amount) || 0), 0);

    const monthlyBalance = monthlyIncome - monthlyExpense;

    // Get account summary
    const accounts = await Account.findAll({
      where: {
        userId: userId
      }
    });

    const totalBalance = accounts.reduce((sum, account) => sum + (parseFloat(account.balance) || 0), 0);

    // Get financial goals summary
    const goals = await FinancialGoal.findAll({
      where: {
        userId: userId
      }
    });

    const activeGoals = goals.filter(goal => goal.status === 'active');
    const completedGoals = goals.filter(goal => goal.status === 'completed');
    const totalSaved = goals.reduce((sum, goal) => sum + (parseFloat(goal.currentAmount) || 0), 0);
    const totalTarget = goals.reduce((sum, goal) => sum + (parseFloat(goal.targetAmount) || 0), 0);
    const progressPercentage = totalTarget > 0 ? (totalSaved / totalTarget) * 100 : 0;

    // Calculate next month's projection based on current trends
    const projectedBalance = totalBalance + monthlyBalance;

    // Get pending transactions
    const pendingTransactions = await Transaction.count({
      where: {
        userId: userId,
        status: 'pending'
      }
    });

    // Get due financial goals (goals nearing deadline)
    const today = new Date();
    const nextWeek = new Date();
    nextWeek.setDate(today.getDate() + 7);

    const dueGoals = await FinancialGoal.findAll({
      where: {
        userId: userId,
        status: 'active',
        deadline: {
          [Op.lte]: nextWeek
        }
      }
    });

    // Calculate savings rate
    const savingsRate = monthlyIncome > 0 ? (monthlyBalance / monthlyIncome) * 100 : 0;

    // Identify top expense category
    const expenseTransactions = monthlyTransactions.filter(t => t.type === 'expense');
    const categoryExpenses = {};
    expenseTransactions.forEach(transaction => {
      const category = transaction.category;
      if (!categoryExpenses[category]) {
        categoryExpenses[category] = 0;
      }
      categoryExpenses[category] += (parseFloat(transaction.amount) || 0);
    });

    let topExpenseCategory = { category: 'N/A', amount: 0 };
    for (const [category, amount] of Object.entries(categoryExpenses)) {
      if (amount > topExpenseCategory.amount) {
        topExpenseCategory = { category, amount };
      }
    }

    res.status(200).json({
      success: true,
      data: {
        summary: {
          totalBalance,
          projectedBalance,
          monthlyIncome,
          monthlyExpense,
          monthlyBalance,
          savingsRate: Math.round(savingsRate * 100) / 100,
          topExpenseCategory: topExpenseCategory,
          totalGoals: goals.length,
          activeGoals: activeGoals.length,
          completedGoals: completedGoals.length,
          progressPercentage: Math.round(progressPercentage * 100) / 100,
          pendingTransactions,
          dueGoals: dueGoals.length
        },
        recentTransactions,
        accounts: accounts,
        financialGoals: activeGoals.slice(0, 3), // 3 most recent active goals
        dueFinancialGoals: dueGoals
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const getDashboardChartsData = async (req, res) => {
  try {
    const userId = req.userId;

    // Get last 6 months of data
    const now = new Date();
    const monthsData = [];
    
    for (let i = 5; i >= 0; i--) {
      const monthStart = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const monthEnd = new Date(now.getFullYear(), now.getMonth() - i + 1, 0);

      const transactions = await Transaction.findAll({
        where: {
          userId: userId,
          date: {
            [Op.gte]: monthStart,
            [Op.lte]: monthEnd
          }
        }
      });

      const monthIncome = transactions
        .filter(t => t.type === 'income')
        .reduce((sum, transaction) => sum + (parseFloat(transaction.amount) || 0), 0);

      const monthExpense = transactions
        .filter(t => t.type === 'expense')
        .reduce((sum, transaction) => sum + Math.abs(parseFloat(transaction.amount) || 0), 0);

      const monthName = monthStart.toLocaleString('default', { month: 'short' }) + ' ' + monthStart.getFullYear();
      
      monthsData.push({
        month: monthName,
        income: monthIncome,
        expenses: monthExpense,  // Ini sudah benar untuk komponen grafik
        net: monthIncome - monthExpense
      });
    }

    // Get category breakdown for current month
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);

    const currentMonthTransactions = await Transaction.findAll({
      where: {
        userId: userId,
        date: {
          [Op.gte]: startOfMonth,
          [Op.lte]: endOfMonth
        }
      }
    });

    const categoryBreakdown = {};
    currentMonthTransactions.forEach(transaction => {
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
        categoryBreakdown[category].income += (parseFloat(transaction.amount) || 0);
      } else {
        categoryBreakdown[category].expense += Math.abs(parseFloat(transaction.amount) || 0);
      }
      categoryBreakdown[category].net = categoryBreakdown[category].income - categoryBreakdown[category].expense;
    });

    // Calculate additional insights
    const totalExpenses = Object.values(categoryBreakdown).reduce((sum, cat) => sum + cat.expense, 0);
    const categoryBreakdownList = Object.values(categoryBreakdown).map(cat => ({
      ...cat,
      name: cat.category,
      value: cat.expense, // Frontend chart component expects 'value' property
      percentage: totalExpenses > 0 ? (cat.expense / totalExpenses) * 100 : 0
    }));

    res.status(200).json({
      success: true,
      data: {
        monthlyData: monthsData,
        categoryBreakdown: categoryBreakdownList
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const getFinancialRecommendations = async (req, res) => {
  try {
    const userId = req.userId;

    // Get all transactions for analysis
    const transactions = await Transaction.findAll({
      where: {
        userId: userId
      },
      order: [['date', 'DESC']]
    });

    // Get financial goals
    const goals = await FinancialGoal.findAll({
      where: {
        userId: userId
      }
    });

    const activeGoals = goals.filter(goal => goal.status === 'active');
    
    // Calculate monthly average expenses
    const recentDate = new Date();
    recentDate.setMonth(recentDate.getMonth() - 3); // Last 3 months
    const recentTransactions = transactions.filter(t => new Date(t.date) >= recentDate);
    const recentExpenses = recentTransactions.filter(t => t.type === 'expense');
    const monthlyAvgExpense = recentExpenses.length > 0 
      ? recentExpenses.reduce((sum, t) => sum + (parseFloat(t.amount) || 0), 0) / 3 
      : 0;

    // Calculate monthly income
    const recentIncomes = recentTransactions.filter(t => t.type === 'income');
    const monthlyAvgIncome = recentIncomes.length > 0 
      ? recentIncomes.reduce((sum, t) => sum + (parseFloat(t.amount) || 0), 0) / 3 
      : 0;

    // Generate recommendations based on data
    const recommendations = [];

    if (monthlyAvgIncome > 0 && monthlyAvgExpense > 0) {
      const savingsRatio = (monthlyAvgIncome - monthlyAvgExpense) / monthlyAvgIncome;
      if (savingsRatio < 0.1) {
        recommendations.push({
          type: "warning",
          title: "Low Savings Rate",
          description: "Your savings rate is below 10%. Consider reducing expenses or increasing income to save more.",
          priority: "high"
        });
      } else if (savingsRatio > 0.3) {
        recommendations.push({
          type: "info",
          title: "Good Savings Rate",
          description: "Your savings rate is healthy. Consider investing excess savings for better returns.",
          priority: "medium"
        });
      }
    }

    // Check if there are active financial goals
    if (activeGoals.length === 0) {
      recommendations.push({
        type: "info",
        title: "Set Financial Goals",
        description: "Consider setting financial goals to better manage your money and track progress.",
        priority: "medium"
      });
    }

    // Check for unusual spending patterns
    if (recentExpenses.length > 0) {
      const expenseByCategory = {};
      recentExpenses.forEach(t => {
        if (!expenseByCategory[t.category]) {
          expenseByCategory[t.category] = 0;
        }
        expenseByCategory[t.category] += (parseFloat(t.amount) || 0);
      });

      for (const [category, amount] of Object.entries(expenseByCategory)) {
        // If one category represents more than 40% of expenses, flag it
        if (amount > monthlyAvgExpense * 0.4) {
          recommendations.push({
            type: "warning",
            title: "High Spending in " + category,
            description: `You're spending over 40% of your budget on ${category}. Consider reviewing this expense category.`,
            priority: "medium"
          });
        }
      }
    }

    res.status(200).json({
      success: true,
      data: {
        recommendations
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Fungsi baru untuk Cek Cepat - Saldo saat ini
const getCurrentBalance = async (req, res) => {
  try {
    const userId = req.userId;

    // Get account summary
    const accounts = await Account.findAll({
      where: {
        userId: userId
      }
    });

    const totalBalance = accounts.reduce((sum, account) => sum + (parseFloat(account.balance) || 0), 0);

    res.status(200).json({
      success: true,
      data: {
        totalBalance: totalBalance
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Fungsi baru untuk Cek Cepat - Pengeluaran hari ini
const getTodayExpenses = async (req, res) => {
  try {
    const userId = req.userId;

    // Get today's date
    const today = new Date();
    today.setHours(0, 0, 0, 0); // Set to start of the day
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1); // Set to start of next day

    // Get transactions for today
    const transactions = await Transaction.findAll({
      where: {
        userId: userId,
        type: 'expense',
        date: {
          [Op.gte]: today,
          [Op.lt]: tomorrow
        }
      }
    });

    // Calculate total expenses and group by category
    const totalExpenses = transactions.reduce((sum, transaction) => sum + Math.abs(parseFloat(transaction.amount) || 0), 0);
    
    // Group expenses by category
    const categoryExpenses = {};
    transactions.forEach(transaction => {
      const category = transaction.category;
      if (!categoryExpenses[category]) {
        categoryExpenses[category] = 0;
      }
      categoryExpenses[category] += (parseFloat(transaction.amount) || 0);
    });

    res.status(200).json({
      success: true,
      data: {
        totalExpenses,
        categoryExpenses: Object.entries(categoryExpenses).map(([category, amount]) => ({
          category,
          amount
        })),
        date: new Date().toISOString().split('T')[0] // Format: YYYY-MM-DD
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Fungsi baru untuk Cek Cepat - Sisa budget makan
const getRemainingBudget = async (req, res) => {
  try {
    const userId = req.userId;
    const { category } = req.query; // Category will be passed as query parameter

    // Get current month in format YYYY-MM
    const now = new Date();
    const month = now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0');

    // Get budget for the specified category
    const budget = await Budget.findOne({
      where: {
        userId: userId,
        category: category || 'Makanan',
        month: month
      }
    });

    if (!budget) {
      // If no budget found for this category, return zero
      return res.status(200).json({
        success: true,
        data: {
          category: category || 'Makanan',
          total: 0,
          used: 0,
          remaining: 0
        }
      });
    }

    // Get expenses for the category in current month
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);

    const monthlyTransactions = await Transaction.findAll({
      where: {
        userId: userId,
        type: 'expense',
        category: budget.category,
        date: {
          [Op.gte]: startOfMonth,
          [Op.lte]: endOfMonth
        }
      }
    });

    const used = monthlyTransactions.reduce((sum, transaction) => sum + Math.abs(parseFloat(transaction.amount) || 0), 0);

    const remaining = budget.amount - used;

    res.status(200).json({
      success: true,
      data: {
        category: budget.category,
        total: parseFloat(budget.amount),
        used: used,
        remaining: remaining
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Fungsi untuk mendapatkan rekap harian
const getDailySummary = async (req, res) => {
  try {
    const userId = req.userId;

    // Get today's date
    const today = new Date();
    today.setHours(0, 0, 0, 0); // Set to start of the day
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1); // Set to start of next day

    // Get transactions for today
    const transactions = await Transaction.findAll({
      where: {
        userId: userId,
        date: {
          [Op.gte]: today,
          [Op.lt]: tomorrow
        }
      }
    });

    // Calculate total expenses and income
    const totalIncome = transactions
      .filter(t => t.type === 'income')
      .reduce((sum, transaction) => sum + (parseFloat(transaction.amount) || 0), 0);

    const totalExpenses = transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, transaction) => sum + Math.abs(parseFloat(transaction.amount) || 0), 0);

    // Group expenses by category
    const categoryExpenses = {};
    transactions
      .filter(t => t.type === 'expense')
      .forEach(transaction => {
        const category = transaction.category;
        if (!categoryExpenses[category]) {
          categoryExpenses[category] = 0;
        }
        categoryExpenses[category] += (parseFloat(transaction.amount) || 0);
      });

    res.status(200).json({
      success: true,
      data: {
        date: new Date().toISOString().split('T')[0], // Format: YYYY-MM-DD
        totalIncome,
        totalExpenses,
        net: totalIncome - totalExpenses,
        categoryExpenses: Object.entries(categoryExpenses).map(([category, amount]) => ({
          category,
          amount
        }))
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Fungsi untuk mendapatkan rekap mingguan
const getWeeklySummary = async (req, res) => {
  try {
    const userId = req.userId;

    // Get start and end of current week (assuming week starts on Monday)
    const today = new Date();
    const dayOfWeek = today.getDay(); // 0 = Sunday, 1 = Monday, etc.
    const startOfWeek = new Date(today);
    startOfWeek.setDate(today.getDate() - (dayOfWeek === 0 ? 6 : dayOfWeek - 1)); // Adjust to Monday
    startOfWeek.setHours(0, 0, 0, 0);

    const endOfWeek = new Date(startOfWeek);
    endOfWeek.setDate(startOfWeek.getDate() + 6);
    endOfWeek.setHours(23, 59, 59, 999);

    // Get transactions for the week
    const transactions = await Transaction.findAll({
      where: {
        userId: userId,
        date: {
          [Op.gte]: startOfWeek,
          [Op.lte]: endOfWeek
        }
      }
    });

    // Calculate total income and expenses
    const totalIncome = transactions
      .filter(t => t.type === 'income')
      .reduce((sum, transaction) => sum + (parseFloat(transaction.amount) || 0), 0);

    const totalExpenses = transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, transaction) => sum + Math.abs(parseFloat(transaction.amount) || 0), 0);

    // Group expenses by category
    const categoryExpenses = {};
    transactions
      .filter(t => t.type === 'expense')
      .forEach(transaction => {
        const category = transaction.category;
        if (!categoryExpenses[category]) {
          categoryExpenses[category] = 0;
        }
        categoryExpenses[category] += (parseFloat(transaction.amount) || 0);
      });

    res.status(200).json({
      success: true,
      data: {
        period: `Minggu ${startOfWeek.getDate()} ${startOfWeek.toLocaleString('default', { month: 'long' })} - ${endOfWeek.getDate()} ${endOfWeek.toLocaleString('default', { month: 'long' })} ${endOfWeek.getFullYear()}`,
        startDate: startOfWeek.toISOString().split('T')[0],
        endDate: endOfWeek.toISOString().split('T')[0],
        totalIncome,
        totalExpenses,
        net: totalIncome - totalExpenses,
        categoryExpenses: Object.entries(categoryExpenses).map(([category, amount]) => ({
          category,
          amount
        }))
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Fungsi untuk mendapatkan rekap bulanan
const getMonthlySummary = async (req, res) => {
  try {
    const userId = req.userId;

    // Get start and end of current month
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);

    // Get transactions for the month
    const transactions = await Transaction.findAll({
      where: {
        userId: userId,
        date: {
          [Op.gte]: startOfMonth,
          [Op.lte]: endOfMonth
        }
      }
    });

    // Calculate total income and expenses
    const totalIncome = transactions
      .filter(t => t.type === 'income')
      .reduce((sum, transaction) => sum + (parseFloat(transaction.amount) || 0), 0);

    const totalExpenses = transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, transaction) => sum + Math.abs(parseFloat(transaction.amount) || 0), 0);

    // Group expenses by category
    const categoryExpenses = {};
    transactions
      .filter(t => t.type === 'expense')
      .forEach(transaction => {
        const category = transaction.category;
        if (!categoryExpenses[category]) {
          categoryExpenses[category] = 0;
        }
        categoryExpenses[category] += (parseFloat(transaction.amount) || 0);
      });

    res.status(200).json({
      success: true,
      data: {
        period: `${startOfMonth.toLocaleString('default', { month: 'long' })} ${startOfMonth.getFullYear()}`,
        startDate: startOfMonth.toISOString().split('T')[0],
        endDate: endOfMonth.toISOString().split('T')[0],
        totalIncome,
        totalExpenses,
        net: totalIncome - totalExpenses,
        categoryExpenses: Object.entries(categoryExpenses).map(([category, amount]) => ({
          category,
          amount
        }))
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Fungsi untuk mendapatkan rekap tahunan
const getYearlySummary = async (req, res) => {
  try {
    const userId = req.userId;

    // Get start and end of current year
    const now = new Date();
    const startOfYear = new Date(now.getFullYear(), 0, 1);
    const endOfYear = new Date(now.getFullYear(), 11, 31);

    // Get transactions for the year
    const transactions = await Transaction.findAll({
      where: {
        userId: userId,
        date: {
          [Op.gte]: startOfYear,
          [Op.lte]: endOfYear
        }
      }
    });

    // Calculate total income and expenses
    const totalIncome = transactions
      .filter(t => t.type === 'income')
      .reduce((sum, transaction) => sum + (parseFloat(transaction.amount) || 0), 0);

    const totalExpenses = transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, transaction) => sum + Math.abs(parseFloat(transaction.amount) || 0), 0);

    // Group expenses by category
    const categoryExpenses = {};
    transactions
      .filter(t => t.type === 'expense')
      .forEach(transaction => {
        const category = transaction.category;
        if (!categoryExpenses[category]) {
          categoryExpenses[category] = 0;
        }
        categoryExpenses[category] += (parseFloat(transaction.amount) || 0);
      });

    res.status(200).json({
      success: true,
      data: {
        period: `${now.getFullYear()}`,
        startDate: startOfYear.toISOString().split('T')[0],
        endDate: endOfYear.toISOString().split('T')[0],
        totalIncome,
        totalExpenses,
        net: totalIncome - totalExpenses,
        categoryExpenses: Object.entries(categoryExpenses).map(([category, amount]) => ({
          category,
          amount
        }))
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
};