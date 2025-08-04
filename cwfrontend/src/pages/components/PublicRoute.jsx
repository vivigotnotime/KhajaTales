import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';  // Fixed import
import { isAuthenticated } from '../../utils/auth.js';
const PublicRoute = ({ children }) => {
  const isAuth = isAuthenticated();
  
  if (isAuth) {
    return <Navigate to="/userhome" replace />;  // Redirect to user home if logged in
  }

  return children ? children : <Outlet />;  // Render children or Outlet for nested routes
};

export default PublicRoute;