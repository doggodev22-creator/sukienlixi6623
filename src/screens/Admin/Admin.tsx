import { useState, useEffect } from "react";
import { Plus, Edit, Trash2, X, AlertCircle } from "lucide-react";
import { Button } from "../../components/ui/button";
import { cn } from "../../lib/utils";
import { useAuth } from "../../contexts/AuthContext";
import { userService, User as ApiUser } from "../../services/user.service";

// Import User type from service
import { User } from "../../services/user.service";

interface PaginationState {
  current: number;
  pageSize: number;
  total: number;
}

// Placeholder implementations for missing services/contexts
const axiosInstance = {
  get: async (url: string, config?: any) => {
    console.log("GET request to:", url, config);
    // Mock data for development
    return {
      data: [
        {
          id: 1,
          name: "John Doe",
          phone: "123456789",
          balance: 1000,
          role: "customer" as const,
          created_at: "2024-01-01T00:00:00Z",
        },
        {
          id: 2,
          name: "Admin User",
          phone: "***",
          balance: 5000,
          role: "admin" as const,
          created_at: "2024-01-01T00:00:00Z",
        },
      ],
      pagination: {
        page: 1,
        limit: 10,
        total: 2,
      },
    };
  },
  post: async (url: string, data: any) => {
    console.log("POST request to:", url, data);
    return { data: { id: Date.now(), ...data } };
  },
  put: async (url: string, data: any) => {
    console.log("PUT request to:", url, data);
    return { data };
  },
  delete: async (url: string) => {
    console.log("DELETE request to:", url);
    return { data: null };
  },
};

// Import useAuth from AuthContext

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
      // In a real implementation, this would show a toast notification
    },
  };
};

const Admin: React.FC = () => {
  const { user: currentUser } = useAuth();
  const { toast } = useToast();
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
  });
  const [pagination, setPagination] = useState<PaginationState>({
    current: 1,
    pageSize: 10,
    total: 0,
  });
  const [deleteConfirmUser, setDeleteConfirmUser] = useState<User | null>(null);

  const isSuperAdmin = currentUser?.role === "superadmin";

  useEffect(() => {
    fetchUsers(pagination.current, pagination.pageSize);
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const usersData = await userService.getAllUsers();
      setUsers(usersData);
      setPagination(prev => ({
        ...prev,
        total: usersData.length,
      }));
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to fetch users",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleTableChange = (page: number, pageSize: number) => {
    setPagination(prev => ({ ...prev, current: page, pageSize }));
  };

  const handleCreate = () => {
    setEditingUser(null);
    setFormData({
      name: "",
      phone: "",
      email: "",
    });
    setModalVisible(true);
  };

  const handleEdit = (user: User) => {
    setEditingUser(user);
    setFormData({
      name: user.name,
      phone: user.phone === "***" ? "" : user.phone || "",
      password: "",
      balance: user.balance,
      role: user.role,
    });
    setModalVisible(true);
  };

  const handleDelete = async (user: User) => {
    try {
      await userService.deleteUser(user.id);
      toast({
        title: "Success",
        description: "User deleted successfully",
      });
      fetchUsers();
      setDeleteConfirmUser(null);
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to delete user",
        variant: "destructive",
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      toast({
        title: "Error",
        description: "Please enter name",
        variant: "destructive",
      });
      return;
    }

    if (!editingUser && !formData.phone.trim()) {
      toast({
        title: "Error",
        description: "Please enter phone",
        variant: "destructive",
      });
      return;
    }


    try {
      if (editingUser) {
        await userService.updateUser(editingUser.id, {
          name: formData.name,
          phone: formData.phone,
          email: formData.email,
        });
        toast({
          title: "Success",
          description: "User updated successfully",
        });
      } else {
        await userService.createUser({
          phone: formData.phone,
          name: formData.name,
          email: formData.email,
        });
        toast({
          title: "Success",
          description: "User created successfully",
        });
      }

      setModalVisible(false);
      setFormData({
        name: "",
        phone: "",
        email: "",
      });
      fetchUsers();
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to save user",
        variant: "destructive",
      });
    }
  };

  // Kiểm tra xem có thể edit user này không
  const canEdit = (user: User): boolean => {
    if (isSuperAdmin) return true;
    // Admin không được edit admin khác
    if (user.role === "admin" || user.role === "superadmin") {
      return false;
    }
    return true;
  };

  // Kiểm tra xem có thể delete user này không
  const canDelete = (user: User): boolean => {
    if (isSuperAdmin) return true;
    // Admin không được delete admin khác
    if (user.role === "admin" || user.role === "superadmin") {
      return false;
    }
    return true;
  };


  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            User Management
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Manage system users and their permissions
          </p>
        </div>
        <Button
          onClick={handleCreate}
          className="bg-blue-600 hover:bg-blue-700"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add User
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
                  Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Phone
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Total Amount
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Total Prizes
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Created At
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {loading ? (
                <tr>
                  <td colSpan={7} className="px-6 py-4 text-center">
                    <div className="flex items-center justify-center">
                      <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
                      <span className="ml-2 text-gray-500">Loading...</span>
                    </div>
                  </td>
                </tr>
              ) : users.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="px-6 py-4 text-center text-gray-500"
                  >
                    No users found
                  </td>
                </tr>
              ) : (
                users.map((user) => (
                  <tr
                    key={user.id}
                    className="hover:bg-gray-50 dark:hover:bg-gray-700"
                  >
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                      {user.id}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                      {user.name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                      {user.phone === "***" ? (
                        <span className="text-gray-400">***</span>
                      ) : (
                        user.phone
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                      {user.totalAmount ? user.totalAmount.toLocaleString() : '0'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                      {user.totalPrizes}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                      {user.created_at
                        ? new Date(user.created_at).toLocaleString()
                        : "-"}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm space-x-2">
                      <Button
                        onClick={() => handleEdit(user)}
                        disabled={!canEdit(user)}
                        variant="outline"
                        size="sm"
                        className={cn(
                          "text-blue-600 border-blue-600 hover:bg-blue-50",
                          !canEdit(user) && "opacity-50 cursor-not-allowed"
                        )}
                        title={
                          !canEdit(user)
                            ? "Cannot edit admin users"
                            : "Edit user"
                        }
                      >
                        <Edit className="w-4 h-4 mr-1" />
                        Edit
                      </Button>
                      <Button
                        onClick={() => setDeleteConfirmUser(user)}
                        disabled={!canDelete(user)}
                        variant="outline"
                        size="sm"
                        className={cn(
                          "text-red-600 border-red-600 hover:bg-red-50",
                          !canDelete(user) && "opacity-50 cursor-not-allowed"
                        )}
                        title={
                          !canDelete(user)
                            ? "Cannot delete admin users"
                            : "Delete user"
                        }
                      >
                        <Trash2 className="w-4 h-4 mr-1" />
                        Delete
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
          Showing{" "}
          {Math.min(
            (pagination.current - 1) * pagination.pageSize + 1,
            pagination.total
          )}{" "}
          to{" "}
          {Math.min(pagination.current * pagination.pageSize, pagination.total)}{" "}
          of {pagination.total} users
        </div>
        <div className="flex items-center space-x-2">
          <select
            value={pagination.pageSize}
            onChange={(e) => handleTableChange(1, parseInt(e.target.value))}
            className="px-3 py-1 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value={10}>10 per page</option>
            <option value={20}>20 per page</option>
            <option value={50}>50 per page</option>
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
              Previous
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
              Next
            </Button>
          </div>
        </div>
      </div>

      {/* Modal */}
      {modalVisible && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-md w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                {editingUser ? "Edit User" : "Create User"}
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
                  Name *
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

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Phone {editingUser ? "" : "*"}
                </label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  disabled={editingUser?.phone === "***"}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white disabled:bg-gray-100 dark:disabled:bg-gray-600"
                  required={!editingUser}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Password {editingUser ? "" : "*"}
                </label>
                <input
                  type="password"
                  value={formData.password}
                  onChange={(e) =>
                    setFormData({ ...formData, password: e.target.value })
                  }
                  placeholder={
                    editingUser ? "Leave empty to keep current password" : ""
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                  required={!editingUser}
                  minLength={6}
                />
                <p className="text-xs text-gray-500 mt-1">
                  Minimum 6 characters
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Balance
                </label>
                <input
                  type="number"
                  value={formData.balance}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      balance: parseFloat(e.target.value) || 0,
                    })
                  }
                  min={0}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Role *
                </label>
                <select
                  value={formData.role}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      role: e.target.value as User["role"],
                    })
                  }
                  disabled={!isSuperAdmin && editingUser?.role === "admin"}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white disabled:bg-gray-100 dark:disabled:bg-gray-600"
                >
                  <option value="customer">Customer</option>
                  {isSuperAdmin && <option value="admin">Admin</option>}
                  {isSuperAdmin && (
                    <option value="superadmin">SuperAdmin</option>
                  )}
                </select>
                {!isSuperAdmin && (
                  <p className="text-xs text-gray-500 mt-1">
                    Only SuperAdmin can assign admin roles
                  </p>
                )}
              </div>

              <div className="flex justify-end space-x-3 pt-4">
                <Button
                  type="button"
                  onClick={() => setModalVisible(false)}
                  variant="outline"
                >
                  Cancel
                </Button>
                <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
                  {editingUser ? "Update" : "Create"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteConfirmUser && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-md w-full mx-4">
            <div className="p-6">
              <div className="flex items-center mb-4">
                <AlertCircle className="w-6 h-6 text-red-500 mr-3" />
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Confirm Delete
                </h3>
              </div>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Are you sure you want to delete user "{deleteConfirmUser.name}"?
                This action cannot be undone.
              </p>
              <div className="flex justify-end space-x-3">
                <Button
                  onClick={() => setDeleteConfirmUser(null)}
                  variant="outline"
                >
                  Cancel
                </Button>
                <Button
                  onClick={() => handleDelete(deleteConfirmUser)}
                  className="bg-red-600 hover:bg-red-700"
                >
                  Delete
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Admin;
