import api from './api';
import { Payment, PaymentFormData, ApiResponse, PaginatedResponse } from '../types';

export const paymentsService = {
  getAll: async (params?: {
    page?: number;
    limit?: number;
    status?: string;
    trainee?: string;
    invoice?: string;
    startDate?: string;
    endDate?: string;
  }): Promise<PaginatedResponse<Payment>> => {
    const response = await api.get('/payments', { params });
    return response.data;
  },

  getById: async (id: string): Promise<ApiResponse<Payment>> => {
    const response = await api.get(`/payments/${id}`);
    return response.data;
  },

  create: async (data: PaymentFormData): Promise<ApiResponse<Payment>> => {
    const response = await api.post('/payments', data);
    return response.data;
  },

  update: async (id: string, data: Partial<PaymentFormData>): Promise<ApiResponse<Payment>> => {
    const response = await api.put(`/payments/${id}`, data);
    return response.data;
  },

  delete: async (id: string): Promise<ApiResponse<null>> => {
    const response = await api.delete(`/payments/${id}`);
    return response.data;
  },

  verify: async (data: {
    razorpayOrderId: string;
    razorpayPaymentId: string;
    razorpaySignature: string;
  }): Promise<ApiResponse<Payment>> => {
    const response = await api.post('/payments/verify', data);
    return response.data;
  },
};
