import React, { useState, useEffect } from 'react';
import { dashboardAPI, transactionAPI, financialGoalAPI, accountAPI } from '../../api';

const SimpleDashboard = () => {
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
    const fetchDashboardData = async () => {
      try {
        console.log('Attempting to fetch from primary endpoint...');
        const response = await dashboardAPI.getDashboardSummary();
        console.log('Primary endpoint response:', response);
        
        if (response.data.success) {
          console.log('Setting data from primary endpoint');
          setDashboardData(response.data.data);
        } else {
          console.error('Primary endpoint returned failure:', response.data.message);
          await fetchViaFallback();
        }
      } catch (error) {
        console.error('Error with primary endpoint:', error);
        await fetchViaFallback();
      } finally {
        setLoading(false);
      }
    };

    const fetchViaFallback = async () => {
      console.log('Attempting fallback approach...');
      try {
        // Ambil semua data terpisah
        const [transactionsRes, goalsRes, accountsRes, summaryRes] = await Promise.allSettled([
          transactionAPI.getTransactions({ limit: 10 }),
          financialGoalAPI.getFinancialGoals(),
          accountAPI.getAccounts(),
          transactionAPI.getTransactionSummary()
        ]);

        // Proses data yang berhasil diambil
        const recentTransactions = transactionsRes.status === 'fulfilled' 
          ? transactionsRes.value.data?.data?.transactions || []
          : [];
          
        const financialGoals = goalsRes.status === 'fulfilled'
          ? goalsRes.value.data?.data || []
          : [];
          
        const accounts = accountsRes.status === 'fulfilled'
          ? accountsRes.value.data?.data || []
          : [];
          
        const summary = summaryRes.status === 'fulfilled'
          ? summaryRes.value.data?.data || {}
          : {};

        // Kalkulasi total balance
        const totalBalance = accounts.reduce((sum, acc) => 
          sum + parseFloat(acc.balance || 0), 0);

        // Gabungkan menjadi satu objek dashboard
        const fallbackData = {
          summary: {
            totalBalance,
            monthlyIncome: summary.totalIncome || 0,
            monthlyExpense: summary.totalExpense || 0,
            monthlyBalance: (summary.totalIncome || 0) - (summary.totalExpense || 0)
          },
          recentTransactions,
          monthlyData: [], // bisa diambil dari response charts nanti
          categoryBreakdown: summary.categoryBreakdown || []
        };

        console.log('Setting fallback data:', fallbackData);
        setDashboardData(fallbackData);
      } catch (fallbackError) {
        console.error('Fallback also failed:', fallbackError);
        // Gunakan data kosong jika semua gagal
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
      }
    };

    fetchDashboardData();
  }, []);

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
              Rp {dashboardData.summary.totalBalance.toLocaleString('id-ID')}
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow border border-gray-100 dark:bg-gray-800 dark:border-gray-700">
            <h3 className="text-gray-500 text-sm font-medium dark:text-gray-400">Pendapatan Bulan Ini</h3>
            <p className="text-3xl font-bold text-green-600 dark:text-green-400">
              Rp {dashboardData.summary.monthlyIncome.toLocaleString('id-ID')}
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow border border-gray-100 dark:bg-gray-800 dark:border-gray-700">
            <h3 className="text-gray-500 text-sm font-medium dark:text-gray-400">Pengeluaran Bulan Ini</h3>
            <p className="text-3xl font-bold text-red-600 dark:text-red-400">
              Rp {dashboardData.summary.monthlyExpense.toLocaleString('id-ID')}
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow border border-gray-100 dark:bg-gray-800 dark:border-gray-700">
            <h3 className="text-gray-500 text-sm font-medium dark:text-gray-400">Perbedaan Bulan Ini</h3>
            <p className={`text-3xl font-bold ${
              dashboardData.summary.monthlyBalance >= 0 
                ? 'text-green-600 dark:text-green-400' 
                : 'text-red-600 dark:text-red-400'
            }`}>
              Rp {dashboardData.summary.monthlyBalance.toLocaleString('id-ID')}
            </p>
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="bg-white p-6 rounded-xl shadow border border-gray-100 dark:bg-gray-800 dark:border-gray-700">
          <h2 className="text-xl font-semibold text-gray-800 mb-4 dark:text-white">Transaksi Terakhir</h2>
          {dashboardData.recentTransactions.length > 0 ? (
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
                    <tr key={transaction.id}>
                      <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-200">
                        {transaction.description}
                      </td>
                      <td className={`px-4 py-4 whitespace-nowrap text-sm font-medium ${
                        transaction.type === 'income' 
                          ? 'text-green-600 dark:text-green-400' 
                          : 'text-red-600 dark:text-red-400'
                      }`}>
                        {transaction.type === 'income' ? '+' : '-'} 
                        {parseFloat(transaction.amount).toLocaleString('id-ID')}
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                        {new Date(transaction.date).toLocaleDateString('id-ID')}
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                        {transaction.category}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-gray-500 dark:text-gray-400">Tidak ada transaksi ditemukan</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default SimpleDashboard;