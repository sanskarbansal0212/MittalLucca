import React from 'react';

const RecentActivity = () => {
  const activities = [
    {
      id: 1,
      type: 'user',
      message: 'New user registered',
      time: '2 minutes ago',
      icon: '👤'
    },
    {
      id: 2,
      type: 'order',
      message: 'Order #1234 completed',
      time: '15 minutes ago',
      icon: '📦'
    },
    {
      id: 3,
      type: 'payment',
      message: 'Payment received ($299)',
      time: '1 hour ago',
      icon: '💳'
    },
    {
      id: 4,
      type: 'report',
      message: 'Monthly report generated',
      time: '2 hours ago',
      icon: '📊'
    },
    {
      id: 5,
      type: 'system',
      message: 'System backup completed',
      time: '3 hours ago',
      icon: '💾'
    }
  ];

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Recent Activity</h3>
        <button className="text-sm text-primary-600 hover:text-primary-700 font-medium">
          View All
        </button>
      </div>

      <div className="space-y-4">
        {activities.map((activity) => (
          <div key={activity.id} className="flex items-start space-x-3">
            <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-sm">{activity.icon}</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900">{activity.message}</p>
              <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 pt-4 border-t border-gray-200">
        <button className="w-full text-center text-sm text-primary-600 hover:text-primary-700 font-medium">
          Load More Activity
        </button>
      </div>
    </div>
  );
};

export default RecentActivity;
