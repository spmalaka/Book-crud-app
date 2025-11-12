import React, { useState, useEffect } from 'react';
import { ArrowLeft, Calendar, User, BookOpen, CheckCircle, AlertTriangle } from 'lucide-react';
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

const OverdueLoansPage: React.FC = () => {
  const navigate = useNavigate();
  const [loans, setLoans] = useState<Loan[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isReturning, setIsReturning] = useState<string | null>(null);

  useEffect(() => {
    fetchOverdueLoans();
  }, []);

  const fetchOverdueLoans = async () => {
    try {
      const response = await loanAPI.allLoans();
      const overdueLoans = response.loans.filter((loan: Loan) => 
        loan.status === 'borrowed' && new Date(loan.dueAt) < new Date()
      );
      setLoans(overdueLoans);
    } catch (error) {
      console.error('Failed to fetch overdue loans:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReturnBook = async (loanId: string) => {
    if (!window.confirm('Mark this overdue book as returned?')) return;
    
    setIsReturning(loanId);
    try {
      await loanAPI.returnLoan(loanId);
      await fetchOverdueLoans(); // Refresh the list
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
        <div className="flex items-center mb-8">
          <button
            onClick={() => navigate('/dashboard')}
            className="mr-4 p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-6 h-6 text-gray-600" />
          </button>
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Overdue Loans</h1>
            <p className="text-lg text-gray-600">Books that are past their due date</p>
          </div>
        </div>

        {/* Stats */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">{loans.length}</h2>
              <p className="text-gray-600">Overdue loans</p>
            </div>
            <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center">
              <AlertTriangle className="w-8 h-8 text-white" />
            </div>
          </div>
        </div>

        {/* Loans List */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          {loans.length === 0 ? (
            <div className="text-center py-12">
              <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No Overdue Books</h3>
              <p className="text-gray-600">All books are returned on time! 🎉</p>
            </div>
          ) : (
            <div className="space-y-4">
              {loans.map((loan) => {
                const daysOverdue = Math.ceil((new Date().getTime() - new Date(loan.dueAt).getTime()) / (1000 * 60 * 60 * 24));
                
                return (
                  <div key={loan._id} className="border border-red-200 rounded-lg p-6 bg-red-50 hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-start space-x-4">
                          <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-red-600 rounded-lg flex items-center justify-center">
                            <BookOpen className="w-6 h-6 text-white" />
                          </div>
                          <div className="flex-1">
                            <h3 className="text-xl font-semibold text-gray-900 mb-1">{loan.book.title}</h3>
                            <p className="text-blue-700 font-medium mb-2">by {loan.book.author}</p>
                            <p className="text-sm text-gray-500 mb-3">ISBN: {loan.book.isbn}</p>
                            
                            <div className="flex items-center space-x-6 text-sm">
                              <div className="flex items-center space-x-2">
                                <User className="w-4 h-4 text-gray-400" />
                                <span className="text-gray-600">
                                  <span className="font-medium">{loan.borrower.name}</span>
                                  <span className="text-gray-500 ml-1">({loan.borrower.email})</span>
                                </span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <Calendar className="w-4 h-4 text-red-500" />
                                <span className="text-red-600 font-medium">
                                  Due: {new Date(loan.dueAt).toLocaleDateString()}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex flex-col items-end space-y-3">
                        <div className="text-right">
                          <span className="px-3 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800">
                            {daysOverdue === 1 ? '1 day overdue' : `${daysOverdue} days overdue`}
                          </span>
                        </div>
                        
                        <button
                          onClick={() => handleReturnBook(loan._id)}
                          disabled={isReturning === loan._id}
                          className="px-4 py-2 bg-gradient-to-r from-[#11998e] to-[#38ef7d] text-white rounded-lg hover:shadow-md transition-all duration-200 flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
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

export default OverdueLoansPage;
