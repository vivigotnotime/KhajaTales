import { useAuth } from '../contexts/AuthContext';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import StatsCards from '../pages/components/admin/StatsCards';
import { useEffect, useState } from 'react';
import LoadingSpinner from '../pages/components/ui/LoadingSpinner';

export default function AdminDashboard() {
  const { user, isAdmin, loading, api } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState([]); // Initialize as empty array
  const [statsLoading, setStatsLoading] = useState(true);
  const [statsError, setStatsError] = useState(null);

  // Verify admin status on mount
  useEffect(() => {
    if (!loading && !isAdmin()) {
      navigate('/unauthorized');
    }
  }, [isAdmin, loading, navigate]);

  // Fetch stats data
  useEffect(() => {
    if (isAdmin()) {
      const fetchStats = async () => {
        try {
          setStatsLoading(true);
          const response = await api.get('/admin/stats');
          // Ensure the response data is an array
          const statsData = Array.isArray(response.data) ? response.data : getDefaultStats();
          setStats(statsData);
          setStatsError(null);
        } catch (error) {
          console.error('Failed to load stats:', error);
          setStats(getDefaultStats());
          setStatsError('Failed to load dashboard data');
        } finally {
          setStatsLoading(false);
        }
      };
      fetchStats();
    }
  }, [api, isAdmin]);

  const getDefaultStats = () => [
    { title: "Total Meals", value: "0", change: "+0%", icon: "🍲" },
    { title: "Active Users", value: "0", change: "+0%", icon: "👥" },
    { title: "Revenue", value: "$0", change: "+0%", icon: "💰" },
    { title: "Reviews", value: "0", change: "+0%", icon: "⭐" }
  ];

  if (loading) {
    return (
      <div className="flex min-h-screen bg-gray-50">
        <LoadingSpinner fullPage />
      </div>
    );
  }

  if (!isAdmin()) {
    return (
      <div className="flex min-h-screen bg-gray-50 items-center justify-center">
        <div className="text-center p-8 bg-white rounded-lg shadow-md max-w-md">
          <h2 className="text-2xl font-bold text-red-600 mb-4">Access Denied</h2>
          <p className="mb-4">You don't have admin privileges to access this page.</p>
          <button
            onClick={() => navigate('/')}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Return to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar Navigation */}
      <div className="w-64 bg-white shadow-sm border-r border-gray-200">
        <div className="p-4 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-800">Admin Panel</h2>
          <p className="text-sm text-gray-500">
            Welcome, {user?.username || 'Admin'}
          </p>
        </div>
        
        <nav className="p-4">
          <ul className="space-y-2">
            <NavItem to="/admin/dashboard" icon="📊" text="Dashboard" />
            <NavItem to="/admin/managemeals" icon="🍽️" text="Manage Meals" />
            <NavItem to="/admin/manageusers" icon="👥" text="Manage Users" />
            <NavItem to="/admin/manageorders" icon="📦" text="Orders Management" />
            <NavItem to="/admin/reports" icon="📈" text="Reports" />
            <NavItem to="/admin/analytics" icon="📊" text="Reports Analytics" />
            <NavItem to="/admin/reviews" icon="⭐" text="Reviews Moderation" />
            <NavItem to="/admin/settings" icon="⚙️" text="Settings" />
            <NavItem to="/admin/subscription" icon="💳" text="Subscription" />
          </ul>
        </nav>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 p-8">
        <Outlet />
        
        {window.location.pathname === '/admin/dashboard' && (
          <>
            <h1 className="text-3xl font-bold text-gray-800 mb-6">Dashboard Overview</h1>
            
            {statsError && (
              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <svg className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div className="ml-3">
                    <p className="text-sm text-yellow-700">
                      {statsError}. Showing placeholder data.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Stats Grid */}
            <StatsCards stats={stats} loading={statsLoading} />

            {/* Recent Activity Section */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Recent Activity</h2>
              <div className="space-y-4">
                <ActivityItem time="2 mins ago" action="New meal added" user="Chef Maria" />
                <ActivityItem time="15 mins ago" action="User signed up" user="John Doe" />
                <ActivityItem time="1 hour ago" action="Order completed" user="#ORD-1289" />
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

// Reusable NavItem component
function NavItem({ to, icon, text }) {
  return (
    <li>
      <NavLink
        to={to}
        className={({ isActive }) => 
          `flex items-center p-2 rounded-lg transition-colors ${
            isActive 
              ? 'bg-blue-50 text-blue-600' 
              : 'text-gray-700 hover:bg-gray-100'
          }`
        }
      >
        <span className="mr-3">{icon}</span>
        <span>{text}</span>
      </NavLink>
    </li>
  );
}

// ActivityItem component
function ActivityItem({ time, action, user }) {
  return (
    <div className="flex items-start border-b border-gray-200 pb-3">
      <div className="bg-blue-100 p-2 rounded-full mr-3">
        <span className="text-blue-600">•</span>
      </div>
      <div>
        <p className="text-gray-800">{action} by <span className="font-medium">{user}</span></p>
        <p className="text-sm text-gray-500">{time}</p>
      </div>
    </div>
  );
}