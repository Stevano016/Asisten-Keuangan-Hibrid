import React, { useState, useEffect } from 'react';
import { dashboardAPI, transactionAPI, financialGoalAPI, accountAPI } from '../../api';

// Utility function to check if a date is in current month
const isCurrentMonth = (dateString) => {
  try {
    if (!dateString) return false;
    const transactionDate = new Date(dateString);
    if (isNaN(transactionDate.getTime())) return false;
    const now = new Date();
    return transactionDate.getFullYear() === now.getFullYear() && 
           transactionDate.getMonth() === now.getMonth();
  } catch (error) {
    console.warn('Error parsing date:', dateString, error);
    return false;
  }
};

// Utility function to safely parse amount
const parseAmount = (amount) => {
  // Handle null, undefined, or empty values
  if (amount === null || amount === undefined || amount === '') {
    return 0;
  }
  
  // Handle already numeric values
  if (typeof amount === 'number') {
    return isNaN(amount) ? 0 : amount;
  }
  
  // Handle string values
  if (typeof amount === 'string') {
    // Remove any non-numeric characters except decimal point and minus sign
    const cleanAmount = amount.replace(/[^0-9.-]/g, '');
    const parsed = parseFloat(cleanAmount);
    return isNaN(parsed) ? 0 : parsed;
  }
  
  // Handle any other unexpected types
  console.warn('Unexpected amount type:', typeof amount, amount);
  return 0;
};

const Dashboard = () => {
  const [dashboardData, setDashboardData] = useState({
    summary: {
      totalBalance: 0,
      monthlyIncome: 0,
      monthlyExpense: 0,
      monthlyBalance: 0
    },
    recentTransactions: [],
    monthlyData: [],
    categoryBreakdown: []
  });
  
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        
        // Coba endpoint utama dulu
        try {
          console.log('Trying main dashboard endpoint...');
          const response = await dashboardAPI.getDashboardSummary();
          console.log('Main endpoint success:', response.data);
          
          if (response.data?.success && response.data?.data?.summary) {
            console.log('Setting data from main endpoint');
            
            // Ekstrak data dari response
            const dashboardData = response.data.data;
            const summary = dashboardData.summary || {};
            
            console.log('Raw summary data from main endpoint:', summary);
            
            // Pastikan perhitungan yang benar
            const monthlyIncome = parseAmount(summary.monthlyIncome);
            const monthlyExpense = parseAmount(summary.monthlyExpense);
            const monthlyBalance = monthlyIncome - monthlyExpense;
            const totalBalance = parseAmount(summary.totalBalance);
            
            console.log('Parsed dashboard data from main endpoint:', {
              totalBalance,
              monthlyIncome,
              monthlyExpense,
              monthlyBalance,
              rawSummary: summary
            });
            
            setDashboardData({
              summary: {
                totalBalance,
                monthlyIncome,
                monthlyExpense,
                monthlyBalance
              },
              recentTransactions: dashboardData.recentTransactions || [],
              monthlyData: [],
              categoryBreakdown: []
            });
            return;
          } else {
            console.log('Main endpoint response structure does not match expected format, using fallback');
            console.log('Main endpoint response:', response.data);
          }
        } catch (mainError) {
          console.log('Main endpoint failed, trying fallback approach...', mainError);
        }
        
        // Fallback: ambil data dari endpoint individual
        console.log('Using fallback approach...');
        const [transactionsResponse, accountsResponse, allTransactionsResponse] = await Promise.all([
          transactionAPI.getTransactions({ limit: 10 }),
          accountAPI.getAccounts(),
          transactionAPI.getTransactions({})
        ]);
        
        console.log('Fallback data raw responses:', {
          transactions: transactionsResponse,
          accounts: accountsResponse,
          allTransactions: allTransactionsResponse
        });
        
        // Validasi responses
        if (!transactionsResponse || !accountsResponse || !allTransactionsResponse) {
          throw new Error('One or more API responses are undefined');
        }
        
        if (!transactionsResponse.data || !accountsResponse.data || !allTransactionsResponse.data) {
          throw new Error('One or more API response data fields are undefined');
        }
        
        console.log('API Response Structures:', {
          transactionsStructure: {
            hasData: !!transactionsResponse.data,
            hasDataField: !!transactionsResponse.data.data,
            dataFieldType: typeof transactionsResponse.data.data,
            dataFieldKeys: transactionsResponse.data.data ? Object.keys(transactionsResponse.data.data) : null
          },
          accountsStructure: {
            hasData: !!accountsResponse.data,
            hasDataField: !!accountsResponse.data.data,
            dataFieldType: typeof accountsResponse.data.data,
            dataFieldKeys: accountsResponse.data.data ? Object.keys(accountsResponse.data.data) : null
          },
          allTransactionsStructure: {
            hasData: !!allTransactionsResponse.data,
            hasDataField: !!allTransactionsResponse.data.data,
            dataFieldType: typeof allTransactionsResponse.data.data,
            dataFieldKeys: allTransactionsResponse.data.data ? Object.keys(allTransactionsResponse.data.data) : null
          }
        });
        
        // Proses data
        const recentTransactionsRaw = transactionsResponse.data.data;
        const accountsRaw = accountsResponse.data.data;
        const allTransactionsRaw = allTransactionsResponse.data.data;
        
        console.log('Raw data structures:', {
          recentTransactionsRaw,
          accountsRaw,
          allTransactionsRaw
        });
        
        // Extract transactions and accounts properly
        const recentTransactions = (recentTransactionsRaw && recentTransactionsRaw.transactions) || 
                                  (Array.isArray(recentTransactionsRaw) ? recentTransactionsRaw : []) || [];
        const accounts = (accountsRaw && accountsRaw.accounts) || 
                         (Array.isArray(accountsRaw) ? accountsRaw : []) || [];
        const allTransactions = (allTransactionsRaw && allTransactionsRaw.transactions) || 
                               (Array.isArray(allTransactionsRaw) ? allTransactionsRaw : []) || [];
        
        console.log('Processed data:', {
          accounts: accounts,
          accountsType: typeof accounts,
          isArray: Array.isArray(accounts),
          recentTransactions: recentTransactions,
          recentTransactionsCount: recentTransactions.length,
          allTransactionsCount: allTransactions.length
        });
        
        // Validasi struktur accounts
        if (!Array.isArray(accounts)) {
          console.warn('Accounts data is not an array, using empty array:', accounts);
        }
        
        // Hitung total balance dari akun
        let totalBalance = 0;
        if (Array.isArray(accounts)) {
          totalBalance = accounts.reduce((sum, acc) => {
            // Validasi struktur akun
            if (!acc || typeof acc !== 'object') {
              console.warn('Invalid account structure:', acc);
              return sum;
            }
            
            const balance = parseAmount(acc.balance);
            console.log(`Account processing - Name: ${acc.name || 'Unknown'}, Raw balance: ${acc.balance}, Parsed balance: ${balance}`);
            return sum + balance;
          }, 0);
        }
        
        console.log('Total balance calculated:', totalBalance);
        
        // Filter transaksi bulan ini
        const currentMonthTransactions = allTransactions.filter(transaction => 
          isCurrentMonth(transaction.date));
        
        console.log('Current month transactions count:', currentMonthTransactions.length);
        console.log('Sample current month transactions:', currentMonthTransactions.slice(0, 3));
        
        // Hitung pendapatan dan pengeluaran bulan ini
        let monthlyIncome = 0;
        let monthlyExpense = 0;
        
        currentMonthTransactions.forEach(transaction => {
          const amount = parseAmount(transaction.amount);
          if (transaction.type === 'income') {
            monthlyIncome += amount;
            console.log(`Income transaction: ${transaction.description}, amount=${amount}`);
          } else if (transaction.type === 'expense') {
            monthlyExpense += amount;
            console.log(`Expense transaction: ${transaction.description}, amount=${amount}`);
          }
        });
        
        // Hitung perbedaan bulan ini
        const monthlyBalance = monthlyIncome - monthlyExpense;
        
        console.log('Monthly calculations final:', {
          income: monthlyIncome,
          expense: monthlyExpense,
          balance: monthlyBalance,
          totalBalance: totalBalance
        });
        
        // Gabungkan ke state
        setDashboardData({
          summary: {
            totalBalance,
            monthlyIncome,
            monthlyExpense,
            monthlyBalance
          },
          recentTransactions: recentTransactions,
          monthlyData: [],
          categoryBreakdown: []
        });
        
      } catch (error) {
        console.error('Dashboard fetch failed:', error);
        console.error('Error details:', {
          message: error.message,
          stack: error.stack,
          name: error.name
        });
        // Set data kosong jika semua gagal
        setDashboardData({
          summary: {
            totalBalance: 0,
            monthlyIncome: 0,
            monthlyExpense: 0,
            monthlyBalance: 0
          },
          recentTransactions: [],
          monthlyData: [],
          categoryBreakdown: []
        });
      } finally {
        console.log('Finished fetching dashboard data');
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Log setiap kali dashboardData berubah
  React.useEffect(() => {
    console.log('DashboardData updated:', dashboardData);
    console.log('Summary data:', dashboardData.summary);
    console.log('Total Balance in state:', dashboardData.summary.totalBalance);
    console.log('Recent transactions count:', dashboardData.recentTransactions?.length || 0);
    console.log('Recent transactions sample:', dashboardData.recentTransactions?.slice(0, 3) || []);
  }, [dashboardData]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 p-6 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mb-4"></div>
          <p className="text-lg text-gray-600 dark:text-gray-300">Memuat data dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8 dark:text-white">Dashboard Keuangan</h1>
        
        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow border border-gray-100 dark:bg-gray-800 dark:border-gray-700">
            <h3 className="text-gray-500 text-sm font-medium dark:text-gray-400">Saldo Total</h3>
            <p className="text-3xl font-bold text-gray-900 dark:text-white">
              Rp {(() => {
                const balance = typeof dashboardData.summary.totalBalance === 'number' 
                  ? dashboardData.summary.totalBalance 
                  : 0;
                console.log('Rendering Saldo Total:', balance);
                return balance.toLocaleString('id-ID');
              })()}
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow border border-gray-100 dark:bg-gray-800 dark:border-gray-700">
            <h3 className="text-gray-500 text-sm font-medium dark:text-gray-400">Pendapatan Bulan Ini</h3>
            <p className="text-3xl font-bold text-green-600 dark:text-green-400">
              Rp {typeof dashboardData.summary.monthlyIncome === 'number' 
                ? dashboardData.summary.monthlyIncome.toLocaleString('id-ID') 
                : '0'}
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow border border-gray-100 dark:bg-gray-800 dark:border-gray-700">
            <h3 className="text-gray-500 text-sm font-medium dark:text-gray-400">Pengeluaran Bulan Ini</h3>
            <p className="text-3xl font-bold text-red-600 dark:text-red-400">
              Rp {typeof dashboardData.summary.monthlyExpense === 'number' 
                ? dashboardData.summary.monthlyExpense.toLocaleString('id-ID') 
                : '0'}
            </p>
          </div>
          
          <div className={`bg-white p-6 rounded-xl shadow border border-gray-100 dark:bg-gray-800 dark:border-gray-700`}>
            <h3 className="text-gray-500 text-sm font-medium dark:text-gray-400">Perbedaan Bulan Ini</h3>
            <p className={`text-3xl font-bold ${
              (dashboardData.summary.monthlyBalance || 0) >= 0 
                ? 'text-green-600 dark:text-green-400' 
                : 'text-red-600 dark:text-red-400'
            }`}>
              Rp {typeof dashboardData.summary.monthlyBalance === 'number' 
                ? dashboardData.summary.monthlyBalance.toLocaleString('id-ID') 
                : '0'}
            </p>
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="bg-white p-6 rounded-xl shadow border border-gray-100 dark:bg-gray-800 dark:border-gray-700">
          <h2 className="text-xl font-semibold text-gray-800 mb-4 dark:text-white">Transaksi Terakhir</h2>
          {dashboardData.recentTransactions && dashboardData.recentTransactions.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead>
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-400">Deskripsi</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-400">Jumlah</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-400">Tanggal</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-400">Kategori</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                  {dashboardData.recentTransactions.slice(0, 5).map((transaction) => (
                    <tr key={transaction.id || transaction._id || Math.random()}>
                      <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-200">
                        {transaction.description || 'Tanpa Deskripsi'}
                      </td>
                      <td className={`px-4 py-4 whitespace-nowrap text-sm font-medium ${
                        transaction.type === 'income' 
                          ? 'text-green-600 dark:text-green-400' 
                          : 'text-red-600 dark:text-red-400'
                      }`}>
                        {transaction.type === 'income' ? '+' : '-'}
                        {parseAmount(transaction.amount).toLocaleString('id-ID')}
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                        {transaction.date ? new Date(transaction.date).toLocaleDateString('id-ID') : 'Tanggal Tidak Ada'}
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                        {transaction.category || 'Tidak Dikategorikan'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-gray-500 dark:text-gray-400 text-center py-4">Tidak ada transaksi terbaru</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;