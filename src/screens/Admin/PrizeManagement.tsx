import { useState, useEffect } from "react";
import {
  Plus,
  Edit,
  Trash2,
  X,
  AlertCircle,
  Gift,
  DollarSign,
} from "lucide-react";
import { Button } from "../../components/ui/button";
import { cn } from "../../lib/utils";
import { prizeService, Prize as ApiPrize } from "../../services/prize.service";

// Types
interface PaginationState {
  current: number;
  pageSize: number;
  total: number;
}

// Custom toast hook (placeholder)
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
      // In a real implementation, this would show a toast notification
    },
  };
};

const PrizeManagement: React.FC = () => {
  const { toast } = useToast();
  const [prizes, setPrizes] = useState<ApiPrize[]>([]);
  const [loading, setLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingPrize, setEditingPrize] = useState<ApiPrize | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    image: "",
    imageFile: null as File | null,
    imagePreview: "",
    value: 0,
    type: "item" as ApiPrize["type"],
    totalCount: 0,
    isActive: true,
  });
  const [pagination, setPagination] = useState<PaginationState>({
    current: 1,
    pageSize: 10,
    total: 0,
  });
  const [deleteConfirmPrize, setDeleteConfirmPrize] = useState<ApiPrize | null>(
    null
  );

  useEffect(() => {
    fetchPrizes();
  }, []);

  const fetchPrizes = async () => {
    try {
      setLoading(true);
      const prizesData = await prizeService.getAllPrizes();
      setPrizes(prizesData);
      setPagination((prev) => ({
        ...prev,
        total: prizesData.length,
      }));
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to fetch prizes",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleTableChange = (page: number, pageSize: number) => {
    setPagination((prev) => ({ ...prev, current: page, pageSize }));
    fetchPrizes();
  };

  const handleCreate = () => {
    setEditingPrize(null);
    setFormData({
      name: "",
      description: "",
      image: "",
      imageFile: null,
      imagePreview: "",
      value: 0,
      type: "item",
      totalCount: 0,
      isActive: true,
    });
    setModalVisible(true);
  };

  const handleEdit = (prize: ApiPrize) => {
    setEditingPrize(prize);
    setFormData({
      name: prize.name,
      description: prize.description || "",
      image: prize.image || "",
      imageFile: null,
      imagePreview: prize.image
        ? `${
            import.meta.env.VITE_API_URL?.replace("/api", "") ||
            "http://localhost:3000"
          }${prize.image}`
        : "",
      value: prize.value || 0,
      type: prize.type || "item",
      totalCount: prize.totalCount,
      isActive: prize.isActive,
    });
    setModalVisible(true);
  };

  const handleDelete = async (prize: ApiPrize) => {
    try {
      await prizeService.deletePrize(prize.id);
      toast({
        title: "Success",
        description: "Prize deleted successfully",
      });
      fetchPrizes();
      setDeleteConfirmPrize(null);
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.response?.data?.error || "Failed to delete prize",
        variant: "destructive",
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      toast({
        title: "Error",
        description: "Please enter prize name",
        variant: "destructive",
      });
      return;
    }

    if (formData.value <= 0) {
      toast({
        title: "Error",
        description: "Please enter valid prize value",
        variant: "destructive",
      });
      return;
    }

    if (formData.totalCount <= 0) {
      toast({
        title: "Error",
        description: "Please enter valid quantity",
        variant: "destructive",
      });
      return;
    }

    try {
      if (editingPrize) {
        await prizeService.updatePrize(
          editingPrize.id,
          formData,
          formData.imageFile
        );
        toast({
          title: "Success",
          description: "Prize updated successfully",
        });
      } else {
        await prizeService.createPrize(formData, formData.imageFile);
        toast({
          title: "Success",
          description: "Prize created successfully",
        });
      }

      setModalVisible(false);
      setFormData({
        name: "",
        description: "",
        image: "",
        imageFile: null,
        imagePreview: "",
        value: 0,
        type: "item",
        totalCount: 0,
        isActive: true,
      });
      fetchPrizes();
    } catch (error: any) {
      toast({
        title: "Error",
        description:
          error.response?.data?.message ||
          error.response?.data?.error ||
          "Failed to save prize",
        variant: "destructive",
      });
    }
  };

  const getTypeColor = (type?: string): string => {
    if (!type) return "bg-gray-100 text-gray-800";
    const colors: Record<string, string> = {
      money: "bg-green-100 text-green-800",
      item: "bg-blue-100 text-blue-800",
      voucher: "bg-purple-100 text-purple-800",
    };
    return colors[type] || "bg-gray-100 text-gray-800";
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Quản lý giải thưởng
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Quản lý giải thưởng và phần thưởng cho sự kiện
          </p>
        </div>
        <Button
          onClick={handleCreate}
          className="bg-blue-600 hover:bg-blue-700"
        >
          <Plus className="w-4 h-4 mr-2" />
          Thêm giải thưởng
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
                  Tên
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Loại
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Giá trị
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Số lượng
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
                  <td colSpan={7} className="px-6 py-4 text-center">
                    <div className="flex items-center justify-center">
                      <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
                      <span className="ml-2 text-gray-500">Đang tải...</span>
                    </div>
                  </td>
                </tr>
              ) : prizes.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="px-6 py-4 text-center text-gray-500"
                  >
                    Không tìm thấy giải thưởng nào
                  </td>
                </tr>
              ) : (
                prizes.map((prize) => (
                  <tr
                    key={prize.id}
                    className="hover:bg-gray-50 dark:hover:bg-gray-700"
                  >
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                      {prize.id}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10">
                          <div className="h-10 w-10 rounded-lg bg-gradient-to-r from-orange-400 to-red-500 flex items-center justify-center">
                            <Gift className="h-6 w-6 text-white" />
                          </div>
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900 dark:text-white">
                            {prize.name}
                          </div>
                          <div className="text-sm text-gray-500 dark:text-gray-400 truncate max-w-xs">
                            {prize.description}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={cn(
                          "inline-flex px-2 py-1 text-xs font-semibold rounded-full",
                          getTypeColor(prize.type)
                        )}
                      >
                        {(prize.type || "item").toUpperCase()}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                      <div className="flex items-center">
                        <DollarSign className="w-4 h-4 mr-1 text-gray-500" />
                        {(prize.value || 0).toLocaleString()}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                      {prize.totalCount - prize.usedCount}/{prize.totalCount}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={cn(
                          "inline-flex px-2 py-1 text-xs font-semibold rounded-full",
                          prize.isActive
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                        )}
                      >
                        {prize.isActive ? "Hoạt động" : "Không hoạt động"}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm space-x-2">
                      <Button
                        onClick={() => handleEdit(prize)}
                        variant="outline"
                        size="sm"
                        className="text-blue-600 border-blue-600 hover:bg-blue-50"
                      >
                        <Edit className="w-4 h-4 mr-1" />
                        Sửa
                      </Button>
                      <Button
                        onClick={() => setDeleteConfirmPrize(prize)}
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
          trong tổng số {pagination.total} giải thưởng
        </div>
        <div className="flex items-center space-x-2">
          <select
            value={pagination.pageSize}
            onChange={(e) => handleTableChange(1, parseInt(e.target.value))}
            className="px-3 py-1 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value={10}>10 mỗi trang</option>
            <option value={20}>20 mỗi trang</option>
            <option value={50}>50 mỗi trang</option>
          </select>
          <div className="flex space-x-1">
            <Button
              onClick={() =>
                handleTableChange(pagination.current - 1, pagination.pageSize)
              }
              disabled={pagination.current === 1}
              variant="outline"
              size="sm"
            >
              Trước
            </Button>
            <Button
              onClick={() =>
                handleTableChange(pagination.current + 1, pagination.pageSize)
              }
              disabled={
                pagination.current * pagination.pageSize >= pagination.total
              }
              variant="outline"
              size="sm"
            >
              Sau
            </Button>
          </div>
        </div>
      </div>

      {/* Modal */}
      {modalVisible && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                {editingPrize ? "Chỉnh sửa giải thưởng" : "Tạo giải thưởng mới"}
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
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Tên giải thưởng *
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                    required
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Mô tả
                  </label>
                  <textarea
                    value={formData.description}
                    onChange={(e) =>
                      setFormData({ ...formData, description: e.target.value })
                    }
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Hình ảnh (tùy chọn)
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0] || null;
                      if (file) {
                        const reader = new FileReader();
                        reader.onloadend = () => {
                          setFormData({
                            ...formData,
                            imageFile: file,
                            imagePreview: reader.result as string,
                            image: "",
                          });
                        };
                        reader.readAsDataURL(file);
                      }
                    }}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                  />
                  {formData.imagePreview && (
                    <div className="mt-2">
                      <img
                        src={formData.imagePreview}
                        alt="Preview"
                        className="w-32 h-32 object-cover rounded-lg"
                      />
                    </div>
                  )}
                  {!formData.imagePreview && formData.image && (
                    <div className="mt-2">
                      <img
                        src={`${
                          import.meta.env.VITE_API_URL?.replace("/api", "") ||
                          "http://localhost:3000"
                        }${formData.image}`}
                        alt="Current"
                        className="w-32 h-32 object-cover rounded-lg"
                      />
                    </div>
                  )}
                  <p className="text-xs text-gray-500 mt-1">
                    Hoặc nhập URL:{" "}
                    <input
                      type="url"
                      value={formData.image}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          image: e.target.value,
                          imageFile: null,
                          imagePreview: "",
                        })
                      }
                      placeholder="https://example.com/image.png"
                      className="mt-1 w-full px-2 py-1 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                    />
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Loại *
                  </label>
                  <select
                    value={formData.type}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        type: e.target.value as ApiPrize["type"],
                      })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                  >
                    <option value="item">Item</option>
                    <option value="money">Money</option>
                    <option value="voucher">Voucher</option>
                    <option value="code">Code</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Giá trị (000 VND) *
                  </label>
                  <input
                    type="number"
                    value={formData.value}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        value: parseFloat(e.target.value) || 0,
                      })
                    }
                    min={0}
                    step="1000"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                    required
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Ví dụ: 150000 sẽ hiển thị là 150.000.000 VND
                  </p>
                </div>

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
                  Kích hoạt giải thưởng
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
                  {editingPrize ? "Cập nhật" : "Tạo mới"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteConfirmPrize && (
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
                Bạn có chắc chắn muốn xóa giải thưởng "{deleteConfirmPrize.name}
                "? Hành động này không thể hoàn tác.
              </p>
              <div className="flex justify-end space-x-3">
                <Button
                  onClick={() => setDeleteConfirmPrize(null)}
                  variant="outline"
                >
                  Hủy
                </Button>
                <Button
                  onClick={() => handleDelete(deleteConfirmPrize)}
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

export default PrizeManagement;
