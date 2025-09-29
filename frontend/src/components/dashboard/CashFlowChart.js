import React from 'react';

const CashFlowChart = ({ data = [] }) => {
  console.log('CashFlowChart received data:', data);
  
  // Filter data yang valid dan hitung max value
  const validData = data.filter(item => 
    (typeof item.income === 'number' || !isNaN(parseFloat(item.income))) && 
    (typeof item.expenses === 'number' || !isNaN(parseFloat(item.expenses))) &&
    item.income !== undefined && 
    item.expenses !== undefined
  );
  
  console.log('Valid data after filtering:', validData);
  
  // Find max value for scaling the chart (based on combined income and expenses)
  const maxValue = validData.length > 0 
    ? Math.max(
        ...validData.map(d => Math.max(
          (d.income || 0), 
          (d.expenses || 0), 
          Math.abs((d.income || 0) - (d.expenses || 0))
        )),
        1000000
      )
    : 1000000;
  
  // Chart dimensions
  const chartHeight = 300;
  const barWidth = 35;
  const spacing = 25;
  const chartWidth = Math.max(data.length * (barWidth + spacing) + 50, 400); // 50 for labels

  // Format currency function
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div className="w-full overflow-x-auto">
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
            <div className="flex h-full items-end min-w-max" style={{ width: Math.max(chartWidth - 50, data.length * (barWidth * 2 + spacing)) }}>
              {validData.map((item, index) => {
                // Konversi ke number, baik jika berupa string maupun number
                const rawIncome = item.income;
                const rawExpenses = item.expenses;
                
                const itemIncome = typeof rawIncome === 'number' ? rawIncome : 
                                  typeof rawIncome === 'string' ? parseFloat(rawIncome) : 0;
                const itemExpenses = typeof rawExpenses === 'number' ? rawExpenses : 
                                    typeof rawExpenses === 'string' ? parseFloat(rawExpenses) : 0;
                
                // Pastikan nilai bukan NaN
                const safeItemIncome = isNaN(itemIncome) ? 0 : itemIncome;
                const safeItemExpenses = isNaN(itemExpenses) ? 0 : itemExpenses;
                
                const incomeHeight = (safeItemIncome / maxValue) * (chartHeight - 60); // Reduced height to account for labels
                const expenseHeight = (safeItemExpenses / maxValue) * (chartHeight - 60);
                
                console.log(`Bar ${index}: Income=${safeItemIncome}, Expenses=${safeItemExpenses}, IncomeHeight=${incomeHeight}, ExpenseHeight=${expenseHeight}`);
                
                return (
                  <div key={index} className="flex items-end justify-center" style={{ width: barWidth * 2 + spacing }}>
                    {/* Income bar */}
                    <div 
                      className="mx-1 bg-green-500 rounded-t hover:opacity-75 transition-opacity"
                      style={{ 
                        height: `${incomeHeight}px`,
                        width: `${barWidth}px`,
                        minHeight: '4px'
                      }}
                      title={`Pemasukan: ${formatCurrency(itemIncome)}`}
                    />
                    
                    {/* Expense bar */}
                    <div 
                      className="mx-1 bg-red-500 rounded-t hover:opacity-75 transition-opacity"
                      style={{ 
                        height: `${expenseHeight}px`,
                        width: `${barWidth}px`,
                        minHeight: '4px'
                      }}
                      title={`Pengeluaran: ${formatCurrency(itemExpenses)}`}
                    />
                    
                    {/* Month label below the bars */}
                    <div className="absolute bottom-0 mt-2 text-xs text-gray-600 dark:text-gray-300">
                      {item.month || `Bulan ${index + 1}`}
                    </div>
                  </div>
                );
              })}
              
              {validData.length === 0 && (
                <div className="w-full text-center py-10 text-gray-500">
                  Tidak ada data untuk ditampilkan
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap justify-center gap-4 mt-4">
          <div className="flex items-center">
            <div className="w-3 h-3 bg-green-500 rounded mr-1"></div>
            <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-300">Pemasukan</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 bg-red-500 rounded mr-1"></div>
            <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-300">Pengeluaran</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CashFlowChart;