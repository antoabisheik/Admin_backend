import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '../types';
import { authService } from '../services/auth';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  getIdToken: () => Promise<string | null>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is already logged in
    const initAuth = async () => {
      const token = localStorage.getItem('authToken');
      if (token) {
        try {
          const currentUser = await authService.getCurrentUser();
          setUser(currentUser);
        } catch (error) {
          // Token is invalid, clear it
          localStorage.removeItem('authToken');
          setUser(null);
        }
      }
      setLoading(false);
    };

    initAuth();
  }, []);

  const login = async (email: string, password: string) => {
    try {
      const { user: loggedInUser, token } = await authService.signIn(email, password);
      localStorage.setItem('authToken', token);
      setUser(loggedInUser);
    } catch (error: any) {
      throw new Error(error.response?.data?.message || error.message || 'Failed to login');
    }
  };

  const logout = async () => {
    try {
      await authService.signOut();
    } catch (error) {
      // Ignore signout errors
      console.error('Error during signout:', error);
    } finally {
      localStorage.removeItem('authToken');
      setUser(null);
    }
  };

  const getIdToken = async (): Promise<string | null> => {
    return localStorage.getItem('authToken');
  };

  const value: AuthContextType = {
    user,
    loading,
    login,
    logout,
    getIdToken,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
