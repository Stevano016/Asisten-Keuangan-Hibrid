import React from 'react';

const BudgetProgress = ({ budgets, onEdit, onDelete }) => {
  // Function to format currency
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  // Function to calculate progress percentage
  const calculateProgress = (used, total) => {
    if (total === 0) return 0;
    return Math.min(100, (used / total) * 100);
  };

  // Function to get progress bar color based on usage percentage
  const getProgressColor = (progress) => {
    if (progress >= 100) return 'bg-red-500';
    if (progress >= 80) return 'bg-orange-500';
    if (progress >= 60) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  // Function to format month
  const formatMonth = (monthString) => {
    const [year, month] = monthString.split('-');
    const date = new Date(year, month - 1, 1); // month is 0-indexed
    return date.toLocaleDateString('id-ID', { month: 'long', year: 'numeric' });
  };

  return (
    <div className="space-y-6">
      {budgets.length === 0 ? (
        <div className="text-center py-8 text-gray-500 dark:text-gray-400">
          Tidak ada anggaran ditemukan
        </div>
      ) : (
        budgets.map((budget) => {
          const progress = calculateProgress(budget.used, budget.amount);
          const remaining = budget.amount - budget.used;
          const progressColor = getProgressColor(progress);

          return (
            <div key={budget.id} className="border border-gray-200 rounded-lg p-4 dark:border-gray-700 dark:bg-gray-800">
              <div className="flex justify-between items-center mb-2">
                <h3 className="font-medium text-gray-900 dark:text-gray-200">{budget.category}</h3>
                <span className="text-sm text-gray-500 dark:text-gray-400">{formatMonth(budget.month)}</span>
              </div>
              
              <div className="mb-1 flex justify-between text-sm dark:text-gray-300">
                <span className="text-gray-600 dark:text-gray-300">
                  Digunakan: {formatCurrency(budget.used)} / {formatCurrency(budget.amount)}
                </span>
                <span className="font-medium text-gray-900 dark:text-white">{progress.toFixed(1)}%</span>
              </div>
              
              <div className="w-full bg-gray-200 rounded-full h-4 dark:bg-gray-700">
                <div
                  className={`h-4 rounded-full ${progressColor}`}
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
              
              <div className="mt-3 flex justify-between items-center">
                <div className="text-sm dark:text-gray-300">
                  <span className="text-gray-600 dark:text-gray-400">Sisa: </span>
                  <span className={`${remaining >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'} font-medium`}>
                    {formatCurrency(remaining)}
                  </span>
                </div>
                
                <div className="flex space-x-2">
                  <button
                    onClick={() => onEdit(budget)}
                    className="text-blue-600 hover:text-blue-900 text-sm dark:text-blue-400 dark:hover:text-blue-300"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => onDelete(budget.id)}
                    className="text-red-600 hover:text-red-900 text-sm dark:text-red-400 dark:hover:text-red-300"
                  >
                    Hapus
                  </button>
                </div>
              </div>
            </div>
          );
        })
      )}
    </div>
  );
};

export default BudgetProgress;