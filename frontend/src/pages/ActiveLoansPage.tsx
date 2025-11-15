import React, { useState, useEffect } from 'react';
import { ArrowLeft, Calendar, User, BookOpen, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { loanAPI } from '../services/api';

interface Loan {
  _id: string;
  book: {
    _id: string;
    title: string;
    author: string;
    isbn: string;
  };
  borrower: {
    _id: string;
    name: string;
    email: string;
  };
  borrowedAt: string;
  dueAt: string;
  status: 'borrowed' | 'returned' | 'overdue';
}

const ActiveLoansPage: React.FC = () => {
  const navigate = useNavigate();
  const [loans, setLoans] = useState<Loan[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isReturning, setIsReturning] = useState<string | null>(null);

  useEffect(() => {
    fetchActiveLoans();
  }, []);

  const fetchActiveLoans = async () => {
    try {
      const response = await loanAPI.allLoans();
      const activeLoans = response.loans.filter((loan: Loan) => loan.status === 'borrowed');
      setLoans(activeLoans);
    } catch (error) {
      console.error('Failed to fetch active loans:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReturnBook = async (loanId: string) => {
    if (!window.confirm('Mark this book as returned?')) return;
    
    setIsReturning(loanId);
    try {
      await loanAPI.returnLoan(loanId);
      await fetchActiveLoans(); // Refresh the list
    } catch (error) {
      console.error('Failed to return book:', error);
      alert('Failed to return book. Please try again.');
    } finally {
      setIsReturning(null);
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center mb-4 sm:mb-8">
          <button
            onClick={() => navigate('/dashboard')}
            className="mr-4 p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-4 h-4 sm:w-6 sm:h-6 text-gray-600" />
          </button>
          <div>
            <h1 className="text-2xl sm:text-4xl font-bold text-gray-900 mb-1 sm:mb-2">Active Loans</h1>
            <p className="text-sm sm:text-lg text-gray-600">Manage currently borrowed books</p>
          </div>
        </div>

        {/* Stats */}
        <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6 mb-6 sm:mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900">{loans.length}</h2>
              <p className="text-gray-600 text-sm sm:text-base">Active loans</p>
            </div>
            <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-[#11998e] to-[#38ef7d] rounded-full flex items-center justify-center shrink-0">
              <BookOpen className="w-5 h-5 sm:w-8 sm:h-8 text-white" />
            </div>
          </div>
        </div>

        {/* Loans List */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          {loans.length === 0 ? (
            <div className="text-center py-8 sm:py-12 px-4">
              <BookOpen className="w-12 h-12 sm:w-16 sm:h-16 text-gray-400 mx-auto mb-3 sm:mb-4" />
              <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">No Active Loans</h3>
              <p className="text-gray-600 text-sm sm:text-base max-w-xs mx-auto">All books are currently available</p>
            </div>
          ) : (
            <div className="space-y-4">
              {loans.map((loan) => {
                const isOverdue = new Date(loan.dueAt) < new Date();
                const daysUntilDue = Math.ceil((new Date(loan.dueAt).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
                
                return (
                  <div key={loan._id} className="border border-gray-200 rounded-lg p-4 lg:p-6 hover:shadow-md transition-shadow">
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4">
                      <div className="flex-1">
                        <div className="flex items-start space-x-4">
                          <div className="w-8 h-8 lg:w-12 lg:h-12 bg-gradient-to-br from-[#11998e] to-[#38ef7d] rounded-lg flex items-center justify-center">
                            <BookOpen className="w-4 h-4 lg:w-6 lg:h-6 text-white" />
                          </div>
                          <div className="flex-1">
                            <h3 className="text-lg lg:text-xl font-semibold text-gray-900 mb-1">{loan.book.title}</h3>
                            <p className="text-blue-700 font-medium mb-2">by {loan.book.author}</p>
                            <p className="text-sm text-gray-500 mb-3">ISBN: {loan.book.isbn}</p>
                            
                            <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 text-sm">
                              <div className="flex items-center space-x-2">
                                <User className="w-4 h-4 text-gray-400" />
                                <span className="text-gray-600">
                                  <span className="font-medium">{loan.borrower.name}</span>
                                  <span className="text-gray-500 ml-1 sm:inline">({loan.borrower.email})</span>
                                </span>
                              </div>
                             
                              <div className="flex items-start sm:items-center gap-2">
                                <Calendar className="w-4 h-4 text-gray-400  shrink-0 mt-0.5 sm:mt-0" />
                                <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2 text-gray-600">
                                  <span className="text-xs sm:text-sm">Borrowed: {new Date(loan.borrowedAt).toLocaleDateString()}</span>
                                  <span className="hidden sm:inline text-gray-400">|</span>
                                  <span className="text-xs sm:text-sm">Due: {new Date(loan.dueAt).toLocaleDateString()}</span>                
                                </div>
                              </div>
                            </div>   
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex flex-col sm:items-end gap-3 w-full sm:w-auto">
                        <div className="w-full sm:text-right">
                          <span className={`px-3 py-1 rounded-full text-xs font-medium w-full sm:w-auto inline-block text-center ${
                            isOverdue 
                              ? 'bg-red-100 text-red-800' 
                              : daysUntilDue <= 3
                              ? 'bg-yellow-100 text-yellow-800'
                              : 'bg-green-100 text-green-800'
                          }`}>
                            {isOverdue 
                              ? `Overdue by ${Math.abs(daysUntilDue)} days`
                              : daysUntilDue <= 3
                              ? `Due in ${daysUntilDue} days`
                              : `Due in ${daysUntilDue} days`
                            }
                          </span>
                        </div>
                        
                        <button
                          onClick={() => handleReturnBook(loan._id)}
                          disabled={isReturning === loan._id}
                          className="px-4 py-2 w-full sm:w-auto bg-gradient-to-r from-[#11998e] to-[#38ef7d] text-white rounded-lg hover:shadow-md transition-all duration-200 flex items-center justify-center sm:justify-start gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          {isReturning === loan._id ? (
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                          ) : (
                            <CheckCircle className="w-4 h-4" />
                          )}
                          <span>Mark Returned</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ActiveLoansPage;
