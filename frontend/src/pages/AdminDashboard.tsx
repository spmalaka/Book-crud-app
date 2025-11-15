import React, { useState, useEffect } from 'react';
import { BookOpen, Users, Clock, AlertCircle, BarChart3, User, CheckCircle } from 'lucide-react';
import { useAuthStore } from '../stores/authStore';
import { bookAPI, loanAPI } from '../services/api';
import { useNavigate } from 'react-router-dom';

interface Book {
  _id: string;
  title: string;
  author: string;
  available: boolean;
}

interface Loan {
  _id: string;
  book: {
    _id: string;
    title: string;
    author: string;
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

const AdminDashboard: React.FC = () => {
  const { user } = useAuthStore();
  const navigate = useNavigate();
  const [books, setBooks] = useState<Book[]>([]);
  const [loans, setLoans] = useState<Loan[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [booksResponse, loansResponse] = await Promise.all([
        bookAPI.getBooks({ limit: 1000 }),
        loanAPI.allLoans()
      ]);
      
      setBooks(booksResponse.data);
      setLoans(loansResponse.loans || []);
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const totalBooks = books.length;
  const availableBooks = books.filter(book => book.available).length;
  const borrowedBooks = totalBooks - availableBooks;
  //const activeLoans = loans.filter(loan => loan.status === 'borrowed');
  const overdueLoans = loans.filter(loan => 
    loan.status === 'borrowed' && new Date(loan.dueAt) < new Date()
  );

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
        <div className="text-center mb-8">
          <h1 className="text-2xl sm:text-4xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
          <p className="text-sm sm:text-lg text-gray-600">Library Management Overview</p>
        </div>

        {/* Profile Card */}
        <div className="bg-transparent rounded-xl shadow-lg p-4 sm:p-6 mb-4 sm:mb-8">
          <div className="flex items-center justify-between ">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-[#11998e] to-[#38ef7d] rounded-full flex items-center justify-center">
                <User className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900">{user?.name}</h2>
                <p className="text-gray-600 text-xs sm:text-base">{user?.email}</p>
                <span className="inline-block px-2 sm:px-3 py-1 bg-green-100 text-green-800 text-xs sm:text-sm font-medium rounded-full mt-2">
                  Administrator
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 sm:gap-6 mb-4 sm:mb-8">
          <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6">
            <div className="flex items-center justify-center sm:justify-start gap-2">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-[#11998e] to-[#38ef7d] rounded-lg flex items-center justify-center shrink-0">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <div className="ml-0 sm:ml-4 text-center sm:text-left">
                <p className="text-sm font-medium text-gray-600">Total Books</p>
                <p className="text-xl sm:text-2xl font-bold text-gray-900">{totalBooks}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6">
            <div className="flex items-center justify-center sm:justify-start gap-2">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-white" />
              </div>
              <div className="ml-0 sm:ml-4 text-center sm:text-left">
                <p className="text-sm font-medium text-gray-600">Available</p>
                <p className="text-xl sm:text-2xl font-bold text-gray-900">{availableBooks}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6">
            <div className="flex items-center justify-center sm:justify-start gap-2">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg flex items-center justify-center">
                <Clock className="w-6 h-6 text-white" />
              </div>
              <div className="ml-0 sm:ml-4 text-center sm:text-left">
                <p className="text-sm font-medium text-gray-600">Borrowed</p>
                <p className="text-xl sm:text-2xl font-bold text-gray-900">{borrowedBooks}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6">
            <div className="flex items-center justify-center sm:justify-start gap-2">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-red-500 to-red-600 rounded-lg flex items-center justify-center">
                <AlertCircle className="w-6 h-6 text-white" />
              </div>
              <div className="ml-0 sm:ml-4 text-center sm:text-left">
                <p className="text-sm font-medium text-gray-600">Overdue</p>
                <p className="text-xl sm:text-2xl font-bold text-gray-900">{overdueLoans.length}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4 sm:mb-8">
          <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6">
            <h3 className="text-lg sm:text-xl font-bold text-gray-900  mb-3 sm:mb-4 flex items-center">
              <BarChart3 className="w-5 h-5 mr-2" />
              Library Overview
            </h3>
            <div className="space-y-2 sm:space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-gray-600 text-sm sm:text-base">Total Books</span>
                <span className="font-semibold text-sm sm:text-base">{totalBooks}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600 text-sm sm:text-base">Available</span>
                <span className="font-semibold text-green-600 text-sm sm:text-base">{availableBooks}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600 text-sm sm:text-base">Borrowed</span>
                <span className="font-semibold text-orange-600 text-sm sm:text-base">{borrowedBooks}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600 text-sm sm:text-base">Utilization Rate</span>
                <span className="font-semibold text-sm sm:text-base">
                  {totalBooks > 0 ? Math.round((borrowedBooks / totalBooks) * 100) : 0}%
                </span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6 ">
            <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-4 flex items-center">
              <Users className="w-5 h-5 mr-2" />
              Quick Actions
            </h3>
            <div className="space-y-2 sm:space-y-3">
              <button
                onClick={() => navigate('/')}
                className="w-full text-left p-3 sm:p-4 bg-gradient-to-r from-[#11998e] to-[#38ef7d] text-white rounded-lg hover:shadow-md transition-shadow"
              >
                <span className="flex items-center gap-2 text-sm sm:text-base">📚 Manage Books</span>
              </button>
              <button
                onClick={() => navigate('/loans/active')}
                className="w-full text-left p-3 sm:p-4 bg-gradient-to-r from-[#1b078b] to-[#4862f7] text-white rounded-lg hover:bg-blue-100 transition-colors"
              >
                <span className="flex items-center gap-2 text-sm sm:text-base">📋 View All Loans</span>
              </button>
              <button
                onClick={() => navigate('/loans/overdue')}
                className="w-full text-left p-3 sm:p-4 bg-gradient-to-r from-[#c97414] to-[#fab457] text-white rounded-lg hover:bg-orange-100 transition-colors"
              >
                <span className="flex items-center gap-2 text-sm sm:text-base">⚠️ Overdue Books</span>
              </button>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6">
          <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-4">Recent Activity</h3>
          <div className="text-center py-4 sm:py-8">
            <BarChart3 className="w-8 h-8 sm:w-12 sm:h-12 text-gray-400 mx-auto mb-2 sm:mb-4" />
            <p className="text-gray-500 text-sm sm:text-base">No recent activity to display</p>
            <p className="text-gray-400 text-xs sm:text-base">Activity will appear here as users interact with the system</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
