import api from './api';

export interface User {
  uid: string;
  email: string;
  displayName?: string;
  role?: 'admin' | 'manager';
}

export const authService = {
  signIn: async (email: string, password: string): Promise<{ user: User; token: string }> => {
    const response = await api.post('/auth/signin', { email, password });
    return response.data.data;
  },

  signUp: async (email: string, password: string, displayName: string): Promise<void> => {
    await api.post('/auth/signup', { email, password, displayName });
  },

  signOut: async (): Promise<void> => {
    await api.post('/auth/signout');
  },

  getCurrentUser: async (): Promise<User | null> => {
    try {
      const response = await api.get('/auth/me');
      return response.data.data.user;
    } catch (error) {
      return null;
    }
  },
};
