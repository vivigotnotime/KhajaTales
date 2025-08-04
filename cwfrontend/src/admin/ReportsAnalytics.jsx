import React, { useState, useEffect } from 'react';
import { FiBarChart2, FiDollarSign, FiUsers, FiPackage } from 'react-icons/fi';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

const ReportsAnalytics = () => {
  // Initialize dates with cleaner syntax
  const [startDate, setStartDate] = useState(() => {
    const date = new Date();
    date.setMonth(date.getMonth() - 1);
    return date;
  });
  
  const [endDate, setEndDate] = useState(new Date());
  const [reportData, setReportData] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchReport = async () => {
    try {
      setLoading(true);
      const res = await axios.get('/api/admin/reports', {
        params: {
          start: startDate.toISOString(),
          end: endDate.toISOString()
        }
      });
      
      // Validate API response structure
      if (res.data && 
          res.data.totalRevenue !== undefined && 
          res.data.newCustomers !== undefined && 
          res.data.mealsSold !== undefined && 
          res.data.topMeals) {
        setReportData(res.data);
      } else {
        throw new Error('Invalid report data structure');
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to load report');
      console.error('Report error:', error);
      setReportData(null); // Clear previous data on error
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReport();
  }, [startDate, endDate]);

  // Format currency for consistent display
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-NP', {
      style: 'currency',
      currency: 'NPR'
    }).format(amount).replace('NPR', 'Rs.');
  };

  return (
    <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Reports & Analytics</h2>
        
        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Start Date
            </label>
            <DatePicker
              selected={startDate}
              onChange={date => setStartDate(date)}
              selectsStart
              startDate={startDate}
              endDate={endDate}
              maxDate={endDate}
              className="w-full border rounded p-2 dark:bg-gray-700 dark:text-white"
            />
          </div>
          
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              End Date
            </label>
            <DatePicker
              selected={endDate}
              onChange={date => {
                if (date >= startDate) {
                  setEndDate(date);
                } else {
                  toast.error('End date cannot be before start date');
                }
              }}
              selectsEnd
              startDate={startDate}
              endDate={endDate}
              minDate={startDate}
              maxDate={new Date()}
              className="w-full border rounded p-2 dark:bg-gray-700 dark:text-white"
            />
          </div>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-green-500"></div>
          <p className="mt-2 text-gray-600 dark:text-gray-400">Loading report data...</p>
        </div>
      ) : reportData ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Stats Cards */}
          <div className="bg-blue-50 dark:bg-blue-900 p-6 rounded-lg">
            <div className="flex items-center gap-4">
              <FiDollarSign className="text-3xl text-blue-500 dark:text-blue-300" />
              <div>
                <p className="text-gray-600 dark:text-gray-300">Total Revenue</p>
                <p className="text-2xl font-bold dark:text-white">
                  {formatCurrency(reportData.totalRevenue)}
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  {reportData.revenueChange && (
                    <span className={reportData.revenueChange >= 0 ? 'text-green-500' : 'text-red-500'}>
                      {reportData.revenueChange >= 0 ? '↑' : '↓'} {Math.abs(reportData.revenueChange)}% from last period
                    </span>
                  )}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-green-50 dark:bg-green-900 p-6 rounded-lg">
            <div className="flex items-center gap-4">
              <FiUsers className="text-3xl text-green-500 dark:text-green-300" />
              <div>
                <p className="text-gray-600 dark:text-gray-300">New Customers</p>
                <p className="text-2xl font-bold dark:text-white">
                  {reportData.newCustomers.toLocaleString()}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-purple-50 dark:bg-purple-900 p-6 rounded-lg">
            <div className="flex items-center gap-4">
              <FiPackage className="text-3xl text-purple-500 dark:text-purple-300" />
              <div>
                <p className="text-gray-600 dark:text-gray-300">Meals Sold</p>
                <p className="text-2xl font-bold dark:text-white">
                  {reportData.mealsSold.toLocaleString()}
                </p>
              </div>
            </div>
          </div>

          {/* Chart Section */}
          <div className="md:col-span-2 bg-white dark:bg-gray-700 p-6 rounded-lg shadow">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-semibold dark:text-white">Sales Trend</h3>
              <div className="flex gap-2">
                <button className="px-3 py-1 text-xs bg-gray-100 dark:bg-gray-600 rounded">
                  Daily
                </button>
                <button className="px-3 py-1 text-xs bg-green-500 text-white rounded">
                  Weekly
                </button>
                <button className="px-3 py-1 text-xs bg-gray-100 dark:bg-gray-600 rounded">
                  Monthly
                </button>
              </div>
            </div>
            <div className="h-64 bg-gray-100 dark:bg-gray-600 rounded flex items-center justify-center">
              {reportData.salesData?.length > 0 ? (
                <p className="text-gray-500 dark:text-gray-300">Chart visualization would appear here</p>
              ) : (
                <p className="text-gray-500 dark:text-gray-400">No sales data available for this period</p>
              )}
            </div>
          </div>

          {/* Top Products Section */}
          <div className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow">
            <h3 className="font-semibold mb-4 dark:text-white">Top Meals</h3>
            <ul className="space-y-3">
              {reportData.topMeals.map((meal, index) => (
                <li key={index} className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <span className="font-medium dark:text-white">{index + 1}.</span>
                    <span className="dark:text-white truncate max-w-[160px]">{meal.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-medium dark:text-white">{meal.count} sold</span>
                    <span className="text-green-500 font-medium">
                      {formatCurrency(meal.revenue)}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : (
        <div className="text-center py-12 text-gray-500 dark:text-gray-400">
          <FiBarChart2 className="mx-auto text-4xl mb-3" />
          <p>No report data available for the selected period</p>
          <button 
            onClick={fetchReport}
            className="mt-4 px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
          >
            Retry
          </button>
        </div>
      )}
    </div>
  );
};

export default ReportsAnalytics;