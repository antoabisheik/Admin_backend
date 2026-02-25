import api from './api';
import { Session, ApiResponse, PaginatedResponse } from '../types';

export const sessionsService = {
  getAll: async (params?: {
    page?: number;
    limit?: number;
    trainer?: string;
    trainee?: string;
    status?: string;
    startDate?: string;
    endDate?: string;
  }): Promise<PaginatedResponse<Session>> => {
    const response = await api.get('/sessions', { params });
    return response.data;
  },

  getById: async (id: string): Promise<ApiResponse<Session>> => {
    const response = await api.get(`/sessions/${id}`);
    return response.data;
  },

  create: async (data: Partial<Session>): Promise<ApiResponse<Session>> => {
    const response = await api.post('/sessions', data);
    return response.data;
  },

  update: async (id: string, data: Partial<Session>): Promise<ApiResponse<Session>> => {
    const response = await api.put(`/sessions/${id}`, data);
    return response.data;
  },

  delete: async (id: string): Promise<ApiResponse<null>> => {
    const response = await api.delete(`/sessions/${id}`);
    return response.data;
  },
};
