import React from 'react';

const CategoryBreakdownChart = ({ data }) => {
  // Calculate total for percentage calculation
  const total = data.reduce((sum, item) => sum + item.value, 0);
  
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
  const segments = data.map((item, index) => {
    const percentage = (item.value / total) * 100;
    const angle = (item.value / total) * 360;
    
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
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-64 h-64">
        <svg viewBox="0 0 200 200" className="w-full h-full">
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

      {/* Legend */}
      <div className="mt-6 grid grid-cols-1 gap-2 w-full max-h-40 overflow-y-auto">
        {segments.map((segment, index) => (
          <div key={index} className="flex items-center">
            <div className={`w-4 h-4 rounded-full ${segment.color} mr-2`}></div>
            <div className="flex justify-between w-full">
              <span className="text-sm text-gray-700 dark:text-gray-300">{segment.name}</span>
              <div className="text-right">
                <span className="text-sm text-gray-700 font-medium dark:text-gray-300">{segment.percentage.toFixed(1)}%</span>
                <br />
                <span className="text-xs text-gray-500 dark:text-gray-400">{formatCurrency(segment.value)}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoryBreakdownChart;