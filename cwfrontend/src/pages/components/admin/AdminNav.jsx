import React from 'react';
import { NavLink } from 'react-router-dom';
import { FiHome, FiPackage, FiUsers, FiBarChart2, FiSettings } from 'react-icons/fi';

const AdminNav = () => {
  return (
    <div className="w-64 bg-gray-900 text-gray-300 flex-shrink-0">
      <div className="p-4">
        <h2 className="text-xl font-bold text-white mb-6">Admin Panel</h2>
        <nav className="space-y-2">
          <NavItem to="/dashboard" icon={<FiHome />}>Dashboard</NavItem>
          <NavItem to="/manage-meals" icon={<FiPackage />}>Manage Meals</NavItem>
          <NavItem to="/manage-users" icon={<FiUsers />}>Manage Users</NavItem>
          <NavItem to="/reports" icon={<FiBarChart2 />}>Reports</NavItem>
          <NavItem to="/settings" icon={<FiSettings />}>Settings</NavItem>
        </nav>
      </div>
    </div>
  );
};

const NavItem = ({ to, icon, children }) => (
  <NavLink
    to={to}
    className={({ isActive }) => 
      `flex items-center px-4 py-2 rounded-lg transition-colors ${
        isActive 
          ? 'bg-green-600 text-white' 
          : 'hover:bg-gray-800 hover:text-white'
      }`
    }
  >
    <span className="mr-3">{icon}</span>
    {children}
  </NavLink>
);

export default AdminNav;