import api from './api';

export interface User {
  id: number;
  phone: string;
  name?: string;
  email?: string;
  totalPrizes: number;
  totalAmount: number;
  createdAt: string;
  updatedAt: string;
  prizes?: UserPrize[];
}

export interface UserPrize {
  id: number;
  userId: number;
  prizeId: number;
  isClaimed: boolean;
  claimedAt?: string;
  createdAt: string;
  updatedAt: string;
  prize: {
    id: number;
    name: string;
    value: number;
    description?: string;
  };
}

export interface CreateUserData {
  phone: string;
  name?: string;
  email?: string;
}

export interface UpdateUserData {
  name?: string;
  email?: string;
  phone?: string;
}

export interface UsersResponse {
  users: User[];
}

export interface UserResponse {
  user: User;
}

class UserService {
  async getAllUsers(): Promise<User[]> {
    const response = await api.get<UsersResponse>('/admin/users');
    return response.data.users;
  }

  async getUserById(id: number): Promise<User> {
    const response = await api.get<UserResponse>(`/admin/users/${id}`);
    return response.data.user;
  }

  async createUser(userData: CreateUserData): Promise<User> {
    const response = await api.post<UserResponse>('/admin/users', userData);
    return response.data.user;
  }

  async updateUser(id: number, userData: UpdateUserData): Promise<User> {
    const response = await api.put<UserResponse>(`/admin/users/${id}`, userData);
    return response.data.user;
  }

  async deleteUser(id: number): Promise<void> {
    await api.delete(`/admin/users/${id}`);
  }

  async getUserPrizes(userId: number): Promise<UserPrize[]> {
    const response = await api.get<{ prizes: UserPrize[] }>(`/admin/users/${userId}/prizes`);
    return response.data.prizes;
  }
}

export const userService = new UserService();
export default userService;
