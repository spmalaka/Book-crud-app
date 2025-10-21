import React, { useState, useEffect } from 'react';
import { BookOpen, Users, Clock, AlertCircle, Plus, BarChart3, User, CheckCircle } from 'lucide-react';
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
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
          <p className="text-lg text-gray-600">Library Management Overview</p>
        </div>

        {/* Profile Card */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-gradient-to-br from-[#11998e] to-[#38ef7d] rounded-full flex items-center justify-center">
                <User className="w-8 h-8 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900">{user?.name}</h2>
                <p className="text-gray-600">{user?.email}</p>
                <span className="inline-block px-3 py-1 bg-green-100 text-green-800 text-sm font-medium rounded-full mt-2">
                  Administrator
                </span>
              </div>
            </div>
            <button
              onClick={() => navigate('/')}
              className="px-6 py-2 flex items-center whitespace-nowrap bg-gradient-to-br from-[#11998e] to-[#38ef7d] text-white rounded-xl text-base font-semibold cursor-pointer shadow-lg shadow-[#11998e]/30 transition-transform duration-500 ease-in-out gap-1 hover:scale-105"
            >
              <Plus className="h-4 w-4 mr-2" />
              Manage Books
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-gradient-to-br from-[#11998e] to-[#38ef7d] rounded-lg flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Books</p>
                <p className="text-2xl font-bold text-gray-900">{totalBooks}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-white" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Available</p>
                <p className="text-2xl font-bold text-gray-900">{availableBooks}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg flex items-center justify-center">
                <Clock className="w-6 h-6 text-white" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Borrowed</p>
                <p className="text-2xl font-bold text-gray-900">{borrowedBooks}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-red-600 rounded-lg flex items-center justify-center">
                <AlertCircle className="w-6 h-6 text-white" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Overdue</p>
                <p className="text-2xl font-bold text-gray-900">{overdueLoans.length}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
              <BarChart3 className="w-5 h-5 mr-2" />
              Library Overview
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Total Books</span>
                <span className="font-semibold">{totalBooks}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Available</span>
                <span className="font-semibold text-green-600">{availableBooks}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Borrowed</span>
                <span className="font-semibold text-orange-600">{borrowedBooks}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Utilization Rate</span>
                <span className="font-semibold">
                  {totalBooks > 0 ? Math.round((borrowedBooks / totalBooks) * 100) : 0}%
                </span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
              <Users className="w-5 h-5 mr-2" />
              Quick Actions
            </h3>
            <div className="space-y-3">
              <button
                onClick={() => navigate('/')}
                className="w-full text-left p-3 bg-gradient-to-r from-[#11998e] to-[#38ef7d] text-white rounded-lg hover:shadow-md transition-shadow"
              >
                📚 Manage Books
              </button>
              <button
                onClick={() => navigate('/loans/active')}
                className="w-full text-left p-3 bg-gradient-to-r from-[#1b078b] to-[#4862f7] text-white rounded-lg hover:bg-blue-100 transition-colors"
              >
                📋 View All Loans
              </button>
              <button
                onClick={() => navigate('/loans/overdue')}
                className="w-full text-left p-3 bg-gradient-to-r from-[#c97414] to-[#fab457] text-white rounded-lg hover:bg-orange-100 transition-colors"
              >
                ⚠️ Overdue Books
              </button>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Recent Activity</h3>
          <div className="text-center py-8">
            <BarChart3 className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500">No recent activity to display</p>
            <p className="text-sm text-gray-400">Activity will appear here as users interact with the system</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
