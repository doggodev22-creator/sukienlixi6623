import api from './api';

export interface UserLoginResponse {
  token: string;
  user: {
    id: number;
    phone: string;
    name: string | null;
    totalPrizes: number;
    totalAmount: number;
  };
  message: string;
}

class UserAuthService {
  // Call 3rd party API for user login
  async loginWith3rdParty(phone: string, name?: string): Promise<UserLoginResponse> {
    // TODO: Replace with actual 3rd party API endpoint
    // For now, using backend API
    const response = await api.post<UserLoginResponse>('/auth/login', {
      phone,
      name,
    });

    // Store token and user info
    if (response.data.token) {
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
    }

    return response.data;
  }

  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }

  getCurrentUser() {
    const userStr = localStorage.getItem('user');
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
    return localStorage.getItem('token');
  }

  isAuthenticated(): boolean {
    return !!this.getToken() && !!this.getCurrentUser();
  }
}

export const userAuthService = new UserAuthService();
export default userAuthService;

