export interface Book {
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

export interface CreateBookRequest {
  title: string;
  author: string;
  isbn: string;
  publishedYear: number;
  available?: boolean;
  description?: string;
}

export type FilterOption = 'all' | 'available' | 'unavailable';

export interface UpdateBookRequest extends Partial<CreateBookRequest> {}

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

export interface ApiError {
  message: string;
  errors?: string[];
}