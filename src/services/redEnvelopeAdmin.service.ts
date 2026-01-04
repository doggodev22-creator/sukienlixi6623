import api from "./api";

export interface RedEnvelope {
  id: number;
  type: string;
  amount?: number;
  prizeId?: number;
  totalCount: number;
  usedCount: number;
  isActive: boolean;
  probability: number;
  createdAt: string;
  updatedAt: string;
  prize?: {
    id: number;
    name: string;
    value?: number;
  };
}

export interface CreateRedEnvelopeData {
  type: string;
  amount?: number;
  prizeId?: number;
  totalCount?: number;
  probability?: number;
  isActive?: boolean;
}

export interface UpdateRedEnvelopeData {
  type?: string;
  amount?: number;
  prizeId?: number;
  totalCount?: number;
  probability?: number;
  isActive?: boolean;
}

export interface RedEnvelopesResponse {
  redEnvelopes: RedEnvelope[];
}

export interface RedEnvelopeResponse {
  redEnvelope: RedEnvelope;
}

class RedEnvelopeAdminService {
  async getAllRedEnvelopes(): Promise<RedEnvelope[]> {
    const response = await api.get<RedEnvelopesResponse>(
      "/admin/red-envelopes"
    );
    return response.data.redEnvelopes;
  }

  async getRedEnvelopeById(id: number): Promise<RedEnvelope> {
    const response = await api.get<RedEnvelopeResponse>(
      `/admin/red-envelopes/${id}`
    );
    return response.data.redEnvelope;
  }

  async createRedEnvelope(data: CreateRedEnvelopeData): Promise<RedEnvelope> {
    const response = await api.post<RedEnvelopeResponse>(
      "/admin/red-envelopes",
      data
    );
    return response.data.redEnvelope;
  }

  async updateRedEnvelope(
    id: number,
    data: UpdateRedEnvelopeData
  ): Promise<RedEnvelope> {
    const response = await api.put<RedEnvelopeResponse>(
      `/admin/red-envelopes/${id}`,
      data
    );
    return response.data.redEnvelope;
  }

  async deleteRedEnvelope(id: number): Promise<void> {
    await api.delete(`/admin/red-envelopes/${id}`);
  }
}

export const redEnvelopeAdminService = new RedEnvelopeAdminService();
export default redEnvelopeAdminService;
