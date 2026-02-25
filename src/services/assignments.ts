import api from './api';
import { Assignment, AssignmentFormData, ApiResponse, PaginatedResponse } from '../types';

export const assignmentsService = {
  getAll: async (params?: {
    page?: number;
    limit?: number;
    trainer?: string;
    trainee?: string;
    status?: string;
  }): Promise<PaginatedResponse<Assignment>> => {
    const response = await api.get('/assignments', { params });
    return response.data;
  },

  getById: async (id: string): Promise<ApiResponse<Assignment>> => {
    const response = await api.get(`/assignments/${id}`);
    return response.data;
  },

  create: async (data: AssignmentFormData): Promise<ApiResponse<Assignment>> => {
    const response = await api.post('/assignments', data);
    return response.data;
  },

  update: async (id: string, data: Partial<AssignmentFormData>): Promise<ApiResponse<Assignment>> => {
    const response = await api.put(`/assignments/${id}`, data);
    return response.data;
  },

  delete: async (id: string): Promise<ApiResponse<null>> => {
    const response = await api.delete(`/assignments/${id}`);
    return response.data;
  },

  bulkAssign: async (data: {
    traineeIds: string[];
    trainerId: string;
    startDate: string;
  }): Promise<ApiResponse<Assignment[]>> => {
    const response = await api.post('/assignments/bulk', data);
    return response.data;
  },
};
