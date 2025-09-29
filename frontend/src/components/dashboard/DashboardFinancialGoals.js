import React from 'react';

const DashboardFinancialGoals = ({ goals = [] }) => {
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
    return Math.ceil(timeDiff / (1000 * 60 * 60 * 24));
  };

  return (
    <div className="space-y-3">
      {goals.length === 0 ? (
        <div className="text-center py-6 text-gray-500 dark:text-gray-400">
          Tidak ada tujuan keuangan saat ini
        </div>
      ) : (
        goals
          .filter(goal => goal && goal.id) // Hanya goal yang valid
          .map((goal) => {
          const progress = calculateProgress(goal.current || 0, goal.target || 1);
          const daysRemaining = calculateDaysRemaining(goal.deadline || new Date());
          const progressColor = getProgressColor(progress);
          const remaining = (goal.target || 1) - (goal.current || 0);
          
          // Determine if the goal is overdue or completed
          const isOverdue = daysRemaining < 0 && progress < 100;
          const isCompleted = progress >= 100;

          return (
            <div key={goal.id} className="border border-gray-200 rounded-lg p-3 dark:border-gray-700 dark:bg-gray-800">
              <div className="flex justify-between items-start mb-1">
                <h3 className="font-medium text-gray-900 truncate flex-1 mr-2 dark:text-gray-200">{goal.name || 'Tujuan Tanpa Nama'}</h3>
                <div className="flex-shrink-0 flex items-center">
                  {isCompleted ? (
                    <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium whitespace-nowrap dark:bg-green-900/30 dark:text-green-300">
                      Selesai
                    </span>
                  ) : isOverdue ? (
                    <span className="px-2 py-1 bg-red-100 text-red-800 rounded-full text-xs font-medium whitespace-nowrap dark:bg-red-900/30 dark:text-red-300">
                      Melewati Tenggat
                    </span>
                  ) : (
                    <span className={`text-xs px-2 py-1 rounded-full ${isCompleted ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300' : isOverdue ? 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300' : 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300'}`}>
                      {daysRemaining > 0 ? `${daysRemaining} hari` : daysRemaining === 0 ? 'Hari ini' : `${Math.abs(daysRemaining)} hari lalu`}
                    </span>
                  )}
                </div>
              </div>
              
              <div className="mb-1.5 flex justify-between text-xs sm:text-sm dark:text-gray-300">
                <span>
                  {formatCurrency(goal.current || 0)} / {formatCurrency(goal.target || 1)}
                </span>
                <span className="font-medium text-gray-900 dark:text-white">{progress.toFixed(1)}%</span>
              </div>
              
              <div className="w-full bg-gray-200 rounded-full h-2.5 mb-1.5 dark:bg-gray-700">
                <div
                  className={`h-2.5 rounded-full ${progressColor}`}
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
              
              <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400">
                <span>Tenggat: {formatDate(goal.deadline || new Date())}</span>
                <span>Sisa: {formatCurrency(remaining)}</span>
              </div>
            </div>
          );
        })
      )}
    </div>
  );
};

export default DashboardFinancialGoals;