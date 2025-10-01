import axios from 'axios';
import { useAuthStore } from '../stores/authStore';
import type { Book, CreateBookRequest, UpdateBookRequest, PaginatedResponse, PaginationParams } from '../types/book';

const API_BASE_URL = import.meta.env.VITE_API_URL ||'http://localhost:5000';

const api = axios.create({
  baseURL: `${API_BASE_URL}/api`,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests
api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      useAuthStore.getState().logout();
    }
    return Promise.reject(error);
  }
);

export const bookAPI = {
  
  // Get all books with pagination and search
  getBooks: async (params: PaginationParams = {}): Promise<PaginatedResponse<Book>> => {
    const response = await api.get('/books', { params });
    return response.data;
  },

  // Get single book by ID
  getBook: async (id: string): Promise<Book> => {
    const response = await api.get(`/books/${id}`);
    return response.data;
  },

  // Create new book
  createBook: async (bookData: CreateBookRequest): Promise<Book> => {
    console.log('📤 Book data being sent:', bookData);
    const response = await api.post('/books', bookData);
    return response.data;
  },

  // Update book
  updateBook: async (id: string, bookData: UpdateBookRequest): Promise<Book> => {
    const response = await api.put(`/books/${id}`, bookData);
    return response.data;
  },

  // Delete book
  deleteBook: async (id: string): Promise<void> => {
    await api.delete(`/books/${id}`);
  },
};

export const authAPI = {
  login: async (credentials: { email: string; password: string }) => {
    const response = await api.post('/api/auth/login', credentials);
    return response.data;
  },

  register: async (userData: { name: string; email: string; password: string }) => {
    const response = await api.post('/api/auth/register', userData);
    return response.data;
  },

  getMe: async () => {
    const response = await api.get('/api/auth/me');
    return response.data;
  },
};