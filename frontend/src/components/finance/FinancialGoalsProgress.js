import React from 'react';

const FinancialGoalsProgress = ({ goals, onEdit, onDelete, onAddSavings }) => {
  // Function to format currency
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  // Function to format date
  const formatDate = (dateString) => {
    const options = { day: '2-digit', month: 'short', year: 'numeric' };
    return new Date(dateString).toLocaleDateString('id-ID', options);
  };

  // Function to calculate progress percentage
  const calculateProgress = (current, target) => {
    if (target === 0) return 0;
    return Math.min(100, (current / target) * 100);
  };

  // Function to get progress bar color based on completion percentage
  const getProgressColor = (progress) => {
    if (progress >= 100) return 'bg-green-500';
    if (progress >= 75) return 'bg-blue-500';
    if (progress >= 50) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  // Function to calculate days remaining
  const calculateDaysRemaining = (deadline) => {
    const deadlineDate = new Date(deadline);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const timeDiff = deadlineDate.getTime() - today.getTime();
    return Math.ceil(timeDiff / (1000 * 3600 * 24));
  };

  return (
    <div className="space-y-6">
      {goals.length === 0 ? (
        <div className="text-center py-8 text-gray-500 dark:text-gray-400">
          Tidak ada tujuan keuangan ditemukan
        </div>
      ) : (
        goals.map((goal) => {
          const progress = calculateProgress(goal.current, goal.target);
          const daysRemaining = calculateDaysRemaining(goal.deadline);
          const progressColor = getProgressColor(progress);
          
          // Determine if the goal is overdue or completed
          const isOverdue = daysRemaining < 0 && progress < 100;
          const isCompleted = progress >= 100;

          return (
            <div key={goal.id} className="border border-gray-200 rounded-lg p-4 dark:border-gray-700 dark:bg-gray-800">
              <div className="flex justify-between items-center mb-2">
                <h3 className="font-medium text-gray-900 dark:text-gray-200">{goal.name}</h3>
                <div className="flex items-center space-x-2">
                  {isCompleted ? (
                    <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium dark:bg-green-900/30 dark:text-green-300">
                      Selesai
                    </span>
                  ) : isOverdue ? (
                    <span className="px-2 py-1 bg-red-100 text-red-800 rounded-full text-xs font-medium dark:bg-red-900/30 dark:text-red-300">
                      Melewati Tenggat
                    </span>
                  ) : (
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      {daysRemaining > 0 ? `${daysRemaining} hari lagi` : daysRemaining === 0 ? 'Hari ini' : `${Math.abs(daysRemaining)} hari lalu`}
                    </span>
                  )}
                </div>
              </div>
              
              <div className="mb-1 flex justify-between text-sm dark:text-gray-300">
                <span className="text-gray-600 dark:text-gray-400">
                  {formatCurrency(goal.current)} / {formatCurrency(goal.target)}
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
                  <span className="text-gray-600 dark:text-gray-400">Tenggat: </span>
                  <span className={`${isOverdue ? 'text-red-600 font-medium dark:text-red-400' : 'text-gray-900 dark:text-white'}`}>
                    {formatDate(goal.deadline)}
                  </span>
                  {goal.notes && (
                    <p className="text-xs text-gray-500 mt-1 dark:text-gray-400">{goal.notes}</p>
                  )}
                </div>
                
                <div className="flex space-x-2">
                  <button
                    onClick={() => onAddSavings(goal)}
                    className="bg-blue-600 text-white px-3 py-1 rounded-md text-sm hover:bg-blue-700 transition-colors dark:hover:bg-blue-700"
                  >
                    Tambah Tabungan
                  </button>
                  <button
                    onClick={() => onEdit(goal)}
                    className="text-blue-600 hover:text-blue-900 text-sm dark:text-blue-400 dark:hover:text-blue-300"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => onDelete(goal.id)}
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

export default FinancialGoalsProgress;