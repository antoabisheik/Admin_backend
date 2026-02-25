import api from './api';
import {
  AnalyticsOverview,
  TrainerPerformance,
  TraineePerformance,
  ApiResponse
} from '../types';

export const analyticsService = {
  getOverview: async (): Promise<ApiResponse<AnalyticsOverview>> => {
    const response = await api.get('/analytics/overview');
    return response.data;
  },

  getTrainerPerformance: async (
    trainerId?: string
  ): Promise<ApiResponse<TrainerPerformance[]>> => {
    const response = await api.get('/analytics/trainer-performance', {
      params: { trainerId },
    });
    return response.data;
  },

  getTraineePerformance: async (
    traineeId?: string
  ): Promise<ApiResponse<TraineePerformance[]>> => {
    const response = await api.get('/analytics/trainee-performance', {
      params: { traineeId },
    });
    return response.data;
  },

  getRevenueReport: async (params: {
    startDate: string;
    endDate: string;
  }): Promise<ApiResponse<any>> => {
    const response = await api.get('/analytics/revenue', { params });
    return response.data;
  },

  exportReport: async (params: {
    type: 'trainers' | 'trainees' | 'invoices' | 'payments';
    format: 'csv' | 'pdf';
    startDate?: string;
    endDate?: string;
  }): Promise<Blob> => {
    const response = await api.get('/analytics/export', {
      params,
      responseType: 'blob',
    });
    return response.data;
  },
};
