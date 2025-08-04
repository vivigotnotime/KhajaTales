import { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import DateRangePicker from '../analytics/DateRangePicker';
import AnalyticsChart from '../analytics/AnalyticsChart';
import DataExportButton from '../analytics/DataExportButton';
import AdminMetrics from '../analytics/AdminMetrics';
import LoadingSpinner from '../../components/ui/LoadingSpinner';

export default function Reports() {
  const { user } = useAuth();
  const [dateRange, setDateRange] = useState({
    start: new Date(new Date().setMonth(new Date().getMonth() - 1)),
    end: new Date()
  });
  const [loading, setLoading] = useState(true);
  const [reportData, setReportData] = useState(null);

  // Fetch report data
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        // Simulate API call
        const mockData = {
          sales: {
            labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
            data: [12500, 18900, 17800, 20300]
          },
          users: {
            new: 142,
            active: 893,
            returning: 256
          }
        };
        
        // Add admin-specific data if needed
        if (user.role === 'admin') {
          mockData.adminMetrics = {
            topMeals: [
              { name: "Vegetable Curry", orders: 289 },
              { name: "Chicken Tikka", orders: 256 }
            ],
            refunds: 12
          };
        }

        setReportData(mockData);
      } catch (error) {
        console.error("Failed to load report data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [dateRange, user.role]);

  if (loading) {
    return <LoadingSpinner fullPage={false} />;
  }

  return (
    <div className="p-6 space-y-8">
      {/* Header with date controls */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-pastel-dark">Reports Dashboard</h1>
          <p className="text-pastel-dark/70">
            {dateRange.start.toLocaleDateString()} - {dateRange.end.toLocaleDateString()}
          </p>
        </div>
        <DateRangePicker 
          range={dateRange}
          onChange={setDateRange}
        />
      </div>

      {/* Main content grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sales Chart */}
        <div className="lg:col-span-2 bg-pastel-card p-4 rounded-lg shadow-sm">
          <h2 className="text-xl font-semibold text-pastel-dark mb-4">Sales Performance</h2>
          <AnalyticsChart
            type="line"
            data={reportData.sales}
            colors={['#b8c4b9']} // Pastel green
          />
        </div>

        {/* User Metrics */}
        <div className="bg-pastel-card p-4 rounded-lg shadow-sm">
          <h2 className="text-xl font-semibold text-pastel-dark mb-4">User Activity</h2>
          <div className="space-y-4">
            <MetricCard 
              title="New Users" 
              value={reportData.users.new} 
              change="+12%" 
              icon="👥"
            />
            <MetricCard 
              title="Active Users" 
              value={reportData.users.active} 
              change="+5%" 
              icon="🟢"
            />
            <MetricCard 
              title="Returning Users" 
              value={reportData.users.returning} 
              change="+7%" 
              icon="🔄"
            />
          </div>
        </div>
      </div>

      {/* Admin-only sections */}
      {user.role === 'admin' && (
        <>
          <div className="bg-pastel-card p-4 rounded-lg shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-pastel-dark">Admin Metrics</h2>
              <DataExportButton data={reportData} />
            </div>
            <AdminMetrics data={reportData.adminMetrics} />
          </div>

          <div className="bg-white p-4 rounded-lg shadow-sm border border-pastel-border">
            <h2 className="text-xl font-semibold text-pastel-dark mb-4">Top Performing Meals</h2>
            <MealPerformanceTable meals={reportData.adminMetrics.topMeals} />
          </div>
        </>
      )}
    </div>
  );
}

// Sub-components
function MetricCard({ title, value, change, icon }) {
  return (
    <div className="flex items-center justify-between p-3 bg-white rounded-md">
      <div>
        <p className="text-sm text-pastel-dark/70">{title}</p>
        <p className="text-xl font-bold text-pastel-dark">{value}</p>
      </div>
      <div className="flex items-center space-x-2">
        <span className="text-sm text-pastel-green">{change}</span>
        <span className="text-lg">{icon}</span>
      </div>
    </div>
  );
}

function MealPerformanceTable({ meals }) {
  return (
    <table className="w-full">
      <thead>
        <tr className="text-left border-b border-pastel-border">
          <th className="pb-2 text-pastel-dark/70">Meal</th>
          <th className="pb-2 text-pastel-dark/70 text-right">Orders</th>
        </tr>
      </thead>
      <tbody>
        {meals.map((meal, index) => (
          <tr key={index} className="border-b border-pastel-border last:border-0">
            <td className="py-3 text-pastel-dark">{meal.name}</td>
            <td className="py-3 text-right font-medium">{meal.orders}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}