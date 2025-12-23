import axios from 'axios';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export const api = axios.create({ baseURL: API_BASE });

export const notesApi = {
  getAll: () => api.get('/notes'),
  create: (data) => api.post('/notes', data),
  update: (id, data) => api.put(`/notes/${id}`, data),
  delete: (id) => api.delete(`/notes/${id}`)
};

export const adminApi = {
  inviteUser: (email) => api.post('/admin/invite', { email }),
  upgradePlan: () => api.post('/admin/upgrade')
};
