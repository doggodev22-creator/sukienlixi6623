import api from './api';

export interface Prize {
  id: number;
  name: string;
  description?: string;
  image?: string;
  value?: number;
  type?: string;
  totalCount: number;
  usedCount: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  userPrizes?: UserPrize[];
}

export interface UserPrize {
  id: number;
  userId: number;
  prizeId: number;
  isClaimed: boolean;
  claimedAt?: string;
  createdAt: string;
  updatedAt: string;
  user?: {
    id: number;
    name?: string;
    phone: string;
  };
}

export interface CreatePrizeData {
  name: string;
  description?: string;
  image?: string;
  imageFile?: File | null;
  imagePreview?: string;
  value?: number;
  type?: string;
  totalCount?: number;
  isActive?: boolean;
}

export interface UpdatePrizeData {
  name?: string;
  description?: string;
  image?: string;
  imageFile?: File | null;
  imagePreview?: string;
  value?: number;
  type?: string;
  totalCount?: number;
  isActive?: boolean;
}

export interface PrizesResponse {
  prizes: Prize[];
}

export interface PrizeResponse {
  prize: Prize;
}

class PrizeService {
  async getAllPrizes(): Promise<Prize[]> {
    const response = await api.get<PrizesResponse>('/admin/prizes');
    return response.data.prizes;
  }

  async getPrizeById(id: number): Promise<Prize> {
    const response = await api.get<PrizeResponse>(`/admin/prizes/${id}`);
    return response.data.prize;
  }

  async createPrize(prizeData: CreatePrizeData, imageFile?: File | null): Promise<Prize> {
    const formData = new FormData();
    
    formData.append('name', prizeData.name);
    if (prizeData.description) formData.append('description', prizeData.description);
    if (prizeData.value !== undefined) formData.append('value', prizeData.value.toString());
    if (prizeData.totalCount !== undefined) formData.append('totalCount', prizeData.totalCount.toString());
    if (prizeData.type) formData.append('type', prizeData.type);
    
    // Nếu có file upload thì gửi file, nếu không thì gửi URL
    if (imageFile) {
      formData.append('image', imageFile);
    } else if (prizeData.image) {
      formData.append('image', prizeData.image);
    }

    const response = await api.post<PrizeResponse>('/admin/prizes', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data.prize;
  }

  async updatePrize(id: number, prizeData: UpdatePrizeData, imageFile?: File | null): Promise<Prize> {
    const formData = new FormData();
    
    if (prizeData.name) formData.append('name', prizeData.name);
    if (prizeData.description !== undefined) formData.append('description', prizeData.description || '');
    if (prizeData.value !== undefined) formData.append('value', prizeData.value.toString());
    if (prizeData.totalCount !== undefined) formData.append('totalCount', prizeData.totalCount.toString());
    if (prizeData.type) formData.append('type', prizeData.type);
    if (prizeData.isActive !== undefined) formData.append('isActive', prizeData.isActive.toString());
    
    // Nếu có file upload mới thì gửi file, nếu không và có URL thì gửi URL
    if (imageFile) {
      formData.append('image', imageFile);
    } else if (prizeData.image !== undefined) {
      formData.append('image', prizeData.image || '');
    }

    const response = await api.put<PrizeResponse>(`/admin/prizes/${id}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data.prize;
  }

  async deletePrize(id: number): Promise<void> {
    await api.delete(`/admin/prizes/${id}`);
  }

  async getPrizeStats(): Promise<{ totalPrizes: number; activePrizes: number; totalValue: number }> {
    const prizes = await this.getAllPrizes();
    const activePrizes = prizes.filter(p => p.isActive);
    const totalValue = prizes.reduce((sum, prize) => sum + (prize.value || 0), 0);

    return {
      totalPrizes: prizes.length,
      activePrizes: activePrizes.length,
      totalValue
    };
  }
}

export const prizeService = new PrizeService();
export default prizeService;
