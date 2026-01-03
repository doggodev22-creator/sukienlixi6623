import api from './api';

export interface AdminUser {
  id: number;
  email: string;
  name: string;
  isAdmin: boolean;
}

export interface LoginResponse {
  token: string;
  admin: AdminUser;
  message: string;
}

export interface DashboardStats {
  totalUsers: number;
  totalPrizes: number;
  totalClaimed: number;
  totalRedEnvelopes: number;
}

export interface RecentPrize {
  id: number;
  user: {
    id: number;
    name: string;
    phone: string;
  };
  prize: {
    id: number;
    name: string;
    value: number;
  };
  isClaimed: boolean;
  createdAt: string;
}

export interface DashboardResponse {
  stats: DashboardStats;
  recentPrizes: RecentPrize[];
}

class AuthService {
  async login(email: string, password: string): Promise<LoginResponse> {
    const response = await api.post<LoginResponse>('/admin/login', {
      email,
      password,
    });

    // Store token and user info
    if (response.data.token) {
      localStorage.setItem('admin_token', response.data.token);
      localStorage.setItem('admin_user', JSON.stringify(response.data.admin));
    }

    return response.data;
  }

  logout(): void {
    localStorage.removeItem('admin_token');
    localStorage.removeItem('admin_user');
  }

  getCurrentUser(): AdminUser | null {
    const userStr = localStorage.getItem('admin_user');
    if (userStr) {
      try {
        return JSON.parse(userStr);
      } catch {
        return null;
      }
    }
    return null;
  }

  getToken(): string | null {
    return localStorage.getItem('admin_token');
  }

  isAuthenticated(): boolean {
    return !!this.getToken() && !!this.getCurrentUser();
  }

  async getDashboard(): Promise<DashboardResponse> {
    const response = await api.get<DashboardResponse>('/admin/dashboard');
    return response.data;
  }
}

export const authService = new AuthService();
export default authService;
