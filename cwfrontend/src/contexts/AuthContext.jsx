import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { jwtDecode } from 'jwt-decode';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';
import { adminApi } from '../api/api';

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState(localStorage.getItem('token') || null);
  const navigate = useNavigate();

  const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || '/api',
  });

  // Request interceptor
  api.interceptors.request.use((config) => {
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });

  // Response interceptor
  api.interceptors.response.use(
    (response) => response,
    (error) => {
      if (error.response?.status === 401) {
        logout();
      }
      return Promise.reject(error);
    }
  );

const loadUser = useCallback(async () => {
  try {
    const token = localStorage.getItem('token');
    if (!token) {
      setLoading(false);
      return;
    }

    // 1. First verify token
    const decoded = jwtDecode(token);
    if (decoded.exp * 1000 < Date.now()) {
      throw new Error('Token expired');
    }

    // 2. Try to get fresh data from API
    let userData;
    try {
      const response = await api.get('/auth/me');
      if (response.data && typeof response.data === 'object') {
        userData = response.data;
      }
    } catch (apiError) {
      console.warn('API fetch failed, trying localStorage fallback', apiError);
    }

    // 3. Fallback to localStorage if API failed
    if (!userData) {
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        try {
          userData = JSON.parse(storedUser);
        } catch (parseError) {
          console.error('Failed to parse stored user', parseError);
        }
      }
    }

    // 4. Validate we have proper user data
    if (!userData || typeof userData !== 'object' || !userData.id) {
      throw new Error('Invalid user data structure');
    }

    // 5. Ensure required fields with defaults
    const cleanUser = {
      id: userData.id,
      email: userData.email || '',
      username: userData.username || '',
      role: userData.role || 'user', // Default role
      profile: userData.profile || null
    };

    // 6. Update state and storage
    localStorage.setItem('user', JSON.stringify(cleanUser));
    setUser(cleanUser);

  } catch (error) {
    console.error('Auth error:', error);
    // Clean up invalid auth state
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    setToken(null);
    
    // Only redirect if not already on login page
    if (!window.location.pathname.includes('login')) {
      navigate('/login');
    }
  } finally {
    setLoading(false);
  }
}, [navigate]);

  const login = useCallback(async (credentials) => {
    try {
      setLoading(true);
      const response = await api.post('/auth/login', credentials);
      const { token: newToken, user: userData } = response.data;
      
      localStorage.setItem('token', newToken);
      localStorage.setItem('user', JSON.stringify(userData));
      setToken(newToken);
      setUser(userData);
      
      // Redirect based on role
      if (userData.role === 'admin') {
        navigate('/admin/dashboard');
      } else {
        navigate('/');
      }
      
      toast.success('Login successful');
      return true;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Login failed');
      throw error;
    } finally {
      setLoading(false);
    }
  }, [navigate]);

const loginAdmin = async (credentials) => {
  try {
    setLoading(true);
    const response = await adminApi.login(credentials);

    // Validate response structure
    if (!response?.admin?.id || response.admin.role !== 'admin') {
      throw new Error('Invalid admin data in response');
    }

    // Create clean user object
    const adminUser = {
      id: response.admin.id,
      email: response.admin.email,
      username: response.admin.username,
      role: 'admin', // Explicitly set
      profile: response.admin.profile || null
    };

    // Validate before storage
    if (typeof adminUser.id === 'undefined') {
      throw new Error('Invalid user data');
    }

    // Atomic storage update
    localStorage.setItem('token', response.token);
    localStorage.setItem('user', JSON.stringify(adminUser));
    setToken(response.token);
    setUser(adminUser);

    navigate('/admin/dashboard');
  } catch (error) {
    console.error('Admin login failed:', error);
    // Complete cleanup
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
    toast.error('Admin login failed');
  } finally {
    setLoading(false);
  }
};

  const logout = useCallback(() => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('isAdmin');
    setToken(null);
    setUser(null);
    navigate('/login');
  }, [navigate]);

  const updateUser = useCallback(async (formData) => {
    try {
      setLoading(true);
      const response = await api.put(
        '/user/update', 
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
            Authorization: `Bearer ${token}`,
          },
        }
      );
      
      const { token: newToken, user: updatedUser } = response.data;
      
      if (newToken) {
        localStorage.setItem('token', newToken);
        setToken(newToken);
      }
      
      setUser(prev => ({
        ...prev,
        ...updatedUser,
        profile: updatedUser.profile || prev.profile
      }));
      
      localStorage.setItem('user', JSON.stringify({
        ...user,
        ...updatedUser,
        profile: updatedUser.profile || user?.profile
      }));
      
      toast.success('Profile updated successfully');
      return updatedUser;
    } catch (error) {
      console.error('Update error:', error);
      toast.error(error.response?.data?.message || 'Failed to update profile');
      throw error;
    } finally {
      setLoading(false);
    }
  }, [api, token, user]);

  // Enhanced admin verification
  const isAdmin = useCallback(() => {
    // First check current state
    if (user?.role === 'admin') return true;
    
    // Fallback to localStorage if state not available
    const storedUser = localStorage.getItem('user');
    try {
      return storedUser ? JSON.parse(storedUser)?.role === 'admin' : false;
    } catch (error) {
      console.error('Error parsing user data:', error);
      return false;
    }
  }, [user]);

  // Initialize auth state
  useEffect(() => {
    loadUser();
  }, [loadUser]);

 const value = {
  user,
  loading,
  token,
  isAuthenticated: !!user,
  isAdmin: isAdmin, // Expose the function itself, not the result
  login,
  loginAdmin,
  logout,
  updateUser,
  api
};

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};