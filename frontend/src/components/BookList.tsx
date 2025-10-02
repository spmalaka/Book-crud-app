import React from 'react';
import { Trash, SquarePen, BookOpen, Calendar, ChevronUp, ChevronDown } from 'lucide-react';
import type { Book } from '../types/book';
import { useState } from 'react';

interface BookListProps {
  books: Book[];
  onEdit: (book: Book) => void;
  onDelete: (id: string) => void;
  isLoading: boolean;
}

const BookList: React.FC<BookListProps> = ({ books, onEdit, onDelete, isLoading }) => {
  const [isExpanded, setIsExpanded] = useState(false);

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
    <div className="grid gap-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">
      {books.map((book) => (
        <div key={book._id} className="bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
            <div className="p-4">
                {/* Book Header */}
                <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold text-gray-900 line-clamp-2">{book.title}</h3>
                </div>

                {/* Author */}
                <p className="text-gray-700 font-medium mb-2">{book.author}</p>

                {/* Year and Status */}
                <div className="flex items-center space-x-4 text-sm text-gray-600 mb-4">
                    <div className="flex">
                        <span><Calendar className="w-4 h-4"/></span>
                        <span>{book.publishedYear}</span>
                    </div>
                    <div>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                            book.available 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-red-100 text-red-800'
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
                      onClick={() => setIsExpanded(!isExpanded)}
                      className="text-blue-600 text-xs font-bold flex items-center"
                    >
                      {isExpanded ? "Show less" : "Show more"}
                      {isExpanded ? <ChevronUp className="ml-1" size={16} /> : <ChevronDown className="ml-1" size={16} />}
                    </button>
                  )}

                {/* ISBN */}
                <div className="mb-4 mt-4 flex justify-between">
                    <div>
                        <span className="text-sm font-medium text-gray-500">ISBN:</span>
                        <span className="text-sm text-gray-700 ml-2 font-mono">{book.isbn}</span>
                    </div>
                    <div className="flex gap-4">

                        <button
                            //onClick={() => onEdit(book)}
                            className="text-sm transition-colors"
                        >
                            <span><BookOpen className="w-5 h-5"/></span>
                        </button>
                        <button
                            onClick={() => onEdit(book)}
                            className="text-sm transition-colors"
                        >
                            <span><SquarePen className="w-5 h-5 text-blue-600"/></span>
                        </button>
                        <button
                            onClick={() => onDelete(book._id)}
                            className=" text-sm"
                        >
                            <Trash className="w-5 h-5 text-red-600 "/>
                        </button>
                    </div>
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