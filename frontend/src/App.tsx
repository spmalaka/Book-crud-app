import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './stores/authStore';
import BookListPage from './pages/BookListPage';
import LoginForm from './components/Auth/LoginForm';
import RegisterForm from './components/Auth/RegisterForm';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/header/Navbar';
import Dashboard from './pages/Dashboard';
import ActiveLoansPage from './pages/ActiveLoansPage';
import OverdueLoansPage from './pages/OverdueLoansPage';
import './App.css';

function App() {
  const { checkAuth, isAuthenticated, isLoading } = useAuthStore();

  useEffect(() => {
    // Check if user is authenticated on app start
    checkAuth();
  }, [checkAuth]);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <Router>
      <div className="App min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <Navbar />
        <main>
          <Routes>
            {/* Public routes */}
            <Route 
              path="/login" 
              element={
                !isAuthenticated ? 
                <LoginForm /> : <Navigate to="/" replace />
              } 
            />
            <Route 
              path="/register" 
              element={
                !isAuthenticated ? <RegisterForm /> : <Navigate to="/" replace />
              } 
            />

            {/* Protected routes */}
            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <BookListPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/books"
              element={
                <ProtectedRoute>
                  <BookListPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />

            <Route
              path="/loans/active"
              element={
                <ProtectedRoute>
                  <ActiveLoansPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/loans/overdue"
              element={
                <ProtectedRoute>
                  <OverdueLoansPage />
                </ProtectedRoute>
              }
            />

            {/* Fallback route */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;