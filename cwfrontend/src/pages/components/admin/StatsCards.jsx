import React from 'react';
import PropTypes from 'prop-types';

export default function StatsCards({ stats = [], loading = false }) {
  // Loading state
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 animate-pulse">
            <div className="flex justify-between items-start">
              <div>
                <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                <div className="h-6 bg-gray-200 rounded w-1/2 mt-2"></div>
              </div>
              <div className="h-8 w-8 bg-gray-200 rounded-full"></div>
            </div>
            <div className="h-4 bg-gray-200 rounded w-1/2 mt-4"></div>
          </div>
        ))}
      </div>
    );
  }

  // Default stats if empty
  const displayStats = stats.length > 0 ? stats : [
    { title: "Total Meals", value: "0", change: "+0%", icon: "🍲" },
    { title: "Active Users", value: "0", change: "+0%", icon: "👥" },
    { title: "Revenue", value: "$0", change: "+0%", icon: "💰" },
    { title: "Reviews", value: "0", change: "+0%", icon: "⭐" }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {displayStats.map((stat, index) => (
        <div key={index} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-gray-500">{stat.title}</p>
              <p className="text-2xl font-bold mt-1 text-gray-800">{stat.value}</p>
            </div>
            <span className="text-2xl">{stat.icon}</span>
          </div>
          <div className={`mt-4 text-sm ${
            stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'
          }`}>
            {stat.change} from last week
          </div>
        </div>
      ))}
    </div>
  );
}

StatsCards.propTypes = {
  stats: PropTypes.arrayOf(
    PropTypes.shape({
      title: PropTypes.string.isRequired,
      value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
      change: PropTypes.string.isRequired,
      icon: PropTypes.string.isRequired
    })
  ),
  loading: PropTypes.bool
};