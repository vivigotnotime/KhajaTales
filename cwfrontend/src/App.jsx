import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { CartProvider } from './contexts/CartContext';
import ScrollToTop from './pages/components/ScrollToTop';
import Login from './pages/login';
import Register from './pages/register';
import About from './pages/About';
import Contact from './pages/Contact';
import Menu from './pages/Menu';
import UserProfile from './pages/UserProfile';
import ErrorBoundary from './pages/components/ErrorBoundary';
import AdminLayout from './layouts/AdminLayout';
import LoadingSpinner from './pages/components/ui/LoadingSpinner';
import ProtectedRoute from './pages/components/ProtectedRoute';
import PublicRoute from './pages/components/PublicRoute';
import Settings from './admin/Settings';
import Homepage from './pages/Homepage';
import UserHomepage from './pages/Userhomepage';
import MealPlan from './pages/MealPlan';
import OrderHistory from './pages/OrderHistory';
import AdminLogin from './pages/AdminLogin';

// Lazy-loaded components
const AdminDashboard = lazy(() => import('./admin/AdminDashboard'));
const ManageMeals = lazy(() => import('./admin/ManageMeals'));
const Unauthorized = lazy(() => import('./pages/Unauthorized'));
const NotFound = lazy(() => import('./pages/NotFound'));
const Reports = lazy(() => import('./admin/Reports'));
const ManageUsers = lazy(() => import('./admin/ManageUsers'));
const OrdersManagement = lazy(() => import('./admin/OrdersManagement'))

function App() {
  // Add this useEffect hook for localStorage validation
  useEffect(() => {
    const validateStorage = () => {
      try {
        const user = localStorage.getItem('user');
        if (user && user.includes('<!doctype html>')) {
          console.error('Corrupted user data in localStorage - clearing storage');
          localStorage.clear();
          window.location.reload();
        }
      } catch (e) {
        console.error('Storage validation error:', e);
        localStorage.clear();
      }
    };
    validateStorage();
  }, []);

  return (
    <ErrorBoundary>
      <Router>
        <AuthProvider>
          <CartProvider>
            <ScrollToTop />
            <Suspense fallback={<LoadingSpinner fullPage />}>
              <Routes>
                {/* Public Routes */}
                <Route path="/" element={<Homepage />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                
                {/* Protected User Routes */}
                <Route element={<ProtectedRoute />}>
                  <Route path="/uhome" element={<UserHomepage />} />
                  <Route path="/menu" element={<Menu />} />
                  <Route path="/profile" element={<UserProfile />} />
                  <Route path="/mealplan" element={<MealPlan />} />
                  <Route path="/orderhistory" element={<OrderHistory />} />
                </Route>

                {/* Admin Routes */}
                <Route element={<AdminLayout />}>
                  {/* Separate admin login route outside protection */}
                  <Route path="/admin/login" element={<AdminLogin />} />
                  
                  {/* Protected admin routes */}
                  <Route element={<ProtectedRoute requiredRole="admin" />}>
                    <Route path="/admin/dashboard" element={<AdminDashboard />} />
                    <Route path="/admin/managemeals" element={<ManageMeals />} />
                    <Route path="/admin/manageusers" element={<ManageUsers />} />
                    <Route path="/admin/manageorders" element={<OrdersManagement/>}/>
                    <Route path="/admin/reports" element={<Reports />} />
                    <Route path="/admin/settings" element={<Settings />} />
                  </Route>
                </Route>

                {/* Error Routes */}
                <Route path="/unauthorized" element={<Unauthorized />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </CartProvider>
        </AuthProvider>
      </Router>
    </ErrorBoundary>
  );
}

export default App;