import apiClient from './client';
import type { ApiResponse, AuthResponse, LoginForm, RegisterForm } from '../types';

export const authApi = {
  register: async (data: Omit<RegisterForm, 'confirmPassword'>) => {
    const res = await apiClient.post<ApiResponse<AuthResponse>>('/auth/register', data);
    return res.data;
  },

  login: async (data: LoginForm) => {
    const res = await apiClient.post<ApiResponse<AuthResponse>>('/auth/login', data);
    return res.data;
  },
};

export const contentApi = {
  getPublic: async () => {
    const res = await apiClient.get<ApiResponse<Record<string, string>>>('/public');
    return res.data;
  },

  getUserContent: async () => {
    const res = await apiClient.get<ApiResponse<Record<string, string>>>('/user');
    return res.data;
  },

  getAdminContent: async () => {
    const res = await apiClient.get<ApiResponse<Record<string, string>>>('/admin');
    return res.data;
  },

  getProfile: async () => {
    const res = await apiClient.get<ApiResponse<{ id: number; name: string; email: string; role: string }>>('/me');
    return res.data;
  },
};
