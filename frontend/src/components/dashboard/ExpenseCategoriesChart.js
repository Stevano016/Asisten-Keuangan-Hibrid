import React from 'react';

const ExpenseCategoriesChart = ({ data = [] }) => {
  console.log('ExpenseCategoriesChart received data:', data);
  
  // Filter data yang valid
  const validData = data.filter(item => 
    (typeof item.value === 'number' || !isNaN(parseFloat(item.value))) && 
    item.value !== undefined &&
    item.name !== undefined
  );
  
  console.log('Valid data after filtering:', validData);
  
  // Calculate total for percentage calculation
  const total = validData.reduce((sum, item) => sum + (typeof item.value === 'number' ? item.value : 0), 0);
  
  // Colors for the pie chart segments
  const colors = [
    'bg-blue-500',
    'bg-green-500',
    'bg-yellow-500',
    'bg-red-500',
    'bg-purple-500',
    'bg-pink-500',
    'bg-indigo-500',
    'bg-teal-500'
  ];

  // Calculate angles for each segment
  let currentAngle = 0;
  const segments = validData
    .sort((a, b) => {
      // Konversi value ke number untuk sorting
      const aValue = typeof a.value === 'number' ? a.value : 
                    typeof a.value === 'string' ? parseFloat(a.value) : 0;
      const bValue = typeof b.value === 'number' ? b.value : 
                    typeof b.value === 'string' ? parseFloat(b.value) : 0;
      
      return isNaN(bValue) ? 0 : isNaN(aValue) ? 0 : bValue - aValue;
    }) // Sort by value descending to show largest first
    .map((item, index) => {
      // Konversi value ke number
      const rawValue = item.value;
      const itemValue = typeof rawValue === 'number' ? rawValue : 
                       typeof rawValue === 'string' ? parseFloat(rawValue) : 0;
      const safeItemValue = isNaN(itemValue) ? 0 : itemValue;
      
      const percentage = total > 0 ? (safeItemValue / total) * 100 : 0;
      const angle = total > 0 ? (safeItemValue / total) * 360 : 0;
      
      const segment = {
        ...item,
        percentage,
        angle,
        startAngle: currentAngle,
        endAngle: currentAngle + angle,
        color: colors[index % colors.length]
      };
      
      currentAngle += angle;
      return segment;
    });

  // Function to generate path for each segment
  const createPath = (segment) => {
    if (segment.percentage === 100) {
      return "M 0 0 m -100 0 a 100 100 0 1 1 200 0 a 100 100 0 1 1 -200 0";
    }
    
    const startAngleRad = (segment.startAngle - 90) * Math.PI / 180;
    const endAngleRad = (segment.endAngle - 90) * Math.PI / 180;
    
    const x1 = 100 + 100 * Math.cos(startAngleRad);
    const y1 = 100 + 100 * Math.sin(startAngleRad);
    const x2 = 100 + 100 * Math.cos(endAngleRad);
    const y2 = 100 + 100 * Math.sin(endAngleRad);
    
    const largeArcFlag = segment.angle > 180 ? 1 : 0;
    
    return `M 100 100 L ${x1} ${y1} A 100 100 0 ${largeArcFlag} 1 ${x2} ${y2} Z`;
  };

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

  return (
    <div className="flex flex-col items-center w-full">
      {validData.length > 0 ? (
        <>
          <div className="w-full flex justify-center">
            <div className="relative h-64 flex items-center justify-center" style={{ minWidth: '256px' }}>
              <svg viewBox="0 0 200 200" className="w-48 h-48 max-w-full max-h-full">
                {segments.map((segment, index) => (
                  <path
                    key={index}
                    d={createPath(segment)}
                    fill={segment.color.replace('bg-', '')}
                    className={segment.color}
                  />
                ))}
                {/* Center circle */}
                <circle cx="100" cy="100" r="30" fill="white" className="dark:fill-gray-800" />
                <text x="100" y="100" textAnchor="middle" dy=".3em" className="text-sm font-semibold dark:fill-white">
                  Total
                </text>
              </svg>
            </div>
          </div>

          {/* Legend - make it scrollable with fixed height to prevent overflow */}
          <div className="mt-4 w-full max-h-40 overflow-y-auto">
            <div className="space-y-2">
              {segments.map((segment, index) => (
                <div key={index} className="flex items-center">
                  <div className={`w-4 h-4 rounded-full ${segment.color} mr-2 flex-shrink-0`}></div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-700 truncate dark:text-gray-300">{segment.name || `Kategori ${index + 1}`}</span>
                      <span className="text-sm text-gray-700 font-medium dark:text-gray-300">{typeof segment.percentage === 'number' ? segment.percentage.toFixed(1) : '0.0'}%</span>
                    </div>
                    <div className="text-xs text-gray-500 text-right dark:text-gray-400">{formatCurrency(typeof segment.value === 'number' ? segment.value : 0)}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      ) : (
        <div className="w-full h-64 flex items-center justify-center text-gray-500">
          Tidak ada data kategori pengeluaran
        </div>
      )}
    </div>
  );
};

export default ExpenseCategoriesChart;