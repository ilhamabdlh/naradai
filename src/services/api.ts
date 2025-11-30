import axios from 'axios';
import { PriorityAction, PriorityActionFormData, ApiResponse } from '../types/priorityAction';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api/v1';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Response interceptor untuk handle errors
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const message = error.response?.data?.error || error.message || 'An error occurred';
    return Promise.reject(new Error(message));
  }
);

export const priorityActionsApi = {
  // Get all priority actions
  getAll: async (params?: { priority?: string; status?: string; limit?: number; offset?: number }) => {
    const response = await apiClient.get<ApiResponse<PriorityAction[]>>('/priority-actions', { params });
    return response.data;
  },

  // Get single priority action by ID
  getById: async (id: string) => {
    const response = await apiClient.get<ApiResponse<PriorityAction>>(`/priority-actions/${id}`);
    return response.data;
  },

  // Create new priority action
  create: async (data: PriorityActionFormData) => {
    const response = await apiClient.post<ApiResponse<PriorityAction>>('/priority-actions', data);
    return response.data;
  },

  // Update existing priority action
  update: async (id: string, data: PriorityActionFormData) => {
    const response = await apiClient.put<ApiResponse<PriorityAction>>(`/priority-actions/${id}`, data);
    return response.data;
  },

  // Delete priority action
  delete: async (id: string) => {
    const response = await apiClient.delete<ApiResponse<void>>(`/priority-actions/${id}`);
    return response.data;
  },

  // Update status only
  updateStatus: async (id: string, status: string) => {
    const response = await apiClient.put<ApiResponse<PriorityAction>>(`/priority-actions/${id}/status`, { status });
    return response.data;
  },
};

