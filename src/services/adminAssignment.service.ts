import api from './api';
import { User } from './user.service';
import { Prize } from './prize.service';

export interface AdminAssignment {
  id: number;
  userId: number;
  user?: User;
  type: string;
  amount?: number | null;
  prizeId?: number | null;
  prize?: Prize | null;
  isUsed: boolean;
  usedAt?: string | null;
  notes?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateAdminAssignmentData {
  userId: number;
  type: string;
  amount?: number;
  prizeId?: number;
  notes?: string;
}

export interface UpdateAdminAssignmentData {
  type?: string;
  amount?: number;
  prizeId?: number;
  notes?: string;
  isUsed?: boolean;
}

export interface AdminAssignmentsResponse {
  assignments: AdminAssignment[];
}

export interface AdminAssignmentResponse {
  assignment: AdminAssignment;
}

class AdminAssignmentService {
  async getAllAssignments(): Promise<AdminAssignment[]> {
    const response = await api.get<AdminAssignmentsResponse>('/admin/assignments');
    return response.data.assignments;
  }

  async getAssignmentByUser(userId: number): Promise<AdminAssignment[]> {
    const response = await api.get<AdminAssignmentsResponse>(`/admin/assignments/user/${userId}`);
    return response.data.assignments;
  }

  async createAssignment(data: CreateAdminAssignmentData): Promise<AdminAssignment> {
    const response = await api.post<AdminAssignmentResponse>('/admin/assignments', data);
    return response.data.assignment;
  }

  async updateAssignment(id: number, data: UpdateAdminAssignmentData): Promise<AdminAssignment> {
    const response = await api.put<AdminAssignmentResponse>(`/admin/assignments/${id}`, data);
    return response.data.assignment;
  }

  async deleteAssignment(id: number): Promise<void> {
    await api.delete(`/admin/assignments/${id}`);
  }
}

export const adminAssignmentService = new AdminAssignmentService();
export default adminAssignmentService;

