import api from './api';
import { Promotion, PromotionFormData, ApiResponse } from '../types';

export const promotionsService = {
  getAll: async (params?: { status?: string }): Promise<ApiResponse<Promotion[]>> => {
    const response = await api.get('/promotions', { params });
    return response.data;
  },

  getById: async (id: string): Promise<ApiResponse<Promotion>> => {
    const response = await api.get(`/promotions/${id}`);
    return response.data;
  },

  create: async (data: PromotionFormData): Promise<ApiResponse<Promotion>> => {
    const response = await api.post('/promotions', data);
    return response.data;
  },

  update: async (
    id: string,
    data: Partial<PromotionFormData>
  ): Promise<ApiResponse<Promotion>> => {
    const response = await api.put(`/promotions/${id}`, data);
    return response.data;
  },

  delete: async (id: string): Promise<ApiResponse<null>> => {
    const response = await api.delete(`/promotions/${id}`);
    return response.data;
  },

  trackView: async (id: string): Promise<ApiResponse<Promotion['analytics']>> => {
    const response = await api.post(`/promotions/${id}/track-view`);
    return response.data;
  },

  trackClick: async (id: string): Promise<ApiResponse<Promotion['analytics']>> => {
    const response = await api.post(`/promotions/${id}/track-click`);
    return response.data;
  },
};
