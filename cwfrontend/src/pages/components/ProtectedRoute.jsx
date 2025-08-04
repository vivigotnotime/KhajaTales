import { useContext, useEffect, useState } from 'react';
import { Navigate, useLocation, Outlet } from 'react-router-dom';
import { AuthContext } from '../../contexts/AuthContext';
import LoadingSpinner from './ui/LoadingSpinner';

const ProtectedRoute = ({ 
  children,
  requiredRole = null,
  redirectTo = '/login'
}) => {
  const location = useLocation();
  const { user, loading, isAuthenticated, isAdmin } = useContext(AuthContext);
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setInitialized(true), 100);
    return () => clearTimeout(timer);
  }, []);

  if (!initialized || loading) {
    return <LoadingSpinner />;
  }

  // Safely get user from localStorage as fallback
  let storedUser = null;
  try {
    const userString = localStorage.getItem('user');
    storedUser = userString ? JSON.parse(userString) : null;
  } catch (e) {
    console.error('Error parsing user data:', e);
  }

  const currentUser = user || storedUser;
  const currentRole = currentUser?.role;

  if (!isAuthenticated) {
    return <Navigate to={redirectTo} state={{ from: location }} replace />;
  }

  if (requiredRole === 'admin' && !isAdmin()) {
    console.error('Admin access denied - details:', {
      contextUser: user,
      storedUser,
      currentRole,
      isAdminCheck: isAdmin()
    });
    return <Navigate to="/unauthorized" replace />;
  }

  return children ? children : <Outlet />;
};
export default ProtectedRoute;