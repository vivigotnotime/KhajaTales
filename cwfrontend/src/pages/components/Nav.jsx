import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const Nav = () => {
  const { user, logout } = useAuth();
  const location = useLocation();

  return (
    <nav className="fixed w-full bg-white dark:bg-gray-800 shadow-sm z-50">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/" className="text-xl font-bold text-green-500">
          Khaja Tales
        </Link>
        
        <div className="flex items-center space-x-4">
          {user ? (
            <>
              <Link 
                to="/profile" 
                className={`px-3 py-2 rounded ${location.pathname === '/profile' ? 'bg-green-100 text-green-700' : 'hover:bg-gray-100 dark:hover:bg-gray-700'}`}
              >
                Profile
              </Link>
              <button
                onClick={logout}
                className="px-3 py-2 text-red-500 hover:bg-red-50 rounded"
              >
                Logout
              </button>
            </>
          ) : (
            <Link 
              to="/login" 
              className="px-3 py-2 bg-green-500 text-white rounded hover:bg-green-600"
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Nav;