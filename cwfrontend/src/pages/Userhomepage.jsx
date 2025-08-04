import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiUser, FiSettings, FiShoppingBag, FiHeart, FiCalendar, FiHome } from 'react-icons/fi';
import DarkModeToggle from './components/ui/DarkModeToggle';
import Footer from './components/Footer';

const UserHomepage = () => {
  const { user, logout } = useAuth(); // Changed from currentUser to user
  const navigate = useNavigate();

  const userLinks = [
    { path: '/profile', icon: <FiUser />, label: 'My Profile' },
    { path: '/settings', icon: <FiSettings />, label: 'Settings' },
    { path: '/orders', icon: <FiShoppingBag />, label: 'My Orders' },
    { path: '/favorites', icon: <FiHeart />, label: 'Favorites' },
    { path: '/meal-plans', icon: <FiCalendar />, label: 'Meal Plans' },
    { path: '/menu', icon: <FiHome />, label: 'Menu' },
  ];

  if (!user) {
    return null; // ProtectedRoute should handle redirect
  }

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-main)] text-[var(--text-main)]">
      <header className="bg-[var(--card-bg)] shadow-sm p-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-[var(--accent)] flex items-center justify-center text-white">
            {user?.username?.charAt(0).toUpperCase()}
          </div>
          <span className="font-medium">{user?.username}</span>
        </div>
        <div className="flex items-center space-x-4">
          <DarkModeToggle />
          <button
            onClick={logout}
            className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition-all shadow-md"
          >
            Sign Out
          </button>
        </div>
      </header>

      <main className="flex-grow p-6">
        <div className="max-w-6xl mx-auto">
          {/* Welcome Section */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-[var(--accent)] mb-2">
              Welcome back, {user?.username || 'User'}!
            </h1>
            <p className="text-[var(--text-secondary)]">
              Here's what's happening with your account today.
            </p>
          </div>

          {/* Quick Links Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
            {userLinks.map((link) => (
              <motion.div
                key={link.path}
                whileHover={{ y: -5 }}
                whileTap={{ scale: 0.98 }}
              >
                <Link
                  to={link.path}
                  className="flex flex-col items-center justify-center p-4 bg-[var(--card-bg)] rounded-lg shadow-sm hover:shadow-md transition-all border border-[var(--accent-light)]"
                >
                  <span className="text-2xl mb-2 text-[var(--accent)]">{link.icon}</span>
                  <span className="text-sm text-center">{link.label}</span>
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Dashboard Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {/* Recent Orders Card */}
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-[var(--card-bg)] p-6 rounded-xl shadow-md border border-[var(--accent-light)]"
            >
              <h3 className="font-semibold text-lg mb-3">Recent Orders</h3>
              <p className="text-[var(--text-secondary)] mb-4">
                You have 3 active orders
              </p>
              <Link 
                to="/orders" 
                className="text-[var(--accent)] hover:underline flex items-center"
              >
                View all orders <span className="ml-1">→</span>
              </Link>
            </motion.div>

            {/* Favorites Card */}
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-[var(--card-bg)] p-6 rounded-xl shadow-md border border-[var(--accent-light)]"
            >
              <h3 className="font-semibold text-lg mb-3">Your Favorites</h3>
              <p className="text-[var(--text-secondary)] mb-4">
                You have 7 favorite meals
              </p>
              <Link 
                to="/favorites" 
                className="text-[var(--accent)] hover:underline flex items-center"
              >
                View favorites <span className="ml-1">→</span>
              </Link>
            </motion.div>

            {/* Meal Plan Card */}
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-[var(--card-bg)] p-6 rounded-xl shadow-md border border-[var(--accent-light)]"
            >
              <h3 className="font-semibold text-lg mb-3">Meal Plan</h3>
              <p className="text-[var(--text-secondary)] mb-4">
                Your next delivery is in 2 days
              </p>
              <Link 
                to="/meal-plans" 
                className="text-[var(--accent)] hover:underline flex items-center"
              >
                Manage plan <span className="ml-1">→</span>
              </Link>
            </motion.div>
          </div>

          {/* Recent Activity */}
          <div className="bg-[var(--card-bg)] p-6 rounded-xl shadow-md border border-[var(--accent-light)]">
            <h2 className="text-xl font-semibold mb-4">Recent Activity</h2>
            <div className="space-y-4">
              <div className="p-3 border-b border-[var(--accent-light)] last:border-0">
                <p className="text-sm">You placed an order for "Nepali Thali Set"</p>
                <p className="text-xs text-[var(--text-secondary)] mt-1">2 hours ago</p>
              </div>
              <div className="p-3 border-b border-[var(--accent-light)] last:border-0">
                <p className="text-sm">You added "Momo Platter" to your favorites</p>
                <p className="text-xs text-[var(--text-secondary)] mt-1">1 day ago</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default UserHomepage;