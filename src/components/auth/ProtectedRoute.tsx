import React, { useEffect, useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { authService } from '../../services/auth.service';
import { userAuthService } from '../../services/userAuth.service';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredRole?: 'customer' | 'admin' | 'superadmin';
  fallbackPath?: string;
  isAdminRoute?: boolean;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  children,
  requiredRole,
  fallbackPath,
  isAdminRoute = false
}) => {
  const { isAuthenticated, user, isLoading: adminLoading } = useAuth();
  const location = useLocation();
  const [userLoading, setUserLoading] = useState(true);
  const [isUserAuthenticated, setIsUserAuthenticated] = useState(false);
  
  // Xác định fallback path dựa trên route type
  const defaultFallback = isAdminRoute ? '/admin/login' : '/login';
  const loginPath = fallbackPath || defaultFallback;
  
  // Kiểm tra user authentication
  useEffect(() => {
    const checkUserAuth = () => {
      const isUserLoggedIn = userAuthService.isAuthenticated();
      setIsUserAuthenticated(isUserLoggedIn);
      setUserLoading(false);
    };
    checkUserAuth();
  }, []);
  
  // Kiểm tra authentication status
  const isUserLoggedIn = userAuthService.isAuthenticated();
  const isAdminLoggedIn = authService.isAuthenticated();
  
  if (isAdminRoute) {
    // Admin route - chỉ cho phép admin, chặn user
    if (isUserLoggedIn && !isAdminLoggedIn) {
      return <Navigate to="/login" replace />;
    }
    
    // Hiển thị loading spinner khi đang check authentication
    if (adminLoading) {
      return (
        <div className="min-h-screen bg-gray-900 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto mb-4"></div>
            <p className="text-white text-lg">Đang tải...</p>
          </div>
        </div>
      );
    }
    
    // Nếu chưa đăng nhập admin, chuyển hướng đến trang login admin
    if (!isAuthenticated) {
      return <Navigate to={loginPath} state={{ from: location }} replace />;
    }
    
    // Nếu cần role cụ thể và user không có quyền
    if (requiredRole && user) {
      const roleHierarchy = { customer: 1, admin: 2, superadmin: 3 };
      const userRoleLevel = roleHierarchy[user.role] || 0;
      const requiredRoleLevel = roleHierarchy[requiredRole] || 0;
      
      if (userRoleLevel < requiredRoleLevel) {
        return (
          <div className="min-h-screen bg-gray-900 flex items-center justify-center">
            <div className="text-center max-w-md mx-auto px-6">
              <div className="text-red-500 text-6xl mb-4">🚫</div>
              <h1 className="text-2xl font-bold text-white mb-2">Không có quyền truy cập</h1>
              <p className="text-gray-400 mb-6">
                Bạn không có quyền truy cập vào trang này. Vui lòng liên hệ quản trị viên.
              </p>
              <button
                onClick={() => window.history.back()}
                className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-lg transition-colors duration-200"
              >
                Quay lại
              </button>
            </div>
          </div>
        );
      }
    }
  } else {
    // User route - chỉ cho phép user, chặn admin
    if (isAdminLoggedIn && !isUserLoggedIn) {
      return <Navigate to="/admin" replace />;
    }
    
    // Hiển thị loading spinner khi đang check authentication
    if (userLoading) {
      return (
        <div className="min-h-screen bg-gray-900 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto mb-4"></div>
            <p className="text-white text-lg">Đang tải...</p>
          </div>
        </div>
      );
    }
    
    // Nếu chưa đăng nhập user, chuyển hướng đến trang login user
    if (!isUserAuthenticated) {
      return <Navigate to={loginPath} state={{ from: location }} replace />;
    }
  }

  return <>{children}</>;
};
