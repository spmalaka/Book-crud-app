import React, { useState, useEffect } from 'react';
import type { Book, CreateBookRequest, UpdateBookRequest,/* ApiError*/ } from '../types/book';

interface BookFormProps {
  book?: Book;
  onSubmit: (data: CreateBookRequest | UpdateBookRequest) => Promise<void>;
  onCancel: () => void;
  isLoading: boolean;
}

const BookForm: React.FC<BookFormProps> = ({ book, onSubmit, onCancel, isLoading }) => {
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    isbn: '',
    publishedYear: new Date().getFullYear(),
    available: true,
    description: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (book) {
      setFormData({
        title: book.title,
        author: book.author,
        isbn: book.isbn,
        publishedYear: book.publishedYear,
        available: book.available,
        description: book.description || ''
      });
    }
  }, [book]);

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.title.trim()) newErrors.title = 'Title is required';
    if (!formData.author.trim()) newErrors.author = 'Author is required';
    if (!formData.isbn.trim()) newErrors.isbn = 'ISBN is required';
    if (!formData.publishedYear) newErrors.publishedYear = 'Published year is required';
    if (formData.publishedYear < 1000 || formData.publishedYear > new Date().getFullYear()) {
      newErrors.publishedYear = 'Published year must be between 1000 and current year';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      await onSubmit(formData);
    } catch (error) {
      
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : 
               type === 'number' ? parseInt(value) || 0 : value
    }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 bg-white p-2 rounded-lg shadow-md">
        <div className="grid gap-4">
            <div className="space-y-2">
                <label htmlFor="title" className="block text-sm font-medium text-gray-700">
                Title *
                </label>
                <input
                type="text"
                id="title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className={`mt-1 block w-full rounded-md border p-2 ${
                    errors.title ? 'border-red-500' : 'border-gray-300'
                }`}
                />
                {errors.title && <p className="text-red-500 text-sm mt-1">{errors.title}</p>}
            </div>

            <div className="space-y-2">
                <label htmlFor="author" className="block text-sm font-medium text-gray-700">
                Author *
                </label>
                <input
                type="text"
                id="author"
                name="author"
                value={formData.author}
                onChange={handleChange}
                className={`mt-1 block w-full rounded-md border p-2 ${
                    errors.author ? 'border-red-500' : 'border-gray-300'
                }`}
                />
                {errors.author && <p className="text-red-500 text-sm mt-1">{errors.author}</p>}
            </div>

            <div className="grid gap-2 grid-cols-2">
                <div className="space-y-2">
                    <label htmlFor="isbn" className="block text-sm font-medium text-gray-700">
                    ISBN *
                    </label>
                    <input
                    type="text"
                    id="isbn"
                    name="isbn"
                    value={formData.isbn}
                    onChange={handleChange}
                    className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      errors.isbn ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="978-0-452-28423-4"
                    />
                    {errors.isbn && <p className="text-red-500 text-sm mt-1">{errors.isbn}</p>}
                    <p className="text-xs text-gray-500 mt-1">Format: 10 or 13 digits with optional dashes</p>
                </div>

                <div className="space-y-2">
                    <label htmlFor="publishedYear" className="block text-sm font-medium text-gray-700">
                    Published Year *
                    </label>
                    <input
                    type="number"
                    id="publishedYear"
                    name="publishedYear"
                    value={formData.publishedYear}
                    onChange={handleChange}
                    min="1000"
                    max={new Date().getFullYear()}
                    className={`mt-1 block w-full rounded-md border p-2 ${
                        errors.publishedYear ? 'border-red-500' : 'border-gray-300'
                    }`}
                    />
                    {errors.publishedYear && <p className="text-red-500 text-sm mt-1">{errors.publishedYear}</p>}
                </div>

            </div>
      
            <div className="space-y-2">
                <label htmlFor="description" className="block text-sm font-medium text-gray-700">
                    Description
                </label>
                <textarea
                id="description"
                name="description"
                rows={3}
                value={formData.description}
                onChange={handleChange}
                className="mt-1 block w-full rounded-md border border-gray-300 p-2"
                />
            </div>

            <div className="flex items-center">
                <input
                type="checkbox"
                id="available"
                name="available"
                checked={formData.available}
                onChange={handleChange}
                className="h-4 w-4 text-blue-600 border-gray-300 rounded"
                />
                <label htmlFor="available" className="ml-2 block text-sm text-gray-700">
                Available for checkout
                </label>
            </div>
        </div>
        <div className="flex justify-end space-x-4">
            <button
                type="button"
                onClick={onCancel}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300"
                disabled={isLoading}
            >
            Cancel
            </button>
            <button
                type="submit"
                disabled={isLoading}
                className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 disabled:opacity-50"
            >
                {isLoading ? 'Saving...' : book ? 'Update Book' : 'Create Book'}
            </button>
        </div>
    </form>
  );
};

export default BookForm;