import { createContext, useState, useEffect } from 'react';
import api from '../services/api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check if user is logged in on mount
  useEffect(() => {
    const checkAuth = () => {
      try {
        const token = localStorage.getItem('token');
        const userData = localStorage.getItem('user');

        if (token && userData) {
          const parsedUser = JSON.parse(userData);
          setUser(parsedUser);
          console.log('User loaded from localStorage:', parsedUser);
        }
      } catch (error) {
        console.error('Error loading user from localStorage:', error);
        localStorage.removeItem('token');
        localStorage.removeItem('user');
      }
      setLoading(false);
    };

    checkAuth();
  }, []);

  // Register user
  const register = async (name, email, password) => {
    try {
      const { data } = await api.post('/auth/register', {
        name,
        email,
        password,
      });

      console.log('Register response:', data);

      // Store token and user data
      const token = data.data?.token || data.token;
      const userData = data.data;

      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(userData));
      setUser(userData);

      return { 
        success: true,
        user: userData
      };
    } catch (error) {
      console.error('Registration error:', error);
      return {
        success: false,
        message: error.response?.data?.message || 'Registration failed. Please try again.',
      };
    }
  };

  // Login user or admin
  const login = async (email, password) => {
    console.log('🔐 LOGIN ATTEMPT:', { email });
    
    try {
      let response;
      let loginType = 'user';
      
      // First, try to determine if it's an admin or user login by trying admin endpoint first
      // if the error is "Access denied. Admin privileges required", then try user login
      try {
        console.log('📤 Trying admin login at /admin/login...');
        response = await api.post('/admin/login', {
          email,
          password,
        });
        loginType = 'admin';
        console.log('✅ Admin login successful:', response.data);
      } catch (adminLoginError) {
        console.log('❌ Admin login failed:', adminLoginError.response?.data);
        
        // If admin login fails, try user login
        console.log('📤 Trying user login at /auth/login...');
        try {
          response = await api.post('/auth/login', {
            email,
            password,
          });
          loginType = 'user';
          console.log('✅ User login successful:', response.data);
        } catch (userLoginError) {
          console.log('❌ User login also failed:', userLoginError.response?.data);
          // If both fail, throw the original error
          throw userLoginError;
        }
      }

      // Extract user data from response
      const token = response.data.data?.token || response.data.token;
      const userData = response.data.data;

      console.log('📝 Extracted token:', token ? 'EXISTS' : 'MISSING');
      console.log('📝 Extracted userData:', userData);

      if (!token || !userData) {
        throw new Error('Invalid response from server - missing token or user data');
      }

      // Store in localStorage
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(userData));
      setUser(userData);

      console.log('✅ Login successful! User role:', userData.role);

      return { 
        success: true,
        user: userData,
        data: userData
      };
    } catch (error) {
      console.error('❌ LOGIN ERROR:', error);
      console.error('Error response:', error.response?.data);
      return {
        success: false,
        message: error.response?.data?.message || error.message || 'Login failed. Please check your credentials.',
      };
    }
  };

  // Logout user
  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    console.log('User logged out');
  };

  // Update user profile
  const updateProfile = async (userData) => {
    try {
      const { data } = await api.put('/auth/profile', userData);

      const updatedUser = data.data;
      localStorage.setItem('user', JSON.stringify(updatedUser));
      setUser(updatedUser);

      return { success: true, message: 'Profile updated successfully' };
    } catch (error) {
      console.error('Profile update error:', error);
      return {
        success: false,
        message: error.response?.data?.message || 'Update failed',
      };
    }
  };

  const value = {
    user,
    loading,
    register,
    login,
    logout,
    updateProfile,
    setUser,
    isAuthenticated: !!user
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};