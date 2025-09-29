import React from 'react';

const RecentTransactions = ({ transactions = [] }) => {
  console.log('RecentTransactions received transactions:', transactions);
  
  // Filter hanya transaksi yang valid dan ambil 10 terbaru
  const validTransactions = Array.isArray(transactions) ? transactions.filter(t => t && t.id) : [];
  console.log("Valid transactions in RecentTransactions:", validTransactions);
  const recentTransactions = validTransactions.slice(0, 10);
  
  console.log("Recent transactions to display:", recentTransactions);

  // Function to format currency
  const formatCurrency = (amount) => {
    // Konversi amount ke number jika merupakan string
    const numericAmount = typeof amount === 'string' ? parseFloat(amount) : amount;
    const valueToFormat = isNaN(numericAmount) ? 0 : numericAmount;
    
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(valueToFormat);
  };

  // Function to format date
  const formatDate = (dateString) => {
    const options = { day: '2-digit', month: 'short', year: 'numeric' };
    return new Date(dateString).toLocaleDateString('id-ID', options);
  };

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full">
        <thead>
          <tr>
            <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-400">Deskripsi</th>
            <th className="px-3 py-2 text-right text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-400">Jumlah</th>
            <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-400">Tanggal</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
          {recentTransactions.map((transaction) => (
            <tr key={transaction.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
              <td className="px-3 py-2.5 whitespace-nowrap">
                <div className="text-sm font-medium text-gray-900 max-w-[120px] truncate dark:text-gray-200" title={transaction.description || 'Transaksi Tanpa Deskripsi'}>{transaction.description || 'Transaksi Tanpa Deskripsi'}</div>
              </td>
              <td className="px-3 py-2.5 whitespace-nowrap text-right">
                <div className={`text-sm font-medium ${transaction.type === 'income' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                  {transaction.type === 'income' ? '+' : '-'}{formatCurrency(parseFloat(transaction.amount) || 0)}
                </div>
              </td>
              <td className="px-3 py-2.5 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                {formatDate(transaction.date || new Date())}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {recentTransactions.length === 0 && (
        <div className="text-center py-4 text-gray-500 text-sm dark:text-gray-400">Tidak ada transaksi terbaru</div>
      )}
    </div>
  );
};

export default RecentTransactions;