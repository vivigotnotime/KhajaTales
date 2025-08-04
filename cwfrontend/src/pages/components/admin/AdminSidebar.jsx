import { NavLink, useLocation } from 'react-router-dom';
import { useAuth } from '../../../contexts/AuthContext';
import { FiHome, FiPackage, FiUsers, FiBarChart2, FiSettings, FiLogOut } from 'react-icons/fi';

export default function AdminSidebar() {
  const { logout } = useAuth();
  const location = useLocation();

  // Pastel color theme classes
  const activeLinkClass = "bg-pastel-green text-white shadow-md";
  const inactiveLinkClass = "text-pastel-dark hover:bg-pastel-light";

  // Menu items data
  const menuItems = [
    { path: "/dashboard", name: "Dashboard", icon: <FiHome className="mr-3" /> },
    { path: "/manage-meals", name: "Manage Meals", icon: <FiPackage className="mr-3" /> },
    { path: "/manage-users", name: "Manage Users", icon: <FiUsers className="mr-3" /> },
    { path: "/reports", name: "Reports", icon: <FiBarChart2 className="mr-3" /> },
    { path: "/settings", name: "Settings", icon: <FiSettings className="mr-3" /> }
  ];

  return (
    <div className="w-64 min-h-screen bg-pastel-beige p-4 shadow-lg flex flex-col">
      {/* Brand Header */}
      <div className="p-4 mb-6 border-b border-pastel-border">
        <h1 className="text-xl font-bold text-pastel-dark flex items-center">
          <span className="bg-pastel-green text-white p-2 rounded-md mr-3">
            KT
          </span>
          Khaja Tales Admin
        </h1>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 space-y-1">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => 
              `flex items-center p-3 rounded-md transition-all duration-200 ${
                isActive ? activeLinkClass : inactiveLinkClass
              }`
            }
          >
            {item.icon}
            <span>{item.name}</span>
            {location.pathname === item.path && (
              <span className="ml-auto w-2 h-2 bg-pastel-green rounded-full"></span>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Footer with Logout */}
      <div className="mt-auto pt-4 border-t border-pastel-border">
        <button
          onClick={logout}
          className={`flex items-center w-full p-3 rounded-md transition-colors text-pastel-red hover:bg-pastel-light`}
        >
          <FiLogOut className="mr-3" />
          <span>Logout</span>
        </button>
        <div className="text-xs text-pastel-dark/50 mt-4 text-center">
          v1.0.0 • {new Date().getFullYear()}
        </div>
      </div>
    </div>
  );
}