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
  filter?: string;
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

export type { BookDocument };

// Authentication Types
export interface User {
  _id: string;
  name: string;
  email: string;
  role: 'admin' | 'user';
  createdAt: Date;
  updatedAt: Date;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

export interface AuthRequest<P = {}, ResBody = any, ReqBody = any> extends Request<P, ResBody, ReqBody>{
  user?: {
    userId: string;
    email: string;
    role: 'admin' | 'user';
  };
}