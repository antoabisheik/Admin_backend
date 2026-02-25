import api from './api';
import { Invoice, InvoiceFormData, ApiResponse, PaginatedResponse } from '../types';

export const invoicesService = {
  getAll: async (params?: {
    page?: number;
    limit?: number;
    status?: string;
    trainee?: string;
    startDate?: string;
    endDate?: string;
  }): Promise<PaginatedResponse<Invoice>> => {
    const response = await api.get('/invoices', { params });
    return response.data;
  },

  getById: async (id: string): Promise<ApiResponse<Invoice>> => {
    const response = await api.get(`/invoices/${id}`);
    return response.data;
  },

  create: async (data: InvoiceFormData): Promise<ApiResponse<Invoice>> => {
    const response = await api.post('/invoices', data);
    return response.data;
  },

  update: async (id: string, data: Partial<InvoiceFormData>): Promise<ApiResponse<Invoice>> => {
    const response = await api.put(`/invoices/${id}`, data);
    return response.data;
  },

  delete: async (id: string): Promise<ApiResponse<null>> => {
    const response = await api.delete(`/invoices/${id}`);
    return response.data;
  },

  generateBatch: async (data: { traineeIds: string[]; month: string }): Promise<ApiResponse<Invoice[]>> => {
    const response = await api.post('/invoices/batch', data);
    return response.data;
  },

  sendEmail: async (id: string): Promise<ApiResponse<null>> => {
    const response = await api.post(`/invoices/${id}/send`);
    return response.data;
  },

  generatePaymentLink: async (id: string): Promise<ApiResponse<{ paymentLink: string }>> => {
    const response = await api.post(`/invoices/${id}/payment-link`);
    return response.data;
  },
};
