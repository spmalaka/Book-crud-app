import React, { useState, useEffect } from 'react';
import { User, ChevronDown } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useAuthStore } from '../../stores/authStore';

const Navbar: React.FC = () => {
  const { user, isAuthenticated, logout } = useAuthStore();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);
 
  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (isUserDropdownOpen && !target.closest('.user-dropdown')) {
        setIsUserDropdownOpen(false);
      }
      // Only close mobile menu if clicking outside both the menu button AND the menu content
      if (isMenuOpen && !target.closest('.mobile-menu') && !target.closest('.mobile-menu-content')) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isUserDropdownOpen, isMenuOpen]);

  const handleLogout = () => {
    logout();
    setIsMenuOpen(false);
    setIsUserDropdownOpen(false);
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
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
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
            
            {/* Desktop User Dropdown */}
            {isAuthenticated && (
              <div className="ml-4 relative user-dropdown">
                <button
                  onClick={() => setIsUserDropdownOpen(!isUserDropdownOpen)}
                  className="flex items-center gap-1 text-gray-700 hover:text-gray-900 transition-colors"
                >
                  <div className="w-5 h-5 bg-gradient-to-br from-[#11998e] to-[#38ef7d] rounded-full flex items-center justify-center">
                    <User className="w-3 h-3 text-white" />
                  </div>
                  <span className="text-lg font-medium">{user?.name}</span>
                  <ChevronDown className="w-4 h-4" />
                </button>
        
                {/* Dropdown Menu */}
                {isUserDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-24 bg-white rounded-md shadow-lg py-1 z-10 border border-gray-200">
                    <button
                      onClick={handleLogout}
                      className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Mobile User Menu Button - Replaces hamburger menu */}
          {isAuthenticated && (
            <div className="md:hidden mobile-menu">
              <button
                onClick={toggleMenu}
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-blue-600 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500 transition-colors"
                aria-expanded="false"
              >
                <span className="sr-only">Open user menu</span>
                <div className="flex items-center gap-1">
                  <div className="w-6 h-6 bg-gradient-to-br from-[#11998e] to-[#38ef7d] rounded-full flex items-center justify-center">
                    <User className="w-4 h-4 text-white" />
                  </div>
                  <ChevronDown 
                    className={`w-4 h-4 transition-transform duration-200 ${
                      isMenuOpen ? 'rotate-180' : ''
                    }`} 
                  />
                </div>
              </button>
            </div>
          )}

          {/* Mobile Guest Menu Button (for non-authenticated users) */}
          {!isAuthenticated && (
            <div className="md:hidden mobile-menu">
              <button
                onClick={toggleMenu}
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-blue-600 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500 transition-colors"
                aria-expanded="false"
              >
                <span className="sr-only">Open menu</span>
                {/* Simple menu icon for guests */}
                <div className="w-6 h-6 flex flex-col justify-center items-center space-y-1">
                  <div className="w-4 h-0.5 bg-current"></div>
                  <div className="w-4 h-0.5 bg-current"></div>
                  <div className="w-4 h-0.5 bg-current"></div>
                </div>
              </button>
            </div>
          )}
        </div>

        {/* Mobile Navigation Menu */}
        <div 
          className={`md:hidden mobile-menu-content transition-all duration-300 ease-in-out overflow-hidden ${
            isMenuOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t border-gray-200">
            {/* User Info at top for mobile */}
            {isAuthenticated && (
              <div className="px-3 py-2 border-b border-gray-200 mb-2">
                <span className="text-gray-700 text-sm font-medium">
                  <span className="flex items-center gap-2">
                    <div className="w-6 h-6 bg-gradient-to-br from-[#11998e] to-[#38ef7d] rounded-full flex items-center justify-center">
                      <User className="w-4 h-4 text-white" />
                    </div>
                    {user?.name}
                  </span>
                </span>
              </div>
            )}
            
            <NavigationLinks isMobile={true} />
            
            {/* Logout at bottom for mobile */}
            {isAuthenticated && (
              <button
                onClick={() => { handleLogout(); closeMenu(); }}
                className="block w-full text-left px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-100 transition-colors border-t border-gray-200 mt-2"
              >
                Logout
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;