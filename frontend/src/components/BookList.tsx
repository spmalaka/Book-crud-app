import React from 'react';
import type { Book } from '../types/book';

interface BookListProps {
  books: Book[];
  onEdit: (book: Book) => void;
  onDelete: (id: string) => void;
  isLoading: boolean;
}

const BookList: React.FC<BookListProps> = ({ books, onEdit, onDelete, isLoading }) => {
  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (books.length === 0) {
    return (
      <div className="text-center py-12 bg-white rounded-lg shadow-sm">
        <div className="text-gray-400 text-6xl mb-4">📚</div>
        <p className="text-gray-500 text-lg">No books found in your library.</p>
        <p className="text-gray-400">Add your first book to get started!</p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
      {books.map((book) => (
        <div key={book._id} className="bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
          <div className="p-6">
            {/* Book Header */}
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-xl font-bold text-gray-900 line-clamp-2">{book.title}</h3>
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                book.available 
                  ? 'bg-green-100 text-green-800' 
                  : 'bg-red-100 text-red-800'
              }`}>
                {book.available ? 'Available' : 'Checked Out'}
              </span>
            </div>

            {/* Author */}
            <p className="text-gray-700 font-medium mb-2">{book.author}</p>

            {/* Year and Status */}
            <div className="flex items-center space-x-4 text-sm text-gray-600 mb-4">
              <span>{book.publishedYear}</span>
              <span>•</span>
              <span className={book.available ? 'text-green-600' : 'text-red-600'}>
                {book.available ? 'Available' : 'Checked Out'}
              </span>
            </div>

            {/* Description */}
            {book.description && (
              <p className="text-gray-600 mb-4 line-clamp-3 leading-relaxed">
                {book.description}
              </p>
            )}

            {/* ISBN */}
            <div className="mb-4">
              <span className="text-sm font-medium text-gray-500">ISBN:</span>
              <span className="text-sm text-gray-700 ml-2 font-mono">{book.isbn}</span>
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-2 pt-4 border-t border-gray-100">
              <button
                onClick={() => onEdit(book)}
                className="flex-1 px-4 py-2 text-sm font-medium text-blue-600 bg-blue-50 rounded-md hover:bg-blue-100 transition-colors"
              >
                Edit
              </button>
              <button
                onClick={() => onDelete(book._id)}
                className="flex-1 px-4 py-2 text-sm font-medium text-red-600 bg-red-50 rounded-md hover:bg-red-100 transition-colors"
              >
                Delete
              </button>
            </div>

            {/* Added Date */}
            <div className="text-xs text-gray-400 mt-3">
              Added: {new Date(book.createdAt).toLocaleDateString()}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default BookList;