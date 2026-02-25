import api from './api';
import { Trainee, TraineeFormData, ApiResponse, PaginatedResponse } from '../types';

export const traineesService = {
  getAll: async (params?: {
    page?: number;
    limit?: number;
    search?: string;
    status?: string;
    assignedTrainer?: string;
    assignedTrainerId?: string;
  }): Promise<PaginatedResponse<Trainee>> => {
    // Map assignedTrainer or assignedTrainerId to what the backend expects
    const queryParams = { ...params };
    if (queryParams.assignedTrainer) {
      queryParams.assignedTrainerId = queryParams.assignedTrainer;
      delete queryParams.assignedTrainer;
    }
    const response = await api.get('/trainees', { params: queryParams });
    return response.data;
  },

  getById: async (id: string): Promise<ApiResponse<Trainee>> => {
    const response = await api.get(`/trainees/${id}`);
    return response.data;
  },

  create: async (data: TraineeFormData): Promise<ApiResponse<Trainee>> => {
    const response = await api.post('/trainees', data);
    return response.data;
  },

  update: async (id: string, data: Partial<TraineeFormData>): Promise<ApiResponse<Trainee>> => {
    const response = await api.put(`/trainees/${id}`, data);
    return response.data;
  },

  delete: async (id: string): Promise<ApiResponse<null>> => {
    const response = await api.delete(`/trainees/${id}`);
    return response.data;
  },

  getPerformance: async (id: string): Promise<ApiResponse<any>> => {
    const response = await api.get(`/trainees/${id}/performance`);
    return response.data;
  },

  getBillingInfo: async (id: string): Promise<ApiResponse<any>> => {
    const response = await api.get(`/trainees/${id}/billing`);
    return response.data;
  },
};
