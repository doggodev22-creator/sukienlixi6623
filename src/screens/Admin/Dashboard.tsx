import { useState, useEffect } from "react";
import { Users, Gift, Package, UserCheck, BarChart3 } from "lucide-react";
import api from "../../services/api";

interface DashboardStats {
  totalUsers: number;
  totalPrizes: number;
  totalClaimed: number;
  totalRedEnvelopes: number;
}

interface PrizeTypeStat {
  count: number;
  percentage: number;
}

interface PrizeTypeStats {
  [key: string]: PrizeTypeStat;
}

const Dashboard: React.FC = () => {
  const [stats, setStats] = useState<DashboardStats>({
    totalUsers: 0,
    totalPrizes: 0,
    totalClaimed: 0,
    totalRedEnvelopes: 0,
  });
  const [prizeTypeStats, setPrizeTypeStats] = useState<PrizeTypeStats>({});
  const [totalDraws, setTotalDraws] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      setLoading(true);
      const response = await api.get<{
        stats: DashboardStats;
        prizeTypeStats: PrizeTypeStats;
        totalDraws: number;
      }>("/admin/dashboard");
      setStats(response.data.stats);
      setPrizeTypeStats(response.data.prizeTypeStats || {});
      setTotalDraws(response.data.totalDraws || 0);
    } catch (error: any) {
      console.error("Failed to fetch dashboard:", error);
    } finally {
      setLoading(false);
    }
  };

  const getTypeName = (type: string): string => {
    const typeMap: Record<string, string> = {
      motorbike: "Xe máy",
      phone: "Điện thoại",
      airpod: "AirPod",
      gold: "Vàng",
      gifbox: "Hộp quà",
      voucher: "Voucher",
      code: "Code",
    };
    return typeMap[type] || type;
  };

  const getTypeColor = (type: string): string => {
    const colorMap: Record<string, string> = {
      motorbike: "bg-blue-500",
      phone: "bg-purple-500",
      airpod: "bg-pink-500",
      gold: "bg-yellow-500",
      gifbox: "bg-green-500",
      voucher: "bg-indigo-500",
      code: "bg-gray-500",
    };
    return colorMap[type] || "bg-gray-500";
  };

  const statCards = [
    {
      title: "Tổng số người dùng",
      value: stats.totalUsers,
      icon: Users,
      color: "bg-blue-500",
      textColor: "text-blue-600",
    },
    {
      title: "Tổng số phần thưởng",
      value: stats.totalPrizes,
      icon: Gift,
      color: "bg-purple-500",
      textColor: "text-purple-600",
    },
    {
      title: "Đã nhận",
      value: stats.totalClaimed,
      icon: UserCheck,
      color: "bg-green-500",
      textColor: "text-green-600",
    },
    {
      title: "Tổng số bao lì xì",
      value: stats.totalRedEnvelopes,
      icon: Package,
      color: "bg-orange-500",
      textColor: "text-orange-600",
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Dashboard
        </h1>
        <p className="text-gray-600 dark:text-gray-400">Tổng quan hệ thống</p>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {statCards.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                      {stat.title}
                    </p>
                    <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">
                      {stat.value.toLocaleString()}
                    </p>
                  </div>
                  <div className={`${stat.color} p-3 rounded-lg`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Prize Type Statistics */}
      {!loading && totalDraws > 0 && (
        <div className="mt-8">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
            <div className="flex items-center mb-6">
              <BarChart3 className="w-6 h-6 text-orange-500 mr-2" />
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                Thống kê theo loại phần thưởng
              </h2>
            </div>

            <div className="mb-4">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Tổng số lần rút:{" "}
                <span className="font-semibold">{totalDraws}</span>
              </p>
            </div>

            <div className="space-y-4">
              {Object.entries(prizeTypeStats)
                .filter(([_, stat]) => stat.count > 0)
                .sort(([_, a], [__, b]) => b.count - a.count)
                .map(([type, stat]) => (
                  <div key={type} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div
                          className={`w-4 h-4 rounded ${getTypeColor(type)}`}
                        ></div>
                        <span className="font-medium text-gray-900 dark:text-white">
                          {getTypeName(type)}
                        </span>
                      </div>
                      <div className="flex items-center space-x-4">
                        <span className="text-sm text-gray-600 dark:text-gray-400">
                          {stat.count} lần
                        </span>
                        <span className="text-sm font-semibold text-gray-900 dark:text-white w-16 text-right">
                          {stat.percentage.toFixed(2)}%
                        </span>
                      </div>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                      <div
                        className={`h-3 rounded-full transition-all duration-500 ${getTypeColor(
                          type
                        )}`}
                        style={{ width: `${stat.percentage}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
            </div>

            {/* Summary Table */}
            <div className="mt-6 overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-200 dark:border-gray-700">
                    <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-white">
                      Loại phần thưởng
                    </th>
                    <th className="text-right py-3 px-4 font-semibold text-gray-900 dark:text-white">
                      Số lần xuất hiện
                    </th>
                    <th className="text-right py-3 px-4 font-semibold text-gray-900 dark:text-white">
                      Tỉ lệ (%)
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {Object.entries(prizeTypeStats)
                    .filter(([_, stat]) => stat.count > 0)
                    .sort(([_, a], [__, b]) => b.count - a.count)
                    .map(([type, stat]) => (
                      <tr
                        key={type}
                        className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700"
                      >
                        <td className="py-3 px-4">
                          <div className="flex items-center space-x-2">
                            <div
                              className={`w-3 h-3 rounded ${getTypeColor(
                                type
                              )}`}
                            ></div>
                            <span className="text-gray-900 dark:text-white">
                              {getTypeName(type)}
                            </span>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-right text-gray-900 dark:text-white">
                          {stat.count}
                        </td>
                        <td className="py-3 px-4 text-right font-semibold text-gray-900 dark:text-white">
                          {stat.percentage.toFixed(2)}%
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
