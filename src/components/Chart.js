import React from 'react';

const Chart = () => {
  // Mock data for the chart
  const chartData = [
    { month: 'Jan', value: 4000 },
    { month: 'Feb', value: 3000 },
    { month: 'Mar', value: 5000 },
    { month: 'Apr', value: 4500 },
    { month: 'May', value: 6000 },
    { month: 'Jun', value: 5500 },
  ];

  const maxValue = Math.max(...chartData.map(d => d.value));

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Revenue Overview</h3>
          <p className="text-sm text-gray-600">Monthly revenue for the past 6 months</p>
        </div>
        <div className="flex space-x-2">
          <button className="px-3 py-1 text-xs font-medium text-primary-600 bg-primary-50 rounded-md">
            6M
          </button>
          <button className="px-3 py-1 text-xs font-medium text-gray-600 bg-gray-100 rounded-md">
            1Y
          </button>
        </div>
      </div>

      {/* Simple Bar Chart */}
      <div className="h-64 flex items-end space-x-2">
        {chartData.map((data, index) => (
          <div key={index} className="flex-1 flex flex-col items-center">
            <div
              className="w-full bg-gradient-to-t from-primary-500 to-primary-400 rounded-t-md transition-all duration-300 hover:from-primary-600 hover:to-primary-500"
              style={{ height: `${(data.value / maxValue) * 200}px` }}
            ></div>
            <span className="text-xs text-gray-600 mt-2">{data.month}</span>
            <span className="text-xs font-medium text-gray-900 mt-1">${data.value.toLocaleString()}</span>
          </div>
        ))}
      </div>

      <div className="mt-6 pt-4 border-t border-gray-200">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-primary-500 rounded-full"></div>
              <span className="text-gray-600">Revenue</span>
            </div>
          </div>
          <div className="text-right">
            <span className="font-semibold text-gray-900">$28,500</span>
            <span className="text-green-600 ml-2">+12.5%</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chart;
