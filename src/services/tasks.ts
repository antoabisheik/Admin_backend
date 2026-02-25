import api from './api';
import { Task, TaskFormData, ApiResponse, PaginatedResponse } from '../types';

export const tasksService = {
  getAll: async (params?: {
    page?: number;
    limit?: number;
    status?: string;
    priority?: string;
    assignedTo?: string;
  }): Promise<PaginatedResponse<Task>> => {
    const response = await api.get('/tasks', { params });
    return response.data;
  },

  getById: async (id: string): Promise<ApiResponse<Task>> => {
    const response = await api.get(`/tasks/${id}`);
    return response.data;
  },

  create: async (data: TaskFormData): Promise<ApiResponse<Task>> => {
    const response = await api.post('/tasks', data);
    return response.data;
  },

  update: async (id: string, data: Partial<TaskFormData>): Promise<ApiResponse<Task>> => {
    const response = await api.put(`/tasks/${id}`, data);
    return response.data;
  },

  delete: async (id: string): Promise<ApiResponse<null>> => {
    const response = await api.delete(`/tasks/${id}`);
    return response.data;
  },
};
