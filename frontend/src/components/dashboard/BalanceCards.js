import React from 'react';

const BalanceCards = ({ accountBalances, totalBalance }) => {
  // Format currency function
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  // Filter only active accounts
  const activeAccounts = accountBalances.filter(account => account.isActive);

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Total Balance Card */}
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-5 text-white shadow-lg lg:col-span-2">
          <h3 className="text-sm font-medium opacity-80">Saldo Total</h3>
          <p className="text-2xl font-bold mt-1">{formatCurrency(totalBalance)}</p>
          <p className="text-xs opacity-80 mt-2">Dari {activeAccounts.length} akun aktif</p>
        </div>

        {/* Individual Account Cards */}
        {activeAccounts.slice(0, 3).map((account, index) => (
          <div 
            key={account.id || index} 
            className="bg-white rounded-xl p-4 shadow border border-gray-100 flex flex-col dark:bg-gray-800 dark:border-gray-700"
          >
            <div className="flex justify-between items-start">
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-medium text-gray-700 truncate dark:text-gray-300">{account.name}</h3>
                <p className="text-lg font-semibold text-gray-900 mt-1 dark:text-white">{formatCurrency(account.balance)}</p>
              </div>
              <div className="ml-2">
                {account.type === 'cash' && (
                  <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full dark:bg-yellow-900/30 dark:text-yellow-300">Tunai</span>
                )}
                {account.type === 'bank' && (
                  <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full dark:bg-blue-900/30 dark:text-blue-300">Bank</span>
                )}
                {account.type === 'digital_wallet' && (
                  <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full dark:bg-green-900/30 dark:text-green-300">E-Wallet</span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BalanceCards;