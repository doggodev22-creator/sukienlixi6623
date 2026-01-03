import api from './api';

export interface Prize {
  id: number;
  name: string;
  description?: string;
  image?: string;
  value?: number;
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
  value?: number;
  totalCount?: number;
}

export interface UpdatePrizeData {
  name?: string;
  description?: string;
  image?: string;
  value?: number;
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

  async createPrize(prizeData: CreatePrizeData): Promise<Prize> {
    const response = await api.post<PrizeResponse>('/admin/prizes', prizeData);
    return response.data.prize;
  }

  async updatePrize(id: number, prizeData: UpdatePrizeData): Promise<Prize> {
    const response = await api.put<PrizeResponse>(`/admin/prizes/${id}`, prizeData);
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
