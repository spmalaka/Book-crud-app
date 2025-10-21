import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuthStore } from '../../stores/authStore';

const Navbar: React.FC = () => {
  const { user, isAuthenticated, logout } = useAuthStore();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setIsMenuOpen(false); // Close menu after logout
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  // Navigation links component to avoid duplication
  const NavigationLinks = ({ isMobile = false }: { isMobile?: boolean }) => (
    <>
      {isAuthenticated ? (
        <>
          {/* Authenticated User Menu */}
          {isMobile && (
            <div className="px-4 py-2 border-b border-gray-200">
              <span className="text-gray-700 text-sm">
                Welcome, <span className="font-medium">{user?.name}</span>
              </span>
            </div>
          )}
          {!isMobile && (
            <span className="text-gray-700 text-sm">
              Welcome, <span className="font-medium">{user?.name}</span>
            </span>
          )}
          <Link
            to="/"
            onClick={isMobile ? closeMenu : undefined}
            className={`block px-3 py-2 rounded-md text-sm font-medium transition-colors ${
              location.pathname === '/' || location.pathname === '/books'
                ? 'bg-blue-100 text-blue-700'
                : 'text-gray-700 hover:bg-gray-100'
            } ${isMobile ? 'w-full text-left' : ''}`}
          >
            Books
          </Link>
          <Link
            to="/dashboard"
            onClick={isMobile ? closeMenu : undefined}
            className={`block px-3 py-2 rounded-md text-sm font-medium transition-colors ${
              location.pathname === '/dashboard'
                ? 'bg-blue-100 text-blue-700'
                : 'text-gray-700 hover:bg-gray-100'
            } ${isMobile ? 'w-full text-left' : ''}`}
          >
            Dashboard
          </Link>
          <button
            onClick={isMobile ? () => { handleLogout(); closeMenu(); } : handleLogout}
            className={`block px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-100 transition-colors ${
              isMobile ? 'w-full text-left' : ''
            }`}
          >
            Logout
          </button>
        </>
      ) : (
        <>
          {/* Guest Menu */}
          <Link
            to="/login"
            onClick={isMobile ? closeMenu : undefined}
            className={`block px-3 py-2 rounded-md text-sm font-medium transition-colors ${
              location.pathname === '/login'
                ? 'bg-blue-100 text-blue-700'
                : 'text-gray-700 hover:bg-gray-100'
            } ${isMobile ? 'w-full text-left' : ''}`}
          >
            Login
          </Link>
          <Link
            to="/register"
            onClick={isMobile ? closeMenu : undefined}
            className={`block px-3 py-2 rounded-md text-sm font-medium transition-colors ${
              location.pathname === '/register'
                ? 'bg-blue-100 text-blue-700'
                : 'text-gray-700 hover:bg-gray-100'
            } ${isMobile ? 'w-full text-left' : ''}`}
          >
            Register
          </Link>
        </>
      )}
    </>
  );

  return (
    <nav className="bg-white shadow-lg border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo/Brand */}
          <div className="flex items-center">
            <Link 
              to="/" 
              className="text-lg md:text-xl font-semibold text-gray-800 hover:text-blue-600 transition-colors"
              onClick={closeMenu}
            >
              📚The Reading Room
            </Link>
          </div>

          {/* Desktop Navigation Links - hidden on mobile */}
          <div className="hidden md:flex items-center space-x-4">
            <NavigationLinks />
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-blue-600 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500 transition-colors"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              {/* Hamburger icon */}
              <div className="w-6 h-6 flex flex-col justify-center items-center">
                <span 
                  className={`block h-0.5 w-6 bg-current transform transition duration-300 ease-in-out ${
                    isMenuOpen ? 'rotate-45 translate-y-0.5' : '-translate-y-1'
                  }`}
                />
                <span 
                  className={`block h-0.5 w-6 bg-current transition duration-300 ease-in-out ${
                    isMenuOpen ? 'opacity-0' : 'opacity-100'
                  }`}
                />
                <span 
                  className={`block h-0.5 w-6 bg-current transform transition duration-300 ease-in-out ${
                    isMenuOpen ? '-rotate-45 -translate-y-0.5' : 'translate-y-1'
                  }`}
                />
              </div>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        <div 
          className={`md:hidden transition-all duration-300 ease-in-out overflow-hidden ${
            isMenuOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t border-gray-200">
            <NavigationLinks isMobile={true} />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;