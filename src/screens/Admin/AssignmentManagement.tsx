import { useState, useEffect } from "react";
import { Plus, Edit, Trash2, X, AlertCircle } from "lucide-react";
import { Button } from "../../components/ui/button";
import { cn } from "../../lib/utils";
import {
  adminAssignmentService,
  AdminAssignment,
} from "../../services/adminAssignment.service";
import { userService, User } from "../../services/user.service";
import { prizeService, Prize } from "../../services/prize.service";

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

const AssignmentManagement: React.FC = () => {
  const { toast } = useToast();
  const [assignments, setAssignments] = useState<AdminAssignment[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [prizes, setPrizes] = useState<Prize[]>([]);
  const [loading, setLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingAssignment, setEditingAssignment] =
    useState<AdminAssignment | null>(null);
  const [formData, setFormData] = useState({
    userId: "",
    type: "",
    prizeId: "",
    amount: "",
    notes: "",
  });
  const [deleteConfirmAssignment, setDeleteConfirmAssignment] =
    useState<AdminAssignment | null>(null);

  useEffect(() => {
    fetchAssignments();
    fetchUsers();
    fetchPrizes();
  }, []);

  const fetchAssignments = async () => {
    try {
      setLoading(true);
      const data = await adminAssignmentService.getAllAssignments();
      setAssignments(data);
    } catch (error: any) {
      toast({
        title: "Error",
        description:
          error.response?.data?.message || "Failed to fetch assignments",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const fetchUsers = async () => {
    try {
      const data = await userService.getAllUsers();
      setUsers(data);
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to fetch users",
        variant: "destructive",
      });
    }
  };

  const fetchPrizes = async () => {
    try {
      const data = await prizeService.getAllPrizes();
      setPrizes(data.filter((p) => p.isActive));
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to fetch prizes",
        variant: "destructive",
      });
    }
  };

  const handleCreate = () => {
    setEditingAssignment(null);
    setFormData({
      userId: "",
      type: "",
      prizeId: "",
      amount: "",
      notes: "",
    });
    setModalVisible(true);
  };

  const handleEdit = (assignment: AdminAssignment) => {
    setEditingAssignment(assignment);
    setFormData({
      userId: assignment.userId.toString(),
      type: assignment.type,
      prizeId: assignment.prizeId?.toString() || "",
      amount: assignment.amount?.toString() || "",
      notes: assignment.notes || "",
    });
    setModalVisible(true);
  };

  const handleDelete = async (assignment: AdminAssignment) => {
    try {
      await adminAssignmentService.deleteAssignment(assignment.id);
      toast({
        title: "Success",
        description: "Assignment deleted successfully",
      });
      fetchAssignments();
      setDeleteConfirmAssignment(null);
    } catch (error: any) {
      toast({
        title: "Error",
        description:
          error.response?.data?.message || "Failed to delete assignment",
        variant: "destructive",
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.userId || !formData.type) {
      toast({
        title: "Error",
        description: "Please fill in required fields",
        variant: "destructive",
      });
      return;
    }

    if (formData.type !== "code" && !formData.prizeId) {
      toast({
        title: "Error",
        description: "Prize is required for this type",
        variant: "destructive",
      });
      return;
    }

    try {
      const submitData: any = {
        userId: parseInt(formData.userId),
        type: formData.type,
        prizeId: formData.prizeId ? parseInt(formData.prizeId) : undefined,
        amount: formData.amount ? parseFloat(formData.amount) : undefined,
        notes: formData.notes || undefined,
      };

      if (editingAssignment) {
        await adminAssignmentService.updateAssignment(
          editingAssignment.id,
          submitData
        );
        toast({
          title: "Success",
          description: "Assignment updated successfully",
        });
      } else {
        await adminAssignmentService.createAssignment(submitData);
        toast({
          title: "Success",
          description: "Assignment created successfully",
        });
      }

      setModalVisible(false);
      setFormData({
        userId: "",
        type: "",
        prizeId: "",
        amount: "",
        notes: "",
      });
      fetchAssignments();
    } catch (error: any) {
      toast({
        title: "Error",
        description:
          error.response?.data?.message || "Failed to save assignment",
        variant: "destructive",
      });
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

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Quản lý chỉ định giải thưởng
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Chỉ định giải thưởng cho người dùng
          </p>
        </div>
        <Button
          onClick={handleCreate}
          className="bg-[#f97316] text-white border-0"
        >
          <Plus className="w-4 h-4 mr-2" />
          Tạo chỉ định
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
                  User
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Loại
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Phần thưởng
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Số tiền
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
              ) : assignments.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="px-6 py-4 text-center text-gray-500"
                  >
                    Không tìm thấy chỉ định nào
                  </td>
                </tr>
              ) : (
                assignments.map((assignment) => (
                  <tr
                    key={assignment.id}
                    className="hover:bg-gray-50 dark:hover:bg-gray-700"
                  >
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                      {assignment.id}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                      {assignment.user?.name ||
                        assignment.user?.phone ||
                        `User #${assignment.userId}`}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
                        {getTypeName(assignment.type)}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                      {assignment.prize?.name || "-"}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                      {assignment.amount
                        ? assignment.amount.toLocaleString()
                        : "-"}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={cn(
                          "inline-flex px-2 py-1 text-xs font-semibold rounded-full",
                          assignment.isUsed
                            ? "bg-green-100 text-green-800"
                            : "bg-yellow-100 text-yellow-800"
                        )}
                      >
                        {assignment.isUsed ? "Đã dùng" : "Chưa dùng"}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm space-x-2">
                      {!assignment.isUsed && (
                        <>
                          <Button
                            onClick={() => handleEdit(assignment)}
                            variant="outline"
                            size="sm"
                            className="text-blue-600 border-blue-600 hover:bg-blue-50"
                          >
                            <Edit className="w-4 h-4 mr-1" />
                            Sửa
                          </Button>
                          <Button
                            onClick={() =>
                              setDeleteConfirmAssignment(assignment)
                            }
                            variant="outline"
                            size="sm"
                            className="text-red-600 border-red-600 hover:bg-red-50"
                          >
                            <Trash2 className="w-4 h-4 mr-1" />
                            Xóa
                          </Button>
                        </>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {modalVisible && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-md w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                {editingAssignment ? "Chỉnh sửa chỉ định" : "Tạo chỉ định mới"}
              </h3>
              <button
                onClick={() => setModalVisible(false)}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Người dùng *
                </label>
                <select
                  value={formData.userId}
                  onChange={(e) =>
                    setFormData({ ...formData, userId: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                  required
                  disabled={!!editingAssignment}
                >
                  <option value="">Chọn user</option>
                  {users.map((user) => (
                    <option key={user.id} value={user.id}>
                      {user.name || user.phone} ({user.phone})
                    </option>
                  ))}
                </select>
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
                      type: e.target.value,
                      prizeId: "",
                    })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                  required
                >
                  <option value="">Chọn loại</option>
                  <option value="motorbike">Xe máy</option>
                  <option value="phone">Điện thoại</option>
                  <option value="airpod">AirPod</option>
                  <option value="gold">Vàng</option>
                  <option value="gifbox">Hộp quà</option>
                  <option value="voucher">Voucher</option>
                </select>
              </div>

              {formData.type && formData.type !== "code" && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Phần thưởng *
                  </label>
                  <select
                    value={formData.prizeId}
                    onChange={(e) =>
                      setFormData({ ...formData, prizeId: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                    required
                  >
                    <option value="">Chọn phần thưởng</option>
                    {prizes.map((prize) => (
                      <option key={prize.id} value={prize.id}>
                        {prize.name} - {prize.value?.toLocaleString()} VND
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Số tiền (tùy chọn)
                </label>
                <input
                  type="number"
                  value={formData.amount}
                  onChange={(e) =>
                    setFormData({ ...formData, amount: e.target.value })
                  }
                  min={0}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Ghi chú
                </label>
                <textarea
                  value={formData.notes}
                  onChange={(e) =>
                    setFormData({ ...formData, notes: e.target.value })
                  }
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                />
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
                  {editingAssignment ? "Cập nhật" : "Tạo mới"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteConfirmAssignment && (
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
                Bạn có chắc chắn muốn xóa chỉ định này? Hành động này không thể
                hoàn tác.
              </p>
              <div className="flex justify-end space-x-3">
                <Button
                  onClick={() => setDeleteConfirmAssignment(null)}
                  variant="outline"
                >
                  Hủy
                </Button>
                <Button
                  onClick={() => handleDelete(deleteConfirmAssignment)}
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

export default AssignmentManagement;
