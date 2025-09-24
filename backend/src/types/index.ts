import { Request } from 'express';
import { BookDocument } from '../models/Book.js';

export interface CreateBookRequest {
  title: string;
  author: string;
  isbn: string;
  publishedYear: number;
  available?: boolean;
  description?: string;
}

export interface UpdateBookRequest extends Partial<CreateBookRequest> {}

export interface BookResponse {
  _id: string;
  title: string;
  author: string;
  isbn: string;
  publishedYear: number;
  available: boolean;
  description?: string;
  createdAt: string;
  updatedAt: string;
}

export interface PaginationParams {
  page?: number;
  limit?: number;
  search?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    currentPage: number;
    totalPages: number;
    totalItems: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

export interface AuthRequest extends Request {
  user?: any;
}

export type { BookDocument };