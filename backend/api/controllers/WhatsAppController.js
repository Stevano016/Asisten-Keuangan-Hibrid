const { parseNaturalMessage, identifyQuickCheckRequest } = require('../../utils/whatsappNLP');
const Transaction = require('../models/Transaction');
const Account = require('../models/Account');
const Budget = require('../models/Budget');
const { Op } = require('sequelize');
const axios = require('axios');

/**
 * Fungsi untuk menangani pesan dari WhatsApp - bisa untuk membuat transaksi atau permintaan Cek Cepat
 */
const processWhatsAppMessage = async (req, res) => {
  try {
    const { message, from } = req.body;
    
    // Validasi input
    if (!message || typeof message !== 'string') {
      return res.status(400).json({
        success: false,
        message: 'Message is required and must be a string'
      });
    }
    
    // Validasi panjang pesan
    if (message.length > 500) {
      return res.status(400).json({
        success: false,
        message: 'Message is too long. Maximum 500 characters allowed.'
      });
    }
    
    // Proses pesan menggunakan fungsi NLP
    const parsedData = parseNaturalMessage(message);
    
    if (!parsedData) {
      return res.status(400).json({
        success: false,
        message: 'Tidak dapat memahami format pesan. Silakan gunakan format: "deskripsi jumlah akun". Contoh: "Makan siang 25rb pakai gopay"'
      });
    }
    
    // Validasi data hasil parsing
    if (!parsedData.description || parsedData.description.trim().length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Deskripsi transaksi tidak valid'
      });
    }
    
    if (isNaN(parsedData.amount) || parsedData.amount <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Jumlah transaksi tidak valid'
      });
    }
    
    // Cek apakah user sudah login (dalam implementasi asli, kita mungkin perlu mengaitkan dari nomor WA ke user ID)
    // Untuk sekarang, kita asumsikan userId tersedia dari auth middleware
    const userId = req.userId || 1; // Fallback ke user ID 1 untuk testing
    
    // Cek apakah akun yang disebutkan ada di database
    let account = await Account.findOne({
      where: {
        userId: userId,
        name: parsedData.account
      }
    });
    
    // Jika akun tidak ditemukan, gunakan akun default (contoh: Dompet Tunai)
    if (!account) {
      account = await Account.findOne({
        where: {
          userId: userId,
          name: 'Dompet Tunai'
        }
      });
      
      // Jika akun default juga tidak ada, buat akun default
      if (!account) {
        account = await Account.create({
          userId: userId,
          name: 'Dompet Tunai',
          type: 'cash',
          balance: 0
        });
      }
    }
    
    // Validasi tipe transaksi
    if (!['income', 'expense'].includes(parsedData.type)) {
      return res.status(400).json({
        success: false,
        message: 'Tipe transaksi tidak valid. Harus income atau expense'
      });
    }
    
    // Buat transaksi baru
    const transaction = await Transaction.create({
      userId: userId,
      description: parsedData.description,
      amount: parsedData.amount,
      type: parsedData.type,
      category: parsedData.category,
      date: new Date(),
      account: account.name,
      notes: `Ditambahkan melalui WhatsApp dari nomor: ${from || 'tidak disebutkan'}`
    });
    
    // Format pesan balasan
    const formattedAmount = new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(parsedData.amount);
    
    const responseMessage = `✅ Dicatat: ${parsedData.type === 'income' ? 'Pemasukan' : 'Pengeluaran'} '${parsedData.category}' ${formattedAmount} dari akun ${account.name}. Catatan: ${parsedData.description}.`;
    
    res.status(200).json({
      success: true,
      message: responseMessage,
      data: {
        transaction: transaction,
        originalMessage: message,
        parsedData: parsedData
      }
    });
    
  } catch (error) {
    console.error('Error processing WhatsApp message:', error);
    res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan saat memproses pesan',
      error: error.message
    });
  }
};

/**
 * Fungsi untuk menguji fungsi NLP tanpa membuat transaksi
 */
const testNLP = (req, res) => {
  try {
    const { message } = req.body;
    
    if (!message) {
      return res.status(400).json({
        success: false,
        message: 'Message is required'
      });
    }
    
    const parsedData = parseNaturalMessage(message);
    
    if (!parsedData) {
      return res.status(400).json({
        success: false,
        message: 'Tidak dapat memahami format pesan'
      });
    }
    
    res.status(200).json({
      success: true,
      data: parsedData
    });
    
  } catch (error) {
    console.error('Error testing NLP:', error);
    res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan saat menguji NLP',
      error: error.message
    });
  }
};

// Fungsi untuk menangani permintaan Cek Cepat
const handleQuickCheckRequest = async (req, res) => {
  try {
    const { message } = req.body;
    
    // Validasi input
    if (!message || typeof message !== 'string') {
      return res.status(400).json({
        success: false,
        message: 'Message is required and must be a string'
      });
    }
    
    // Cek apakah ini permintaan Cek Cepat
    const quickCheckRequest = identifyQuickCheckRequest(message);
    
    if (!quickCheckRequest) {
      return res.status(400).json({
        success: false,
        message: 'Bukan permintaan Cek Cepat yang dikenali'
      });
    }
    
    const userId = req.userId || 1; // Fallback ke user ID 1 untuk testing
    let responseMessage = '';
    
    switch(quickCheckRequest.type) {
      case 'balance_check':
        // Ambil saldo saat ini
        const accounts = await Account.findAll({
          where: {
            userId: userId
          }
        });
        
        const totalBalance = accounts.reduce((sum, account) => sum + (parseFloat(account.balance) || 0), 0);
        
        responseMessage = `Total saldo kamu saat ini ${new Intl.NumberFormat('id-ID', {
          style: 'currency',
          currency: 'IDR',
          minimumFractionDigits: 0
        }).format(totalBalance)}.`;
        
        break;
        
      case 'daily_expense_check':
        // Ambil pengeluaran hari ini
        const today = new Date();
        today.setHours(0, 0, 0, 0); // Set to start of the day
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1); // Set to start of next day

        const todayTransactions = await Transaction.findAll({
          where: {
            userId: userId,
            type: 'expense',
            date: {
              [Op.gte]: today,
              [Op.lt]: tomorrow
            }
          }
        });

        const totalExpenses = todayTransactions.reduce((sum, transaction) => sum + Math.abs(parseFloat(transaction.amount) || 0), 0);
        
        // Group expenses by category
        const categoryExpenses = {};
        todayTransactions.forEach(transaction => {
          const category = transaction.category;
          if (!categoryExpenses[category]) {
            categoryExpenses[category] = 0;
          }
          categoryExpenses[category] += (parseFloat(transaction.amount) || 0);
        });

        // Format rincian pengeluaran
        const expenseDetails = Object.entries(categoryExpenses)
          .map(([category, amount]) => `${category} (${new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0
          }).format(amount)})`)
          .join(', ');
        
        responseMessage = `Total pengeluaran hari ini: ${new Intl.NumberFormat('id-ID', {
          style: 'currency',
          currency: 'IDR',
          minimumFractionDigits: 0
        }).format(totalExpenses)}. Rincian: ${expenseDetails || 'Tidak ada pengeluaran hari ini'}.`;
        
        break;
        
      case 'remaining_budget_check':
        // Ambil sisa budget untuk kategori tertentu
        const now = new Date();
        const month = now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0');

        const budget = await Budget.findOne({
          where: {
            userId: userId,
            category: quickCheckRequest.category,
            month: month
          }
        });

        if (!budget) {
          responseMessage = `Belum ada budget untuk kategori '${quickCheckRequest.category}' bulan ini.`;
        } else {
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

          responseMessage = `Budget '${budget.category}' bulan ini tersisa ${new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0
          }).format(remaining)} dari total ${new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0
          }).format(budget.amount)}.`;
        }
        
        break;
        
      case 'daily_summary_check':
        // Ambil rekap harian
        const dailySummaryResponse = await axios.get(`${process.env.API_BASE_URL || 'http://localhost:5000'}/api/dashboard/daily-summary`, {
          headers: {
            'x-auth-token': req.headers['x-auth-token']
          }
        });
        
        const dailyData = dailySummaryResponse.data.data;
        responseMessage = `📊 Rekap Harian:\n\n` +
          `Pemasukan: ${new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0
          }).format(dailyData.totalIncome)}\n` +
          `Pengeluaran: ${new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0
          }).format(dailyData.totalExpenses)}\n` +
          `Net: ${new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0
          }).format(dailyData.net)}`;
          
        if (dailyData.categoryExpenses && dailyData.categoryExpenses.length > 0) {
          const expenseDetails = dailyData.categoryExpenses
            .map(item => `${item.category} (${new Intl.NumberFormat('id-ID', {
              style: 'currency',
              currency: 'IDR',
              minimumFractionDigits: 0
            }).format(item.amount)})`)
            .join(', ');
          responseMessage += `\nRincian pengeluaran: ${expenseDetails}`;
        }
        break;
        
      case 'weekly_summary_check':
        // Ambil rekap mingguan
        const weeklySummaryResponse = await axios.get(`${process.env.API_BASE_URL || 'http://localhost:5000'}/api/dashboard/weekly-summary`, {
          headers: {
            'x-auth-token': req.headers['x-auth-token']
          }
        });
        
        const weeklyData = weeklySummaryResponse.data.data;
        responseMessage = `📊 Rekap Mingguan (${weeklyData.period}):\n\n` +
          `Pemasukan: ${new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0
          }).format(weeklyData.totalIncome)}\n` +
          `Pengeluaran: ${new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0
          }).format(weeklyData.totalExpenses)}\n` +
          `Net: ${new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0
          }).format(weeklyData.net)}`;
          
        if (weeklyData.categoryExpenses && weeklyData.categoryExpenses.length > 0) {
          const weeklyExpenseDetails = weeklyData.categoryExpenses
            .map(item => `${item.category} (${new Intl.NumberFormat('id-ID', {
              style: 'currency',
              currency: 'IDR',
              minimumFractionDigits: 0
            }).format(item.amount)})`)
            .join(', ');
          responseMessage += `\nRincian pengeluaran: ${weeklyExpenseDetails}`;
        }
        break;
        
      case 'monthly_summary_check':
        // Ambil rekap bulanan
        const monthlySummaryResponse = await axios.get(`${process.env.API_BASE_URL || 'http://localhost:5000'}/api/dashboard/monthly-summary`, {
          headers: {
            'x-auth-token': req.headers['x-auth-token']
          }
        });
        
        const monthlyData = monthlySummaryResponse.data.data;
        responseMessage = `📊 Rekap Bulanan (${monthlyData.period}):\n\n` +
          `Pemasukan: ${new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0
          }).format(monthlyData.totalIncome)}\n` +
          `Pengeluaran: ${new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0
          }).format(monthlyData.totalExpenses)}\n` +
          `Net: ${new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0
          }).format(monthlyData.net)}`;
          
        if (monthlyData.categoryExpenses && monthlyData.categoryExpenses.length > 0) {
          const monthlyExpenseDetails = monthlyData.categoryExpenses
            .map(item => `${item.category} (${new Intl.NumberFormat('id-ID', {
              style: 'currency',
              currency: 'IDR',
              minimumFractionDigits: 0
            }).format(item.amount)})`)
            .join(', ');
          responseMessage += `\nRincian pengeluaran: ${monthlyExpenseDetails}`;
        }
        break;
        
      case 'yearly_summary_check':
        // Ambil rekap tahunan
        const yearlySummaryResponse = await axios.get(`${process.env.API_BASE_URL || 'http://localhost:5000'}/api/dashboard/yearly-summary`, {
          headers: {
            'x-auth-token': req.headers['x-auth-token']
          }
        });
        
        const yearlyData = yearlySummaryResponse.data.data;
        responseMessage = `📊 Rekap Tahunan (${yearlyData.period}):\n\n` +
          `Pemasukan: ${new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0
          }).format(yearlyData.totalIncome)}\n` +
          `Pengeluaran: ${new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0
          }).format(yearlyData.totalExpenses)}\n` +
          `Net: ${new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0
          }).format(yearlyData.net)}`;
          
        if (yearlyData.categoryExpenses && yearlyData.categoryExpenses.length > 0) {
          const yearlyExpenseDetails = yearlyData.categoryExpenses
            .map(item => `${item.category} (${new Intl.NumberFormat('id-ID', {
              style: 'currency',
              currency: 'IDR',
              minimumFractionDigits: 0
            }).format(item.amount)})`)
            .join(', ');
          responseMessage += `\nRincian pengeluaran: ${yearlyExpenseDetails}`;
        }
        break;
        
      case 'pdf_export_request':
        responseMessage = `📁 Saat ini fitur ekspor PDF belum tersedia langsung melalui WhatsApp. Silakan buka aplikasi web kami untuk mengekspor laporan dalam format PDF.`;
        break;
        
      case 'excel_export_request':
        responseMessage = `📁 Saat ini fitur ekspor Excel belum tersedia langsung melalui WhatsApp. Silakan buka aplikasi web kami untuk mengekspor laporan dalam format Excel.`;
        break;
        
      case 'report_export_request':
        responseMessage = `📁 Saat ini fitur ekspor laporan belum tersedia langsung melalui WhatsApp. Silakan buka aplikasi web kami untuk mengekspor laporan dalam format yang diinginkan.`;
        break;
        
      default:
        return res.status(400).json({
          success: false,
          message: 'Tipe permintaan Cek Cepat tidak dikenali'
        });
    }
    
    res.status(200).json({
      success: true,
      message: responseMessage,
      data: {
        originalMessage: message,
        requestType: quickCheckRequest.type,
        requestDescription: quickCheckRequest.description
      }
    });
    
  } catch (error) {
    console.error('Error handling quick check request:', error);
    res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan saat memproses permintaan Cek Cepat',
      error: error.message
    });
  }
};

module.exports = {
  processWhatsAppMessage,
  testNLP,
  handleQuickCheckRequest
};