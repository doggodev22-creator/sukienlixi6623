import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { authService, AdminUser } from '../services/auth.service';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'customer' | 'admin' | 'superadmin';
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Kiểm tra authentication khi app khởi động
  useEffect(() => {
    const checkAuth = () => {
      const currentUser = authService.getCurrentUser();
      if (currentUser) {
        // Convert AdminUser to User format
        setUser({
          id: currentUser.id.toString(),
          name: currentUser.name,
          email: currentUser.email,
          role: 'admin' // Admin users are always admin role
        });
      }
      setIsLoading(false);
    };

    checkAuth();
  }, []);

  // Login function với real API
  const login = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true);

    try {
      const response = await authService.login(email, password);

      // Convert AdminUser to User format
      const userData: User = {
        id: response.admin.id.toString(),
        name: response.admin.name,
        email: response.admin.email,
        role: 'admin'
      };

      setUser(userData);
      setIsLoading(false);
      return true;
    } catch (error) {
      setIsLoading(false);
      console.error('Login error:', error);
      return false;
    }
  };

  // Logout function
  const logout = () => {
    authService.logout();
    setUser(null);
  };

  const value: AuthContextType = {
    user,
    login,
    logout,
    isLoading,
    isAuthenticated: !!user,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
