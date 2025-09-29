import React, { useState } from 'react';

const MonthPicker = ({ selectedMonth, onMonthChange }) => {
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());

  // Generate months for the last 12 months
  const generateMonthOptions = () => {
    const options = [];
    const today = new Date();
    for (let i = 0; i < 12; i++) {
      const date = new Date(today.getFullYear(), today.getMonth() - i, 1);
      const value = date.toISOString().substr(0, 7);
      const display = date.toLocaleDateString('id-ID', { month: 'long', year: 'numeric' });
      options.push({ value, display });
    }
    return options.reverse();
  };

  const monthOptions = generateMonthOptions();

  // Months with their long names in Indonesian
  const months = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
  ];

  // Handle year change
  const handlePrevYear = () => {
    setCurrentYear(currentYear - 1);
  };

  const handleNextYear = () => {
    setCurrentYear(currentYear + 1);
  };

  // Generate months for the current year
  const yearMonths = [];
  for (let i = 0; i < 12; i++) {
    const monthValue = currentYear + '-' + String(i + 1).padStart(2, '0');
    yearMonths.push({
      value: monthValue,
      display: months[i] + ' ' + currentYear
    });
  }

  return (
    <div className="border border-gray-300 rounded-lg p-4 dark:border-gray-600 dark:bg-gray-800">
      <div className="flex justify-between items-center mb-4">
        <button 
          onClick={handlePrevYear}
          className="p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700"
        >
          &lt;
        </button>
        <h3 className="font-medium text-gray-900 dark:text-gray-200">{currentYear}</h3>
        <button 
          onClick={handleNextYear}
          className="p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700"
        >
          &gt;
        </button>
      </div>
      
      <div className="grid grid-cols-3 gap-2">
        {months.map((month, index) => {
          const monthValue = currentYear + '-' + String(index + 1).padStart(2, '0');
          const isSelected = selectedMonth === monthValue;
          
          // Check if this month is within the last 12 months
          const currentDate = new Date();
          const currentMonthValue = currentDate.toISOString().substr(0, 7);
          const monthDate = new Date(currentYear, index, 1);
          const twelveMonthsAgo = new Date(currentDate.getFullYear(), currentDate.getMonth() - 11, 1);
          
          const isWithinRange = monthDate >= twelveMonthsAgo && monthDate <= currentDate;
          
          return (
            <button
              key={index}
              onClick={() => isWithinRange && onMonthChange && onMonthChange(monthValue)}
              disabled={!isWithinRange}
              className={`p-2 text-sm rounded ${
                isSelected 
                  ? 'bg-blue-600 text-white' 
                  : isWithinRange
                    ? 'hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300'
                    : 'text-gray-400 dark:text-gray-500 cursor-not-allowed'
              }`}
            >
              {month.substring(0, 3)} {/* Display first 3 letters */}
            </button>
          );
        })}
      </div>
      
      {/* Month selector dropdown as fallback */}
      <div className="mt-4">
        <label className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">Pilih Bulan</label>
        <select 
          className="w-full p-2 border border-gray-300 rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white"
          value={selectedMonth}
          onChange={(e) => onMonthChange && onMonthChange(e.target.value)}
        >
          <option value="" className="dark:bg-gray-700 dark:text-white">Pilih bulan</option>
          {monthOptions.map((option, index) => (
            <option key={index} value={option.value} className="dark:bg-gray-700 dark:text-white">
              {option.display}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default MonthPicker;