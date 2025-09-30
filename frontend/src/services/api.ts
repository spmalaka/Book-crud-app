import axios from 'axios';
import type { Book, CreateBookRequest, UpdateBookRequest, PaginatedResponse, PaginationParams } from '../types/book';

const API_BASE_URL = import.meta.env.VITE_API_URL ||'http://localhost:5000';

const api = axios.create({
  baseURL: `${API_BASE_URL}/api`,
  headers: {
    'Content-Type': 'application/json',
  },
});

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