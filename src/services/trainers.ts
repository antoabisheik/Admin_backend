import api from './api';
import { Trainer, TrainerFormData, ApiResponse, PaginatedResponse } from '../types';

export const trainersService = {
  getAll: async (params?: {
    page?: number;
    limit?: number;
    search?: string;
    status?: string;
  }): Promise<PaginatedResponse<Trainer>> => {
    const response = await api.get('/trainers', { params });
    return response.data;
  },

  getById: async (id: string): Promise<ApiResponse<Trainer>> => {
    const response = await api.get(`/trainers/${id}`);
    return response.data;
  },

  create: async (data: TrainerFormData): Promise<ApiResponse<Trainer>> => {
    const response = await api.post('/trainers', data);
    return response.data;
  },

  update: async (id: string, data: Partial<TrainerFormData>): Promise<ApiResponse<Trainer>> => {
    const response = await api.put(`/trainers/${id}`, data);
    return response.data;
  },

  delete: async (id: string): Promise<ApiResponse<null>> => {
    const response = await api.delete(`/trainers/${id}`);
    return response.data;
  },

  getPerformance: async (id: string): Promise<ApiResponse<any>> => {
    const response = await api.get(`/trainers/${id}/performance`);
    return response.data;
  },
};
