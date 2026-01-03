import { useState } from "react";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import {
  Home,
  Users,
  Settings,
  LogOut,
  ChevronLeft,
  User,
  PanelLeft,
  PanelLeftOpen,
  Gift,
  LucideIcon,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { cn } from "../lib/utils";

import { useAuth } from "../contexts/AuthContext";

export const AdminLayout = () => {
  console.log("AdminLayout rendered for path:", window.location.pathname);
  const [collapsed, setCollapsed] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems: Array<{
    key: string;
    icon: LucideIcon;
    label: string;
  }> = [
    {
      key: "/admin",
      icon: Home,
      label: "Dashboard",
    },
    {
      key: "/admin/users",
      icon: Users,
      label: "User Management",
    },
    {
      key: "/admin/prizes",
      icon: Gift,
      label: "Prize Management",
    },
    {
      key: "/admin/lobbies",
      icon: Home,
      label: "Lobby Management",
    },
    {
      key: "/admin/games",
      icon: Home,
      label: "Game Management",
    },
  ];

  const userMenuItems: Array<{
    key?: string;
    icon?: LucideIcon;
    label?: string;
    type?: "divider";
    onClick?: () => void;
    danger?: boolean;
  }> = [
    {
      key: "profile",
      icon: User,
      label: "Profile",
      onClick: () => navigate("/profile"),
    },
    {
      key: "settings",
      icon: Settings,
      label: "Settings",
    },
    {
      type: "divider",
    },
    {
      key: "logout",
      icon: LogOut,
      label: "Logout",
      onClick: logout,
      danger: true,
    },
  ];

  const handleMenuClick = (key: string) => {
    navigate(key);
  };

  return (
    <div className="flex min-h-screen bg-gray-900">
      {/* Sidebar */}
      <aside
        className={cn(
          "bg-gray-900 border-r-2 border-orange-500 transition-all duration-200 flex flex-col",
          collapsed ? "w-16" : "w-64"
        )}
      >
        {/* Logo */}
        <div className="flex items-center justify-center h-16 px-4">
          <h1
            className={cn(
              "font-bold text-orange-500 transition-all duration-200",
              collapsed ? "text-base" : "text-xl"
            )}
          >
            {collapsed ? "TNH" : "Trick Nổ Hủ"}
          </h1>
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 px-2 py-4">
          <ul className="space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.key;
              return (
                <li key={item.key}>
                  <button
                    onClick={() => handleMenuClick(item.key)}
                    className={cn(
                      "w-full flex items-center px-3 py-2 rounded-lg transition-colors duration-200",
                      collapsed ? "justify-center" : "justify-start",
                      isActive
                        ? "bg-orange-500 text-white"
                        : "text-gray-300 hover:bg-gray-800 hover:text-white"
                    )}
                  >
                    <Icon className="w-5 h-5 flex-shrink-0" />
                    {!collapsed && (
                      <span className="ml-3 font-medium">{item.label}</span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="bg-gray-800 border-b-2 border-orange-500 h-16 flex items-center justify-between px-6">
          <div className="flex items-center space-x-4">
            {/* Toggle Sidebar Button */}
            <button
              onClick={() => setCollapsed(!collapsed)}
              className="text-gray-300 hover:text-white transition-colors duration-200"
            >
              {collapsed ? (
                <PanelLeftOpen className="w-5 h-5" />
              ) : (
                <PanelLeft className="w-5 h-5" />
              )}
            </button>

            {/* Back Button */}
            <Button
              onClick={() => navigate("/")}
              className="bg-gradient-to-r from-cyan-500 to-green-500 hover:from-cyan-600 hover:to-green-600 text-white border-0"
            >
              <ChevronLeft className="w-4 h-4 mr-2" />
              Quay lại
            </Button>
          </div>

          {/* User Menu */}
          <div className="relative">
            <button
              onClick={() => setUserMenuOpen(!userMenuOpen)}
              className="flex items-center space-x-3 text-gray-300 hover:text-white transition-colors duration-200"
            >
              <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center">
                <User className="w-4 h-4" />
              </div>
              <span className="font-medium">
                {user?.name || user?.email || "User"}
              </span>
            </button>

            {/* Dropdown Menu */}
            {userMenuOpen && (
              <div className="absolute right-0 top-full mt-2 w-48 bg-gray-800 border border-gray-700 rounded-lg shadow-lg z-50">
                <div className="py-1">
                  {userMenuItems.map((item, index) => {
                    if (item.type === "divider") {
                      return (
                        <div
                          key={index}
                          className="border-t border-gray-700 my-1"
                        />
                      );
                    }

                    const Icon = item.icon;
                    return (
                      <button
                        key={item.key}
                        onClick={() => {
                          item.onClick?.();
                          setUserMenuOpen(false);
                        }}
                        className={cn(
                          "w-full flex items-center px-4 py-2 text-left hover:bg-gray-700 transition-colors duration-200",
                          item.danger && "text-red-400 hover:text-red-300"
                        )}
                      >
                        {Icon && <Icon className="w-4 h-4 mr-3" />}
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 p-6">
          <div className="w-full">
            <Outlet />
          </div>
        </main>
      </div>

      {/* Overlay for mobile */}
      {userMenuOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setUserMenuOpen(false)}
        />
      )}
    </div>
  );
};

export default AdminLayout;
