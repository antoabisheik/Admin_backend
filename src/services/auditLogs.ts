import api from './api';
import { AuditLog, PaginatedResponse } from '../types';

export const auditLogsService = {
  getAll: async (params?: {
    page?: number;
    limit?: number;
    user?: string;
    action?: string;
    entityType?: string;
    startDate?: string;
    endDate?: string;
  }): Promise<PaginatedResponse<AuditLog>> => {
    const response = await api.get('/audit-logs', { params });
    return response.data;
  },
};
