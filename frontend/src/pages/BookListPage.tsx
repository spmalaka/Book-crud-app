import React, { useState, useEffect } from 'react';
import { Plus } from 'lucide-react';
import type { Book, PaginationParams, ApiError } from '../types/book';
import { bookAPI, loanAPI } from '../services/api';
import BookList from '../components/BookList';
import BookForm from '../components/BookForm';
import Pagination from '../components/Pagination';
import SearchBar from '../components/header/Searchbar';
import Filter from '../components/header/Filter';
import type{ FilterOption } from '../components/header/Filter';
import { useAuthStore } from '../stores/authStore';

const BookListPage: React.FC = () => {
  const [books, setBooks] = useState<Book[]>([]);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string>('');
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalItems: 0,
    hasNext: false,
    hasPrev: false
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<FilterOption>('all');
  const { isAuthenticated, isAdmin } = useAuthStore();

  const fetchBooks = async (page: number = 1, search: string = '', filter: FilterOption = 'all') => {
    if (!isAuthenticated) return;
    setIsLoading(true);
    setError('');
    try {
      const params: PaginationParams = { page, limit: 6 }; 
      if (search) params.search = search;
      if (filter && filter !== 'all') params.filter = filter;
      
      const response = await bookAPI.getBooks(params);
       // Apply client-side filtering
      let filteredBooks = response.data;

      if (filter === 'available') {
        filteredBooks = response.data.filter(book => book.available);
      } else if (filter === 'unavailable') {
        filteredBooks = response.data.filter(book => !book.available);
      }

      setBooks(filteredBooks);
      
      // Update pagination based on filtered results
      const totalFilteredItems = filter === 'all' 
        ? response.pagination.totalItems 
        : filteredBooks.length;
      const totalFilteredPages = Math.ceil(totalFilteredItems / 6);

      setPagination({
        currentPage: page,
        totalPages: totalFilteredPages,
        totalItems: totalFilteredItems,
        hasNext: page < totalFilteredPages,
        hasPrev: page > 1
      });
    } catch (err) {
      setError('Failed to fetch books');
      console.error('Error fetching books:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchBooks();
    } else {
      setBooks([]); // Clear books when logged out
    }
  }, [isAuthenticated]);

  const handleSearch = (search: string) => {
    setSearchTerm(search);
    fetchBooks(1, search, selectedFilter);
  };

  const handleFilterChange = (filter: FilterOption) => {
    setSelectedFilter(filter);
    fetchBooks(1, searchTerm, filter);
  };

  const handleCreate = () => {
    if (!isAuthenticated || !isAdmin) return;
    setSelectedBook(null);
    setIsFormOpen(true);
  };

  const handleEdit = (book: Book) => {
    if (!isAuthenticated || !isAdmin) return;
    setSelectedBook(book);
    setIsFormOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!isAuthenticated || !isAdmin || !window.confirm('Are you sure you want to delete this book?')) return;

    try {
      await bookAPI.deleteBook(id);
      await fetchBooks(pagination.currentPage, searchTerm, selectedFilter);
      setError('');
    } catch (err) {
      const error = err as ApiError;
      setError(error.message || 'Failed to delete book');
    }
  };

  const handleBorrow = async (bookId: string) => {
    if (!isAuthenticated) return;
    try {
      await loanAPI.borrow(bookId, 14);
      alert('Book borrowed successfully!'); 
      await fetchBooks(pagination.currentPage, searchTerm, selectedFilter);
    } catch (err) {
      setError('Failed to borrow book');
      alert('Failed to borrow book. Please try again.');
    }
  };

  const handleFormSubmit = async (data: any) => {
    if (!isAuthenticated) return;

    try {
      if (selectedBook) {
        await bookAPI.updateBook(selectedBook._id, data);
      } else {
        await bookAPI.createBook(data);
      }
      setIsFormOpen(false);
      setSelectedBook(null);
      await fetchBooks(pagination.currentPage, searchTerm);
      setError('');
    } catch (err) {
      const error = err as ApiError;
      setError(error.message || 'Failed to save book');
    }
  };

  const handlePageChange = (page: number) => {
    fetchBooks(page, searchTerm, selectedFilter);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-6">
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-4">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Library Manager</h1>
          <p className="text-lg text-gray-600">Manage book collection with ease</p>
        </div>

        {/* Search and Add Button */}
        <div className="mb-4 rounded-lg shadow-sm p-4">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 sm:gap-3">
            <SearchBar onSearch={handleSearch} />
            <Filter
                selectedFilter={selectedFilter}
                onFilterChange={handleFilterChange}
              />
              {isAuthenticated && isAdmin && (
                <div className="w-full sm:w-auto">
                  <button
                    onClick={handleCreate}
                    //className="inline-flex items-center justify-center gap-2 p-2 whitespace-nowrap bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors shadow-md"
                    className="w-full sm:w-auto px-4 sm:px-6 py-3 sm:py-2 flex items-center justify-center whitespace-nowrap bg-gradient-to-br from-[#11998e] to-[#38ef7d] text-white rounded-xl text-base font-semibold cursor-pointer shadow-lg shadow-[#11998e]/30 transition-transform duration-500 ease-in-out gap-1 hover:scale-105"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add Book
                  </button>
                </div>
              )}
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
            {error}
          </div>
        )}

         {/* Authentication Required Message */}
        {!isAuthenticated && (
          <div className="mb-6 p-6 bg-yellow-50 border border-yellow-200 rounded-lg text-center">
            <h3 className="text-lg font-medium text-yellow-800 mb-2">
              Authentication Required
            </h3>
            <p className="text-yellow-700">
              Please <a href="/login" className="text-blue-600 hover:underline">login</a> or{' '}
              <a href="/register" className="text-blue-600 hover:underline">register</a> to view and manage books.
            </p>
          </div>
        )}

        {/* Results Summary */}
        {isAuthenticated && (
          <div className="mb-4 text-sm text-gray-600">
            Showing {books.length} of {pagination.totalItems} books
            {selectedFilter !== 'all' && ` (${selectedFilter} only)`}
            {searchTerm && ` matching "${searchTerm}"`}
          </div>
        )}

        {/* Book Form Modal */}
        {isFormOpen && isAuthenticated && isAdmin &&(
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-lg w-full max-h-[100vh] overflow-y-auto">
              <div className="p-2">
                <h2 className="text-2xl font-bold mb-4">
                  {selectedBook ? 'Edit Book' : 'Add New Book'}
                </h2>
                <BookForm
                  book={selectedBook || undefined}
                  onSubmit={handleFormSubmit}
                  onCancel={() => {
                    setIsFormOpen(false);
                    setSelectedBook(null);
                  }}
                  isLoading={isLoading}
                />
              </div>
            </div>
          </div>
        )}

        {/* Books Grid */}
        <div className="mb-8">
          <BookList
            books={books}
            onEdit={handleEdit}
            onDelete={handleDelete}
            isLoading={isLoading}
            isAdmin={isAdmin}
            onBorrow={handleBorrow}
          />
        </div>

        {/* Pagination */}
        {pagination.totalPages > 1 && (
          <div className="rounded-lg shadow-sm p-6">
            <Pagination
              currentPage={pagination.currentPage}
              totalPages={pagination.totalPages}
              totalItems={pagination.totalItems}
              onPageChange={handlePageChange}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default BookListPage;