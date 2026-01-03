import React from "react";
import { useNavigate } from "react-router-dom";
import {
  Gift,
  Users,
  Settings,
  BarChart3,
  Home as HomeIcon,
} from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import { Button } from "../components/ui/button";

const Home: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const menuItems = [
    {
      title: "Về Trang Chủ",
      description: "Quay lại trang chủ sự kiện",
      icon: HomeIcon,
      path: "/",
      color: "from-orange-500 to-red-500",
      available: true,
    },
    {
      title: "Rút Lì Xì",
      description: "Tham gia rút lì xì may mắn",
      icon: Gift,
      path: "/game",
      color: "from-red-500 to-pink-500",
      available: true,
    },
    {
      title: "Quản lý Người dùng",
      description: "Quản lý tài khoản và quyền hạn",
      icon: Users,
      path: "/admin/users",
      color: "from-blue-500 to-purple-500",
      available: user?.role === "admin" || user?.role === "superadmin",
    },
    {
      title: "Quản lý Giải thưởng",
      description: "Quản lý các phần quà và giải thưởng",
      icon: Gift,
      path: "/admin/prizes",
      color: "from-yellow-500 to-orange-500",
      available: user?.role === "admin" || user?.role === "superadmin",
    },
    {
      title: "Thống kê",
      description: "Xem báo cáo và thống kê",
      icon: BarChart3,
      path: "/admin/stats",
      color: "from-green-500 to-teal-500",
      available: user?.role === "admin" || user?.role === "superadmin",
    },
    {
      title: "Cài đặt",
      description: "Cấu hình hệ thống",
      icon: Settings,
      path: "/admin/settings",
      color: "from-gray-500 to-gray-600",
      available: user?.role === "superadmin",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-orange-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg flex items-center justify-center">
                <Gift className="w-6 h-6 text-white" />
              </div>
              <div className="ml-3">
                <h1 className="text-xl font-bold text-gray-900">Rút Lì Xì</h1>
                <p className="text-sm text-gray-500">Sự Kiện 6623</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900">
                  {user?.name}
                </p>
                <p className="text-xs text-gray-500 capitalize">{user?.role}</p>
              </div>
              <Button
                onClick={logout}
                variant="outline"
                size="sm"
                className="text-gray-600 hover:text-gray-900"
              >
                Đăng xuất
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Dashboard - Chào mừng, {user?.name}!
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Quản lý tài khoản và tham gia các hoạt động của sự kiện rút lì xì.
          </p>
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {menuItems.map((item) => {
            const Icon = item.icon;

            if (!item.available) {
              return (
                <div
                  key={item.path}
                  className="bg-gray-100 rounded-xl p-6 cursor-not-allowed opacity-50"
                >
                  <div className="w-12 h-12 bg-gray-300 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-gray-500" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-500 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-400 text-sm">{item.description}</p>
                  <div className="mt-4 text-xs text-gray-400">
                    Không có quyền truy cập
                  </div>
                </div>
              );
            }

            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className="group bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-all duration-200 hover:-translate-y-1"
              >
                <div
                  className={`w-12 h-12 bg-gradient-to-r ${item.color} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200`}
                >
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm">{item.description}</p>
              </button>
            );
          })}
        </div>

        {/* Quick Stats */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-6">
            Thống kê nhanh
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-3">
                <Gift className="w-8 h-8 text-white" />
              </div>
              <div className="text-2xl font-bold text-gray-900">1,234</div>
              <div className="text-sm text-gray-600">Lượt rút lì xì</div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full flex items-center justify-center mx-auto mb-3">
                <Users className="w-8 h-8 text-white" />
              </div>
              <div className="text-2xl font-bold text-gray-900">567</div>
              <div className="text-sm text-gray-600">Người tham gia</div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-3">
                <BarChart3 className="w-8 h-8 text-white" />
              </div>
              <div className="text-2xl font-bold text-gray-900">89</div>
              <div className="text-sm text-gray-600">Phần quà đã trao</div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Home;
