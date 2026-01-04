import api from "./api";

export interface DrawResult {
  type:
    | "motorbike"
    | "phone"
    | "airpod"
    | "gold"
    | "gifbox"
    | "voucher"
    | "code";
  amount?: number;
  prize?: {
    id: number;
    name: string;
    description: string;
    image: string;
    value: number;
  } | null;
  isAdminAssigned: boolean;
}

export interface DrawResponse {
  message: string;
  result: DrawResult;
}

class RedEnvelopeService {
  async draw(): Promise<DrawResponse> {
    const response = await api.post<DrawResponse>("/red-envelope/draw");
    return response.data;
  }
}

export const redEnvelopeService = new RedEnvelopeService();
export default redEnvelopeService;
