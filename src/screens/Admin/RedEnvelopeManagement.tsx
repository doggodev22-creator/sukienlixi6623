import { useState, useEffect } from "react";
import {
  Plus,
  Edit,
  Trash2,
  X,
  AlertCircle,
  Package,
  Percent,
} from "lucide-react";
import { Button } from "../../components/ui/button";
import { cn } from "../../lib/utils";
import { redEnvelopeAdminService, RedEnvelope } from "../../services/redEnvelopeAdmin.service";
import { prizeService } from "../../services/prize.service";

// Types
interface PaginationState {
  current: number;
  pageSize: number;
  total: number;
}

// Custom toast hook
const useToast = () => {
  return {
    toast: ({
      title,
      description,
      variant = "default",
    }: {
      title: string;
      description?: string;
      variant?: "default" | "destructive";
    }) => {
      console.log(`${variant.toUpperCase()}: ${title}`, description);
      alert(`${title}: ${description || ""}`);
    },
  };
};

const RedEnvelopeManagement: React.FC = () => {
  const { toast } = useToast();
  const [redEnvelopes, setRedEnvelopes] = useState<RedEnvelope[]>([]);
  const [prizes, setPrizes] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingRedEnvelope, setEditingRedEnvelope] = useState<RedEnvelope | null>(null);
  const [formData, setFormData] = useState({
    type: "code",
    amount: 0,
    prizeId: undefined as number | undefined,
    totalCount: 0,
    probability: 0,
    isActive: true,
  });
  const [pagination, setPagination] = useState<PaginationState>({
    current: 1,
    pageSize: 10,
    total: 0,
  });
  const [deleteConfirmRedEnvelope, setDeleteConfirmRedEnvelope] = useState<RedEnvelope | null>(null);

  useEffect(() => {
    fetchRedEnvelopes();
    fetchPrizes();
  }, []);

  const fetchRedEnvelopes = async () => {
    try {
      setLoading(true);
      const data = await redEnvelopeAdminService.getAllRedEnvelopes();
      setRedEnvelopes(data);
      setPagination((prev) => ({
        ...prev,
        total: data.length,
      }));
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to fetch red envelopes",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const fetchPrizes = async () => {
    try {
      const data = await prizeService.getAllPrizes();
      setPrizes(data);
    } catch (error) {
      console.error("Failed to fetch prizes:", error);
    }
  };

  const handleCreate = () => {
    setEditingRedEnvelope(null);
    setFormData({
      type: "code",
      amount: 0,
      prizeId: undefined,
      totalCount: 0,
      probability: 0,
      isActive: true,
    });
    setModalVisible(true);
  };

  const handleEdit = (redEnvelope: RedEnvelope) => {
    setEditingRedEnvelope(redEnvelope);
    setFormData({
      type: redEnvelope.type,
      amount: redEnvelope.amount || 0,
      prizeId: redEnvelope.prizeId,
      totalCount: redEnvelope.totalCount,
      probability: redEnvelope.probability,
      isActive: redEnvelope.isActive,
    });
    setModalVisible(true);
  };

  const handleDelete = async (redEnvelope: RedEnvelope) => {
    try {
      await redEnvelopeAdminService.deleteRedEnvelope(redEnvelope.id);
      toast({
        title: "Success",
        description: "Red envelope deleted successfully",
      });
      fetchRedEnvelopes();
      setDeleteConfirmRedEnvelope(null);
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.response?.data?.message || "Failed to delete red envelope",
        variant: "destructive",
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.type) {
      toast({
        title: "Error",
        description: "Please select type",
        variant: "destructive",
      });
      return;
    }

    if (formData.type !== "code" && !formData.prizeId && !formData.amount) {
      toast({
        title: "Error",
        description: "Please provide prize or amount",
        variant: "destructive",
      });
      return;
    }

    try {
      if (editingRedEnvelope) {
        await redEnvelopeAdminService.updateRedEnvelope(editingRedEnvelope.id, formData);
        toast({
          title: "Success",
          description: "Red envelope updated successfully",
        });
      } else {
        await redEnvelopeAdminService.createRedEnvelope(formData);
        toast({
          title: "Success",
          description: "Red envelope created successfully",
        });
      }

      setModalVisible(false);
      setFormData({
        type: "code",
        amount: 0,
        prizeId: undefined,
        totalCount: 0,
        probability: 0,
        isActive: true,
      });
      fetchRedEnvelopes();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.response?.data?.message || "Failed to save red envelope",
        variant: "destructive",
      });
    }
  };

  const getTypeColor = (type: string): string => {
    const colors: Record<string, string> = {
      code: "bg-gray-100 text-gray-800",
      motorbike: "bg-red-100 text-red-800",
      phone: "bg-blue-100 text-blue-800",
      airpod: "bg-purple-100 text-purple-800",
      gold: "bg-yellow-100 text-yellow-800",
      gifbox: "bg-green-100 text-green-800",
      voucher: "bg-indigo-100 text-indigo-800",
    };
    return colors[type] || "bg-gray-100 text-gray-800";
  };

  const getTypeName = (type: string): string => {
    const names: Record<string, string> = {
      code: "Mã",
      motorbike: "Xe máy",
      phone: "Điện thoại",
      airpod: "AirPod",
      gold: "Vàng",
      gifbox: "Hộp quà",
      voucher: "Voucher",
    };
    return names[type] || type;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Quản lý lì xì
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Quản lý phong bao lì xì
          </p>
        </div>
        <Button
          onClick={handleCreate}
          className="bg-blue-600 hover:bg-blue-700"
        >
          <Plus className="w-4 h-4 mr-2" />
          Thêm lì xì
        </Button>
      </div>

      {/* Table */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Loại
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Giải thưởng
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Giá trị
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Số lượng
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Xác suất
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Trạng thái
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Thao tác
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {loading ? (
                <tr>
                  <td colSpan={8} className="px-6 py-4 text-center">
                    <div className="flex items-center justify-center">
                      <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
                      <span className="ml-2 text-gray-500">Đang tải...</span>
                    </div>
                  </td>
                </tr>
              ) : redEnvelopes.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-6 py-4 text-center text-gray-500">
                    Không tìm thấy lì xì nào
                  </td>
                </tr>
              ) : (
                redEnvelopes.map((envelope) => (
                  <tr
                    key={envelope.id}
                    className="hover:bg-gray-50 dark:hover:bg-gray-700"
                  >
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                      {envelope.id}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={cn(
                          "inline-flex px-2 py-1 text-xs font-semibold rounded-full",
                          getTypeColor(envelope.type)
                        )}
                      >
                        {getTypeName(envelope.type)}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                      {envelope.prize?.name || "-"}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                      {envelope.amount
                        ? `${(envelope.amount * 1000).toLocaleString("vi-VN")} VND`
                        : "-"}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                      {envelope.usedCount}/{envelope.totalCount}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                      {envelope.probability}%
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={cn(
                          "inline-flex px-2 py-1 text-xs font-semibold rounded-full",
                          envelope.isActive
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                        )}
                      >
                        {envelope.isActive ? "Hoạt động" : "Không hoạt động"}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm space-x-2">
                      <Button
                        onClick={() => handleEdit(envelope)}
                        variant="outline"
                        size="sm"
                        className="text-blue-600 border-blue-600 hover:bg-blue-50"
                      >
                        <Edit className="w-4 h-4 mr-1" />
                        Sửa
                      </Button>
                      <Button
                        onClick={() => setDeleteConfirmRedEnvelope(envelope)}
                        variant="outline"
                        size="sm"
                        className="text-red-600 border-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4 mr-1" />
                        Xóa
                      </Button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <div className="text-sm text-gray-700 dark:text-gray-300">
          Hiển thị{" "}
          {Math.min(
            (pagination.current - 1) * pagination.pageSize + 1,
            pagination.total
          )}{" "}
          đến{" "}
          {Math.min(pagination.current * pagination.pageSize, pagination.total)}{" "}
          trong tổng số {pagination.total} lì xì
        </div>
      </div>

      {/* Modal */}
      {modalVisible && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                {editingRedEnvelope ? "Chỉnh sửa lì xì" : "Tạo lì xì mới"}
              </h3>
              <button
                onClick={() => setModalVisible(false)}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Loại *
                  </label>
                  <select
                    value={formData.type}
                    onChange={(e) =>
                      setFormData({ ...formData, type: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                  >
                    <option value="code">Mã</option>
                    <option value="motorbike">Xe máy</option>
                    <option value="phone">Điện thoại</option>
                    <option value="airpod">AirPod</option>
                    <option value="gold">Vàng</option>
                    <option value="gifbox">Hộp quà</option>
                    <option value="voucher">Voucher</option>
                  </select>
                </div>

                {formData.type !== "code" && (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Giải thưởng
                      </label>
                      <select
                        value={formData.prizeId || ""}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            prizeId: e.target.value ? parseInt(e.target.value) : undefined,
                            amount: 0,
                          })
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                      >
                        <option value="">Chọn giải thưởng</option>
                        {prizes
                          .filter((p) => p.isActive)
                          .map((prize) => (
                            <option key={prize.id} value={prize.id}>
                              {prize.name}
                            </option>
                          ))}
                      </select>
                    </div>

                    {!formData.prizeId && (
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                          Giá trị (000 VND)
                        </label>
                        <input
                          type="number"
                          value={formData.amount}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              amount: parseFloat(e.target.value) || 0,
                            })
                          }
                          min={0}
                          step="1000"
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                        />
                      </div>
                    )}
                  </>
                )}

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Tổng số lượng *
                  </label>
                  <input
                    type="number"
                    value={formData.totalCount}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        totalCount: parseInt(e.target.value) || 0,
                      })
                    }
                    min={0}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Xác suất (%) *
                  </label>
                  <input
                    type="number"
                    value={formData.probability}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        probability: parseFloat(e.target.value) || 0,
                      })
                    }
                    min={0}
                    max={100}
                    step="0.01"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                    required
                  />
                </div>
              </div>

              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="isActive"
                  checked={formData.isActive}
                  onChange={(e) =>
                    setFormData({ ...formData, isActive: e.target.checked })
                  }
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label
                  htmlFor="isActive"
                  className="ml-2 block text-sm text-gray-700 dark:text-gray-300"
                >
                  Kích hoạt lì xì
                </label>
              </div>

              <div className="flex justify-end space-x-3 pt-4">
                <Button
                  type="button"
                  onClick={() => setModalVisible(false)}
                  variant="outline"
                >
                  Hủy
                </Button>
                <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
                  {editingRedEnvelope ? "Cập nhật" : "Tạo mới"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteConfirmRedEnvelope && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-md w-full mx-4">
            <div className="p-6">
              <div className="flex items-center mb-4">
                <AlertCircle className="w-6 h-6 text-red-500 mr-3" />
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Xác nhận xóa
                </h3>
              </div>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Bạn có chắc chắn muốn xóa lì xì #{deleteConfirmRedEnvelope.id}? Hành động này không thể hoàn tác.
              </p>
              <div className="flex justify-end space-x-3">
                <Button
                  onClick={() => setDeleteConfirmRedEnvelope(null)}
                  variant="outline"
                >
                  Hủy
                </Button>
                <Button
                  onClick={() => handleDelete(deleteConfirmRedEnvelope)}
                  className="bg-red-600 hover:bg-red-700"
                >
                  Xóa
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RedEnvelopeManagement;

