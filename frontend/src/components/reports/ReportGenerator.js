import React from 'react';

const ReportGenerator = ({ reportData, timeRange, reportType }) => {
  // Function to format currency
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  // Function to format date range based on report type
  const formatTimeRange = () => {
    const start = new Date(timeRange.start);

    if (reportType === 'monthly') {
      return `${start.toLocaleDateString('id-ID', { month: 'long', year: 'numeric' })}`;
    } else if (reportType === 'yearly') {
      return `${start.getFullYear()}`;
    } else {
      // Quarterly
      const quarter = Math.floor(start.getMonth() / 3) + 1;
      return `Kuartal ${quarter} ${start.getFullYear()}`;
    }
  };

  // Function to format date
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('id-ID', { 
      day: '2-digit', 
      month: 'short', 
      year: 'numeric' 
    });
  };

  return (
    <div className="overflow-x-auto">
      <div className="mb-4">
        <h3 className="text-lg font-medium text-gray-800 dark:text-gray-200">Laporan {formatTimeRange()}</h3>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Periode: {formatDate(timeRange.start)} - {formatDate(timeRange.end)}
        </p>
      </div>
      
      {/* Summary Table */}
      <div className="mb-6">
        <h4 className="font-medium text-gray-700 mb-2 dark:text-gray-300">Ringkasan</h4>
        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
          <thead className="bg-gray-50 dark:bg-gray-700">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-300">Deskripsi</th>
              <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-300">Jumlah</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200 dark:bg-gray-800 dark:divide-gray-700">
            <tr className="dark:hover:bg-gray-700/50">
              <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900 dark:text-gray-200">Total Pemasukan</td>
              <td className="px-4 py-3 whitespace-nowrap text-sm text-right text-green-600 font-medium dark:text-green-400">
                {formatCurrency(reportData.summary.totalIncome)}
              </td>
            </tr>
            <tr className="dark:hover:bg-gray-700/50">
              <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900 dark:text-gray-200">Total Pengeluaran</td>
              <td className="px-4 py-3 whitespace-nowrap text-sm text-right text-red-600 font-medium dark:text-red-400">
                {formatCurrency(reportData.summary.totalExpenses)}
              </td>
            </tr>
            <tr className="bg-gray-50 dark:bg-gray-700 dark:hover:bg-gray-700/50">
              <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-gray-200">Sisa</td>
              <td className={`px-4 py-3 whitespace-nowrap text-sm text-right font-medium ${
                reportData.summary.net >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
              }`}>
                {formatCurrency(reportData.summary.net)}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Category Breakdown */}
      <div className="mb-6">
        <h4 className="font-medium text-gray-700 mb-2 dark:text-gray-300">Pembagian Kategori</h4>
        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
          <thead className="bg-gray-50 dark:bg-gray-700">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-300">Kategori</th>
              <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-300">Jumlah</th>
              <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-300">Persentase</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200 dark:bg-gray-800 dark:divide-gray-700">
            {reportData.categoryBreakdown.map((category, index) => {
              const percentage = (category.value / reportData.summary.totalExpenses * 100).toFixed(2);
              return (
                <tr key={index} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                  <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900 dark:text-gray-200">{category.name}</td>
                  <td className="px-4 py-3 whitespace-nowrap text-sm text-right text-gray-900 dark:text-gray-200">
                    {formatCurrency(category.value)}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap text-sm text-right text-gray-500 dark:text-gray-400">
                    {percentage}%
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Detailed Transactions */}
      <div>
        <h4 className="font-medium text-gray-700 mb-2 dark:text-gray-300">Transaksi Terperinci</h4>
        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
          <thead className="bg-gray-50 dark:bg-gray-700">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-300">Tanggal</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-300">Deskripsi</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-300">Kategori</th>
              <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-300">Jumlah</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200 dark:bg-gray-800 dark:divide-gray-700">
            {reportData.transactions.map((transaction, index) => (
              <tr key={index} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900 dark:text-gray-200">
                  {formatDate(transaction.date)}
                </td>
                <td className="px-4 py-3 text-sm text-gray-900 max-w-xs truncate dark:text-gray-200">
                  {transaction.notes}
                </td>
                <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900 dark:text-gray-200">
                  {transaction.category}
                </td>
                <td className={`px-4 py-3 whitespace-nowrap text-sm font-medium text-right ${
                  transaction.type === 'income' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                }`}>
                  {formatCurrency(transaction.amount)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ReportGenerator;