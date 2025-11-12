import React from 'react';
import {Calendar, ChevronUp, ChevronDown } from 'lucide-react';
import type { Book } from '../types/book';
import { useState } from 'react';

interface BookListProps {
  books: Book[];
  onEdit: (book: Book) => void;
  onDelete: (id: string) => void;
  onBorrow?: (bookId: string) => void;
  isLoading: boolean;
  isAdmin?:boolean;
}

const BookList: React.FC<BookListProps> = ({ books, onEdit, onDelete, onBorrow, isLoading, isAdmin = false  }) => {
  const [expandedBookId, setExpandedBookId] = useState<string | null>(null);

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
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">
      {books.map((book) => {

        const isExpanded = expandedBookId === book._id;

        return (
        <div key={book._id} className="bg-white rounded-lg shadow-lg shadow-blue-300 border border-gray-200 hover:shadow-md transition-shadow">
            <div className="p-4">
                {/* Book Header */}
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold text-gray-900 line-clamp-2">{book.title}</h3>
                </div>

                {/* Author */}
                <p className="text-blue-700 font-medium mb-4">{book.author}</p>

                {/* Year and Status */}
                <div className="flex items-center space-x-4 text-sm text-gray-600 mb-4">
                    <div className="flex">
                        <span><Calendar className="w-4 h-4"/></span>
                        <span>{book.publishedYear}</span>
                    </div>
                    <div>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                            book.available 
                            ? 'text-white bg-gradient-to-br from-[#11998e] to-[#38ef7d]' 
                            : 'text-white bg-gradient-to-br from-[#a30b0b] to-[#ff2626]'
                            }`}>
                                {book.available ? 'Available' : 'Not Available'}
                        </span>
                    </div>
                   
                </div>

                {/* Description */}
                {book.description && ( 
                 <p
                    className={`text-gray-600 text-sm leading-relaxed transition-all duration-300 ${
                      isExpanded ? "line-clamp-none" : "line-clamp-2"
                    }`}
                  >
                    {book.description}
                  </p>
                )}

                  {/* Only show button if text is long enough */}
                  {book.description && book.description?.length > 120 && (
                    <button
                      onClick={() => setExpandedBookId(isExpanded ? null : book._id)}
                      className="text-blue-600 text-xs font-bold flex items-center"
                    >
                      {isExpanded ? "Show less" : "Show more"}
                      {isExpanded ? <ChevronUp className="ml-1" size={16} /> : <ChevronDown className="ml-1" size={16} />}
                    </button>
                  )}

                {/* ISBN */}
                <div className="mb-4 mt-4 flex justify-between">
                  <div>
                    <span className="text-sm font-medium text-gray-500 font-mono">ISBN:</span>
                    <span className="text-sm text-gray-500 ml-2 font-mono">{book.isbn}</span>
                  </div>
                  {isAdmin && (
                    <div className="flex justify-center gap-4">
                      <button
                        onClick={() => onEdit(book)}
                        className="text-sm p-2 bg-blue-50 hover:bg-blue-100 rounded-lg"
                      >
                        ✏️
                      </button>
                      <button
                        onClick={() => onDelete(book._id)}
                        className="text-sm p-2 bg-red-50 hover:bg-red-100 rounded-lg"
                      >
                        🗑️
                      </button>
                    </div>  
                  )}
                  {!isAdmin && book.available && (
                    <button
                      onClick={() => onBorrow && onBorrow(book._id)}
                      className="text-sm px-3 py-2 text-white bg-gradient-to-br from-[#11998e] to-[#38ef7d] rounded-lg hover:bg-green-700"
                    >
                      Borrow
                    </button>
                  )}
                </div>

                {/* ACTION BUTTONS */}
                

                {/* Added Date */}
                <div className="text-xs text-gray-400 mt-3">
                Updated: {new Date(book.updatedAt).toLocaleDateString()}
                </div>
            </div>
        </div>
      )})}
    </div>
  );
};

export default BookList;