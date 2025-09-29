import React from 'react';

const ExpenseTrendChart = ({ data }) => {
  // Find max value for scaling the chart
  const maxValue = Math.max(...data.map(d => d.expenses), 1000000); // Minimum scale of 1M
  
  // Chart dimensions
  const chartHeight = 300;
  const barWidth = 40;
  const spacing = 20;
  const chartWidth = Math.max(data.length * (barWidth + spacing) + 40, 400); // 40 for labels

  // Function to format currency
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  // Function to format month
  const formatMonth = (monthString) => {
    const [year, month] = monthString.split('-');
    const date = new Date(year, month - 1, 1); // month is 0-indexed
    return date.toLocaleDateString('id-ID', { month: 'short', year: '2-digit' });
  };

  return (
    <div className="overflow-x-auto">
      <div className="min-w-max">
        <div className="relative" style={{ height: `${chartHeight}px` }}>
          {/* Y-axis labels */}
          <div className="absolute left-0 top-0 h-full flex flex-col justify-between pb-6">
            <span className="text-xs text-gray-500 -ml-8 text-right dark:text-gray-400">0</span>
            <span className="text-xs text-gray-500 -ml-8 text-right dark:text-gray-400">{formatCurrency(maxValue * 0.75)}</span>
            <span className="text-xs text-gray-500 -ml-8 text-right dark:text-gray-400">{formatCurrency(maxValue * 0.5)}</span>
            <span className="text-xs text-gray-500 -ml-8 text-right dark:text-gray-400">{formatCurrency(maxValue * 0.25)}</span>
            <span className="text-xs text-gray-500 -ml-8 text-right dark:text-gray-400">{formatCurrency(maxValue)}</span>
          </div>

          {/* Chart area */}
          <div className="absolute left-12 right-0 top-0 bottom-0">
            {/* Grid lines */}
            {[0, 0.25, 0.5, 0.75, 1].map((ratio, idx) => (
              <div 
                key={idx} 
                className="absolute w-full border-t border-gray-200 dark:border-gray-700"
                style={{ top: `${ratio * 100}%` }}
              />
            ))}

            {/* Bars */}
            <div className="flex h-full items-end" style={{ width: chartWidth - 50 }}>
              {data.map((item, index) => {
                const barHeight = (item.expenses / maxValue) * (chartHeight - 40);
                
                return (
                  <div key={index} className="flex flex-col items-center" style={{ width: barWidth + spacing }}>
                    {/* Expense bar */}
                    <div 
                      className="w-3/4 bg-red-500 rounded-t hover:opacity-75 transition-opacity"
                      style={{ 
                        height: `${barHeight}px`,
                        minHeight: '4px'
                      }}
                      title={`Pengeluaran: ${formatCurrency(item.expenses)}`}
                    />
                    
                    {/* Month label */}
                    <div className="mt-2 text-xs text-gray-600 truncate w-full text-center dark:text-gray-400">
                      {formatMonth(item.month)}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Legend */}
        <div className="flex justify-center mt-4">
          <div className="flex items-center">
            <div className="w-4 h-4 bg-red-500 rounded mr-2"></div>
            <span className="text-sm text-gray-600 dark:text-gray-400">Pengeluaran</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExpenseTrendChart;